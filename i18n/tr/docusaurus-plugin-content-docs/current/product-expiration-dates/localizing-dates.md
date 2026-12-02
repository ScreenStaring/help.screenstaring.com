---
description: "Temanızda Shopify'ın yerel ayara duyarlı tarih biçimlerini kullanarak son kullanma tarihi biçimlerini müşterilerinizin seçtiği dil veya bölgeyle eşleştirin."
sidebar_position: 8
---

# Seçilen Ülkeye Göre Tarih Biçimini Değiştirme

Son kullanma tarihi biçimi, kullanıcının seçtiği ülkeye uyacak şekilde değiştirilebilir. Bu işlem Shopify yöneticisindeki [Tema İçeriği Düzenleyicisi](https://help.shopify.com/tr/manual/online-store/themes/customizing-themes/language/change-wording#overview-of-the-language-editor) üzerinden ayarlanan tarih biçimlerine dayanır.

[Shopify tema entegrasyonumuzu](/docs/product-expiration-dates/shopify-pages) kullanıyorsanız "Date format" alanından "Custom" seçeneğini belirleyip yerel ayara duyarlı bir Shopify tarih biçimi adı girerek bunu yapabilirsiniz. Örneğin, kullanmak istediğiniz biçimin adı `abbreviated_date` ise şu şekilde yapılandırırsınız:

<img src="/product-expiration-dates/shopify/images/theme-editor-localized-date-format.jpg" height="200" alt="Yerelleştirilmiş tarih biçimi seçme" />

Shopify, kullanılabilecek tarih biçimi adlarını aşağıdakilerle sınırlandırır:

-   `abbreviated_date`
-   `basic`
-   `date`
-   `date_at_time`
-   `default`
-   `on_date`
-   `short`
-   `long`

Özel biçim adları kullanılabilir ancak bunlar Shopify tema entegrasyonuyla çalışmaz. Bu durumda [kod parçacığını temanıza manuel olarak eklemeniz](/docs/product-expiration-dates/shopify-pages#adding-liquid-snippet) ve biçimi `{{ allocation.time | date: format: "bicim_adiniz" }}` aracılığıyla açıkça belirtmeniz gerekir.
