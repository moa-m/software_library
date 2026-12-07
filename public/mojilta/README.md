# Mojilta 日本語・英語LP

`index.html` が `/mojilta/` の日本語LP、`en.html` が `/mojilta/en.html` の英語LPです。ヘッダーのFAQ右側から切り替えられ、移動中のセクションも引き継ぎます。ビルド不要のHTML・CSS・JavaScriptで実装しています。LP本体は外部フォント・ライブラリ・アクセス解析を読み込みません。アプリ専用ポリシー・規約ページは他アプリと同じ共通スタイルを使います。

2026-11-04にアプリの開発プロジェクトから移動した制作ブリーフ・画像・サンプル文書。

- [LP制作ブリーフ](LP_BRIEF.md)：仕様・訴求・ユースケース・掲載文案・全画像の使用用途。
- [画像ギャラリー](screenshots/index.html)：Android / iOS各23枚、計46枚の原寸PNG。
- [撮影条件・画像一覧](screenshots/README.md)
- [サンプル文書と利用説明](screenshots/samples/README.md)
- [仕様・字体ライセンスの参照資料](reference/README.md)

`branding/` には使用する提供アイコンの原本・不透明マスター・ホーム用モノクロ素材を同梱。アプリで使用する原本は移動元にも保持する。

制作ブリーフ・提供アイコン・原寸PNG・ギャラリー・参照資料・サンプル文書は保持しています。ストア操作・デプロイ・コミット・pushは行っていません。

## ローカルでの確認

1. `public/`（このディレクトリの1階層上）で `python3 -m http.server 8000 --bind 127.0.0.1` を実行。
2. ブラウザで `http://127.0.0.1:8000/mojilta/` を開く。
3. 英語版は `http://127.0.0.1:8000/mojilta/en.html`。
4. 画像ギャラリーは `http://127.0.0.1:8000/mojilta/screenshots/`。

## 料金・購入方針（2026-11-08反映）

Mojiltaプロジェクトの「買い切り価格を検討する」チャットと、アプリ側の `docs/14_PURCHASE_SETUP.md`、製品要件、アプリ内の規約・プライバシー説明を確認しました。

- 無料ダウンロード後、サンプルのTXT・Markdown閲覧と表示設定を試せます。自分のファイルを開くには日本向け480円の買い切り購入が必要です。月額料金・自動更新はありません。最終価格は購入時のストア表示に従います。
- Mojiltaの会員登録は不要です。購入の復元には購入時と同じストアのアカウントを使います。
- 購入確認・復元にはRevenueCatとストアを使用します。本文・ファイル名・閲覧履歴はRevenueCatへ送りません。購入・初回の購入確認・復元には通信が必要で、オフライン閲覧は購入済み利用権の端末保存が前提です。
- この反映時点では一般配信前だったため、公開準備中の案内とページ内CTAを使用していました。現行のストアリンクは下記の公開反映を参照してください。

`LP_BRIEF.md` と `reference/` は制作素材を移動した時点の写しとして保持しています。課金・通信の条件は、古い「課金なし」という記載ではなく、上記の最新方針とアプリ側の現行仕様を優先します。購入・復元・オフライン再起動の実取引検証はアプリ側の課題であり、今回のLP確認結果には含めません。

## 実装ファイルと画像

- `index.html`：日本語本文、実画面、料金・無料範囲・購入復元の案内、FAQ、Mojilta専用のポリシー・規約リンク。
- `privacy-policy.html` / `terms-of-service.html`：Mojilta専用文書。端末内のファイル参照・履歴・設定、コピー、外部サービス、履歴削除の範囲などを現行仕様に合わせて記載。運営者と問い合わせ先は既存の共通表記（Moa Lab / info@moa-lab.com）を使用。
- `en.html`：本文・FAQ・操作ラベル・メタ情報を英訳。英語UIと英語サンプル本文の実画面8枚を使用し、英語のポリシー・規約・商取引表記へリンク。
- `style.css`：製品のダーク配色、レスポンシブ配置、フォーカス、動きを減らす設定、remによる文字サイズ。
- `script.js`：639px以下で文字サイズ・Markdownの画像を切り替える処理。640px以上では2枚を併記。JavaScriptなしでも全画像とFAQを読める構成。
- `images/`：提供素材から生成した掲載用画像17枚。スクリーンショットは360px・720px幅のJPEG（品質93）、アイコンは192pxのPNG。原寸画像の本文・UI・時計の差し替え、切り抜き、合成はしていません。

