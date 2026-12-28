import type { ImageLoaderProps } from "next/image";

/**
 * The site is exported as plain files, so there is no server to resize
 * pictures. `npm run images` makes every size in advance and this picks one.
 */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  return src.replace(/\.webp$/, `-${width}.webp`);
}
