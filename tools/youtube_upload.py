"""Check a finished video, set its thumbnail, or upload it privately from GitHub Actions."""

import argparse
import json
import os
import re
import subprocess
import time
from pathlib import Path

REPOSITORY = "nozomitaguchi/iimawashi-zukan"
SCOPES = [
    "https://www.googleapis.com/auth/youtube.upload",
    "https://www.googleapis.com/auth/youtube.readonly",
]
MAX_THUMB_BYTES = 2 * 1024 * 1024


def video_metadata(slug, require_finished=True):
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
        raise SystemExit("動画IDは半角英数字の小文字とハイフンで指定してください。")

    states = []
    for line in Path("VIDEOS.md").read_text(encoding="utf-8").splitlines():
        if line.startswith("|"):
            cells = line.strip("|").split("|")
            if cells[0].strip().strip("`").rstrip("/") == slug:
                states.append(cells[-1].strip())
    if require_finished and states != ["完成"]:
        raise SystemExit("VIDEOS.md で「完成」になっている動画を指定してください。")
    if not require_finished and not states:
        raise SystemExit(f"VIDEOS.md に {slug} が見つかりません。")

    folder = Path(slug)
    if require_finished and not (folder / "finish.sh").is_file():
        raise SystemExit("この動画には 4K 書き出し用の finish.sh がありません。")

    text = (folder / "youtube-description.txt").read_text(encoding="utf-8-sig")
    match = re.fullmatch(r"\s*【タイトル案】\s*([^\n]+)\n\s*【概要欄】\s*(.+)", text, re.S)
    if not match:
        raise SystemExit("youtube-description.txt に【タイトル案】と【概要欄】が必要です。")
    title, description = (field.strip() for field in match.groups())
    description = fit_description(description)
    if not title or not description or len(title) > 100 or len(description.encode()) > 5000:
        raise SystemExit("YouTube のタイトルまたは概要欄の長さを確認してください。")
    if any(ch in title or ch in description for ch in "<>"):
        raise SystemExit("YouTube のタイトルと概要欄に < > は使用できません。")
    return title, description


LIMIT = 4950  # YouTube の概要欄は 5000 バイトまで


def fit_description(description):
    """長すぎる概要欄を、出典の URL の行（下から）→ 出典の項目（下から）の順にけずって収める。"""
    if len(description.encode()) <= LIMIT:
        return description
    lines = description.split("\n")
    try:
        start = next(i for i, line in enumerate(lines) if line.strip().startswith("▼ 出典"))
    except StopIteration:
        return description
    end = next((i for i in range(start + 1, len(lines)) if not lines[i].strip()), len(lines))
    note = "（一部のURLは文字数制限のため省略しました）"
    body = lines[start + 1:end]

    def joined():
        return "\n".join(lines[:start + 1] + body + [note] + lines[end:])

    for index in range(len(body) - 1, -1, -1):  # まず URL の行を下からけずる
        if len(joined().encode()) <= LIMIT:
            break
        if body[index].strip().startswith("http"):
            del body[index]
    while body and len(joined().encode()) > LIMIT:  # まだ長ければ、出典の項目を下からけずる
        del body[-1]
    return joined()


def verify_render(path):
    info = json.loads(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)]
    ))
    streams = info["streams"]
    if not any(
        stream["codec_type"] == "video"
        and (stream.get("width"), stream.get("height")) == (3840, 2160)
        for stream in streams
    ) or not any(stream["codec_type"] == "audio" for stream in streams):
        raise SystemExit("書き出した動画に 3840×2160 の映像と音声が必要です。")
    if float(info["format"].get("duration", 0)) <= 0:
        raise SystemExit("動画の長さを確認できませんでした。")


def verify_thumbnail(slug):
    thumb = Path(slug) / "brand" / "thumb.jpg"
    if not thumb.is_file():
        raise SystemExit(f"サムネイルが見つかりません: {thumb}")
    size = thumb.stat().st_size
    if size == 0 or size > MAX_THUMB_BYTES:
        raise SystemExit(f"サムネイルのサイズが不正です ({size} bytes / 上限 2MB): {thumb}")
    with thumb.open("rb") as f:
        header = f.read(3)
    if header != b"\xff\xd8\xff":
        raise SystemExit(f"サムネイルが JPEG 形式ではありません: {thumb}")
    return thumb


def authorized_channel(youtube, expected_channel_id=None):
    expected = (expected_channel_id if expected_channel_id is not None else os.environ.get("YOUTUBE_CHANNEL_ID", "")).strip()
    if not expected:
        raise SystemExit("GitHub Actions の YOUTUBE_CHANNEL_ID を設定してください（tools/authorize_youtube.py で自動登録できます）。")
    items = youtube.channels().list(part="id", mine=True, maxResults=50).execute().get("items", [])
    if [item["id"] for item in items] != [expected]:
        raise SystemExit(f"OAuth が指定チャンネル ({expected}) に接続されていません。")


def build_youtube_client():
    from google.oauth2.credentials import Credentials
    from googleapiclient.discovery import build

    try:
        secret = json.loads(os.environ.get("YOUTUBE_OAUTH_JSON", "{}"))
        credentials = Credentials.from_authorized_user_info(secret, scopes=SCOPES)
    except (ValueError, TypeError):
        raise SystemExit("GitHub Actions の YOUTUBE_OAUTH_JSON を設定してください。") from None

    youtube = build("youtube", "v3", credentials=credentials, cache_discovery=False)
    authorized_channel(youtube)
    return youtube


