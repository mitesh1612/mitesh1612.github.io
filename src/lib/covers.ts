import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";

/**
 * URL for a game's box art. Local files are resized and converted to WebP;
 * remote URLs are used as they are.
 */
export async function coverUrl(cover: ImageMetadata | string | undefined): Promise<string | undefined> {
  if (!cover) return undefined;
  if (typeof cover === "string") return cover;
  const image = await getImage({ src: cover, width: 480, format: "webp" });
  return image.src;
}