掲載画面はAndroid・iOSを4枚ずつ使用。冒頭・表示設定・Markdownの比較はAndroid、文字サイズの比較・範囲選択・履歴はiOSです。比較の2枚は同じOSで揃え、各画像にOSを明示しています。

| 掲載用画像名（幅の接尾辞を除く） | 原本 | 用途 |
|---|---|---|
| `android-txt` | `screenshots/android/05_txt_dark.png` | 冒頭 |
| `txt` | `screenshots/ios/01-txt-dark.png` | 18sp表示例 |
| `txt-large` | `screenshots/ios/21-txt-large.png` | 24sp表示例 |
| `selection` | `screenshots/ios/03-txt-selection.png` | 複数段落の範囲選択 |
| `settings` | `screenshots/android/11_settings_reading.png` | 字体・行間・余白とサンプル |
| `android-markdown` | `screenshots/android/02_markdown_dark.png` | 整形表示 |
| `android-markdown-source` | `screenshots/android/03_markdown_source.png` | 閲覧専用原文 |
| `history` | `screenshots/ios/07-home-history.png` | 履歴・再開 |
| `app-icon.png` | `branding/app_icon_cream_book_master.png` | ヘッダー・フッター前・favicon |

画像を再生成する場合は原本を入力にし、例として `sips --resampleWidth 720 -s format jpeg -s formatOptions 93 screenshots/ios/01-txt-dark.png --out images/txt-720.jpg` を使用できます。

## 検証記録（2026-11-04）

- Codex内ブラウザで360pxと1440pxの実表示、390・430・640・768・1024pxのレイアウトを確認。横はみ出しなし。360pxで見つかったグリッドの最小幅によるはみ出しは修正済み。
- 18sp / 24spとMarkdown整形 / 原文の切り替え、640px境界の並列表示、CTAのページ内移動、FAQの開閉、キーボード操作とフォーカスを確認。
- 一時検証ページでルート文字サイズを200%（本文32px相当）にし、360px幅で文字切れ・横はみ出しがないことを確認。ブラウザUIのズームや実機OSの文字拡大設定は未確認。一時ページは納品ファイルに含めません。
- 掲載画像の読み込み、画像・CSS・JS・フッターを含むローカル参照20件の存在、ページ内リンクとID、alt・画像寸法指定、JavaScript構文を確認。ブラウザのコンソールエラー・警告なし。
- 本文／背景15.34:1、補助文字／補助面7.56:1、CTA文字／アクセント12.74:1のコントラストを確認。動きを減らす設定はCSSで対応。実機の支援技術・複数ブラウザでの確認は未実施。
- 原寸PNG46枚は `screenshots/manifest.json` のSHA-256と一致。サンプル文書2件も既存のSHA-256と一致。
- 既存の自動テスト・ビルドはないため、新しいフレームワークやテスト依存は追加していません。
- 専用ポリシー・規約の追加後、両ページを360px・1280px幅で実表示確認。LPフッターからの移動、文書間の相互リンク、紹介ページへの戻り、目次移動、全ローカル参照とIDを確認。横はみ出し・コンソールエラー・警告なし。共通CSSは変更していません。
- Android画像の掲載後、360px・1440px幅で実表示とOS表記を確認。冒頭・MarkdownのAndroid画像が読み込まれ、モバイルの整形／原文切り替えがキーボードでも動作することを確認。Android・iOSは各4画面、横はみ出し・コンソールエラー・警告なし。

## 有料化反映後の検証（2026-11-08）

- 360・390・430・800・1440px幅で冒頭・料金欄・FAQを確認。横はみ出しなし。主CTAは既存の48px高を維持しています。
- 冒頭とナビゲーションから料金欄へ移動でき、購入前の試用・復元のFAQをキーボードでも開けることを確認しました。
- 更新したプライバシーポリシーと利用規約を360px幅で確認。RevenueCatの開示と料金・復元の説明、改定日、目次移動、LPへの戻りを確認。コンソールエラー・警告なし。
- 3ページのローカル参照・アンカー・ID・h1、JavaScript構文、差分の空白を確認。原寸PNG46枚も既存のSHA-256と一致しました。
- ブラウザに古いCSSが残るケースに対応し、LPのスタイル参照に更新用のクエリを付けています。購入設定やストア公開操作は行っていません。

## 英語対応（2026-11-08）

- 日本語と英語は静的HTMLとして個別に配信します。言語の自動判定や保存はせず、ヘッダーで選択できます。JavaScript無効時も言語リンクは使えます。
- 英語画像の原寸PNG8枚と翻訳サンプル2件は `screenshots/en/`、掲載用JPEG16枚は `images/en/` に分離。日本語の原寸PNG46枚と掲載画像は保持しています。
- 撮影条件・購入状態を制御した分離ビルドの説明は [英語画面の撮影記録](screenshots/en/README.md)、寸法とSHA-256は [英語素材一覧](screenshots/en/manifest.json) を参照してください。
- 価格は日本向け480円のまま英訳し、他地域の価格やストア公開状況は追加していません。

