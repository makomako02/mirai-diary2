# 未来日記 - Vercelデプロイ手順

## 手順

### 1. GitHubアカウントを作る（すでにある場合はスキップ）
https://github.com にアクセスしてアカウント作成

### 2. 新しいリポジトリを作る
- GitHubにログイン
- 右上の「+」→「New repository」
- Repository name: `mirai-diary`
- 「Create repository」をクリック

### 3. このフォルダのファイルをアップロード
- 作ったリポジトリのページで「uploading an existing file」をクリック
- このZIPを解凍したフォルダの中身を全部ドラッグ＆ドロップ
- 「Commit changes」をクリック

### 4. Vercelにデプロイ
- https://vercel.com にアクセス
- 「Sign up」→「Continue with GitHub」でGitHubアカウントと連携
- 「Add New Project」→ `mirai-diary` を選択
- 何も変えずに「Deploy」をクリック
- 数分でURLが発行される！

### 5. iPhoneのホーム画面に追加
- 発行されたURLをiPhoneのSafariで開く
- 下の共有ボタン（□↑）をタップ
- 「ホーム画面に追加」→「追加」
- ホーム画面に「未来日記」アイコンが追加される🎉
