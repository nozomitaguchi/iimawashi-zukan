#!/bin/sh
# 新しい動画のフォルダを template/ の道具から作る。 ./new_video.sh <slug>
set -e
cd "$(dirname "$0")"
slug="$1"
[ -n "$slug" ] || { echo "usage: ./new_video.sh <slug>"; exit 1; }
case "$slug" in
  template|tools|docs|ideas|incoming|.git|.github) echo "reserved name: $slug"; exit 1 ;;
  *[!a-z0-9-]*|-*|*-) echo "slug must match [a-z0-9-]+: $slug"; exit 1 ;;
esac
[ ! -e "$slug" ] || { echo "$slug already exists"; exit 1; }
mkdir -p "$slug/lines" "$slug/raw" "$slug/brand"
for f in head.js helpers.js opening.js characters.js video.html thumb.html build_scenes.sh build_timeline.py split2.py mix.py render.py snap.py sheet.py review.py review_video.py preview.sh finish.sh narration.json youtube-description.txt scenes2.example.js; do
  cp "template/$f" "$slug/"
done
chmod +x "$slug/build_scenes.sh" "$slug/preview.sh" "$slug/finish.sh"
printf '' > "$slug/scenes2.js"
echo "created $slug/"
