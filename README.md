# 広島お好み焼きガイド

> 広島の本格お好み焼きを愛するすべての人に、最高の店舗情報をお届けするWebアプリケーション

![Project Status](https://img.shields.io/badge/Status-Production%20Ready-green)
![Next.js](https://img.shields.io/badge/Next.js-15.4.5-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3+-38B2AC)
![Progress](https://img.shields.io/badge/Progress-100%25-brightgreen)

## ✨ 主な機能

- 🏪 **店舗詳細表示**: 8店舗の詳細情報を提供
- 🗺️ **エリア別検索**: 広島市内7エリアでの店舗検索  
- 🔍 **高度なフィルタリング**: 8カテゴリー・25+項目での詳細絞り込み
- 📱 **レスポンシブデザイン**: モバイル・タブレット・デスクトップ対応
- ⏰ **リアルタイム営業状況**: 現在の営業時間を動的表示
- 🏷️ **インタラクティブタグ**: クリック可能な特徴フィルター
- 📊 **動的統計表示**: 店舗数・エリア数・閲覧数・評価の自動計算
- 🎛️ **常時表示フィルター**: 展開不要の直感的UI

## 🚀 クイックスタート

### 前提条件
- Node.js 18.0.0 以上
- npm または yarn

### インストール・起動

```bash
# リポジトリのクローン
git clone https://github.com/[ユーザー名]/hiroshima-okonomiyaki-guide.git
cd hiroshima-okonomiyaki-guide

# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてアプリケーションを確認してください。

## 🎛️ フィルタリング機能

### 8つのカテゴリー別フィルター
1. **🏪 店舗の特色** - 老舗、有名店、地元密着、アットホーム、こだわりの味
2. **🍯 ソース** - カープソース、おたふくソース、その他ソース
3. **🍜 麺** - パリパリ麺、もちもち麺、うどんあり  
4. **🪑 席・設備** - テーブル席、カウンター席、個室、駐車場
5. **🕐 営業・サービス** - 深夜営業、観光客歓迎、英語メニュー、テイクアウト可
6. **🚭 喫煙環境** - 禁煙、分煙
7. **💳 決済方法** - クレジットカード、QRコード、電子マネー、現金のみ
8. **⭐ その他** - ボリューム満点、アクセス良好、牡蠣料理、宮島観光、夜の街

## 🛠️ 技術スタック

- **[Next.js 15.4.5](https://nextjs.org/)** - React フレームワーク（App Router使用）
- **[TypeScript](https://www.typescriptlang.org/)** - 型安全な開発
- **[TailwindCSS](https://tailwindcss.com/)** - ユーティリティファーストCSS
- **[shadcn/ui](https://ui.shadcn.com/)** - モダンUIコンポーネント
- **[Lucide React](https://lucide.dev/)** - アイコンライブラリ
- **[Turbopack](https://turbo.build/pack)** - 高速ビルドツール

## 🏪 収録店舗

### 本通・八丁堀エリア
- **みっちゃん総本店 八丁堀本店** - 広島風お好み焼きの元祖
- **風月** - 関西と広島の味を融合した新スタイル

### お好み村エリア
- **お好み村 ひろしま村** - お好み村の代表的店舗

### その他のエリア
- **長田屋** (紙屋町) - 地元愛され続ける隠れた名店
- **麗ちゃん** (薬研堀・流川) - 深夜営業の人気店
- **さくら** (広島駅周辺) - アクセス抜群、ボリューム満点
- **弁慶** (宮島口) - 牡蠣入りお好み焼きが名物
- **だるま** (袋町・中町) - シンプルで深い味わいが自慢

## 📋 利用可能なコマンド

```bash
# 開発サーバー起動
npm run dev

# プロダクションビルド
npm run build

# プロダクションサーバー起動
npm run start

# コードリンティング
npm run lint

# TypeScript型チェック
npm run type-check
```

## 📁 プロジェクト構造

```
hiroshima-okonomiyaki-guide/
├── src/
│   ├── app/                    # Next.js App Router
│   ├── components/            # 再利用可能コンポーネント
│   ├── data/                 # データファイル
│   ├── lib/                  # ユーティリティ関数
│   └── types/                # TypeScript型定義
├── docs/                    # プロジェクト文書
└── public/                   # 静的ファイル
```

## 🤝 コントリビューション

プロジェクトへの貢献を歓迎します！

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 ライセンス

このプロジェクトは [MIT License](LICENSE) の下で公開されています。

## 📞 サポート・お問い合わせ

- **Issues**: GitHub Issues をご利用ください
- **ドキュメント**: `/docs` フォルダ内の詳細文書

---

**🎉 Made with ❤️ for Hiroshima Okonomiyaki lovers 🎉**