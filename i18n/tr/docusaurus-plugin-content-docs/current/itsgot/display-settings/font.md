---
description: "Besin değerleri etiketinin yerleştirildiği sayfanın yazı tipini devralmaması için bir CSS yazı tipi URL'si ve yazı tipi ailesi belirleyerek etikete kendi web yazı tipini atayın."
sidebar_position: 6
---

import Link from '@site/src/components/ItsGot/Link';

# Yazı Tipi

Bir etiket, yerleştirildiği sayfanın yazı tipi yerine kendi yazı tipini kullanabilir:

:::info
Bunlar için varsayılan değerleri <Link path="/settings/edit#label-display-settings">hesabınızın ayarlar sayfasından</Link> belirleyebilirsiniz
:::

1. İstediğiniz ürünü bulun ve "Düzenle" düğmesine tıklayın
1. *Etiket görünüm ayarları* bölümüne gidin
1. "Genel" bölümünü seçin
1. "Yazı tipi URL'si" alanına CSS yazı tipi tanımına yönlendiren bağlantıyı girin, ör. `https://fonts.googleapis.com/css2?family=Open+Sans`
1. "Yazı tipi ailesi" alanına yazı tipinin aile adını girin, ör. `Open Sans`
   {/* Image temporarily disabled: /itsgot/shopify/images/label-set-font.jpg not available
   <div>
     <img src="/itsgot/shopify/images/label-set-font.jpg" width="700" alt="Etiketin Yazı Tipini Ayarlama" />
   </div>
   */}
1. <kbd>Güncelle</kbd> düğmesine tıklayın

URL, doğrudan bir yazı tipi dosyası değil, `link` HTML etiketi aracılığıyla eklenecek bir CSS yazı tipi tanımı olmalıdır.