## 英語対応の検証（2026-11-08）

- 英語版を360・390・430・800・1440px、日本語版を360・800・1440pxでブラウザ確認。横はみ出しなし。FAQ右側の言語リンクは44px以上のタップ領域を維持しています。
- 言語切り替えの往復とセクションの引き継ぎ、主CTA、18sp / 24sp、Markdown整形 / 原文、FAQ開閉を確認。比較ボタンとFAQはキーボードでも操作でき、フォーカスが見えます。
- 英語の全スクリーンショット8枚がブラウザで読み込まれることを確認。両LPの各10画像・48参照、ページ内アンカー、IDの重複、h1、画像のalt・寸法を検証。JavaScript構文・Git差分の空白チェックを通過し、ブラウザの警告・エラーはありません。
- 一時検証ページで英語のルート文字サイズを200%（32px）にし、360px幅で横はみ出し・文字切れがないことを確認。一時ページは削除済みです。ブラウザUIのズームや物理端末の文字拡大設定は未確認です。
- 日本語の原寸PNG46枚と元のサンプル2件は既存SHA-256と一致。英語文書2件も、閲覧後のAndroid・iOS内のファイルと元のハッシュが一致しました。

## 英語版の法務文書（2026-11-11）

- [Mojilta Privacy Policy](privacy-policy-en.html) と [Mojilta Terms of Service](terms-of-service-en.html) は、Mojilta専用の日本語文書の英訳です。
- [Commercial Disclosures](../commercial-transactions-en.html) は、Moa Lab全体の特定商取引法に基づく表記の英訳です。サブスクリプションの記述は対象となる製品に適用され、Mojiltaの購入条件は専用の利用規約に記載しています。
- 英語LPのフッターとプライバシーFAQから英語版へ移動でき、各文書から日本語版に切り替えられます。元文書の日付・条件は変更していません。サイト全体のプライバシーポリシー・利用規約は日本語です。
- 360px・1280px幅のブラウザで3文書の表示、英語LPからの遷移、日英の切り替えと目次リンクを確認しました。

## Android版の公開反映（2026-11-15）

- [Google PlayのMojilta公開ページ](https://play.google.com/store/apps/details?id=com.mojilta.mojilta)を確認し、日英LPの冒頭と末尾にストアへのリンクを追加しました。
- トップページのMojiltaを配信中のアプリ一覧へ移動し、既存のGoogle Playバッジと紹介ページへのリンクを掲載しました。

## iPhone版の公開反映

- [日本のApp Store掲載ページ](https://apps.apple.com/jp/app/mojilta/id6829985509)を確認し、トップページにApp Storeバッジ、日英LPの冒頭と末尾にApp Storeへのリンクを追加しました。
- 日英LPの料金欄にiPhone版の動作要件（iOS 15.0以降）を掲載しました。

## 今後確認する情報

LP_BRIEF.md第10節を正本とし、以下を確認して公開情報に反映してください。

- Android配布版の最低対応OS・対応端末、および配布版の購入画面と日本向け480円の表記の一致。
- Mojiltaアプリの運営者・問い合わせ先について、専用文書に使用した既存の共通表記が配布版の運用と一致すること。
- LPの公開URL。未確定のためcanonical・OGP絶対URLは設定していません。
- 配布版と撮影済み画面の差分。

フッターからMojilta専用のプライバシーポリシー・利用規約へリンクしています。各文書の「適用範囲」からWebサイト用の文書にも進めます。アプリの仕様はLP_BRIEF.mdとreference/の製品要件・ファイルアクセス仕様、共通の運営表記と基本条項は他アプリの専用文書を参照しています。

法的な基本事項の照合先：[個人情報保護委員会のガイドラインQ&A](https://www.ppc.go.jp/personalinfo/faq/APPI_QA/)、[消費者庁の消費者契約法逐条解説](https://www.caa.go.jp/policies/policy/consumer_system/consumer_contract_act/annotations)。購入情報については[RevenueCatのプライバシーポリシー](https://www.revenuecat.com/privacy)と[Apple App Privacyの説明](https://www.revenuecat.com/docs/platform-resources/apple-platform-resources/apple-app-privacy)も照合。価格は指定チャットと購入設定資料に基づき、ストア公開状況・最低対応OSは推測して記載していません。
