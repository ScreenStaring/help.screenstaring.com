---
description: "栄養成分表示ラベルの幅を固定ピクセル値や親要素に対するパーセンテージで設定したり、デスクトップ・タブレット・モバイル別に異なるラベルを表示したりできます。"
sidebar_position: 1.5
---

import Link from '@site/src/components/ItsGot/Link';

# ラベルの幅の設定

ラベルの幅には以下のいずれかを設定できます。

- 固定ピクセル値
- 親HTML要素のサイズに対するパーセンテージ
- ユーザーのデバイス（タブレットやデスクトップなど）に応じた切り替え

固定幅とパーセンテージ幅は、ラベルの「ラベル表示設定（Label Display Settings）」内の「一般（General）」セクションにある「幅（Width）」フィールドから設定できます。
幅フィールドは、幅の数値とその単位で構成されています：

<div>
    <img src="/itsgot/images/label-width-value-and-unit-field.jpg" width="500" alt="ラベルの幅フィールドの使用方法" />
</div>

単位にはピクセル（`px`）またはパーセンテージ（`%`）のいずれかを指定できます。

デフォルトの幅は、<Link path="/settings/edit#label-display-settings">アカウントの設定ページ</Link>で設定できます。

各オプションの詳細については、以下のページをご覧ください。

- [固定ピクセル値](fixed-pixel-value.md)
- [親HTML要素のサイズに対するパーセンテージ](percentage-of-its-parent-html-elements-size.md)
- [ユーザーのデバイスに応じた切り替え](vary-by-a-users-device.md)
