import os
from pathlib import Path
import re
import subprocess
import sys

from googleapiclient.errors import HttpError

sys.path.insert(0, str(Path.cwd() / "tools"))
import youtube_upload as uploader


TARGET = "UC6tGkfk1fuN7HjC7iT-BjqA"
HISTORICAL_IDS = (
    "oWB2KodfxhI", "u5C1CQJrZB0", "Gp7IEK3nvxM", "WkZOXBD-foE",
    "douB3EXUpEQ", "jUF93sWCmFI", "WfQJHGcnqUw",
)


def reserve_channel_upload(slug):
    tag = f"youtube-upload-restored/{TARGET}/{slug}"
    subprocess.run(
        ["gh", "api", "--silent", "--method", "POST", f"repos/{uploader.REPOSITORY}/git/refs",
         "-f", f"ref=refs/tags/{tag}", "-f", f"sha={os.environ['GITHUB_SHA']}"],
        check=True,
    )


def upload_inventory(youtube, playlist_id):
    names = {}
    next_page = None
    while True:
        response = youtube.playlistItems().list(
            part="snippet,contentDetails", playlistId=playlist_id, maxResults=50, pageToken=next_page,
        ).execute()
        names.update({item["snippet"]["title"]: item["contentDetails"]["videoId"] for item in response["items"]})
        next_page = response.get("nextPageToken")
        if not next_page:
            return names


def main(slugs):
    if not 1 <= len(slugs) <= 3 or any(not re.fullmatch(r"[a-z]+(?:-[a-z]+)*", slug) for slug in slugs):
        raise SystemExit("Invalid restoration batch")
    if os.environ.get("YOUTUBE_CHANNEL_ID") != TARGET:
        raise SystemExit("Wrong destination channel")

    try:
        youtube = uploader.build_youtube_client()
        channels = youtube.channels().list(part="id,contentDetails", mine=True).execute()["items"]
        channel = channels[0]
        if len(channels) != 1 or channel["id"] != TARGET:
            raise SystemExit("The OAuth connection does not belong to the restored channel")
        uploads = upload_inventory(youtube, channel["contentDetails"]["relatedPlaylists"]["uploads"])
        if not {"Vb3-JbIQ7Bs", "dJJ6vC9E3_4"}.issubset(uploads.values()):
            raise SystemExit("The two previously verified videos are missing from the YouTube API uploads list")
        historical = youtube.videos().list(part="snippet", id=",".join(HISTORICAL_IDS)).execute()["items"]
    except HttpError as error:
        raise SystemExit(f"The YouTube inventory could not be verified (HTTP {error.resp.status})") from None

    for item in historical:
        print(f"Previous video {item['id']}: channel {item['snippet']['channelId']}", flush=True)
    print(f"Target inventory verified. Historical videos visible to this connection: {len(historical)}/7.", flush=True)

    uploader.reserve_upload = reserve_channel_upload
    for slug in slugs:
        title, description = uploader.video_metadata(slug)
        if title in uploads:
            print(f"Already on the target channel: {slug} ({uploads[title]})", flush=True)
            continue
        path = Path(slug) / f"{slug}_mijikana_4k.mp4"
        uploader.verify_render(path)
        uploader.verify_thumbnail(slug)
        print(f"Restoring {slug} to the target channel", flush=True)
        uploader.upload(slug, path, title, description, kids=True, synthetic=False)


if __name__ == "__main__":
    main(sys.argv[1:])
