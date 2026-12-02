import Layout from '@theme/Layout';
import HomeHero from '@site/src/components/HomeHero';
import AppTiles from '@site/src/components/AppTiles';
import ItsGotTile from '@site/src/components/apps/ItsGotTile';
import ProductExpirationDatesTile from '@site/src/components/apps/ProductExpirationDatesTile';
import SupportTile from '@site/src/components/apps/SupportTile';

export default function Home() {
  const tagline = 'ScreenStaring uygulamaları için belgeler ve destek';
  return (
    <Layout title="Belgeler" description={tagline}>
      <HomeHero title="ScreenStaring Belgeleri" tagline={tagline} />
      <main className="container">
        <AppTiles>
          <ItsGotTile
            text="Ürün besin değerleri veri yönetimi ve etiket oluşturucu.
              Birden fazla format ve dilde takviye, ilaç, evcil hayvan maması ve besin değerleri bilgi panelleri oluşturun."
            linkLabel="Kullanım Kılavuzu →"
          />
          <ProductExpirationDatesTile
            text="Bozulabilir ürünleriniz için envanter yönetim sistemi.
              Son kullanma tarihlerini, parti numaralarını ve malzemeleri mal kabulden satışa kadar takip edin."
            linkLabel="Kullanım Kılavuzu →"
          />
          <SupportTile
            title="Yardıma mı ihtiyacınız var?"
            text="Destek ekibimiz yaşadığınız her türlü sorun veya sorunuz konusunda size yardımcı olmaktan memnuniyet duyar."
            linkLabel="Destek ile iletişime geçin →"
          />
        </AppTiles>
      </main>
    </Layout>
  );
}
