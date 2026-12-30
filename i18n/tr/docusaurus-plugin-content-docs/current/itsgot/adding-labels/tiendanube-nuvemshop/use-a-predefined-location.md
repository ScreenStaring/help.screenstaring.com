---
description: "Bir Tiendanube/Nuvemshop mağazasına besin değeri etiketleri, takviye edici gıda panelleri ve diğer etiket türlerini ekleme."
sidebar_position: 1
---

import Link from '@site/src/components/ItsGot/Link';

# Önceden Tanımlanmış Tema Konumu

Tiendanube/Nuvemshop, mağazanızın ürün sayfasında uygulamaların tema kodunu düzenlemeden otomatik olarak içerik gösterebileceği *yuva* (slot) adı verilen önceden tanımlanmış konumlar kullanır. Belirli bir yuvanın kullanılabilirliği mağazanızın temasına bağlıdır.

- **Açıklayıcı adlar**: Çoğu yuva adı, sayfadaki mevcut bir öğeye göre konumunu tanımlar (örneğin, ürün açıklaması veya sepete ekle düğmesi gibi bir bölümün *öncesi* veya *sonrası*).
- **Tema desteği**: Hangi yuvaların kullanılabildiği ve tam olarak nerede görüntülendikleri temanıza göre değişebilir. Seçilen bir yuva temanız tarafından desteklenmiyorsa etiket o konumda görünmez.

## Bir Yuva Seçme

Etiket yerleşimi, etiketin mağazanızın ürün sayfasında nerede gösterileceğini belirleyen önceden tanımlanmış bir yuva seçilerek kontrol edilir. Varsayılan yuvayı, <Link path="/settings/edit">hesap ayarları sayfanızdaki</Link> *Etiket* sekmesinde yer alan *Ürün Etiketlerini Buraya Ekle* alanından seçebilirsiniz.

Açılır listedeki belirli bir yuva adı net değilse, seçip bir ürün sayfasını önizleyerek yerleşimini doğrulamayı deneyin. Yardıma ihtiyacınız olursa her zaman <Link path="/app/help#support">destek ekibiyle iletişime geçebilirsiniz</Link>.

## Diğer Konumlar

Kullanılabilir yuvalardan hiçbiri etiketinizin görünmesini istediğiniz yerle eşleşmiyorsa şunları da kullanabilirsiniz:

- [Açıklamaya Ekle Düğmesi](/docs/itsgot/adding-labels/directly-from-app)
- Etiketi istediğiniz konuma manuel olarak yerleştirmek için [Etiket Yerleştirme Kodunu Kopyala ve Yapıştır](/docs/itsgot/adding-labels/embed-code)
