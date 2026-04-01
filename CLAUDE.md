# Claude AI Instructions for j-quants Project

## Project Overview
このプロジェクトは、J-Quants API（日本の株式マスターデータAPI）を使用したGoogle Apps Scriptプロジェクトです。

## Key Details
- **Framework**: Google Apps Script (V8 Runtime)
- **API**: J-Quants API (https://api.jquants.com/)
- **Purpose**: 証券コードから企業情報や業種情報をGoogleシートで取得するカスタム関数
- **Timezone**: Asia/Tokyo

## Main Functions
- `getApiKey()`: PropertiesServiceからAPI Keyを取得
- `getEntities()`: 銘柄情報を全件取得
- `main()`: メイン実行関数

## Development Tools
- **clasp**: Google Apps Scriptのコマンドラインツール
  - `clasp pull` - クラウドからコードを取得
  - `clasp push` - ローカルのコードをクラウドにアップロード
  - `clasp open-script` - ブラウザでGoogle Apps Scriptエディタを開く
  - `clasp run-function` - 関数を実行

## Configuration
- API Keyは PropertiesService で管理（.clasprc.json や環境変数ではない）
- Google Apps Scriptの「プロジェクト設定」から「プロパティを表示」でAPI Keyを設定

## Common Issues
1. `Script function not found` エラーが出た場合：
   - `clasp open-script` でGoogle Apps Scriptエディタを開いて直接実行

2. API Key エラーが出た場合：
   - Google Apps Scriptのプロジェクト設定でAPI Keyを設定してあるか確認

## Node.js Compatibility
現在のコードはApps Script環境依存（PropertiesService, UrlFetchApp）のため、Node.js環境では直接動作しません。Node.js対応が必要な場合は、以下の変更が必要：
- `PropertiesService` → 環境変数 or 設定ファイル
- `UrlFetchApp.fetch()` → `fetch()` or `axios`
