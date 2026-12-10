import { getCollection } from "astro:content";
import { z } from "astro/zod";
import { escapeHTML, toHTML } from "@portabletext/to-html";

const imageUrl = z.url().refine((value) => new URL(value).origin === "https://cdn.sanity.io");
const sanityResponse = z.object({
  result: z.array(z.object({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string(),
    description: z.string(),
    date: z.iso.date().transform((value) => new Date(value)),
    body: z.array(z.looseObject({ _type: z.string() })),
    cover: z.object({ src: imageUrl, alt: z.string() }).nullable(),
  })),
});

async function getSanityPosts() {
  const projectId = import.meta.env.SANITY_PROJECT_ID;
  const dataset = import.meta.env.SANITY_DATASET;
  if (!projectId && !dataset) return [];
  if (!/^[a-z0-9]+$/.test(projectId ?? "") || !/^[a-z0-9_-]+$/.test(dataset ?? "")) {
    throw new Error("Configura SANITY_PROJECT_ID e SANITY_DATASET para ligar o blog ao Sanity.");
  }

  const url = new URL(`https://${projectId}.api.sanity.io/v2025-02-19/data/query/${dataset}`);
  url.searchParams.set("perspective", "published");
  url.searchParams.set("query", `*[_type == "post"]{
    "id": slug.current, title, description, date,
    "cover": select(defined(cover.asset->url) => {"src": cover.asset->url, "alt": coalesce(cover.alt, "")}),
    "body": body[]{..., _type == "image" => {"src": asset->url}}
  }`);
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`Falha ao consultar o Sanity (HTTP ${response.status}).`);
  return sanityResponse.parse(await response.json()).result;
}

export function renderSanityBody(body: z.infer<typeof sanityResponse>["result"][number]["body"]) {
  return toHTML(body, {
    components: {
      types: {
        image: ({ value }) => {
          const src = imageUrl.safeParse(value.src);
          const alt = typeof value.alt === "string" ? value.alt : "";
          return src.success ? `<img src="${escapeHTML(src.data)}" alt="${escapeHTML(alt)}" loading="lazy">` : "";
        },
      },
    },
  });
}

async function loadBlogPosts() {
  const [markdownPosts, sanityPosts] = await Promise.all([
    getCollection("ideias", ({ data }) => !data.draft),
    getSanityPosts(),
  ]);
  const posts = new Map(markdownPosts.map((entry) => [entry.id, {
    id: entry.id,
    data: entry.data,
    source: "markdown" as const,
    entry,
  }] as const));
  const remotePosts = sanityPosts.map(({ id, body, cover, ...data }) => ({
    id,
    source: "sanity" as const,
    data: { ...data, cover: cover ?? undefined, example: false },
    body,
  }));
  for (const post of remotePosts) posts.delete(post.id);
  return [...posts.values(), ...remotePosts].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

let buildPosts: ReturnType<typeof loadBlogPosts> | undefined;

export function getBlogPosts() {
  return import.meta.env.PROD ? (buildPosts ??= loadBlogPosts()) : loadBlogPosts();
}
