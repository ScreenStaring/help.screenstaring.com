'use strict';

// Generates a root /sitemap_index.xml listing every locale's sitemap.xml so a
// single URL can be submitted in Google Search Console (and referenced from
// robots.txt) instead of registering each locale's sitemap individually.

const fs = require('node:fs');
const path = require('node:path');

function localeSitemapUrl(siteConfig, locale) {
  const siteUrl = siteConfig.url.replace(/\/+$/, '');
  const baseUrl = siteConfig.baseUrl.replace(/^\/+|\/+$/g, '');
  const localePath =
    locale === siteConfig.i18n.defaultLocale
      ? ''
      : siteConfig.i18n.localeConfigs?.[locale]?.path || locale;

  const parts = [siteUrl, baseUrl, localePath, 'sitemap.xml'].filter(Boolean);

  return parts.join('/');
}

function buildSitemapIndex(siteConfig) {
  const {defaultLocale, locales} = siteConfig.i18n;
  const orderedLocales = [
    defaultLocale,
    ...locales.filter((locale) => locale !== defaultLocale),
  ];

  const entries = orderedLocales
    .map(
      (locale) =>
        `  <sitemap>\n    <loc>${localeSitemapUrl(siteConfig, locale)}</loc>\n  </sitemap>`,
    )
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    '</sitemapindex>',
    '',
  ].join('\n');
}

module.exports = function sitemapIndexPlugin(context) {
  const {siteConfig, i18n} = context;

  if (i18n.currentLocale !== siteConfig.i18n.defaultLocale) {
    return {name: 'sitemap-index'};
  }

  return {
    name: 'sitemap-index',

    async postBuild({outDir}) {
      fs.writeFileSync(
        path.join(outDir, 'sitemap_index.xml'),
        buildSitemapIndex(siteConfig),
      );
    },
  };
};
