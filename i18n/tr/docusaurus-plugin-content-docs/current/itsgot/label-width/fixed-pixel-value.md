---
description: "Bir etiketi telefon ve diğer küçük ekranlardaki dar sütunlardan taşmaması için maksimum genişliğe sahip 400px gibi sabit bir piksel genişliğine ayarlayın."
sidebar_position: 1
---

import Link from '@site/src/components/ItsGot/Link';

# Sabit piksel değeri

Sabit bir genişlik, birim menüsünden `px` seçilerek piksel cinsinden ayarlanır. Örneğin, bir etiketi 400 piksel genişliğinde yapmak için:

1. İstediğiniz ürünü bulun ve "Düzenle" düğmesine tıklayın
1. *Etiket görünüm ayarları* bölümüne gidin
1. "Genel" bölümünü seçin
1. "Genişlik" alanına istediğiniz genişliği girin, ör. `400`
1. Birim menüsünden `px` seçeneğini belirleyin:
   <div>
       <img src="/itsgot/images/label-width-unit-pixel-field.jpg" alt="Etiket Genişliği Piksel Birimini Seçme" />
   </div>
1. <kbd>Güncelle</kbd> düğmesine tıklayın

Herhangi bir genişlik ayarlanmazsa etiket <Link path="/settings/edit#label-display-settings">varsayılan değerinizi</Link> kullanır. Varsayılan bir değer de ayarlanmamışsa
seçili etiket formatının varsayılan genişliği kullanılır. Bu değer dikey formatlar için 400 piksel, tablo formatları için 750 pikseldir.

Sabit genişlik, maksimum genişlik olarak uygulanır. Etiket için ayrılan alan etiketin genişliğinden daha küçükse etiket
bu alana sığacak şekilde küçültülür. Bir etiket hiçbir zaman yerleştirildiği alandan (ör. telefondaki dar bir sütundan) daha geniş olmaz.

Dinamik, kapsayıcı tabanlı bir genişlik kullanmak için [yüzde değeri kullanın](percentage-of-its-parent-html-elements-size.md).
