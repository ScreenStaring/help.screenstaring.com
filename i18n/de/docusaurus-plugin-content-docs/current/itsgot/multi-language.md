---
description: "Mehrere Etiketten pro Produkt mit eigener Sprachregion erstellen, Texte und Zutaten übersetzen und automatischen Sprachwechsel im Shop aktivieren."
sidebar_position: 6
---

# Etiketten in mehreren Sprachen erstellen


Produkte können mehrere Etiketten besitzen. Jedes Etikett verfügt über eigene Einstellungen, darunter auch die Sprache, in der es angezeigt wird. Diese Einstellung ist die Sprachregion (*Locale*) des Etiketts – eine Kombination aus Sprache und Land.
Um beispielsweise ein Etikett auf Spanisch für Spanien anzuzeigen, lautet die Sprachregion `es-ES`. Für Spanisch in Mexiko lautet sie `es-MX`.
Standardmäßig übernimmt das Etikett die Sprachregion seines Formats. Ein US-Supplement-Facts-Etikett hat beispielsweise die Sprachregion `en-US` für amerikanisches Englisch.

## Sprachregion eines Etiketts festlegen {/* #multi-language-label-locale */}

Der erste Schritt, um ein Etikett in einer anderen Sprache anzuzeigen, besteht darin, seine Sprachregion zu ändern.

1. Wählen Sie auf der *Produktseite* in der App die Option *Labels* (Etiketten):

   <img src="/itsgot/images/product-view-labels.png" width="500" alt="Produktetiketten" />

2. Wählen Sie anschließend beim gewünschten Etikett *Edit* (Bearbeiten):

   <img src="/itsgot/images/product-labels-1-label.png" height="150" alt="Etikett bearbeiten" />

3. Wählen Sie auf der Seite des Etiketts den Tab *Translations* (Übersetzungen). Dadurch wird das Feld für die Sprachregion angezeigt:

   <img src="/itsgot/images/product-labels-edit-locale.png" width="500" alt="Feld für die Sprachregion des Etiketts" />

4. Wählen Sie die gewünschte Sprachregion aus. Falls die gewünschte Sprachregion nicht aufgeführt ist, [wenden Sie sich an den Support](https://screenstaring.com/#contact) – wir fügen sie gerne hinzu.
5. Klicken Sie zum Speichern auf <kbd>Update</kbd> (Aktualisieren)

Ihr Etikett wird nun in der Sprache der gewählten Sprachregion angezeigt.
Das Design des Etiketts bleibt unverändert, die neue Sprachregion bewirkt jedoch folgende Änderungen:

- Nicht direkt bearbeitbarer Standardtext auf dem Etikett wird angepasst, z. B. *Per serving* (Pro Portion)
- Vom System definierte Nährstoffe werden übersetzt
- Benutzerdefinierte Nährstoffe, Zutaten usw. werden übersetzt, sofern für sie Übersetzungen hinterlegt wurden. Siehe „Zutaten und andere Blocktexte übersetzen“.

Erstellen wir nun ein zweites Etikett. Dieses erhält eine andere Sprachregion und wird in eine weitere Sprache übersetzt.

## Zutaten und andere Blocktexte übersetzen {/* #multi-language-label-translations */}

1. Wählen Sie auf der *Produktseite* in der App die Option *Labels* (Etiketten):

   <img src="/itsgot/images/product-view-labels.png" width="500" alt="Produktetiketten" />

2. Wählen Sie auf der Etikettenseite *New Label* (Neues Etikett):

   <img src="/itsgot/images/product-labels-1-label-add-label.png" height="150" alt="Neues Etikett hinzufügen" />

3. Standardmäßig entspricht das Format des neuen Etiketts dem des bestehenden Etiketts. Bei Bedarf können Sie es ändern.
4. Wählen Sie *Translations* (Übersetzungen) und anschließend im Feld für die Sprachregion den gewünschten Wert aus:

   <img src="/itsgot/images/product-labels-new-label-translations.png" width="500" alt="Übersetzungen für ein neues Etikett" />

5. Sie können Übersetzungen für Zutaten, Warnhinweise, Fußnoten und weitere Felder hinzufügen. Diese Werte werden verwendet, wenn das Etikett in der gewählten Sprachregion angezeigt wird. Der Text auf dem ursprünglichen Etikett bleibt davon unberührt.
6. Klicken Sie zum Speichern auf <kbd>Update</kbd> (Aktualisieren)

Sie verfügen nun über zwei Etiketten, jeweils mit einer eigenen Sprachregion:

<img src="/itsgot/images/product-labels-locales-translations.png" height="150" alt="Etiketten mit unterschiedlichen Sprachregionen" />

## Übersetzungen auf Ihrer Website aktivieren {/* #multi-language-shopify-theme-editor */}

Wenn Sie den [Shopify-Theme-Editor](/docs/itsgot/adding-labels/shopify/theme-editor) verwenden, können Sie Übersetzungen aktivieren, indem Sie im Bereich *Translations* (Übersetzungen) die Option *Enable* (Aktivieren) auswählen:

<img src="/itsgot/shopify/images/nf-theme-editor-block-added-localize.jpg" width="500" alt="Übersetzungen im Theme-Editor aktivieren" />

Wenn Sie nicht den Shopify-Theme-Editor verwenden, können Sie dem `script`-Tag des Einbettungscodes das Attribut `data-localize="true"` hinzufügen. Zum Beispiel:

```html
<div data-itsgot-user="1234" data-itsgot-label="9999"></div>
<script src="//itsgot.com/embed.js" data-localize="true" async></script>
```

Standardmäßig sieht der Besucher die Sprache, die mit dem `lang`-Attribut im `html`-Tag der Seite übereinstimmt. Dies funktioniert bei den meisten Websites problemlos.
[Wenden Sie sich an den Support](https://screenstaring.com/#contact), falls Sie eine andere Methode verwenden müssen.
