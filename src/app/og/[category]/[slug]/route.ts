import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { getArticle } from "@/lib/data/content";
import { youTubeThumbnail } from "@/lib/youtube";

/**
 * Share preview picture for an article: always a 1200x630 JPEG, small enough for WhatsApp
 * whatever size or format was uploaded. The headline travels in og:title.
 */
const WIDTH = 1200;
const HEIGHT = 630;
const charcoal = { r: 31, g: 41, b: 55 };

async function readSource(src: string): Promise<Buffer> {
  if (src.startsWith("/")) return readFile(path.join(process.cwd(), "public", src));
  const res = await fetch(src);
  if (!res.ok) throw new Error(`Image ${src} answered ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

export async function GET(_request: Request, { params }: RouteContext<"/og/[category]/[slug]">) {
  const { category, slug } = await params;
  const article = await getArticle(category, slug);
  const src = article?.image?.src ?? (article?.video && youTubeThumbnail(article.video.youtubeId, "maxres").src);
  if (!src) return new Response("Not found", { status: 404 });

  const source = await readSource(src);
  const { width = WIDTH, height = HEIGHT } = await sharp(source).metadata();

  // Portraits (obituary notices) and small pictures are shown whole on a dark card, not cropped.
  const image =
    height > width || width < 600
      ? sharp({ create: { width: WIDTH, height: HEIGHT, channels: 3, background: charcoal } }).composite([
          {
            input: await sharp(source)
              .resize({ width: WIDTH, height: Math.min(HEIGHT - 90, height * 3), fit: "inside" })
              .toBuffer(),
          },
        ])
      : sharp(source).resize(WIDTH, HEIGHT, { fit: "cover", position: "attention" }).flatten({ background: charcoal });

  const jpeg = await image.jpeg({ quality: 78, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400" },
  });
}
