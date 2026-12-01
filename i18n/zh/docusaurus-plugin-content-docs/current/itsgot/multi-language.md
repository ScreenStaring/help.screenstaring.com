---
description: "为每个产品创建具有独立语言区域的多个标签，翻译标签文本与配料，并在您的 Shopify 网站上启用自动语言切换。"
sidebar_position: 6
---

# 创建多语言标签


每个产品都可以拥有多个标签。每个标签都有各自独立的设置，包括其显示的语言。该设置即为标签的语言区域（Locale），由语言代码与国家/地区代码组合而成。
例如，使用西班牙地区的西班牙语展示标签时，语言区域为 `es-ES`；使用墨西哥地区的西班牙语时，语言区域为 `es-MX`。
默认情况下，标签会继承其所属格式的语言区域。例如，美国膳食补充剂成分标签（US Supplement Facts）默认的语言区域为美式英语 `en-US`。

## 设置标签的语言区域 {/* #multi-language-label-locale */}

以其他语言展示标签的第一步是更改其语言区域。

1. 在应用的*产品*页面中选择 *Labels*（标签）：

   <img src="/itsgot/images/product-view-labels.png" width="500" alt="产品标签" />

2. 为目标标签选择 *Edit*（编辑）：

   <img src="/itsgot/images/product-labels-1-label.png" height="150" alt="编辑标签" />

3. 在标签编辑页面中选择 *Translations*（翻译），界面将显示语言区域（Locale）字段：

   <img src="/itsgot/images/product-labels-edit-locale.png" width="500" alt="标签语言区域字段" />

4. 选择所需的语言区域。如果没有看到您需要的语言区域，请[联系支持团队](https://screenstaring.com/#contact)，我们将为您添加。
5. 点击 <kbd>Update</kbd>（更新）进行保存

现在，您的标签将以所选语言区域的语言进行展示。
标签的外观设计保持不变，但新的语言区域会带来以下变化：

- 标签上的固定不可编辑文本（例如 *Per serving*）会自动切换为对应语言
- 系统预定义的营养素名称会被自动翻译
- 如果已为自定义营养素、配料等定义了翻译内容，它们也会以翻译后的文本显示（请参阅下文“翻译配料及其他分块文本”）

接下来，我们来创建第 2 个标签，为其设置不同的语言区域并翻译为另一种语言。

## 翻译配料及其他分块文本 {/* #multi-language-label-translations */}

1. 在应用的*产品*页面中选择 *Labels*（标签）：

   <img src="/itsgot/images/product-view-labels.png" width="500" alt="产品标签" />

2. 在标签列表页面中选择 *New Label*（新建标签）：

   <img src="/itsgot/images/product-labels-1-label-add-label.png" height="150" alt="添加新标签" />

3. 默认情况下，新标签的格式与现有标签一致。您可以根据需要更改格式。
4. 选择 *Translations*（翻译），并在语言区域字段中选择所需的值：

   <img src="/itsgot/images/product-labels-new-label-translations.png" width="500" alt="新标签翻译设置" />

5. 您可以为配料、警示信息、脚注等内容添加译文。当以所选语言区域展示标签时，系统将使用这些译文，且不会影响原始标签上的文本。
6. 点击 <kbd>Update</kbd>（更新）进行保存

现在您便拥有了 2 个标签，各自具有独立的语言区域：

<img src="/itsgot/images/product-labels-locales-translations.png" height="150" alt="具有不同语言区域的标签" />

## 在网站上启用翻译 {/* #multi-language-shopify-theme-editor */}

如果您使用的是 [Shopify 模版编辑器](/docs/itsgot/adding-labels/shopify/theme-editor)，可以在 *Translations*（翻译）区域下选择 *Enable*（启用）来开启多语言切换功能：

<img src="/itsgot/shopify/images/nf-theme-editor-block-added-localize.jpg" width="500" alt="在模版编辑器中启用翻译" />

如果您未使用 Shopify 模版编辑器，可以在嵌入代码的 `script` 标签中添加 `data-localize="true"` 属性。例如：

```html
<div data-itsgot-user="1234" data-itsgot-label="9999"></div>
<script src="//itsgot.com/embed.js" data-localize="true" async></script>
```

默认情况下，访客将看到与页面 `html` 标签上 `lang` 属性相匹配的语言版本。此方式适用于大多数网站。
如果您需要使用其他识别方式，请[联系支持团队](https://screenstaring.com/#contact)。
