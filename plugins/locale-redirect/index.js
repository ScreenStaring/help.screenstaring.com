'use strict';

// Injects an inline redirect script into each locale's 404.html so requests
// for unsupported regional locale variants (e.g. /es-NI/...) or differently
// cased locale prefixes (e.g. /pt-br/...) immediately redirect to the matching
// supported locale prefix (e.g. /es/... or /pt-BR/...).
//
// Injected during postBuild rather than via injectHtmlTags so normal pages
// don't carry the script and the redirect runs before the 404 UI renders.

const fs = require('node:fs');
const path = require('node:path');

function buildLocaleMap(siteConfig) {
  const {defaultLocale, locales, localeConfigs} = siteConfig.i18n;
  const localeMap = {};

  for (const locale of locales) {
    const localePath =
      locale === defaultLocale
        ? ''
        : (localeConfigs?.[locale]?.path || locale).replace(/^\/+|\/+$/g, '');

    localeMap[locale.toLowerCase()] = localePath ? `/${localePath}` : '';
  }

  return localeMap;
}

function buildRedirectScript(siteConfig) {
  const baseUrl = siteConfig.baseUrl.replace(/\/+$/, '');
  const localeMap = buildLocaleMap(siteConfig);

  // Build candidate keys from most specific to least specific by stripping
  // BCP 47 subtags separated by '-' or '_':
  //   "zh-Hans-CN" -> "zh-hans-cn", "zh-hans", "zh"
  //   "es-NI"      -> "es-ni", "es"
  const code = `(function(){var m=${JSON.stringify(localeMap)},b=${JSON.stringify(baseUrl)},p=location.pathname;if(b&&p.indexOf(b)===0)p=p.slice(b.length);if(p.charAt(0)!=="/")return;var i=p.indexOf("/",1),s=i===-1?p.slice(1):p.slice(1,i),r=i===-1?"/":p.slice(i),k=s.toLowerCase();while(k){if(Object.prototype.hasOwnProperty.call(m,k)){var n=b+m[k]+r;if(n!==location.pathname)location.replace(n+location.search+location.hash);return}var d=Math.max(k.lastIndexOf("-"),k.lastIndexOf("_"));if(d===-1)return;k=k.slice(0,d)}})();`;

  return `<script>${code}</script>`;
}

module.exports = function localeRedirectPlugin(context) {
  const {siteConfig} = context;

  return {
    name: 'locale-redirect',

    async postBuild({outDir}) {
      const notFoundPath = path.join(outDir, '404.html');
      if (!fs.existsSync(notFoundPath)) {
        return;
      }

      const html = fs.readFileSync(notFoundPath, 'utf8');
      const scriptTag = buildRedirectScript(siteConfig);

      if (html.includes(scriptTag)) {
        return;
      }

      const updated = html.includes('</head>')
        ? html.replace('</head>', `${scriptTag}</head>`)
        : `${scriptTag}${html}`;

      fs.writeFileSync(notFoundPath, updated);
    },
  };
};
