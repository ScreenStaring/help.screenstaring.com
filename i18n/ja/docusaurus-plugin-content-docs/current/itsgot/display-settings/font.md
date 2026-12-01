---
description: "CSSフォントURLとフォントファミリーを指定して栄養成分表示ラベルに独自のWebフォントを設定し、埋め込み先ページのフォントを継承しないようにします。"
sidebar_position: 6
---

import Link from '@site/src/components/ItsGot/Link';

# フォント

ラベルには、埋め込み先ページのフォントではなく、独自のフォントを使用させることができます。

:::info
これらのデフォルト値は、<Link path="/settings/edit#label-display-settings">アカウントの設定ページ</Link>で設定できます。
:::

1. 対象の商品を探し、「Edit（編集）」ボタンをクリックします
1. 「ラベル表示設定（Label Display Settings）」セクションに移動します
1. 「一般（General）」を選択します
1. 「フォントURL（Font URL）」フィールドに、CSSフォント定義へのリンク（例：`https://fonts.googleapis.com/css2?family=Open+Sans`）を入力します
1. 「フォントファミリー（Font family）」フィールドに、フォントのファミリー名（例：`Open Sans`）を入力します
   {/* Image temporarily disabled: /itsgot/shopify/images/label-set-font.jpg not available
   <div>
     <img src="/itsgot/shopify/images/label-set-font.jpg" width="700" alt="Setting a Label's Font" />
   </div>
   */}
1. <kbd>「Update（更新）」</kbd>をクリックします

URLにはフォントファイル自体ではなく、HTMLの `link` タグで読み込めるCSSフォント定義を指定する必要があります。
