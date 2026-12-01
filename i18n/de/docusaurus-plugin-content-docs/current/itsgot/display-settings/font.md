---
description: "Einem Nährwertetikett über eine CSS-Schrift-URL und Schriftfamilie eine eigene Webschriftart zuweisen, unabhängig von der eingebetteten Webseite."
sidebar_position: 6
---

import Link from '@site/src/components/ItsGot/Link';

# Schriftart

Ein Etikett kann eine eigene Schriftart anstelle der Schriftart der Seite verwenden, in die es eingebettet ist:

:::info
Standardwerte hierfür können Sie auf der <Link path="/settings/edit#label-display-settings">Einstellungsseite Ihres Kontos</Link> festlegen
:::

1. Suchen Sie das gewünschte Produkt und klicken Sie auf die Schaltfläche „Edit“ (Bearbeiten)
1. Wechseln Sie zum Bereich „Label Display Settings“ (Etiketten-Anzeigeeinstellungen)
1. Wählen Sie „General“ (Allgemein)
1. Tragen Sie in das Feld „Font URL“ (Schrift-URL) einen Link zur CSS-Schriftdefinition ein, z. B. `https://fonts.googleapis.com/css2?family=Open+Sans`
1. Tragen Sie in das Feld „Font family“ (Schriftfamilie) den Namen der Schriftfamilie ein, z. B. `Open Sans`
   {/* Image temporarily disabled: /itsgot/shopify/images/label-set-font.jpg not available
   <div>
     <img src="/itsgot/shopify/images/label-set-font.jpg" width="700" alt="Setting a Label's Font" />
   </div>
   */}
1. Klicken Sie auf <kbd>Update</kbd> (Aktualisieren)

Bei der URL muss es sich um eine CSS-Schriftdefinition handeln, die über ein HTML-Tag `link` eingebunden wird – nicht um eine direkte Schriftdatei.
