---
description: "अपनी थीम में Shopify के लोकेल-आधारित तारीख प्रारूपों का उपयोग करके समाप्ति तिथि के प्रारूपों को अपने ग्राहकों द्वारा चयनित भाषा या क्षेत्र से मिलाएं।"
sidebar_position: 8
---

# चयनित देश के आधार पर तारीख का प्रारूप बदलना

उपयोगकर्ता के चयनित देश के अनुरूप समाप्ति तिथि का प्रारूप बदला जा सकता है। यह Shopify एडमिन के [थीम कंटेंट एडिटर](https://help.shopify.com/hi/manual/online-store/themes/customizing-themes/language/change-wording#overview-of-the-language-editor) में सेट किए गए तारीख प्रारूपों पर निर्भर करता है।

यदि आप [हमारे Shopify थीम एकीकरण](/docs/product-expiration-dates/shopify-pages) का उपयोग कर रहे हैं, तो यह "Date format" फ़ील्ड से "Custom" चुनकर और Shopify के लोकेल-आधारित तारीख प्रारूप का नाम दर्ज करके किया जा सकता है। उदाहरण के लिए, यदि आप जिस प्रारूप का उपयोग करना चाहते हैं उसका नाम `abbreviated_date` है, तो आप इसे निम्नलिखित प्रकार से कॉन्फ़िगर करेंगे:

<img src="/product-expiration-dates/shopify/images/theme-editor-localized-date-format.jpg" height="200" alt="स्थानीयकृत तारीख प्रारूप चुनना" />

Shopify उपयोग किए जा सकने वाले तारीख प्रारूप नामों की सूची को निम्नलिखित तक सीमित करता है:

-   `abbreviated_date`
-   `basic`
-   `date`
-   `date_at_time`
-   `default`
-   `on_date`
-   `short`
-   `long`

कस्टम प्रारूप नामों का उपयोग किया जा सकता है, लेकिन वे Shopify थीम एकीकरण के साथ काम नहीं करते हैं। इस स्थिति में आपको [अपनी थीम में स्निपेट को मैन्युअल रूप से जोड़ना होगा](/docs/product-expiration-dates/shopify-pages#adding-liquid-snippet) और `{{ allocation.time | date: format: "your_format_name" }}` के माध्यम से प्रारूप को स्पष्ट रूप से सेट करना होगा।
