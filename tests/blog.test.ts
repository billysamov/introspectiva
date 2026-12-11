import assert from "node:assert/strict";
import { test } from "node:test";
import { getPublishedPosts, getPostBySlug, type BlogPost } from "../lib/blog.ts";

const now = Date.parse("2026-12-01T12:00:00-05:00");
const fixture: BlogPost = { slug: "articulo-de-prueba", title: "Solo para pruebas", description: "No es contenido público", category: "Prueba", status: "published", publishedAt: "2026-11-01T09:00:00-05:00", author: { name: "Autor de prueba", type: "Person" }, image: { src: "/images/blog-social.png", alt: "Imagen de prueba" }, content: [{ type: "paragraph", text: "Contenido usado únicamente por las pruebas." }] };

test("blog excludes drafts, future posts and invalid publication dates", () => {
  const posts: BlogPost[] = [fixture, { ...fixture, slug: "borrador", status: "draft" }, { ...fixture, slug: "futuro", publishedAt: "2027-01-01T09:00:00-05:00" }, { ...fixture, slug: "fecha-invalida", publishedAt: "invalid" }];
  assert.deepEqual(getPublishedPosts(posts, now).map(post => post.slug), [fixture.slug]);
});
test("blog sorts published articles without mutating editorial order", () => {
  const newer = { ...fixture, slug: "reciente", publishedAt: "2026-11-20T09:00:00-05:00" };
  const posts = [fixture, newer];
  assert.deepEqual(getPublishedPosts(posts, now).map(post => post.slug), ["reciente", fixture.slug]);
  assert.equal(posts[0], fixture);
});
test("direct article lookup also hides drafts and unpublished content", () => {
  const posts: BlogPost[] = [fixture, { ...fixture, slug: "privado", status: "draft" }];
  assert.equal(getPostBySlug("privado", posts, now), undefined);
  assert.equal(getPostBySlug("no-existe", posts, now), undefined);
  assert.equal(getPostBySlug(fixture.slug, posts, now), fixture);
  assert.deepEqual(getPublishedPosts([], now), []);
});
