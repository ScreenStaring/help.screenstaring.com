import Layout from '@theme/Layout';
import HomeHero from '@site/src/components/HomeHero';
import AppTiles from '@site/src/components/AppTiles';
import ItsGotTile from '@site/src/components/apps/ItsGotTile';
import ProductExpirationDatesTile from '@site/src/components/apps/ProductExpirationDatesTile';
import SupportTile from '@site/src/components/apps/SupportTile';

export default function Home() {
  const tagline = 'Documentatie en ondersteuning voor ScreenStaring-apps';
  return (
    <Layout title="Documentatie" description={tagline}>
      <HomeHero title="ScreenStaring-documentatie" tagline={tagline} />
      <main className="container">
        <AppTiles>
          <ItsGotTile
            text="Beheer van productvoedingswaarden en labelbouwer.
              Genereer informatiepanelen voor supplementen, geneesmiddelen, diervoeding en voedingswaarden in meerdere formaten en talen."
            linkLabel="Gebruikershandleiding →"
          />
          <ProductExpirationDatesTile
            text="Voorraadbeheersysteem voor je bederfelijke producten.
              Volg vervaldatums, batchnummers en materialen van ontvangst tot verkoop."
            linkLabel="Gebruikershandleiding →"
          />
          <SupportTile
            title="Hulp nodig?"
            text="Ons supportteam helpt je graag met eventuele problemen of vragen."
            linkLabel="Contact opnemen met ondersteuning →"
          />
        </AppTiles>
      </main>
    </Layout>
  );
}
