export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  status: "draft" | "published";
  /** Full ISO 8601 date, including timezone. */
  publishedAt: string;
  updatedAt?: string;
  author: { name: string; type: "Person" | "Organization"; url?: string };
  image: { src: string; alt: string };
  content: BlogBlock[];
};

// Articles will be added when the editorial content is supplied.
// Drafts and future-dated entries must never appear in public routes or the sitemap.
export const blogPosts: readonly BlogPost[] = [];

export function getPublishedPosts(posts: readonly BlogPost[] = blogPosts, now = Date.now()): BlogPost[] {
  return posts.filter(post => post.status === "published" && Date.parse(post.publishedAt) <= now)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export function getPostBySlug(slug: string, posts: readonly BlogPost[] = blogPosts, now = Date.now()) {
  return getPublishedPosts(posts, now).find(post => post.slug === slug);
}

export function formatPostDate(value: string) {
  return new Intl.DateTimeFormat("es-PE", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Lima" }).format(new Date(value));
}
