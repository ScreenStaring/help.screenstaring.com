---
description: "商品ごとに独自のロケールを持つ複数のラベルを作成し、ラベルテキストや原材料名を翻訳して、Shopifyサイト上で自動言語切り替えを有効にします。"
sidebar_position: 6
---

# 複数言語でのラベル作成

商品には複数のラベルを設定できます。各ラベルには表示言語を含む個別の設定があります。この言語設定はラベルの「ロケール（locale）」と呼ばれ、言語と国の組み合わせで表されます。
たとえば、スペイン向けのスペイン語でラベルを表示する場合、ロケールは `es-ES` になります。メキシコ向けのスペイン語であれば `es-MX` になります。
デフォルトでは、ラベルはそのフォーマットのロケールを継承します。米国の Supplement Facts ラベルの場合、アメリカ英語を表す `en-US` がロケールになります。

## ラベルのロケールの設定 {/* #multi-language-label-locale */}

ラベルを別の言語で表示するための最初のステップは、ロケールを変更することです。

1. アプリ内の「商品（Product）」ページから「ラベル（Labels）」を選択します：

   <img src="/itsgot/images/product-view-labels.png" width="500" alt="商品のラベル一覧" />

2. 対象のラベルの「Edit（編集）」を選択します：

   <img src="/itsgot/images/product-labels-1-label.png" height="150" alt="ラベルの編集" />

3. ラベルの編集ページで「翻訳（Translations）」を選択します。ロケールフィールドが表示されます：

   <img src="/itsgot/images/product-labels-edit-locale.png" width="500" alt="ラベルのロケールフィールド" />

4. 希望のロケールを選択します。希望のロケールが見つからない場合は、[サポートまでお問い合わせ](https://screenstaring.com/#contact)いただければ追加いたします。
5. <kbd>「Update（更新）」</kbd>をクリックして保存します

これで、選択したロケールの言語でラベルが表示されるようになります。
ラベルのデザイン自体はそのまま維持されますが、新しいロケールによって以下の変更が適用されます。

- ラベル上の編集不可テキスト（例：「Per serving」など）が翻訳されます
- システムで定義されている栄養素名が翻訳されます
- ユーザー定義の栄養素や原材料名などは、対応する翻訳が定義されていれば翻訳されます（以下の「原材料名およびその他のブロックテキストの翻訳」を参照してください）

続いて、2つ目のラベルを作成してみましょう。これには別のロケールを設定し、他の言語に翻訳します。

## 原材料名およびその他のブロックテキストの翻訳 {/* #multi-language-label-translations */}

1. アプリ内の「商品（Product）」ページから「ラベル（Labels）」を選択します：

   <img src="/itsgot/images/product-view-labels.png" width="500" alt="商品のラベル一覧" />

2. ラベル一覧ページで「新しいラベル（New Label）」を選択します：

   <img src="/itsgot/images/product-labels-1-label-add-label.png" height="150" alt="新しいラベルを追加" />

3. デフォルトでは、新しいラベルのフォーマットは既存のラベルと同じになります。必要に応じて変更できます。
4. 「翻訳（Translations）」を選択し、ロケールフィールドから希望の値を選択します：

   <img src="/itsgot/images/product-labels-new-label-translations.png" width="500" alt="新しいラベルの翻訳設定" />

5. 原材料名、警告文、脚注などの翻訳を追加できます。これらの値は、選択したロケールでラベルを表示する際に使用されます。元のラベルのテキストには影響しません。
6. <kbd>「Update（更新）」</kbd>をクリックして保存します

これで、それぞれ異なるロケールを持つ2つのラベルが作成されました：

<img src="/itsgot/images/product-labels-locales-translations.png" height="150" alt="異なるロケールを持つラベル一覧" />

## サイトでの翻訳の有効化 {/* #multi-language-shopify-theme-editor */}

[Shopifyテーマエディタ](/docs/itsgot/adding-labels/shopify/theme-editor)を使用している場合は、「翻訳（Translations）」セクションの下にある「有効にする（Enable）」を選択することで翻訳を有効化できます：

<img src="/itsgot/shopify/images/nf-theme-editor-block-added-localize.jpg" width="500" alt="テーマエディタで翻訳を有効化" />

Shopifyテーマエディタを使用していない場合は、埋め込みコードの `script` タグに `data-localize="true"` 属性を追加します。例：

```html
<div data-itsgot-user="1234" data-itsgot-label="9999"></div>
<script src="//itsgot.com/embed.js" data-localize="true" async></script>
```

デフォルトでは、ページの `html` タグにある `lang` 属性と一致する言語のラベルがユーザーに表示されます。ほとんどのサイトではこの方法で動作します。
別の方法を使用する必要がある場合は、[サポートまでお問い合わせ](https://screenstaring.com/#contact)ください。
