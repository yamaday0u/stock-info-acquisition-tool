# j-quants Google Apps Script

日本の株式マスターデータを取得するGoogle Apps Scriptプロジェクト。J-Quants APIを使用して、証券コードから企業情報や業種情報をGoogleシートで利用できるカスタム関数を提供します。

## 概要

- **API**: [J-Quants API](https://api.jquants.com/) - 日本の上場企業の公開データ
- **プラットフォーム**: Google Apps Script (V8 Runtime)
- **用途**: Googleシートでの企業情報・業種情報検索

## 機能

### ユーティリティ関数

- `getApiKey()`: API Keyを取得
- `getEntities()`: 全銘柄情報を取得

## セットアップ

### 前提条件
- Google アカウント
- Node.js と npm のインストール
- [clasp](https://github.com/google/clasp) のインストール

```bash
npm install -g -S @google/clasp
```

### セットアップ手順

1. **リポジトリをクローン**
   ```bash
   git clone <repository-url>
   cd j-quants
   ```

2. **Googleにログイン**
   ```bash
   clasp login
   ```

3. **API Keyを設定**
   ```bash
   clasp open-script
   ```
   ブラウザでGoogle Apps Scriptエディタが開きます。
   
   - 左側のメニューから「プロジェクト設定」をクリック
   - 「スクリプト プロパティを表示」をクリック
   - 新しいプロパティを追加：
     - プロパティ名: `X_API_KEY`
     - 値: J-Quants APIのキー

4. **コードをアップロード**
   ```bash
   clasp push
   ```

## 使い方

### Google Appsスクリプトから直接実行

```bash
clasp open-script
```

ブラウザでエディタが開き、「▶実行」ボタンをクリックして `main()` 関数を実行できます。



## ファイル構成

```
.
├── main.js                # メインのApps Scriptコード
├── appsscript.json       # Apps Scriptプロジェクト設定
├── .clasp.json           # claspの設定ファイル ※Gitの管理対象外
├── .gitignore            # Gitの除外設定
├── README.md             # このファイル
└── CLAUDE.md             # Claude AI用のコンテキスト
```

## トラブルシューティング

### エラー: `Script function not found`

```bash
clasp open-script
```

でGoogle Apps Scriptエディタから直接実行してください。

### エラー: `API Key not found`

Google Apps Scriptプロジェクトの設定で、プロパティ名 `X_API_KEY` にAPI Keyが正しく設定されているか確認してください。

### エラー: `UrlFetchApp error`

- ネットワーク接続を確認
- API Keyの有効性を確認
- J-Quants API のステータスを確認

## 開発

### コード変更時の作業フロー

```bash
# 1. ローカルでコードを編集
# 2. クラウドにアップロード
clasp push

# 3. Googleシートで変更を確認
clasp open-script
```

### ログの確認

```bash
clasp logs
```

## API リファレンス

J-Quants API: https://api.jquants.com/

### 主なエンドポイント
- `/v2/equities/master` - 銘柄マスターデータ
- 認証: Header に `x-api-key` を含める

## 参考リンク

- [Google Apps Script - 公式ドキュメント](https://developers.google.com/apps-script)
- [clasp - GitHub](https://github.com/google/clasp)
- [J-Quants API](https://api.jquants.com/)
