import Layout from '@theme/Layout';
import HomeHero from '@site/src/components/HomeHero';
import AppTiles from '@site/src/components/AppTiles';
import ItsGotTile from '@site/src/components/apps/ItsGotTile';
import ProductExpirationDatesTile from '@site/src/components/apps/ProductExpirationDatesTile';
import SupportTile from '@site/src/components/apps/SupportTile';

export default function Home() {
  const tagline = 'ScreenStaring ऐप्स के लिए दस्तावेज़ीकरण और सहायता';
  return (
    <Layout title="दस्तावेज़ीकरण" description={tagline}>
      <HomeHero title="ScreenStaring दस्तावेज़ीकरण" tagline={tagline} />
      <main className="container">
        <AppTiles>
          <ItsGotTile
            text="उत्पाद पोषण डेटा प्रबंधन और लेबल बिल्डर।
              एकाधिक फ़ॉर्मेट और भाषाओं में सप्लीमेंट, दवा, पालतू पशु आहार और पोषण संबंधी जानकारी पैनल जनरेट करें।"
            linkLabel="उपयोगकर्ता मार्गदर्शिका →"
          />
          <ProductExpirationDatesTile
            text="आपके खराब होने वाले उत्पादों के लिए इन्वेंट्री प्रबंधन प्रणाली।
              प्राप्ति से लेकर बिक्री तक समाप्ति तिथियों, बैच नंबरों और सामग्रियों को ट्रैक करें।"
            linkLabel="उपयोगकर्ता मार्गदर्शिका →"
          />
          <SupportTile
            title="मदद चाहिए?"
            text="हमारी सहायता टीम आपकी किसी भी समस्या या प्रश्न में मदद करने के लिए हमेशा तैयार है।"
            linkLabel="सहायता से संपर्क करें →"
          />
        </AppTiles>
      </main>
    </Layout>
  );
}
