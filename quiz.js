window.quiz = {
  "id": "ipa-systems",
  "title": "高度情報技術システム試験（SY）",
  "color": "#5f61e7",
  "scope": "2026-12-22発表の2027年度新制度（予定）、シラバス案Ver.2.0.3に基づく科目A-2の主要領域から24問。新試験の実施前で実過去問なし、旧制度の公開過去問題への索引を添付。科目A-1・Bおよび全分類の網羅は未対応。正式版確定後に改訂が必要。",
  "sources": [
    {
      "title": "制度変更公式発表",
      "url": "https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20261222.html"
    },
    {
      "title": "SYシラバス案Ver2.0.3",
      "url": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf"
    },
    {
      "title": "旧制度公開過去問題（令和7年度）",
      "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/2025r07.html"
    },
    {
      "title": "利用条件",
      "url": "https://www.ipa.go.jp/shiken/faq.html"
    }
  ],
  "questions": [
    {
      "id": "ipa-systems-001",
      "subject": "システムの種類・構成",
      "question": "個別サーバの故障時にもサービスを継続する目的で、別サーバへの切替を備える設計は？",
      "choices": [
        "冗長構成",
        "単一障害点の追加",
        "データの無条件削除",
        "テストの廃止"
      ],
      "answer": "冗長構成",
      "explanation": "故障時に代替資源を利用して可用性を高める設計。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=4",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-002",
      "subject": "システムの種類・構成",
      "question": "独立した2装置の稼働率がともに0.99で、一方でも稼働すればサービス可能とする。共通原因故障を無視した稼働率は？",
      "choices": [
        "0.9801",
        "0.99",
        "0.0199",
        "0.9999"
      ],
      "answer": "0.9999",
      "explanation": "両方停止する確率は0.01²。1−0.0001。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=4",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-003",
      "subject": "システムの種類・構成",
      "question": "機器のセンサーデータを遠隔クラウドに送る前に機器近傍で集計する方法の利点として最適なのは？",
      "choices": [
        "常にクラウドが不要になる",
        "機器の異常が絶対に起こらなくなる",
        "通信遅延の影響と送信量を抑えられる可能性がある",
        "データが必ず暗号化される"
      ],
      "answer": "通信遅延の影響と送信量を抑えられる可能性がある",
      "explanation": "エッジ処理により遠隔通信に依存する部分を減らせる。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=4",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-004",
      "subject": "システムの種類・構成",
      "question": "複数の機能を別サービスに分割して独立展開する構成の利点の一つは？",
      "choices": [
        "ネットワーク障害が絶対発生しない",
        "変更対象の機能だけを独立更新しやすい",
        "分散トランザクションが不要になる",
        "運用管理が必ず不要になる"
      ],
      "answer": "変更対象の機能だけを独立更新しやすい",
      "explanation": "独立展開は利点だが、分散システム特有の複雑さも生じる。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=4",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-005",
      "subject": "クラウド",
      "question": "復旧目標時間を示す指標は？",
      "choices": [
        "RPO",
        "RTO",
        "CPU",
        "CRC"
      ],
      "answer": "RTO",
      "explanation": "RTOは停止後にサービスを復旧するまでの目標時間。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=5",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-006",
      "subject": "クラウド",
      "question": "30分以内に復旧し、最大5分分の更新消失まで許容する要件のうち、RPOは？",
      "choices": [
        "5分",
        "30分",
        "35分",
        "25分"
      ],
      "answer": "5分",
      "explanation": "RPOは過去のどこまでデータを戻せるべきかの時間目標。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=5",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-007",
      "subject": "クラウド",
      "question": "インフラ構成を宣言的コードで管理する考え方は？",
      "choices": [
        "DNS",
        "ARP",
        "CRC",
        "IaC"
      ],
      "answer": "IaC",
      "explanation": "Infrastructure as Codeにより構成の再現・レビューが容易になる。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=5",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-008",
      "subject": "クラウド",
      "question": "複数のアベイラビリティゾーンにアプリケーションを分散する主目的は？",
      "choices": [
        "全通信を無料にする",
        "認証を省略する",
        "単一ゾーン障害の影響を軽減する",
        "全データを一台だけに保存する"
      ],
      "answer": "単一ゾーン障害の影響を軽減する",
      "explanation": "ゾーン間で障害影響を分離する設計。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=5",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-009",
      "subject": "ネットワーク",
      "question": "IPv4ネットワーク192.0.2.0/26で通常のホストアドレスとして使える個数は？",
      "choices": [
        "64",
        "63",
        "62",
        "126"
      ],
      "answer": "62",
      "explanation": "ホスト部6ビットで64個。ネットワークとブロードキャストを除く。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=6",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-010",
      "subject": "ネットワーク",
      "question": "TCPの主な性質は？",
      "choices": [
        "パケットを絶対破棄しない物理媒体である",
        "順序制御と再送等により信頼性のあるバイトストリームを提供する",
        "ドメイン名を登録するサービスである",
        "MACアドレスだけを配送に使う"
      ],
      "answer": "順序制御と再送等により信頼性のあるバイトストリームを提供する",
      "explanation": "TCPは配信の確認や再送等を行うトランスポート層プロトコル。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=6",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-011",
      "subject": "ネットワーク",
      "question": "端末がホスト名からIPアドレスを調べる仕組みとして最適なのは？",
      "choices": [
        "DNS",
        "DHCP",
        "SMTP",
        "SSH"
      ],
      "answer": "DNS",
      "explanation": "DNSは名前に対応するリソースレコードを照会する。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=6",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-012",
      "subject": "ネットワーク",
      "question": "複数のLANを論理的に分離するためのIEEE 802.1Qの技術は？",
      "choices": [
        "公開鍵署名",
        "音声圧縮",
        "データベース正規化",
        "VLANタグ付け"
      ],
      "answer": "VLANタグ付け",
      "explanation": "802.1QはVLAN関連のタギング等を規定。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=6",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-013",
      "subject": "データベース",
      "question": "口座振替で引落しだけ成功し入金が失敗した場合に、両方の処理を取り消せるよう扱うACID特性は？",
      "choices": [
        "可用性",
        "圧縮率",
        "透過性",
        "原子性"
      ],
      "answer": "原子性",
      "explanation": "原子性はトランザクションを全て実行するか全て取り消す特性。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=7",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-014",
      "subject": "データベース",
      "question": "表の非キー属性が別の非キー属性を介してキーに依存している場合、その推移的従属をなくす正規化は？",
      "choices": [
        "第1正規形のみ",
        "非正規形",
        "第3正規形",
        "必ず第5正規形のみ"
      ],
      "answer": "第3正規形",
      "explanation": "第3正規形で推移的関数従属を整理する。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=7",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-015",
      "subject": "データベース",
      "question": "大量の行から特定キーを検索する際、索引を追加する一般的なトレードオフは？",
      "choices": [
        "全更新が必ず高速化する",
        "検索を高速化できる一方、更新・保存領域の負担が増え得る",
        "全検索が遅くなる",
        "索引は一切記憶領域を使わない"
      ],
      "answer": "検索を高速化できる一方、更新・保存領域の負担が増え得る",
      "explanation": "索引維持には更新コストと記憶領域が必要。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=7",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-016",
      "subject": "システムライフサイクルプロセス",
      "question": "利用者が同時1000人のとき95%の応答を1秒以内とする要件は？",
      "choices": [
        "非機能要件（性能）",
        "画面に表示する文字そのもの",
        "関数名の命名規則だけ",
        "物理法則"
      ],
      "answer": "非機能要件（性能）",
      "explanation": "数値で性能の目標を示す非機能要件。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=10",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-017",
      "subject": "システムライフサイクルプロセス",
      "question": "要件変更時、関連設計とテストケースを辿れるように整備するものは？",
      "choices": [
        "トレーサビリティ",
        "キャッシュ",
        "通信のチェックサム",
        "ロゴ画像"
      ],
      "answer": "トレーサビリティ",
      "explanation": "要件から実装、検証への対応関係は変更影響の分析に役立つ。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=10",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-018",
      "subject": "システムライフサイクルプロセス",
      "question": "旧システムから新システムへのデータ移行後、金額や件数の整合性を確認する活動は？",
      "choices": [
        "容量の無条件縮小",
        "ネットワークの暗号化だけ",
        "操作説明の廃止",
        "移行結果の検証"
      ],
      "answer": "移行結果の検証",
      "explanation": "データ移行では欠落・重複・変換誤り等の検証が重要。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=11",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-019",
      "subject": "開発・運用の方法論",
      "question": "本番トラフィックの少数割合を新バージョンに振り向け、結果を見て徐々に拡大する展開方式は？",
      "choices": [
        "全量一括切替のみ",
        "単体試験の省略",
        "カナリアリリース",
        "手動バックアップのみ"
      ],
      "answer": "カナリアリリース",
      "explanation": "段階的展開は影響範囲を小さくし問題を早期検出する。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=13",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-020",
      "subject": "開発・運用の方法論",
      "question": "サービス利用者にとっての成功率や応答時間の具体的な許容目標は？",
      "choices": [
        "SQL",
        "SLO",
        "RAM",
        "URL"
      ],
      "answer": "SLO",
      "explanation": "サービスレベル目標は観測する指標に対する目標値。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=13",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-021",
      "subject": "セキュリティ実装技術・評価",
      "question": "外部ユーザーの認可を画面表示だけでなくAPI側でも判定する理由は？",
      "choices": [
        "暗号化通信を廃止するため",
        "UIを経由しない要求にも適切なアクセス制御を適用するため",
        "IPアドレスを常に固定するため",
        "ログを全て消すため"
      ],
      "answer": "UIを経由しない要求にも適切なアクセス制御を適用するため",
      "explanation": "信頼境界を越える要求はサーバ側で認証・認可を検証する。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=16",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-022",
      "subject": "セキュリティ実装技術・評価",
      "question": "HTTPSで通常TLSが担う性質として適切なのは？",
      "choices": [
        "通信の機密性・完全性と相手の認証（設定に依存）",
        "サービスの無停止を常に保証する",
        "パスワードの安全性を常に保証する",
        "HTMLを圧縮することが唯一の目的"
      ],
      "answer": "通信の機密性・完全性と相手の認証（設定に依存）",
      "explanation": "TLSは通信経路を保護するがアプリ固有の安全性まで保証しない。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=16",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-023",
      "subject": "セキュリティ実装技術・評価",
      "question": "役割ごとに操作許可を定義し、利用者に役割を割り当てる制御方式は？",
      "choices": [
        "CRC",
        "RPO",
        "DHCP",
        "RBAC"
      ],
      "answer": "RBAC",
      "explanation": "Role-Based Access Controlは役割ベースの認可。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=16",
      "kind": "original-variant"
    },
    {
      "id": "ipa-systems-024",
      "subject": "セキュリティ実装技術・評価",
      "question": "メール送信ドメインのSPF/DKIM評価結果とドメイン整合性等に基づくポリシーを提示する仕組みは？",
      "choices": [
        "ARP",
        "NTP",
        "DMARC",
        "SNMP"
      ],
      "answer": "DMARC",
      "explanation": "DMARCはドメインなりすまし対策の一つ。迷惑メールや詐欺の完全防止ではない。",
      "source": "https://www.ipa.go.jp/shiken/syllabus/dbu78f00000060fo-att/syllabus_sy_ver2_0_3.pdf#page=16",
      "kind": "original-variant"
    }
  ]
};
