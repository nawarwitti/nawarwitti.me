import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

/**
 * srcset for a public image that has a small copy made by `npm run images`
 * (e.g. /projects/x/photo.jpg + /projects/x/photo-800.webp). Undefined when there is none.
 */
export async function srcsetFor(src?: string): Promise<string | undefined> {
  if (!src || !src.startsWith('/')) return undefined;
  const small = src.replace(/\.(jpe?g|png|webp)$/i, '-800.webp');
  const pub = (p: string) => path.join(process.cwd(), 'public', p);
  if (small === src || !existsSync(pub(small)) || !existsSync(pub(src))) return undefined;
  const { width } = await sharp(pub(src)).metadata();
  return width ? `${small} 800w, ${src} ${width}w` : undefined;
}
