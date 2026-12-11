import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';

const out = new URL('../public/images/blog/', import.meta.url);
await mkdir(out, { recursive: true });
const blue='#2465f5', ink='#12213a', gray='#c6d2e4';
const r=(x,y,w,h,fill='white',rx=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
const t=(x,y,txt,size=24,fill=ink,weight=600)=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}">${txt}</text>`;
const p=(d,color=blue,width=4)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const lines=(x,y,ws)=>ws.map((w,i)=>r(x,y+i*19,w,7,gray,3)).join('');
const box=(x,y,w,h,label)=>r(x,y,w,h,'#f7f9fc')+r(x,y,w,40,'#e3eaf5')+t(x+20,y+27,label,16,'#667b9c');
const chip=(x,y,w,label)=>r(x,y,w,40,blue,7)+t(x+16,y+27,label,17,'white');
const lock=(x,y,color=blue)=>r(x,y+23,60,48,color,9)+p(`M${x+12} ${y+23} v-7 a18 18 0 0 1 36 0 v7`,color,7)+`<circle cx="${x+30}" cy="${y+47}" r="5" fill="white"/>`;
const mark=(x,y,size=90)=>r(x,y,size,size,blue,14)+p(`M${x+size*.25} ${y+size*.7} V${y+size*.3} L${x+size*.75} ${y+size*.7} V${y+size*.3}`,'white',size*.065);
const docs=(x,y,w,h)=>r(x,y,w,h,'#f7f9fc',9)+r(x+18,y+20,45,8,blue,3)+lines(x+18,y+55,[w-40,w-70])+r(x+18,y+h-45,w-36,22,blue,5);
const scenes={
 'http-vs-https': {
  top:'CONEXIONES WEB',a:'HTTP',b:'HTTPS',
  art:box(65,205,1070,180,'SIN CIFRADO EN LA CONEXIÓN')+t(95,295,'Tu navegador',27)+p('M320 286 H827','#8c9ab1')+t(392,270,'Datos en texto abierto',22,'#6c7890')+t(884,295,'Tu web',27)+r(491,298,168,51,'#e5e9f0',8)+t(508,331,'Nombre · correo',17,'#6c7890')
    +box(65,411,1070,208,'CON CIFRADO TLS')+t(95,519,'Tu navegador',27)+p('M320 510 H827')+r(388,486,341,58,'#e2ecff',8)+t(418,524,'Tráfico cifrado',24,blue)+lock(757,472)+t(884,519,'Tu web',27),
 },
 'branding-vs-logo': {
  top:'IDENTIDAD PARA TU NEGOCIO',a:'Logo',b:'Branding',
  art:r(65,210,365,410,'#f7f9fc')+mark(197,320,105)+t(128,483,'Un identificador.',29)+t(126,530,'TALLER NORTE',22,'#7485a0')
    +r(459,210,676,410,'#dce8fa')+box(489,241,397,236,'tu-marca.com')+mark(510,301,44)+lines(510,369,[164,128])+r(720,303,139,135,blue,8)+chip(510,419,145,'Conócenos')
    +docs(914,241,190,236)+r(489,502,397,86,ink,8)+mark(508,518,52)+t(583,554,'Una misma dirección.',23,'white')
    +r(914,502,53,86,blue,8)+r(983,502,53,86,ink,8)+r(1052,502,53,86,'#f8f5ed',8),
 },
 'excel-o-sistema': {
  top:'ORGANIZA EL TRABAJO',a:'Hoja de cálculo',b:'Sistema',
  art:box(65,211,484,410,'Registro de pedidos')+r(86,274,442,44,'#dae8e1',5)+t(101,303,'Pedido',19)+t(260,303,'Estado',19)+t(410,303,'Entrega',19)
   +[0,1,2,3].map(i=>r(86,334+i*61,442,47,i%2?'#e9eff6':'white',4)+t(101,365+i*61,`#10${i+1}`,18)+lines(255,351+i*61,[108])+lines(407,351+i*61,[89])).join('')
   +box(579,211,556,410,'Pedidos y responsables')+[0,1,2].map((i)=>{const x=599+i*173;return r(x,275,159,310,'#e7edf6',8)+t(x+12,306,['Pendiente','En curso','Listo'][i],18,i===1?blue:ink)+[0,1].map(j=>r(x+10,326+j*123,139,107,'white',7)+t(x+22,355+j*123,`#10${i+j+1}`,18)+r(x+22,372+j*123,112,6,gray,3)+`<circle cx="${x+35}" cy="${j*123+407}" r="12" fill="${blue}"/>`+t(x+29,412+j*123,['A','B','C'][i],13,'white')).join('')}).join(''),
 },
 'landing-o-sitio-web': {
  top:'ELIGE LA ESTRUCTURA',a:'Landing page',b:'Sitio web',
  art:box(65,211,418,410,'Una oferta · una acción')+r(94,279,55,9,blue,3)+t(94,338,'Un taller.',34)+t(94,380,'Tu siguiente paso.',29)+lines(94,413,[224,181])+chip(94,473,210,'Quiero inscribirme')+r(94,544,360,43,'#e5edf9',6)
   +p('M839 301 V350 M665 350 H1013 M665 350 V385 M839 350 V385 M1013 350 V385','#76a2ed')+r(748,228,182,76,blue,10)+t(804,276,'Inicio',24,'white')
   +[[582,'Servicios'],[756,'Nosotros'],[930,'Contacto']].map(([x,label])=>r(x,386,164,124,'#f7f9fc',9)+t(x+17,425,label,21)+lines(x+17,451,[129,91])).join('')
   +r(661,550,355,58,'#dce8fa',9)+t(700,588,'Páginas conectadas',25),
 },
};
for(const [slug,s] of Object.entries(scenes)){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="720" viewBox="0 0 1200 720"><defs><radialGradient id="bg"><stop stop-color="#254570"/><stop offset="1" stop-color="#0d192b"/></radialGradient><pattern id="g" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#8aaee7" stroke-opacity=".07"/></pattern></defs><rect width="1200" height="720" fill="url(#bg)"/><rect width="1200" height="720" fill="url(#g)"/><g font-family="Arial,Helvetica,sans-serif">${t(65,68,s.top,17,'#9abfff')}${t(65,143,s.a,49,'#f7f6ef',700)}${t(540,143,'/',43,'#6280ac')}${t(606,143,s.b,49,'#5d96ff',700)}${s.art}${t(65,678,'INTROSPECTIVA STUDIO',14,'#92a7c7',500)}${t(958,678,'Ideas para tu negocio',14,'#92a7c7',500)}</g></svg>`;
 await writeFile(new URL(`${slug}.svg`,out),svg);
 await sharp(Buffer.from(svg)).png().toFile(new URL(`${slug}.png`,out).pathname.replace(/^\/([A-Za-z]:)/,'$1'));
 console.log(`${slug}: SVG + PNG`);
}
