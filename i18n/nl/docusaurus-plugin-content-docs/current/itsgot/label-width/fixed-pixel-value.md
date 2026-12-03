---
description: "Stel een label in op een vaste breedte in pixels, zoals 400px, als maximale breedte zodat het nooit buiten smalle kolommen op telefoons en kleine schermen valt."
sidebar_position: 1
---

import Link from '@site/src/components/ItsGot/Link';

# Vaste pixelwaarde

Een vaste breedte wordt in pixels ingesteld door `px` te selecteren in het eenhedenmenu. Zo maak je een label bijvoorbeeld 400 pixels breed:

1. Zoek het gewenste product en klik op de knop "Bewerken"
1. Ga naar de sectie *Labelweergave-instellingen*
1. Selecteer "Algemeen"
1. Vul in het veld "Breedte" de gewenste breedte in, bijv. `400`
1. Selecteer `px` in het eenhedenmenu:
   <div>
       <img src="/itsgot/images/label-width-unit-pixel-field.jpg" alt="De pixeleenheid voor de labelbreedte selecteren" />
   </div>
1. Klik op <kbd>Bijwerken</kbd>

Als er geen breedte is ingesteld, gebruikt het label <Link path="/settings/edit#label-display-settings">je standaardwaarde</Link>. Als er geen standaardwaarde is ingesteld, wordt de standaardbreedte
voor de geselecteerde labelindeling gebruikt. Dit is 400 pixels voor verticale indelingen en 750 pixels voor tabellarische indelingen.

Een vaste breedte wordt toegepast als maximale breedte. Als de beschikbare ruimte voor het label kleiner is dan de breedte van het label, wordt het label
verkleind zodat het past. Een label wordt nooit breder dan de ruimte waarin het is ingesloten, zoals een smalle kolom op een telefoon.

Om een dynamische, op het containerelement gebaseerde breedte te gebruiken, [gebruik je een percentage](percentage-of-its-parent-html-elements-size.md)
