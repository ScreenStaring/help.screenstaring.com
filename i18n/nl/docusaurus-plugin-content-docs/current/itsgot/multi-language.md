---
description: "Maak meerdere labels per product met elk een eigen taalcode, vertaal labeltekst en ingrediënten en schakel automatische taalwisseling in op je Shopify-site."
sidebar_position: 6
---

# Labels maken in meerdere talen


Producten kunnen meerdere labels hebben. Elk label heeft zijn eigen instellingen, waaronder de taal waarin het wordt weergegeven. Deze instelling is de taalcode (*locale*) van het label: een combinatie van taal en land.
Om bijvoorbeeld een label weer te geven in het Spaans voor Spanje is de taalcode `es-ES`. Voor Spaans voor Mexico is dat `es-MX`.
Standaard neemt het label de taalcode van de gekozen indeling over. Een Amerikaans Supplement Facts-label krijgt bijvoorbeeld de taalcode `en-US` voor Amerikaans-Engels.

## De taalcode van een label instellen {/* #multi-language-label-locale */}

De eerste stap om een label in een andere taal weer te geven, is het wijzigen van de taalcode.

1. Selecteer op de pagina van het product in de app *Labels*:

   <img src="/itsgot/images/product-view-labels.png" width="500" alt="Productlabels" />

2. Selecteer vervolgens *Bewerken* bij het gewenste label:

   <img src="/itsgot/images/product-labels-1-label.png" height="150" alt="Label bewerken" />

3. Selecteer op de labelpagina *Vertalingen*. Hiermee verschijnt het veld *Taalcode*:

   <img src="/itsgot/images/product-labels-edit-locale.png" width="500" alt="Veld Taalcode van een label" />

4. Kies de gewenste taalcode. Staat de gewenste taalcode er niet tussen, [neem dan contact op met ondersteuning](https://screenstaring.com/#contact) zodat we deze kunnen toevoegen.
5. Klik op <kbd>Bijwerken</kbd> om op te slaan

Je label wordt nu weergegeven in de taal van de gekozen taalcode.
Het ontwerp van het label blijft hetzelfde, maar de nieuwe taalcode zorgt voor de volgende wijzigingen:

- Niet-bewerkbare tekst op het label wordt aangepast, bijvoorbeeld *Per serving*
- Door het systeem gedefinieerde voedingsstoffen worden vertaald
- Door jou aangemaakte voedingsstoffen, ingrediënten, enz. worden vertaald als daar vertalingen voor zijn ingesteld. Zie [Ingrediënten en overige bloktekst vertalen](#multi-language-label-translations).

Laten we nu een tweede label aanmaken. Dit krijgt een andere taalcode en wordt vertaald naar een andere taal.

## Ingrediënten en overige bloktekst vertalen {/* #multi-language-label-translations */}

1. Selecteer op de pagina van het product in de app *Labels*:

   <img src="/itsgot/images/product-view-labels.png" width="500" alt="Productlabels" />

2. Selecteer op de pagina met labels *Nieuw label*:

   <img src="/itsgot/images/product-labels-1-label-add-label.png" height="150" alt="Een nieuw label toevoegen" />

3. Standaard heeft het nieuwe label dezelfde indeling als het bestaande label. Je kunt dit desgewenst wijzigen.
4. Selecteer *Vertalingen* en kies de gewenste waarde in het veld *Taalcode*:

   <img src="/itsgot/images/product-labels-new-label-translations.png" width="500" alt="Vertalingen voor een nieuw label" />

5. Je kunt nu vertalingen toevoegen voor ingrediënten, waarschuwingen, voetnoten en meer. Deze waarden worden gebruikt wanneer
   het label in de gekozen taalcode wordt weergegeven. De tekst op het oorspronkelijke label verandert niet.
6. Klik op <kbd>Bijwerken</kbd> om op te slaan

Je hebt nu 2 labels, elk met een eigen taalcode:

<img src="/itsgot/images/product-labels-locales-translations.png" height="150" alt="Labels met verschillende taalcodes" />

## Vertalingen inschakelen op je site {/* #multi-language-shopify-theme-editor */}

Als je de [Shopify-thema-editor](/docs/itsgot/adding-labels/shopify/theme-editor) gebruikt, kun je vertalingen inschakelen door onder de sectie *Vertalingen* (*Translations*) de optie *Inschakelen* (*Enable*) aan te vinken:

<img src="/itsgot/shopify/images/nf-theme-editor-block-added-localize.jpg" width="500" alt="Vertalingen inschakelen in de thema-editor" />

Als je de Shopify-thema-editor niet gebruikt, kun je het attribuut `data-localize="true"` toevoegen aan de `script`-tag van de insluitcode. Bijvoorbeeld:

```html
<div data-itsgot-user="1234" data-itsgot-label="9999"></div>
<script src="//itsgot.com/embed.js" data-localize="true" async></script>
```

Standaard ziet de bezoeker de taal die overeenkomt met het `lang`-attribuut op de `html`-tag van de pagina. Dit werkt bij de meeste sites.
[Neem contact op met ondersteuning](https://screenstaring.com/#contact) als je een andere methode wilt gebruiken.