def reserve_upload(slug):
    # GitHub's ref creation is atomic. Never replace an existing reservation.
    tag = f"youtube-upload/{slug}"
    result = subprocess.run(
        [
            "gh", "api", "--method", "POST", f"repos/{REPOSITORY}/git/refs",
            "-f", f"ref=refs/tags/{tag}", "-f", f"sha={os.environ['GITHUB_SHA']}",
        ],
        capture_output=True,
    )
    if result.returncode:
        raise SystemExit(
            f"アップロード前の記録 {tag} を作れません。"
            "タグがある場合は再実行前に YouTube Studio で登録状況を確認してください。"
        )


def apply_thumbnail(youtube, slug, video_id, strict=False):
    from googleapiclient.errors import HttpError
    from googleapiclient.http import MediaFileUpload

    thumb = verify_thumbnail(slug)
    last_error = None
    for attempt in range(3):
        try:
            youtube.thumbnails().set(
                videoId=video_id,
                media_body=MediaFileUpload(str(thumb), mimetype="image/jpeg"),
            ).execute()
            return f"カスタムサムネイル ({thumb}) を設定しました。"
        except HttpError as error:
            last_error = error
            status = getattr(error.resp, "status", 0)
            if status in (429, 500, 502, 503, 504) and attempt < 2:
                time.sleep(3 * (attempt + 1))
                continue
            break

    status = getattr(last_error.resp, "status", "unknown") if last_error else "unknown"
    msg = f"サムネイルを設定できませんでした (HTTP {status})。YouTube Studio で確認してください。"
    if strict:
        raise SystemExit(msg)
    return msg


def append_summary(line):
    summary_path = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary_path:
        with open(summary_path, "a", encoding="utf-8") as summary:
            summary.write(line + "\n")


def upload(slug, path, title, description, kids, synthetic):
    from google.auth.exceptions import RefreshError
    from googleapiclient.errors import HttpError
    from googleapiclient.http import MediaFileUpload

    verify_thumbnail(slug)
    try:
        youtube = build_youtube_client()
        request = youtube.videos().insert(
            part="snippet,status",
            notifySubscribers=False,
            body={
                "snippet": {
                    "title": title,
                    "description": description,
                    "categoryId": "27",
                    "defaultLanguage": "ja",
                    "defaultAudioLanguage": "ja",
                },
                "status": {
                    "privacyStatus": "private",
                    "selfDeclaredMadeForKids": kids,
                    "containsSyntheticMedia": synthetic,
                },
            },
            media_body=MediaFileUpload(
                str(path), mimetype="video/mp4", chunksize=8 * 1024 * 1024, resumable=True
            ),
        )
        reserve_upload(slug)
        result = None
        while result is None:
            _, result = request.next_chunk(num_retries=4)

        video_id = result.get("id", "")
        if not re.fullmatch(r"[A-Za-z0-9_-]{11}", video_id):
            raise SystemExit("YouTube から動画IDを取得できません。Studio で確認してください。")
        url = f"https://studio.youtube.com/video/{video_id}/edit"
        append_summary(f"- [YouTube Studio で非公開動画を確認する]({url})")
        print(f"非公開アップロード完了: {url}")

        # The video is already uploaded, so a thumbnail failure must not fail the run.
        note = apply_thumbnail(youtube, slug, video_id, strict=False)
        append_summary(f"- {note}")
        print(note)
    except RefreshError:
        raise SystemExit("Google の OAuth 認可を更新してください。") from None
    except HttpError as error:
        raise SystemExit(f"YouTube API エラー (HTTP {error.resp.status})") from None


def set_thumbnail_only(slug, video_id):
    from google.auth.exceptions import RefreshError
    from googleapiclient.errors import HttpError

    if not re.fullmatch(r"[A-Za-z0-9_-]{11}", video_id or ""):
        raise SystemExit("YouTube の動画ID（11文字の英数字・ハイフン・アンダースコア）を指定してください。")

    verify_thumbnail(slug)
    try:
        youtube = build_youtube_client()
        note = apply_thumbnail(youtube, slug, video_id, strict=True)
        url = f"https://studio.youtube.com/video/{video_id}/edit"
        append_summary(f"- [YouTube Studio でサムネイルを確認する]({url})")
        append_summary(f"- {note}")
        print(f"{note} ({url})")
    except RefreshError:
        raise SystemExit("Google の OAuth 認可を更新してください。") from None
    except HttpError as error:
        raise SystemExit(f"YouTube API エラー (HTTP {error.resp.status})") from None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("step", choices=["check", "verify", "upload", "set-thumbnail"])
    parser.add_argument("slug")
    parser.add_argument("--kids", choices=["yes", "no"])
    parser.add_argument("--synthetic", choices=["yes", "no"])
    parser.add_argument("--video-id", dest="video_id")
    args = parser.parse_args()

    if args.step == "set-thumbnail":
        video_metadata(args.slug, require_finished=False)
        set_thumbnail_only(args.slug, args.video_id)
        return

    title, description = video_metadata(args.slug)
    if args.step == "check":
        if (args.kids is None) != (args.synthetic is None):
            parser.error("視聴者設定と合成コンテンツの申告を両方指定してください。")
        folder = Path(args.slug)
        if not (folder / "thumb.html").is_file() and not (folder / "brand" / "thumb.jpg").is_file():
            raise SystemExit(f"{args.slug} に thumb.html または brand/thumb.jpg が必要です。")
        print(f"{args.slug}: {title}")
        return

    path = Path(args.slug) / f"{args.slug}_mijikana_4k.mp4"
    verify_render(path)
    verify_thumbnail(args.slug)
    if args.step == "upload":
        if args.kids is None or args.synthetic is None:
            parser.error("視聴者設定と合成コンテンツの申告を両方指定してください。")
        upload(args.slug, path, title, description, args.kids == "yes", args.synthetic == "yes")


if __name__ == "__main__":
    main()
