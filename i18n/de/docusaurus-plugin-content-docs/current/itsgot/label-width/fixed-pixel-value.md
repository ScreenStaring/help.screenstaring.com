---
description: "Feste Pixelbreite für ein Etikett festlegen, z. B. 400px, mit Maximalbreite, damit es auf Smartphones und schmalen Bildschirmen nicht überläuft."
sidebar_position: 1
---

import Link from '@site/src/components/ItsGot/Link';

# Fester Pixelwert

Eine feste Breite in Pixeln wird festgelegt, indem Sie im Einheitenmenü `px` auswählen. Um ein Etikett beispielsweise 400 Pixel breit zu machen:

1. Suchen Sie das gewünschte Produkt und klicken Sie auf die Schaltfläche „Edit“ (Bearbeiten)
1. Wechseln Sie zum Bereich „Label Display Settings“ (Etiketten-Anzeigeeinstellungen)
1. Wählen Sie „General“ (Allgemein)
1. Tragen Sie in das Feld „Width“ (Breite) die gewünschte Breite ein, z. B. `400`
1. Wählen Sie im Einheitenmenü `px` aus:
   <div>
       <img src="/itsgot/images/label-width-unit-pixel-field.jpg" alt="Auswahl der Einheit Pixel für die Etikettenbreite" />
   </div>
1. Klicken Sie auf <kbd>Update</kbd> (Aktualisieren)

Wenn keine Breite angegeben ist, verwendet das Etikett <Link path="/settings/edit#label-display-settings">Ihren Standardwert</Link>. Ist auch kein Standardwert hinterlegt, wird die Standardbreite des gewählten Etikettenformats verwendet. Diese beträgt 400 Pixel für vertikale Formate und 750 Pixel für tabellarische Formate.

Eine feste Breite wird als Maximalbreite angewendet. Wenn der für das Etikett verfügbare Platz kleiner als die angegebene Etikettenbreite ist, wird das Etikett passend verkleinert. Ein Etikett ist niemals breiter als der Bereich, in den es eingebettet ist – z. B. eine schmale Spalte auf einem Smartphone.

Um eine dynamische, am Container orientierte Breite zu nutzen, [verwenden Sie einen Prozentwert](percentage-of-its-parent-html-elements-size.md).
