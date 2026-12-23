# kobetenku-brand-direction

神戸天空 BRAND DIRECTION 2026(2026-12-08 ブランド方針共有会)の外部共有用Webページ。
ビルド不要の静的サイト。リポジトリ直下をそのまま Vercel が配信する。

## 構成
- index.html : 本文(テキストはすべてHTML)
- style.css : スタイル
- script.js : ナビの現在位置表示のみ
- assets/ : 写真・図版・ロゴ・アイコン(WebP/PNG)
- vercel.json : noindex ヘッダ、キャッシュ設定
- robots.txt : 検索エンジン拒否

## 備考
- Webフォント(Noto Sans JP、Shippori Mincho)は Google Fonts から読み込む。
- 本文を直す場合は index.html の該当箇所を編集して push。
