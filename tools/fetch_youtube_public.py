"""Fetch every currently public video from the authorized YouTube channel."""

import json
from pathlib import Path

from youtube_upload import build_youtube_client


def main():
    youtube = build_youtube_client()
    channel = youtube.channels().list(
        part="contentDetails", mine=True, maxResults=1
    ).execute()["items"][0]
    uploads = channel["contentDetails"]["relatedPlaylists"]["uploads"]

    playlist_items = []
    token = None
    while True:
        response = youtube.playlistItems().list(
            part="contentDetails", playlistId=uploads, maxResults=50,
            pageToken=token,
        ).execute()
        playlist_items.extend(response.get("items", []))
        token = response.get("nextPageToken")
        if not token:
            break

    ids = [item["contentDetails"]["videoId"] for item in playlist_items]
    videos = []
    for start in range(0, len(ids), 50):
        response = youtube.videos().list(
            part="snippet,status", id=",".join(ids[start:start + 50]), maxResults=50
        ).execute()
        for item in response.get("items", []):
            if item["status"].get("privacyStatus") == "public":
                videos.append({
                    "videoId": item["id"],
                    "title": item["snippet"]["title"],
                    "publishedAt": item["snippet"].get("publishedAt"),
                })

    videos.sort(key=lambda item: item.get("publishedAt") or "", reverse=True)
    result = {
        "complete": True,
        "publicVideoCount": len(videos),
        "videos": videos,
    }
    path = Path("youtube-public-snapshot.json")
    path.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n")
    print(f"現在公開中: {len(videos)}本")


if __name__ == "__main__":
    main()
