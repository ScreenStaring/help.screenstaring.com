---
description: "Geef een voedingswaardelabel een eigen weblettertype met een CSS-lettertype-URL en lettertypefamilie, los van het lettertype van de pagina."
sidebar_position: 6
---

import Link from '@site/src/components/ItsGot/Link';

# Lettertype

Een label kan zijn eigen lettertype gebruiken in plaats van het lettertype van de pagina waarin het is ingesloten:

:::info
Je kunt hiervoor standaardwaarden instellen op de <Link path="/settings/edit#label-display-settings">instellingenpagina van je account</Link>
:::

1. Zoek het gewenste product en klik op de knop "Bewerken"
1. Ga naar de sectie *Labelweergave-instellingen*
1. Selecteer "Algemeen"
1. Vul in het veld "Lettertype-URL" een link in naar de CSS-lettertypedefinitie, bijv. `https://fonts.googleapis.com/css2?family=Open+Sans`
1. Vul in het veld "Lettertypefamilie" de familienaam van het lettertype in, bijv. `Open Sans`
   {/* Image temporarily disabled: /itsgot/shopify/images/label-set-font.jpg not available
   <div>
     <img src="/itsgot/shopify/images/label-set-font.jpg" width="700" alt="Het lettertype van een label instellen" />
   </div>
   */}
1. Klik op <kbd>Bijwerken</kbd>

De URL moet een CSS-lettertypedefinitie zijn die wordt ingesloten via een `link`-HTML-tag, geen lettertypebestand.
