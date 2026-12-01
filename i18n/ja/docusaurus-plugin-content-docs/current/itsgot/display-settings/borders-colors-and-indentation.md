---
description: "16進数カラーコードや定義済みカラーを使用して、栄養成分表示ラベル全体の文字色・背景色、および個別のテキストブロックや栄養素の色を設定します。"
sidebar_position: 1
---

import Link from '@site/src/components/ItsGot/Link';

# 枠線、色、およびインデント

:::info
これらのデフォルト値は、<Link path="/settings/edit#label-display-settings">アカウントの設定ページ</Link>で設定できます。
:::

## 文字色の設定

ラベルおよびそのテキストの色は、「ラベル表示設定（Label Display Settings）」セクションから設定できます。個別のテキストブロックや栄養素ごとに色を設定することも可能です。

1. 対象の商品を探し、「Edit（編集）」ボタンをクリックします
1. 「ラベル表示設定（Label Display Settings）」セクションに移動します
1. 「一般（General）」を選択します
1. 「文字色（Text color）」フィールドに希望の色の16進数カラーコードを入力します：
   <div>
     <img src="/itsgot/shopify/images/label-set-text-color.jpg" width="700" alt="ラベルの文字色の設定" />
   </div>
1. <kbd>「Update（更新）」</kbd>をクリックします
1. ラベル内のすべてのテキストが選択した色に変更されます

### テキストブロック

1. 商品ページから対象のテキストブロックに移動します
1. ブロックの「Format（書式）」メニューから「Text color（文字色）」を選択します
1. 定義済みの色を選択するか、パレットアイコンを選択して任意の色を指定します：
   <div>
     <img src="/itsgot/shopify/images/label-set-text-block-color1.jpg" width="400" alt="ラベルのテキストブロックの色設定：選択" />
   </div>
1. <kbd>「Update（更新）」</kbd>をクリックします
1. 指定した色はそのテキストブロックにのみ適用され、ラベルのデフォルトの文字色には影響しません：
   <div>
     <img src="/itsgot/shopify/images/label-set-text-block-color2.jpg" width="700" alt="ラベルのテキストブロックの色設定：完了" />
   </div>


### 栄養素

栄養素の色を変更するには、その栄養素の表示設定を使用します：

<img src="/itsgot/images/product-labels-new-display-settings-link.png" width="500" alt="表示設定リンク" />

1. 「表示設定（Display Settings）」ポップアップで「スタイル（Style）」セクションを見つけます
1. 「文字色（Text color）」フィールドに希望の色の16進数カラーコードを入力します
1. <kbd>「Ok」</kbd>をクリックします
1. <kbd>「Update（更新）」</kbd>をクリックします

## 背景色の設定

デフォルトでは、サイトの背景になじむよう背景色は透明になっています。
背景色は「ラベル表示設定（Label Display Settings）」セクションから設定できます。個別のテキストブロックや栄養素ごとに背景色を設定することも可能です。

1. 対象の商品を探し、「Edit（編集）」ボタンをクリックします
1. 「ラベル表示設定（Label Display Settings）」セクションに移動します
1. 「一般（General）」を選択します
1. 「文字色（Text color）」または背景色フィールドに希望の色の16進数カラーコードを入力します
   {/* Image temporarily disabled: /itsgot/shopify/images/label-set-background-color.jpg not available
   <div>
     <img src="/itsgot/shopify/images/label-set-background-color.jpg" width="700" alt="Setting a Label's Background Color" />
   </div>
   */}
1. <kbd>「Update（更新）」</kbd>をクリックします
1. ラベル全体の背景に選択した色が適用されます
