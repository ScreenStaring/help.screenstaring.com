'use strict';

// Adds site-wide JSON-LD structured data (Organization and WebSite schemas)
// to every page via Docusaurus' injectHtmlTags plugin API, for SEO and AI
// crawlers. Docusaurus instantiates plugins once per locale build, so the
// WebSite schema carries the right locale, language, and description.
//
// Per-page schemas (TechArticle, BreadcrumbList, SoftwareApplication) are
// rendered by the DocJsonLd component in src/components/DocJsonLd.

const SITE_URL = 'https://help.screenstaring.com';

// One entry per locale, mirroring the i18n config in docusaurus.config.js.
const LOCALES = {
  en: {
    prefix: '',
    htmlLang: 'en',
    description:
      "Documentation and support for ScreenStaring's Shopify apps: It's Got (nutrition facts and supplement labels) and Product Expiration Dates (expiration dates, batch numbers, and perishable inventory).",
  },
  fr: {
    prefix: '/fr',
    htmlLang: 'fr',
    description:
      "Documentation et assistance pour les applications Shopify de ScreenStaring : It's Got (étiquettes nutritionnelles) et Product Expiration Dates (dates d'expiration, numéros de lot et gestion des stocks périssables).",
  },
  'pt-BR': {
    prefix: '/pt-BR',
    htmlLang: 'pt-BR',
    description:
      "Documentação e suporte para os aplicativos Shopify da ScreenStaring: It's Got (rótulos nutricionais) e Product Expiration Dates (datas de validade, números de lote e controle de estoque perecível).",
  },
  'pt-PT': {
    prefix: '/pt-PT',
    htmlLang: 'pt-PT',
    description:
      "Documentação e apoio para as aplicações Shopify da ScreenStaring: It's Got (rótulos nutricionais) e Product Expiration Dates (prazos de validade, números de lote e controlo de inventário perecível).",
  },
  es: {
    prefix: '/es',
    htmlLang: 'es',
    description:
      "Documentación y soporte para las aplicaciones de Shopify de ScreenStaring: It's Got (etiquetas nutricionales y de suplementos) y Product Expiration Dates (fechas de vencimiento, números de lote e inventario de productos perecederos).",
  },
  de: {
    prefix: '/de',
    htmlLang: 'de',
    description:
      "Dokumentation und Support für die Shopify-Apps von ScreenStaring: It's Got (Nährwert- und Nahrungsergänzungsmittel-Etiketten) und Product Expiration Dates (Mindesthaltbarkeitsdaten, Chargennummern und Bestandsverwaltung für verderbliche Produkte).",
  },
  hi: {
    prefix: '/hi',
    htmlLang: 'hi',
    description:
      "ScreenStaring के Shopify ऐप्स के लिए दस्तावेज़ीकरण और सहायता: It's Got (पोषण तथ्य और सप्लीमेंट लेबल) और Product Expiration Dates (समाप्ति तिथियाँ, बैच नंबर और खराब होने वाले उत्पादों की इन्वेंट्री)।",
  },
  ja: {
    prefix: '/ja',
    htmlLang: 'ja',
    description:
      "ScreenStaringのShopifyアプリ「It's Got」（栄養成分表示・サプリメントラベル）および「Product Expiration Dates」（賞味・消費期限、バッチ番号、生鮮在庫管理）のドキュメントとサポート。",
  },
  nl: {
    prefix: '/nl',
    htmlLang: 'nl',
    description:
      "Documentatie en ondersteuning voor de Shopify-apps van ScreenStaring: It's Got (voedingswaarde- en supplementlabels) en Product Expiration Dates (vervaldatums, batchnummers en voorraadbeheer voor bederfelijke producten).",
  },
  tr: {
    prefix: '/tr',
    htmlLang: 'tr',
    description:
      "ScreenStaring'in Shopify uygulamaları için belgeler ve destek: It's Got (besin değerleri ve takviye etiketleri) ve Product Expiration Dates (son kullanma tarihleri, parti numaraları ve bozulabilir ürün envanteri).",
  },
  zh: {
    prefix: '/zh',
    htmlLang: 'zh-CN',
    description:
      "ScreenStaring 旗下 Shopify 应用文档与支持：It's Got（营养成分与膳食补充剂标签）和 Product Expiration Dates（到期日、批次号及易腐产品库存管理）。",
  },
};

const ORGANIZATION = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ScreenStaring',
  url: 'https://screenstaring.com',
  sameAs: ['https://github.com/ScreenStaring', 'https://x.com/ScreenStaring'],
};

function websiteSchema(locale) {
  const config = LOCALES[locale];

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ScreenStaring Documentation',
    url: `${SITE_URL}${config.prefix}/`,
    description: config.description,
    inLanguage: config.htmlLang,
    publisher: {
      '@type': 'Organization',
      name: 'ScreenStaring',
      url: 'https://screenstaring.com',
    },
  };
}

function scriptTag(schema) {
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

module.exports = function jsonLdPlugin(context) {
  const locale = context.i18n.currentLocale;

  if (!LOCALES[locale]) {
    return {name: 'json-ld'};
  }

  return {
    name: 'json-ld',

    injectHtmlTags() {
      return {
        headTags: [scriptTag(ORGANIZATION), scriptTag(websiteSchema(locale))],
      };
    },
  };
};
