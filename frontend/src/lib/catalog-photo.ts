import wixImages from "./wix-images.json";
import retiredWixImages from "./retired-wix-images.json";

const localWixPhotos = new Set<string>(wixImages);
const retiredWixPhotos = new Set<string>(retiredWixImages);
const wixMediaPrefix = "https://static.wixstatic.com/media/";
const localWixPrefix = "/catalog/wix/";
const restoredGalleryPrefix = "/catalog/product-galleries/wix/";

// Original covers for the thirteen published pieces whose galleries were
// restored in V15. Other archived Wix products remain excluded.
const approvedArchiveCovers = new Map<string, string>([
  ["floor-length-open-window-vest", "e126e7_952ea0c8fbc5412284ca888e22f39336~mv2.jpg.webp"],
  ["white-blazer-with-red-embroidery", "e126e7_5108214fd3774c44a31f30d173985f0c~mv2.jpg.webp"],
  ["kufiyyeh-vest", "e126e7_a60162311d214bd49efc2fe658ac8d13~mv2.jpg.webp"],
  ["hand-embroidered-blue-blazer", "e126e7_312282bcf10c4929887a5166566a501b~mv2.jpg.webp"],
  ["black-blazer-with-floral-embroidery-details", "e126e7_7604895065154e0e9ac363b2b8b92b9d~mv2.jpg.webp"],
  ["white-blazer-with-floral-embroidery-details", "e126e7_1097095a7f464cda9089d11a16481521~mv2.jpg.webp"],
  ["floor-length-vest", "e126e7_850f444821ec4670acbcde92ba68b469~mv2.jpg.webp"],
  ["lace-detailed-embroidered-set", "e126e7_8e43df2f55144bfa995840f79e9f6b64~mv2.jpg.webp"],
  ["vest-dress", "e126e7_62e15e7f479d433bae53f97a053c053b~mv2.jpg.webp"],
  ["hand-embroidered-majdalawi-thobe", "e126e7_5e14cb015248482e9a3f8f4d4e45aa98~mv2.jpg.webp"],
  ["malakeh-thobe-in-blue-and-white", "e126e7_14267e3e2197483a99a596d84637eea3~mv2.jpg.webp"],
  ["thobe-with-hand-embroidery-detail", "e126e7_467b17d8c5474334a8455e703dc142db~mv2.jpg.webp"],
  ["hand-embroidered-emerald-thobe", "e126e7_3c008cf5f5354531b5577b9a0721752c~mv2.jpg.webp"],
]);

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
  if (url.startsWith(restoredGalleryPrefix)) return null;
  return catalogPhotoUrl(url);
}

export function catalogProductCoverUrl(slug: string, url: string | null): string | null {
  const cover = url ? catalogCoverUrl(url) : null;
  if (cover) return cover;

  const archivedCover = approvedArchiveCovers.get(slug);
  return archivedCover ? `${restoredGalleryPrefix}${archivedCover}` : null;
}
