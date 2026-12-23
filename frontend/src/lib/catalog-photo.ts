import wixImages from "./wix-images.json";
import retiredWixImages from "./retired-wix-images.json";

const localWixPhotos = new Set<string>(wixImages);
const retiredWixPhotos = new Set<string>(retiredWixImages);
const wixMediaPrefix = "https://static.wixstatic.com/media/";
const localWixPrefix = "/catalog/wix/";

export function catalogPhotoUrl(url: string): string | null {
  if (url.startsWith(localWixPrefix)) {
    const name = url.slice(localWixPrefix.length).split(/[/?#]/, 1)[0].replace(/\.webp$/, "");
    return retiredWixPhotos.has(name) ? null : url;
  }
  if (!url.startsWith(wixMediaPrefix)) return url;

  const name = url.slice(wixMediaPrefix.length).split(/[/?#]/, 1)[0];
  if (retiredWixPhotos.has(name)) return null;
  return localWixPhotos.has(name) ? `/catalog/wix/${name}.webp` : url;
}

export function catalogCoverUrl(url: string): string | null {
  if (url.startsWith("/catalog/product-galleries/wix/")) return null;
  return catalogPhotoUrl(url);
}
