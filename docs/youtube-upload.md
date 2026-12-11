# GitHub ActionsからYouTubeへ

「完成」の動画IDを指定すると、既存のナレーションから4KのMP4と1280×720のカスタムサムネイルを再生成できます。非公開アップロードを選ぶと、同じ実行環境から「みぢかなことば図鑑」のチャンネルに動画とカスタムサムネイルを自動で設定し、実行結果にYouTube Studioへのリンクを表示します。

## 自動アップロード

`VIDEOS.md` で動画が新しく「完成」になると、Actions の「完成した動画を自動で非公開アップロード」が4K動画と最新サムネイル（`<動画ID>/brand/thumb.jpg`）を書き出し、非公開でアップロードしてカスタムサムネイルまで自動で設定します（子ども向け：はい、リアルな改変・合成コンテンツ：いいえ）。公開操作は YouTube Studio で行います。前から「完成」だった動画は対象外なので、下の手動実行を使います。失敗した回も、下の手動実行でやり直せます。

## 仕上げ前の4K検品（ローカルで書き出せない場合）

[仕上げ検品（4K・サムネイル）](https://github.com/nozomitaguchi/iimawashi-zukan/actions/workflows/finish-review.yml) は、音声レビュー合格済み・`仕上げ中` の動画IDを最大2本まで受け付けます。`Run workflow` の `slugs` に空白区切りで指定してください。4K動画、3秒ごとの静止画一覧、サムネイル、タイムラインをそれぞれの `review-<動画ID>` Artifactに残し、YouTubeへは送信しません。

実際の動画と静止画一覧を検品し、チャプター時刻やサムネイルも確かめてから `VIDEOS.md` を `完成` に変更します。実行中または検品未完了なら `仕上げ中` を維持し、重複起動しないでください。

## 使い方（手動実行）

[Actionsの「4K書き出し・YouTube非公開アップロード」](https://github.com/nozomitaguchi/iimawashi-zukan/actions/workflows/youtube-private.yml) の **Run workflow** で、ブランチに `main`、動画IDに [VIDEOS.md](../VIDEOS.md) のIDを指定します。

- **`render-only`**：4K書き出しとサムネイル生成（`thumb.html` → `brand/thumb.jpg`）だけを検証し、Actions の Artifact と Summary に残します。
- **`upload-private`**：その動画がYouTube Studioにまだ無いことを確認し、子ども向け設定と[リアルな改変・合成コンテンツの申告](https://support.google.com/youtube/answer/14328491)を選択して実行します。タイトルと概要欄は `youtube-description.txt` から取得し、動画アップロード後にカスタムサムネイル（`brand/thumb.jpg`）も自動で設定します（公開操作のみStudioで行います）。
- **`set-thumbnail`**：すでにYouTubeにアップロード済みの動画に対して、4K再書き出しをせずに最新の `brand/thumb.jpg` だけを差し替えます。`video_id` に11文字のYouTube動画ID（例: `dQw4w9WgXcQ`）を指定して実行します（クォータ消費は50ユニットのみ・約20秒で完了）。
- 同じIDの再送を防ぐため、送信直前に `youtube-upload/<動画ID>` タグを作ります。作り直した動画を上げ直す場合は「アップロードずみの印を消す（`youtube-unlock.yml`）」でタグを消してから再実行してください。

## 初回だけ行うGoogle連携

1. [Google Cloud](https://console.cloud.google.com/) のプロジェクトで [YouTube Data API v3](https://console.cloud.google.com/apis/library/youtube.googleapis.com) を有効にします。
2. [Google Auth Platform](https://console.cloud.google.com/auth/clients) でOAuthクライアントIDを「デスクトップ アプリ」として作成し、JSONを手元のPCに保存します。外部ユーザー向けの「テスト」状態で試す場合は、チャンネルを管理するGoogleアカウントをテストユーザーに登録します。[この状態の更新用トークンは7日で失効](https://developers.google.com/identity/protocols/oauth2#expiration)します。定常運用時は同意画面の設定を見直して再認可します。
3. GitHub CLIをリポジトリのSecretsを編集できるアカウントでログインし、このリポジトリのチェックアウトから次のコマンドを実行します。ブラウザが開いたら「みぢかなことば図鑑」チャンネルを選択します。スクリプトがチャンネルIDを確認し、認可情報を `YOUTUBE_OAUTH_JSON`、チャンネルIDを `YOUTUBE_CHANNEL_ID` としてActions Secretsに自動登録します。

```sh
python3 -m venv "$HOME/.venvs/mijikana-youtube"
. "$HOME/.venvs/mijikana-youtube/bin/activate"
python -m pip install 'google-api-python-client>=2,<3' 'google-auth-oauthlib>=1,<2'
python tools/authorize_youtube.py "$HOME/Downloads/ダウンロードしたOAuthファイル.json"
```

OAuth JSONと更新用トークンは手元とActions Secretsで管理し、チャットやGitには貼り付けません。連携を解除する場合はActions Secretsから `YOUTUBE_OAUTH_JSON` と `YOUTUBE_CHANNEL_ID` を削除し、Googleアカウントの接続設定からアプリの権限を取り消します。

## 完成した動画を手元のフォルダに集める

アップロードの実行は、4KのMP4とサムネイルを Actions の実行結果に14日間残します。PCで次を実行すると、まだ手元にないものを `~/mijikana-kotoba-zukan-movies` に取りこみます。

```sh
sh tools/sync_movies.sh
```
