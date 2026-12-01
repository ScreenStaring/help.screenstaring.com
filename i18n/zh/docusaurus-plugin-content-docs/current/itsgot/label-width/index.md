---
description: "将营养成分标签宽度设为固定像素值或父元素的百分比，或者为桌面端、平板电脑和移动端展示不同的标签。"
sidebar_position: 1.5
---

import Link from '@site/src/components/ItsGot/Link';

# 设置标签宽度

标签的宽度可以设置为：

- 固定像素值
- 父 HTML 元素尺寸的百分比
- 随用户设备变化（例如区分平板电脑与桌面端）

固定宽度和百分比宽度均可通过标签的“Width”（宽度）字段进行设置，该字段位于“标签显示设置”（Label Display Settings）的“常规”（General）区域中。
宽度字段由宽度数值及其单位组成：

<div>
    <img src="/itsgot/images/label-width-value-and-unit-field.jpg" width="500" alt="使用标签宽度字段" />
</div>

单位可以选择像素（`px`）或百分比（`%`）。

您可以在<Link path="/settings/edit#label-display-settings">账户设置页面</Link>配置默认宽度。

各选项的详细说明请参阅以下页面：

- [固定像素值](fixed-pixel-value.md)
- [父 HTML 元素尺寸的百分比](percentage-of-its-parent-html-elements-size.md)
- [随用户设备变化](vary-by-a-users-device.md)
