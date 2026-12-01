---
description: "将标签设为固定像素宽度（例如 400px），并作为最大宽度生效，确保在手机等小屏幕的窄栏中不会溢出。"
sidebar_position: 1
---

import Link from '@site/src/components/ItsGot/Link';

# 固定像素值

在单位菜单中选择 `px`，即可将固定宽度设置为像素值。例如，要将标签设置为 400 像素宽：

1. 找到目标产品并点击“Edit”（编辑）按钮
1. 前往“Label Display Settings”（标签显示设置）区域
1. 选择“General”（常规）
1. 在“Width”（宽度）字段中填入所需的宽度，例如 `400`
1. 在单位菜单中选择 `px`：
   <div>
       <img src="/itsgot/images/label-width-unit-pixel-field.jpg" alt="选择标签宽度的像素单位" />
   </div>
1. 点击 <kbd>Update</kbd>（更新）

如果未设置宽度，标签将使用<Link path="/settings/edit#label-display-settings">您的默认设置</Link>。如果未设置默认值，则会使用所选标签格式的默认宽度（竖版格式为 400 像素，横表格式为 750 像素）。

固定宽度会作为最大宽度生效。如果标签所处位置的可用空间小于标签宽度，标签会自动缩小以适应容器。标签宽度绝不会超出其嵌入区域的空间（例如手机上的窄栏）。

如需使用基于容器动态调整的宽度，请[使用百分比宽度](percentage-of-its-parent-html-elements-size.md)。
