---
description: "通过 CSS 字体 URL 和字体族名称为营养成分标签指定独立的网页字体，使其不继承嵌入页面的字体。"
sidebar_position: 6
---

import Link from '@site/src/components/ItsGot/Link';

# 字体

标签可以使用专属字体，而不继承其嵌入页面的字体：

:::info
您可以在<Link path="/settings/edit#label-display-settings">账户设置页面</Link>中为这些选项设置默认值。
:::

1. 找到目标产品并点击“Edit”（编辑）按钮
1. 前往“Label Display Settings”（标签显示设置）区域
1. 选择“General”（常规）
1. 在“Font URL”（字体 URL）字段中填入指向 CSS 字体定义的链接，例如 `https://fonts.googleapis.com/css2?family=Open+Sans`
1. 在“Font family”（字体族）字段中填入字体的族名称，例如 `Open Sans`
   {/* Image temporarily disabled: /itsgot/shopify/images/label-set-font.jpg not available
   <div>
     <img src="/itsgot/shopify/images/label-set-font.jpg" width="700" alt="Setting a Label's Font" />
   </div>
   */}
1. 点击 <kbd>Update</kbd>（更新）

该 URL 必须是可通过 HTML `link` 标签引入的 CSS 字体定义地址，而非字体文件本身的地址。
