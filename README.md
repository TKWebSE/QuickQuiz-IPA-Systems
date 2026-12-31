# QuickQuiz-IPA-Systems | 高度情報技術システム試験（SY）

<img src="mascot/hoshiguga/assets/icon.png" width="88" alt="高度情報技術システム試験（SY） のアプリアイコン">

**1アプリにつき1資格**。Quick Quizの共通雛形から派生した、分野別・苦手問題の反復学習用オフラインクイズです。

## 概要と教材範囲

2026-12-22発表の2027年度新制度（予定）、シラバス案Ver.2.0.3に基づく科目A-2の主要領域から24問。新試験の実施前で実過去問なし、旧制度の公開過去問題への索引を添付。科目A-1・Bおよび全分類の網羅は未対応。正式版確定後に改訂が必要。

初期収録：**24問**（7分野）。区分：original-variant: 24問。公開過去問は再利用条件を確認したものだけ収録し、他は独自類題。公式教材ではなく、全試験範囲の網羅・合格を保証しません。解説・出典を表示します。

**レビュー状況**：初期教材の技術検証版。Claudeによる正解を伏せた独立解答・根拠・問題品質レビューは未完了です。実際の試験の前には主催者の最新情報を確認してください。

| 分野 | 問数 |
| --- | ---: |
| システムの種類・構成 | 4 |
| クラウド | 4 |
| ネットワーク | 4 |
| データベース | 3 |
| システムライフサイクルプロセス | 3 |
| 開発・運用の方法論 | 2 |
| セキュリティ実装技術・評価 | 4 |

## 実際の画面（この資格版の起動確認）

ホームの資格名、ブラウザのタブ、ホーム画面追加用の画像、Android の標準ランチャーアイコンに同じ PNG を使用します。Android は次のビルドで反映されます。

| PCホーム | スマートフォンホーム |
| --- | --- |
| ![高度情報技術システム試験（SY） のPCホーム](docs/screens-current/home-1280.png) | ![高度情報技術システム試験（SY） のスマートフォンホーム](docs/screens-current/home-360.png) |

| スマートフォン問題 | 解説 | 成績 |
| --- | --- | --- |
| ![問題](docs/screens-current/question-360.png) | ![解説](docs/screens-current/feedback-360.png) | ![成績](docs/screens-current/result-360.png) |

## 利用方法

- PC：リポジトリを取得し index.html をブラウザで開く。通信・ログイン不要。
- Android：独立アプリID jp.tkwebse.quickquiz.ipa_systems。既存Quick Quizとは別の端末保存領域。 [ビルド手順](android/README.md)。Android実機・iOS・正式署名配布は未確認。
- 分野別演習、四択、正誤、解説、成績表、苦手問題の再演習。成績は端末保存、共有・同期なし。
- 問題ファイルは quiz.js。改訂時に別問題に同じIDを再利用しない。

## 利用条件・出典



- [制度変更公式発表](https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20261222.html)
- [SYシラバス案Ver2.0.3](https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf)
- [旧制度公開過去問題（令和7年度）](https://www.ipa.go.jp/shiken/mondai-kaiotu/2025r07.html)
- [利用条件](https://www.ipa.go.jp/shiken/faq.html)

## 技術検証

JavaScript構文とオフラインPlaywrightで、PC幅は全収録問題、スマートフォン幅は分野別演習・採点・苦手復習・履歴・表示を確認。README画像はこの資格版の実画面。GitHub Actionsで再実行。元の [Quick Quiz](https://github.com/TKWebSE/quick-quiz) main 27584d71ff22581f94a8795b775be3ddb627035c から独立コピー。親アプリの成績、私的データ、鍵、Git履歴はコピーしていません。旧雛形の参考画像は本資格版の現行画面ではありません。
