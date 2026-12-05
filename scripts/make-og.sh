#!/usr/bin/env bash
# Generates public/og-image.png (1200x630) from the cover in src/assets.
# Re-run after replacing the cover:  bash scripts/make-og.sh [path/to/cover]
set -euo pipefail
cd "$(dirname "$0")/.."
COVER="${1:-src/assets/cover.svg}"
TMP="$(mktemp -d)"
FONT_BOLD="${FONT_BOLD:-/usr/share/fonts/julietaula-montserrat-fonts/Montserrat-ExtraBold.otf}"
FONT_REG="${FONT_REG:-/usr/share/fonts/julietaula-montserrat-fonts/Montserrat-Medium.otf}"

if [[ "$COVER" == *.svg ]]; then
  rsvg-convert -w 520 -h 780 "$COVER" -o "$TMP/cover.png"
else
  magick "$COVER" -resize 520x780^ -gravity center -extent 520x780 "$TMP/cover.png"
fi

magick "$TMP/cover.png" -resize x500 "$TMP/c.png"
magick "$TMP/c.png" \( +clone -background black -shadow 60x24+0+18 \) +swap -background none -layers merge +repage "$TMP/cs.png"

magick -size 1200x630 radial-gradient:"#1B2A7A"-"#070B1A" \
  "$TMP/cs.png" -gravity east -geometry +90+0 -composite \
  -gravity northwest -font "$FONT_BOLD" -fill white -pointsize 58 -annotate +80+170 "Master AI Skills." \
  -fill "#93A4FF" -annotate +80+245 "Future-Proof" -annotate +80+320 "Your Career." \
  -font "$FONT_REG" -fill "#A9B2C8" -pointsize 25 -annotate +80+420 "AI Career Blueprint — the e-book to learn AI," \
  -annotate +80+458 "build skills and unlock new opportunities." \
  public/og-image.png

rm -rf "$TMP"
echo "Wrote public/og-image.png"
