// Tooling only: PLAYWRIGHT_MODULE may point to an external Playwright installation.
import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE
  ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg';
const output = path.resolve('public/videos/projects');
const work = path.resolve('tmp/project-recordings');
await mkdir(output, { recursive: true });
await mkdir(work, { recursive: true });
const projects = [
  ['servitotales', 'https://www.servitotales.com/'],
  ['florentin', 'https://proyecto-florentin.vercel.app/'],
  ['d-gali-home', 'https://dgalihome.com.pe/'],
  ['siis-ingenieria', 'https://siis.com.pe/'],
  ['introspectiva-studio', process.env.LOCAL_URL || 'http://127.0.0.1:3000/'],
];
const selected = process.argv.slice(2);
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH });
const report = [];
const hideScrollbars = `*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}html{scrollbar-gutter:auto!important;scroll-behavior:auto!important}nextjs-portal{display:none!important}`;

function encode(args) {
  const result = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { encoding: 'utf8' });
  if (result.status !== 0) throw new Error(result.stderr || 'FFmpeg failed');
}

async function record(slug, url, device) {
  const size = device === 'desktop' ? { width: 1280, height: 800 } : { width: 390, height: 844 };
  const context = await browser.newContext({ viewport: size, deviceScaleFactor: 1,
    isMobile: device === 'mobile', hasTouch: device === 'mobile',
    recordVideo: { dir: work, size }, colorScheme: 'light' });
  await context.addInitScript((css) => {
    const inject = () => { const style = document.createElement('style'); style.textContent = css; document.documentElement.append(style); };
    if (document.documentElement) inject(); else document.addEventListener('DOMContentLoaded', inject, { once: true });
  }, hideScrollbars);
  const started = Date.now();
  const page = await context.newPage();
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    if (!response?.ok()) throw new Error(`HTTP ${response?.status()}: ${url}`);
    await page.addStyleTag({ content: hideScrollbars });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(4500);
    if (slug === 'florentin') {
      const welcome = page.getByRole('button', { name: 'Comenzar', exact: true });
      if (await welcome.isVisible()) { await welcome.click(); await page.waitForTimeout(1800); }
    }
    // Warm lazy images in the recorded section before the usable take starts.
    for (let step = 1; step <= 3; step++) {
      await page.evaluate((y) => window.scrollTo(0, y), size.height * step);
      await page.waitForTimeout(600);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(2000);
    const trim = (Date.now() - started) / 1000;
    const title = await page.title();
    await page.screenshot({ path: path.join(work, `${slug}-${device}-start.jpg`), type: 'jpeg', quality: 88 });
    const maxScroll = await page.evaluate(() => Math.min(document.documentElement.scrollHeight - innerHeight, innerHeight * 3));
    await page.waitForTimeout(1800);
    await page.evaluate(async ({ distance }) => {
      const move = (from, to, duration) => new Promise(resolve => {
        const start = performance.now();
        const frame = now => {
          const t = Math.min(1, (now - start) / duration);
          const eased = t * t * (3 - 2 * t);
          window.scrollTo(0, from + (to - from) * eased);
          if (t < 1) requestAnimationFrame(frame); else resolve();
        };
        requestAnimationFrame(frame);
      });
      await move(0, distance, 12500);
      await new Promise(resolve => setTimeout(resolve, 1200));
      await move(distance, 0, 5500);
    }, { distance: maxScroll });
    await page.waitForTimeout(1200);
    const raw = await page.video().path();
    await context.close();
    const target = path.join(output, `${slug}-${device}.mp4`);
    encode(['-ss', String(trim), '-i', raw, '-t', '22', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '23', '-pix_fmt', 'yuv420p', '-r', '25', '-movflags', '+faststart', target]);
    encode(['-i', target, '-an', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '34', '-deadline', 'good', '-cpu-used', '4', '-row-mt', '1', '-threads', '4', '-pix_fmt', 'yuv420p', target.replace(/\.mp4$/, '.webm')]);
    encode(['-i', target, '-frames:v', '1', '-q:v', '2', path.join(output, `${slug}-${device}.jpg`)]);
    // Keep the source take outside public; only the compressed MP4 is shipped.
    await rename(raw, path.join(work, `${slug}-${device}.webm`));
    const entry = { slug, device, url, title, ...size, maxDuration: 22, maxScroll, scrollbar: 'hidden', capturedAt: new Date().toISOString() };
    report.push(entry);
    console.log(JSON.stringify(entry));
  } catch (error) { await context.close().catch(() => {}); throw error; }
}

try {
  for (const [slug, url] of projects) {
    if (selected.length && !selected.includes(slug)) continue;
    // Two independent responsive takes, never a resized desktop recording.
    await Promise.all(['desktop', 'mobile'].map(device => record(slug, url, device)));
  }
  const previous = JSON.parse(await readFile(path.join(work, 'manifest.json'), 'utf8').catch(() => '[]'));
  const merged = [...previous.filter(old => !report.some(item => item.slug === old.slug && item.device === old.device)), ...report];
  await writeFile(path.join(work, 'manifest.json'), JSON.stringify(merged, null, 2));
} finally { await browser.close(); }
