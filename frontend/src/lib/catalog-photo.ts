import wixImages from "./wix-images.json";

const localWixPhotos = new Set<string>(wixImages);
const wixMediaPrefix = "https://static.wixstatic.com/media/";

export function catalogPhotoUrl(url: string): string {
  if (!url.startsWith(wixMediaPrefix)) return url;

  const name = url.slice(wixMediaPrefix.length).split(/[/?#]/, 1)[0];
  return localWixPhotos.has(name) ? `/catalog/wix/${name}.webp` : url;
}
