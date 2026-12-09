# scripts/stage-pages.py developed by Bob Tianqi Wei
from collections import Counter
from html import unescape
from pathlib import Path
from shutil import copyfile
from subprocess import check_output, run
from urllib.parse import unquote
import os
import re
import sys
import unicodedata


ROOT = Path(__file__).resolve().parent.parent
SOURCE_DIRS = {".continue", ".github", "scripts", "templates"}
SOURCE_FILES = {".gitignore", "README.md", "package.json", "preview.command"}
REFERENCE_TYPES = {".html", ".css", ".js", ".mjs", ".json", ".svg", ".xml", ".md", ".txt"}
WEBFLOW_VARIANT = re.compile(r"-p-(\d+)(?=\.(?:avif|jpe?g|png|webp)$)", re.IGNORECASE)
OLD_XP_BUNDLE = re.compile(r"main\.(?:7be1ab86|a7a7260e|aa2f54f7|d2584ea9)\.js(?:\.LICENSE\.txt)?")


def normalize(text):
    return unicodedata.normalize("NFC", text).casefold()


def read_references(path):
    text = (ROOT / path).read_text(encoding="utf-8", errors="replace")
    text = re.sub(r"\\u([0-9a-fA-F]{4})|\\x([0-9a-fA-F]{2})",
                  lambda match: chr(int(match[1] or match[2], 16)), text)
    return normalize(unquote(unescape(text)))


def image_family(path):
    return normalize(str(path.with_name(WEBFLOW_VARIANT.sub("", path.name))))


def exclusion(path, references, retained_images):
    if path.parts[0] in SOURCE_DIRS or str(path) in SOURCE_FILES or path.name == ".DS_Store":
        return "repository and build files"
    if path.is_relative_to("swe/winxp/static") and path.suffix == ".map":
        return "Windows XP source maps"
    if path.is_relative_to("swe/winxp/static/js") and OLD_XP_BUNDLE.fullmatch(path.name):
        bundle = path.name.removesuffix(".LICENSE.txt")
        if normalize(bundle) not in references:
            return "unused Windows XP bundles"
    if path == Path("videos/Home-Page-Video-251001.mp4") and normalize(path.name) not in references:
        return "unused source video"
    if path.parts[0] == "images":
        if WEBFLOW_VARIANT.search(path.name) and path not in retained_images:
            return "unreferenced responsive image variants"
    return None


def stage_jpeg(source, target):
    original = source.read_bytes()
    smallest = original
    # Keep multi-picture JPEGs and files with trailing data as supplied.
    if b"MPF\x00" not in original and original.endswith(b"\xff\xd9"):
        for options in ([], ["-progressive"]):
            result = run(["jpegtran", "-copy", "all", "-optimize", *options],
                         input=original, capture_output=True)
            if result.returncode == 0 and 0 < len(result.stdout) < len(smallest):
                smallest = result.stdout
    target.write_bytes(smallest)
    return len(original) - len(smallest)


def main(destination):
    tracked = {Path(os.fsdecode(path)) for path in
               check_output(["git", "ls-files", "-z"], cwd=ROOT).split(b"\0") if path}
    # Scan data, scripts, and archived pages as well as the main HTML.
    references = "\n".join(read_references(path) for path in sorted(tracked)
                           if path.suffix.lower() in REFERENCE_TYPES
                           and not OLD_XP_BUNDLE.fullmatch(path.name))
    retained_images = {path for path in tracked if path.parts[0] == "images"
                       and (not WEBFLOW_VARIANT.search(path.name)
                            or normalize(path.name) in references)}
    retained_families = {image_family(path) for path in retained_images}
    largest_variants = {}
    for path in sorted(tracked):
        variant = WEBFLOW_VARIANT.search(path.name)
        if path.parts[0] == "images" and variant and image_family(path) not in retained_families:
            family = image_family(path)
            largest_variants[family] = max(largest_variants.get(family, (0, path)),
                                           (int(variant[1]), path))
    retained_images.update(path for _, path in largest_variants.values())
    destination.mkdir()
    skipped = Counter()
    published = 0
    jpeg_savings = 0

    for path in sorted(tracked | {Path("vision/feed.xml")}):
        source = ROOT / path
        reason = exclusion(path, references, retained_images)
        size = source.stat().st_size
        if reason:
            skipped[reason] += size
            continue
        target = destination / path
        target.parent.mkdir(parents=True, exist_ok=True)
        if path.parts[0] == "images" and path.suffix.lower() in {".jpg", ".jpeg"}:
            savings = stage_jpeg(source, target)
            jpeg_savings += savings
            published += size - savings
        else:
            copyfile(source, target)
            published += size

    for reason, size in skipped.most_common():
        print(f"Excluded {size / 2**20:,.1f} MiB of {reason}")
    print(f"Lossless JPEG optimization saved {jpeg_savings / 2**20:,.1f} MiB")
    print(f"Staged {published:,} bytes ({published / 2**20:,.1f} MiB)")
    if published >= 1_000_000_000:
        print("::warning::Staged site exceeds the GitHub Pages 1 GB published-site limit")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
