---
description: "Ürün başına kendi dil ayarına sahip birden fazla etiket oluşturun, etiket metnini ve içindekileri çevirin ve Shopify mağazanızda otomatik dil geçişini etkinleştirin."
sidebar_position: 6
---

# Birden Fazla Dilde Etiket Oluşturma


Ürünlerin birden fazla etiketi olabilir. Her etiketin, görüntülendiği dil de dahil olmak üzere kendi ayarları vardır. Bu ayar, etiketin dil/ülke birleşiminden oluşan *Dil* (locale) değeridir.
Örneğin, bir etiketi İspanya İspanyolcası kullanarak görüntülemek için dil kodu `es-ES`, Meksika İspanyolcası için ise `es-MX` olur.
Varsayılan olarak etiket, formatının dilini devralır. Örneğin bir ABD Takviye Bilgileri etiketi, Amerikan İngilizcesi için `en-US` dil koduna sahip olacaktır.

## Etiketin Dilini Ayarlama {/* #multi-language-label-locale */}

Bir etiketi farklı bir dilde görüntülemenin ilk adımı dilini değiştirmektir.

1. Uygulamadaki ürün sayfasından *Etiketler* seçeneğine tıklayın:

   <img src="/itsgot/images/product-view-labels.png" width="500" alt="Ürün etiketleri" />

2. Ardından istediğiniz etiket için *Düzenle* seçeneğine tıklayın:

   <img src="/itsgot/images/product-labels-1-label.png" height="150" alt="Etiketi düzenle" />

3. Etiketin sayfasında *Çeviriler* sekmesini seçin. Bu işlem *Dil* alanını görüntüleyecektir:

   <img src="/itsgot/images/product-labels-edit-locale.png" width="500" alt="Etiket dil alanı" />

4. İstediğiniz dili seçin. İstediğiniz dili listede görmüyorsanız [destek ile iletişime geçin](https://screenstaring.com/#contact), ekibimiz ekleyecektir.
5. Kaydetmek için <kbd>Güncelle</kbd> düğmesine tıklayın

Etiketiniz artık seçilen dilde görüntülenecektir.
Etiketin tasarımı aynı kalır ancak yeni dil aşağıdaki değişikliklere neden olur:

- Etiket üzerindeki doğrudan düzenlenemeyen metinler değişir, örneğin *Porsiyon başına* (*Per serving*)
- Sistem tarafından tanımlanan besin öğeleri çevrilir
- Kullanıcı tanımlı besin öğeleri, içindekiler vb. için çeviriler tanımlanmışsa bunlar da çevrilir. Bkz. [İçindekiler ve Diğer Blok Metinleri Çevirme](#multi-language-label-translations).

Şimdi 2. bir etiket oluşturalım. Bu etiket farklı bir dil koduna sahip olacak ve başka bir dile çevrilecektir.

## İçindekiler ve Diğer Blok Metinleri Çevirme {/* #multi-language-label-translations */}

1. Uygulamadaki ürün sayfasından *Etiketler* seçeneğine tıklayın:

   <img src="/itsgot/images/product-view-labels.png" width="500" alt="Ürün etiketleri" />

2. Etiketler sayfasından *Yeni etiket* düğmesine tıklayın:

   <img src="/itsgot/images/product-labels-1-label-add-label.png" height="150" alt="Yeni etiket ekle" />

3. Varsayılan olarak yeni etiketin formatı mevcut etiketle aynı olacaktır. Dilerseniz değiştirebilirsiniz.
4. *Çeviriler* sekmesini seçin ve *Dil* alanından istediğiniz değeri belirleyin:

   <img src="/itsgot/images/product-labels-new-label-translations.png" width="500" alt="Yeni etiket çevirileri" />

5. İçindekiler, uyarılar, dipnotlar ve daha fazlası için çeviriler ekleyebilirsiniz. Bu değerler,
   etiket seçilen dilde görüntülenirken kullanılacaktır. Orijinal etiketteki metin etkilenmez.
6. Kaydetmek için <kbd>Güncelle</kbd> düğmesine tıklayın

Artık her biri kendi dil ayarına sahip 2 etiketiniz var:

<img src="/itsgot/images/product-labels-locales-translations.png" height="150" alt="Farklı dillere sahip etiketler" />

## Sitenizde Çevirileri Etkinleştirme {/* #multi-language-shopify-theme-editor */}

[Shopify tema düzenleyiciyi](/docs/itsgot/adding-labels/shopify/theme-editor) kullanıyorsanız *Çeviriler* bölümünün altındaki *Etkinleştir* seçeneğini işaretleyerek çevirileri etkinleştirebilirsiniz:

<img src="/itsgot/shopify/images/nf-theme-editor-block-added-localize.jpg" width="500" alt="Tema düzenleyicide çevirileri etkinleştirme" />

Shopify tema düzenleyiciyi kullanmıyorsanız yerleştirme kodunun `script` etiketine `data-localize="true"` özniteliğini ekleyebilirsiniz. Örneğin:

```html
<div data-itsgot-user="1234" data-itsgot-label="9999"></div>
<script src="//itsgot.com/embed.js" data-localize="true" async></script>
```

Varsayılan olarak kullanıcı, sayfanın `html` etiketindeki `lang` özniteliğiyle eşleşen dili görür. Bu yöntem çoğu sitede çalışır.
Farklı bir yöntem kullanmanız gerekiyorsa [destek ile iletişime geçin](https://screenstaring.com/#contact).
