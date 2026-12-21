#!/usr/bin/env python3
"""Copy Wix catalog photos into the storefront as optimized WebP files."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
import json
from pathlib import Path
import re
from urllib.request import Request, urlopen

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "frontend/public/catalog/wix"
MANIFEST = ROOT / "frontend/src/lib/wix-images.json"
RETIRED = ROOT / "frontend/src/lib/retired-wix-images.json"
WIX_IMAGE = re.compile(r"https://static\.wixstatic\.com/media/([\w~.-]+\.(?:jpe?g|png|webp))", re.I)


def localize(name):
    output = PUBLIC / f"{name}.webp"
    if output.is_file():
        with Image.open(output) as image:
            image.verify()
        return name
    url = f"https://static.wixstatic.com/media/{name}"
    for attempt in range(3):
        try:
            request = Request(url, headers={"User-Agent": "MaieCoutureCatalog/1.0"})
            with urlopen(request, timeout=30) as response:
                original = response.read(30_000_001)
            if len(original) > 30_000_000:
                raise ValueError("Original exceeds 30 MB")
            with Image.open(BytesIO(original)) as source:
                image = ImageOps.exif_transpose(source)
                image.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
                image = image.convert("RGBA" if "A" in image.getbands() or "transparency" in image.info else "RGB")
                temporary = output.with_suffix(".tmp")
                image.save(temporary, "WEBP", quality=84, method=4)
                temporary.replace(output)
            return name
        except Exception as error:
            if attempt == 2:
                print(f"{name}: {error}", flush=True)
    return None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sources", type=Path, nargs="+")
    args = parser.parse_args()
    names = sorted({name for path in args.sources for name in WIX_IMAGE.findall(path.read_text())})
    if not names:
        parser.error("No supported Wix photo URLs found in the sources")
    retired = set(json.loads(RETIRED.read_text())) if RETIRED.exists() else set()
    names = [name for name in names if name not in retired]
    PUBLIC.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=8) as pool:
        successful = [name for name in pool.map(localize, names) if name]
    saved = sorted(
        name for path in PUBLIC.glob("*.webp")
        if (name := path.name.removesuffix(".webp")) not in retired
    )
    MANIFEST.write_text(json.dumps(saved, indent=2) + "\n")
    print(f"Localized {len(successful)} of {len(names)} Wix photos", flush=True)
    return int(len(successful) != len(names))


if __name__ == "__main__":
    raise SystemExit(main())
