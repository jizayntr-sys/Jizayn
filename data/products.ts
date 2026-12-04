/**
 * Static Product Data
 * Database yerine statik ürün verileri
 */

import { Product } from '@/types/product';

const DEFAULT_PRODUCT_CREATED_AT = '2025-01-01T00:00:00.000Z';

function normalizeProductDates(product: Product): Product {
  const createdAt = product.createdAt || DEFAULT_PRODUCT_CREATED_AT;
  const updatedAt = product.updatedAt || createdAt;

  return {
    ...product,
    createdAt,
    updatedAt,
  };
}

// Statik ürün verileri
const rawProducts: Product[] = [
  {
    id: 'kumiko-lamp',
    category: 'lighting',
    tags: ['kumiko', 'wooden-lamp', 'japanese', 'handmade'],
    createdAt: '2025-01-15T10:00:00.000Z',
    updatedAt: '2026-02-18T09:00:00.000Z',
    brand: {
      name: 'Jizayn',
      url: 'https://www.jizayn.com',
      logo: 'https://www.jizayn.com/JizaynLogo.svg'
    },
    isFeatured: false,
    locales: {
      tr: {
        slug: 'kumiko-ahsap-masa-lambasi',
        name: 'El Yapımı Kumiko Ahşap Masa Lambası',
        description: '400 yıllık Japon Kumiko tekniği ile tamamen el yapımı ahşap masa lambası. Yapıştırıcısız geleneksel ahşap işçiliği, geometrik desenler ve LED aydınlatma ile eşsiz bir dekorasyon ürünü. Masif maun ve çam ağacından üretilen lamba, geometrik desenlerin arasından süzülen ışıkla büyüleyici gölge oyunları yaratır.',
        images: [
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-ana-urun-isikli.webp',
            alt: 'El Yapımı Kumiko Ahşap Masa Lambası - Ana Ürün Görünümü (Işıklı)',
            pinterestDescription: 'El yapımı Kumiko ahşap masa lambası - ışıklı ana ürün fotoğrafı'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-onden-gorunum-isikli.webp',
            alt: 'Kumiko Ahşap Masa Lambası - Önden Görünüm (Işıklı)',
            pinterestDescription: 'Kumiko masa lambası önden ışıklı görünüm'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-isiksiz-urun-fotografi.webp',
            alt: 'Kumiko Ahşap Masa Lambası - Işıksız Ürün Fotoğrafı',
            pinterestDescription: 'Kumiko ahşap masa lambası ışıksız stüdyo çekimi'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-yan-aci-gorunum.webp',
            alt: 'Kumiko Ahşap Masa Lambası - Yan Açı Görünüm',
            pinterestDescription: 'Kumiko masa lambası yan açı detay görünümü'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-ustten-uc-ceyrek-gorunum.webp',
            alt: 'Kumiko Ahşap Masa Lambası - Üstten Üç Çeyrek Görünüm',
            pinterestDescription: 'Kumiko masa lambası üstten üç çeyrek açı'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-lamba-ust-panel-detayi.webp',
            alt: 'Kumiko Ahşap Lamba - Üst Panel Detayı',
            pinterestDescription: 'Kumiko lamba üst panel ahşap işçiliği detayı'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-lamba-kumiko-desen-yakin-detay.webp',
            alt: 'Kumiko Desen Yakın Detay - Geometrik Ahşap İşçiliği',
            pinterestDescription: 'Kumiko geçme tekniği geometrik desen yakın plan'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-karanlik-salon-ortami.webp',
            alt: 'Kumiko Masa Lambası - Karanlık Salon Ortamında',
            pinterestDescription: 'Kumiko masa lambası karanlık salon atmosferi'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-karanlik-yatak-odasi-ortami.webp',
            alt: 'Kumiko Gece Lambası - Karanlık Yatak Odası Ortamı',
            pinterestDescription: 'Kumiko gece lambası yatak odasında huzurlu ışık'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-okuma-kosesi-ortami.webp',
            alt: 'Kumiko Masa Lambası - Okuma Köşesi Ortamında',
            pinterestDescription: 'Kumiko masa lambası okuma köşesi dekorasyonu'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-antre-konsol-ustunde.webp',
            alt: 'Kumiko Masa Lambası - Antre Konsol Üstünde',
            pinterestDescription: 'Kumiko masa lambası antre konsol dekorasyonu'
          }
        ],
        video: undefined,
        intro: 'El Yapımı Kumiko Ahşap Masa Lambası, 400 yıllık Japon Kumiko sanatı tekniği ile el emeği göz nuru üretilmiş özel bir ahşap masa lambasıdır. Geleneksel ahşap işçiliği ve modern tasarımın mükemmel birleşimi olan bu benzersiz ürün, yapıştırıcı kullanılmadan sadece hassas kesim ve geçme teknikleri ile üretilmektedir. Evinize doğal ahşabın sıcaklığını ve Uzakdoğu estetiğini taşır.',
        contentSections: [
          {
            title: 'Kumiko Sanatı Nedir ve Neden Özeldir?',
            body: 'Kumiko, 17. yüzyıldan beri Japonya\'da uygulanan geleneksel bir ahşap işçiliği sanatıdır. Bu teknik, ince ahşap çubukların yapıştırıcı kullanılmadan, sadece hassas kesimleri ve geçme tekniği ile birleştirilmesiyle karmaşık geometrik desenler oluşturulmasını sağlar. Her bir ahşap parça, milimetrik hassasiyetle kesilir ve yerleştirilir.',
          },
          {
            title: 'Neden Bu Masa Lambasını Tercih Etmelisiniz?',
            items: [
              'Geleneksel Sanat: 400 yıllık Japon Kumiko tekniği ile tamamen el yapımı',
              'Yapıştırıcısız Üretim: Tüm ahşap parçalar hassas kesim ve geçmelerle birleştirilir',
              'Işık Sanatı: LED ışık, geometrik desenlerin arasından süzülerek büyüleyici gölge oyunları yaratır',
              'Doğal Malzeme: %100 masif doğal ahşap - maun ve çam kombinasyonu',
            ],
          },
          {
            title: 'Kullanım Alanları ve Dekorasyon Fikirleri',
            items: [
              'Yatak Odası: Gece lambası olarak rahatlatıcı atmosfer',
              'Oturma Odası: Okuma lambası veya dekoratif aydınlatma',
              'Çalışma Masası: Modern ofis dekorasyonunda şık aksesuar',
              'Özel Hediye: Ev açılışı, yıldönümü için unutulmaz hediye',
            ],
          },
          {
            title: 'Işık ve Atmosfer',
            body: 'Kumiko lambanın en büyük özelliği, ışık ile ahşap geometrik desenlerin yarattığı büyüleyici atmosferdir. LED ışık kaynağı, ahşap çubukların arasından geçerek duvarlara ve tavana geometrik gölge desenleri yansıtır. Özellikle gece kullanımında, bu ışık oyunu mekanınıza huzurlu ve sıcak bir ambiyans katarken, aynı zamanda okuma yapmak için yeterli ışık sağlar.',
          },
          {
            title: 'Mükemmel Hediye Seçeneği',
            body: 'El yapımı Kumiko masa lambası, özel günleriniz ve hediye ihtiyaçlarınız için unutulmaz bir seçenektir:',
            items: [
              'Ev Açılışı: Yeni eve taşınan sevdiklerinize anlamlı hediye',
              'Evlilik Yıldönümü: Çiftler için romantik ve şık hediye',
              'Tasarım Meraklıları: Sanat ve tasarım seven arkadaşlarınıza',
            ],
          },
          {
            title: 'Jizayn Farkı',
            items: [
              'Usta Marangozlar: Deneyimli ustalar tarafından özenle üretilir',
              'Geleneksel Teknik: Orijinal Kumiko tekniği korunarak uygulanır',
              'Türk Malı: %100 yerli üretim',
              'El Emeği: Seri üretim değil, her biri özel olarak yapılır',
              'Müşteri Memnuniyeti: Memnuniyetiniz bizim önceliğimiz',
            ],
          },
          {
            title: 'Kullanım ve Bakım Önerileri',
            items: [
              'Temizlik: Sadece nemli bez kullanın. Sert fırçalar ahşap yüzeye zarar verebilir. Yılda bir kez doğal yağla besleyin.',
              'Bakım: Yumuşak ve kuru bir bez ile silin. Kimyasal temizleyiciler kullanmayın. Direkt güneş ışığından uzak tutun.',
              'Yerleştirme: Dengeli bir yüzeye yerleştirin. Isı kaynaklarından en az 1 metre uzakta tutun. Nem oranı %40-60 arası idealdir.',
            ],
          },
        ],
        packageContents: [
          { text: '1 adet El Yapımı Kumiko Ahşap Masa Lambası' },
          { text: 'E14 duy soket (lamba başlığı içinde)' },
          { text: '1.5 metre şık siyah kumaş elektrik kablosu' },
          { text: 'Kablo üzerinde açma/kapama anahtarı' },
          { text: 'CE sertifikalı elektrik aksam' },
          { text: 'Kullanım ve bakım kılavuzu' },
          { text: 'Özel tasarım ambalaj - hediye için hazır' },
          { text: 'LED ampul dahil değildir (ayrıca temin edilmelidir)', included: false },
        ],
        importantNotes: [
          { title: 'El Yapımı Ürün:', text: 'Her lamba benzersizdir, küçük farklılıklar olabilir' },
          { title: 'Doğal Ahşap:', text: 'Ahşabın doğal dokusu ve renk tonlarında varyasyonlar normal ve beklenir' },
          { title: 'Kusur Değildir:', text: 'Bu doğal farklılıklar ürünü daha da özel kılar' },
          { title: 'Ampul Dahil Değil:', text: 'E14 duy tipi LED ampul ayrıca temin edilmelidir' },
          { title: 'Ampul Önerisi:', text: '2-5W sıcak beyaz LED ampul kullanın (2700K-3000K)' },
          { title: 'Kırılgandır:', text: 'Ahşap yapı hassastır, darbelere karşı dikkatli olun' },
          { title: 'Nem:', text: 'Banyo, mutfak gibi yüksek nemli alanlarda kullanmayın' },
        ],
        dimensions: '20 x 20 x 25 cm',
        materials: 'Masif maun ve çam ağacı',
        specifications: [
          'Geleneksel Kumiko tekniği',
          'Yapıştırıcısız montaj',
          'E14 duy',
          'CE sertifikalı'
        ],
        sku: 'JIZAYN-KUMIKO-001',
        gtin: undefined,
        availability: 'InStock',
        priceRange: {
          min: 8000,
          max: 8000,
          currency: 'TRY'
        },
        // TODO: Gerçek Shopier ürün linki ile değiştirin
        shopierUrl: 'https://www.shopier.com/jizayn',
        amazonUrl: undefined,
        amazonOffer: undefined,
        etsyUrl: undefined,
        etsyOffer: undefined,
        metaTitle: 'El Yapımı Kumiko Ahşap Masa Lambası | Jizayn',
        metaDescription: '400 yıllık Japon Kumiko tekniği ile üretilen el yapımı ahşap masa lambası. Doğal malzeme, benzersiz tasarım, modern dekorasyon için ideal.',
        metaKeywords: ['kumiko', 'ahşap lamba', 'masa lambası', 'japon sanatı', 'el yapımı'],
        faq: [
          {
            question: 'Ampul dahil mi?',
            answer: 'Hayır, E14 duy tipi LED ampul ayrıca temin edilmelidir. 2-5W sıcak beyaz LED ampul öneriyoruz.'
          },
          {
            question: 'Nasıl temizlenir?',
            answer: 'Kuru veya hafif nemli yumuşak bez ile silin. Kimyasal temizleyici kullanmayın.'
          }
        ],
        reviews: []
      },
      en: {
        slug: 'kumiko-wooden-table-lamp',
        name: 'Handmade Kumiko Wooden Table Lamp',
        description: 'Completely handmade wooden table lamp with 400-year-old Japanese Kumiko technique. Traditional woodworking without glue, geometric patterns and LED lighting create a unique decoration piece. Made from solid mahogany and pine wood, the lamp creates mesmerizing shadow patterns with light filtering through geometric designs.',
        images: [
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-ana-urun-isikli.webp',
            alt: 'Handmade Kumiko Wooden Table Lamp - Main Product View (Lit)',
            pinterestDescription: 'Handmade Kumiko wooden table lamp - main lit product photo'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-onden-gorunum-isikli.webp',
            alt: 'Kumiko Wooden Table Lamp - Front View (Lit)',
            pinterestDescription: 'Kumiko table lamp front view with warm light'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-isiksiz-urun-fotografi.webp',
            alt: 'Kumiko Wooden Table Lamp - Unlit Product Photo',
            pinterestDescription: 'Kumiko wooden table lamp unlit studio shot'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-yan-aci-gorunum.webp',
            alt: 'Kumiko Wooden Table Lamp - Side Angle View',
            pinterestDescription: 'Kumiko table lamp side angle detail view'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-ustten-uc-ceyrek-gorunum.webp',
            alt: 'Kumiko Wooden Table Lamp - Top Three-Quarter View',
            pinterestDescription: 'Kumiko table lamp top three-quarter angle'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-lamba-ust-panel-detayi.webp',
            alt: 'Kumiko Wooden Lamp - Top Panel Detail',
            pinterestDescription: 'Kumiko lamp top panel woodworking detail'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-lamba-kumiko-desen-yakin-detay.webp',
            alt: 'Kumiko Pattern Close-Up - Geometric Woodwork',
            pinterestDescription: 'Kumiko joinery technique geometric pattern close-up'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-karanlik-salon-ortami.webp',
            alt: 'Kumiko Table Lamp - Dark Living Room Setting',
            pinterestDescription: 'Kumiko table lamp in a dark living room atmosphere'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-karanlik-yatak-odasi-ortami.webp',
            alt: 'Kumiko Night Lamp - Dark Bedroom Setting',
            pinterestDescription: 'Kumiko night lamp creating a peaceful bedroom glow'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-okuma-kosesi-ortami.webp',
            alt: 'Kumiko Table Lamp - Reading Corner Setting',
            pinterestDescription: 'Kumiko table lamp in a cozy reading corner'
          },
          {
            url: '/images/products/Kumiko/kumiko-ahsap-masa-lambasi-antre-konsol-ustunde.webp',
            alt: 'Kumiko Table Lamp - On Entry Console',
            pinterestDescription: 'Kumiko table lamp on an entryway console table'
          }
        ],
        video: undefined,
        intro: 'The Handmade Kumiko Wooden Table Lamp is a special wooden table lamp handcrafted with the 400-year-old Japanese Kumiko art technique. A perfect combination of traditional woodworking and modern design, this unique product is made without glue, using only precise cutting and joinery techniques. It brings the warmth of natural wood and Far Eastern aesthetics to your home.',
        contentSections: [
          {
            title: 'What is Kumiko Art and Why is it Special?',
            body: 'Kumiko is a traditional woodworking art practiced in Japan since the 17th century. This technique creates complex geometric patterns by joining thin wooden rods without glue, using only precise cuts and joinery. Each piece is cut and placed with millimeter precision.',
          },
          {
            title: 'Why Choose This Table Lamp?',
            items: [
              'Traditional Art: 400-year-old Japanese Kumiko technique, completely handmade',
              'No Glue Production: All wooden parts joined with precise cuts and joinery',
              'Light Art: LED light creates fascinating shadow play through geometric patterns',
              'Natural Material: 100% solid natural wood - mahogany and pine combination',
            ],
          },
          {
            title: 'Usage Areas and Decoration Ideas',
            items: [
              'Bedroom: As a night lamp for a relaxing atmosphere',
              'Living Room: Reading lamp or decorative lighting',
              'Desk: Elegant accessory in modern office decoration',
              'Special Gift: Unforgettable gift for housewarming, anniversary',
            ],
          },
          {
            title: 'Light and Atmosphere',
            body: 'The biggest feature of the Kumiko lamp is the fascinating atmosphere created by light and wooden geometric patterns. The LED light source passes through the wooden rods, reflecting geometric shadow patterns on walls and ceiling. Especially at night, this light play adds a peaceful and warm ambiance to your space while providing sufficient light for reading.',
          },
          {
            title: 'Perfect Gift Option',
            body: 'The handmade Kumiko table lamp is an unforgettable choice for your special occasions and gift needs:',
            items: [
              'Housewarming: Meaningful gift for loved ones moving to a new home',
              'Wedding Anniversary: Romantic and elegant gift for couples',
              'Design Enthusiasts: For friends who love art and design',
            ],
          },
          {
            title: 'The Jizayn Difference',
            items: [
              'Master Craftsmen: Carefully crafted by experienced masters',
              'Traditional Technique: Original Kumiko technique preserved and applied',
              'Turkish Made: 100% domestic production',
              'Handcrafted: Not mass production, each made individually',
              'Customer Satisfaction: Your satisfaction is our priority',
            ],
          },
          {
            title: 'Usage and Care Recommendations',
            items: [
              'Cleaning: Use only a damp cloth. Hard brushes can damage the wood surface. Nourish with natural oil once a year.',
              'Care: Wipe with a soft, dry cloth. Do not use chemical cleaners. Keep away from direct sunlight.',
              'Placement: Place on a balanced surface. Keep at least 1 meter away from heat sources. Humidity between 40-60% is ideal.',
            ],
          },
        ],
        packageContents: [
          { text: '1x Handmade Kumiko Wooden Table Lamp' },
          { text: 'E14 socket (inside the lamp head)' },
          { text: '1.5 meter elegant black fabric power cable' },
          { text: 'On/off switch on the cable' },
          { text: 'CE certified electrical components' },
          { text: 'Usage and care guide' },
          { text: 'Special design packaging - ready for gifting' },
          { text: 'LED bulb is not included (must be purchased separately)', included: false },
        ],
        importantNotes: [
          { title: 'Handmade Product:', text: 'Each lamp is unique, small differences may occur' },
          { title: 'Natural Wood:', text: 'Variations in natural texture and color tones of wood are normal and expected' },
          { title: 'Not a Defect:', text: 'These natural differences make the product even more special' },
          { title: 'Bulb Not Included:', text: 'E14 socket type LED bulb must be purchased separately' },
          { title: 'Bulb Recommendation:', text: 'Use 2-5W warm white LED bulb (2700K-3000K)' },
          { title: 'Fragile:', text: 'Wood structure is delicate, be careful against impacts' },
          { title: 'Moisture:', text: 'Do not use in high humidity areas like bathrooms and kitchens' },
        ],
        dimensions: '20 x 20 x 25 cm (7.9 x 7.9 x 9.8 inches)',
        materials: 'Solid mahogany and pine wood',
        specifications: [
          'Traditional Kumiko technique',
          'No glue assembly',
          'E14 socket',
          'CE certified'
        ],
        sku: 'JIZAYN-KUMIKO-001',
        gtin: undefined,
        availability: 'InStock',
        priceRange: {
          min: 175,
          max: 175,
          currency: 'USD'
        },
        // TODO: Gerçek Shopier ürün linki ile değiştirin
        shopierUrl: 'https://www.shopier.com/jizayn',
        amazonUrl: undefined,
        amazonOffer: undefined,
        etsyUrl: undefined,
        etsyOffer: undefined,
        metaTitle: 'Handmade Kumiko Wooden Table Lamp | Jizayn',
        metaDescription: 'Handmade wooden table lamp crafted with 400-year-old Japanese Kumiko technique. Natural materials, unique design, perfect for modern decor.',
        metaKeywords: ['kumiko', 'wooden lamp', 'table lamp', 'japanese art', 'handmade'],
        faq: [
          {
            question: 'Is the bulb included?',
            answer: 'No, E14 socket LED bulb must be purchased separately. We recommend 2-5W warm white LED bulb.'
          },
          {
            question: 'How to clean?',
            answer: 'Wipe with a dry or slightly damp soft cloth. Do not use chemical cleaners.'
          }
        ],
        reviews: []
      }
    }
  },
  {
    id: 'kumiko-akari-asanoha',
    category: 'lighting',
    tags: ['kumiko', 'akari', 'asanoha', 'table-lamp', 'sapele', 'japanese', 'handmade'],
    createdAt: '2026-06-22T10:00:00.000Z',
    updatedAt: '2026-06-22T10:00:00.000Z',
    brand: {
      name: 'Jizayn',
      url: 'https://www.jizayn.com',
      logo: 'https://www.jizayn.com/JizaynLogo.svg'
    },
    isFeatured: false,
    locales: {
      tr: {
        slug: 'kumiko-akari-asanoha-masa-lambasi',
        name: 'El Yapımı Kumiko Akari Asanoha Masa Lambası – Sapelli',
        description: 'Geleneksel Japon Kumiko tekniğiyle elde üretilen, fener formunda Akari masa lambası. Dış çerçevesi sıcak koyu tonlu sapelli ahşap, iç kafes panelleri 1. sınıf sarı çam ağacından işlenmiştir. Panellerdeki Asanoha (kenevir yaprağı) deseni arasından süzülen ışık, mekânınıza huzurlu bir fener atmosferi taşır.',
        images: [
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-gunes-isiginda-konsol-ustunde.webp',
            alt: 'Kumiko Akari Asanoha Masa Lambası - Güneş Işığında Konsol Üstünde',
            pinterestDescription: 'Kumiko Akari Asanoha masa lambası güneş ışığında konsol üzerinde'
          },
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-olculu-urun-gorseli.webp',
            alt: 'Kumiko Akari Asanoha Masa Lambası - Ölçülü Ürün Görseli',
            pinterestDescription: 'Kumiko Akari Asanoha masa lambası ölçülü ürün fotoğrafı'
          },
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-ayna-onunde-konsol-ustunde.webp',
            alt: 'Kumiko Akari Asanoha Masa Lambası - Ayna Önünde Konsol Üstünde',
            pinterestDescription: 'Kumiko Akari Asanoha lamba ayna önünde konsol dekorasyonu'
          },
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-salon-sehpa-ustunde.webp',
            alt: 'Kumiko Akari Asanoha Masa Lambası - Salon Sehpa Üstünde',
            pinterestDescription: 'Kumiko Akari Asanoha masa lambası salon sehpası üzerinde'
          },
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-dogal-isikli-oturma-odasi.webp',
            alt: 'Kumiko Akari Asanoha Masa Lambası - Doğal Işıklı Oturma Odası',
            pinterestDescription: 'Kumiko Akari Asanoha lamba doğal ışıklı oturma odasında'
          },
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-komodin-ustunde-gece.webp',
            alt: 'Kumiko Akari Asanoha Gece Lambası - Komodin Üstünde',
            pinterestDescription: 'Kumiko Akari gece lambası komodin üzerinde sıcak ışık'
          },
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-gece-yatak-odasi-1.webp',
            alt: 'Kumiko Akari Asanoha Masa Lambası - Gece Yatak Odası Ortamı',
            pinterestDescription: 'Kumiko Akari Asanoha lamba gece yatak odası atmosferi'
          },
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-sicak-yatak-odasi-2.webp',
            alt: 'Kumiko Akari Asanoha Masa Lambası - Sıcak Yatak Odası Ortamı',
            pinterestDescription: 'Kumiko Akari Asanoha lamba sıcak yatak odası dekorasyonu'
          }
        ],
        video: undefined,
        intro: 'Kumiko Akari Asanoha Masa Lambası, geleneksel Japon Kumiko tekniğiyle elde üretilen, fener formunda bir aydınlatma eseridir. Dış çerçevesi sıcak ve koyu tonlu sapelli ahşaptan, iç kafes panelleri ise 1. sınıf sarı çam ağacından işlenmiştir. Panellerdeki Asanoha (kenevir yaprağı) deseni, Japon kültüründe büyüme, sağlık ve korumayı simgeler. Yakıldığında asanoha geometrisi arasından süzülen sıcak ışık, mekânınıza huzurlu bir fener atmosferi taşır.',
        contentSections: [
          {
            title: 'Asanoha Deseni ve Anlamı',
            body: 'Asanoha (kenevir yaprağı), Japon sanatında yüzyıllardır kullanılan, altıgen tabanlı yıldız benzeri bir Kumiko motifidir. Hızlı ve dik büyüyen kenevir bitkisinden esinlenen bu desen; büyüme, sağlık ve koruma anlamı taşır. Her bir parça yapıştırıcı kullanılmadan, yalnızca hassas kesim ve geçme tekniğiyle birleştirilir.',
          },
          {
            title: 'Neden Bu Lambayı Tercih Etmelisiniz?',
            items: [
              'Asanoha Kumiko Deseni: Elde kesilip geçme tekniğiyle birleştirilen kenevir yaprağı motifi',
              'İki Ahşap Bir Arada: Dışı sapelli, içi 1. sınıf sarı çam ile sıcak ahşap kontrastı',
              'Fener Formu: Dört ayaklı, zarif Japon feneri silüeti',
              'Hazır Aydınlatma: Gövde içinde E14 duy ve elektrik aksamı kurulu',
            ],
          },
          {
            title: 'Kullanım Alanları ve Dekorasyon Fikirleri',
            items: [
              'Yatak Odası: Gece lambası olarak rahatlatıcı atmosfer',
              'Oturma Odası: Okuma lambası veya dekoratif aksan aydınlatma',
              'Çalışma Masası: Modern ve doğal ofis dekorasyonu',
              'Özel Hediye: Ev açılışı ve yıldönümleri için anlamlı seçenek',
            ],
          },
          {
            title: 'Işık ve Atmosfer',
            body: 'Sarı çam panellerin ardındaki ışık kaynağı, Asanoha geometrisinin arasından süzülerek mekâna sıcak, dingin bir fener ışığı yayar. Sapelli dış çerçeve gündüzleri koyu ve şık bir görünüm sunarken, gece yakıldığında desenin sıcak tonlarını öne çıkarır.',
          },
          {
            title: 'Mükemmel Hediye Seçeneği',
            body: 'El yapımı Akari Asanoha masa lambası, özel günleriniz için unutulmaz bir hediyedir:',
            items: [
              'Ev Açılışı: Yeni eve taşınan sevdiklerinize anlamlı hediye',
              'Evlilik Yıldönümü: Çiftler için sıcak ve zarif bir seçim',
              'Tasarım Meraklıları: Japon estetiğini ve el sanatını sevenler için',
            ],
          },
          {
            title: 'Jizayn Farkı',
            items: [
              'Usta Marangozlar: Deneyimli ustalar tarafından özenle üretilir',
              'Geleneksel Teknik: Orijinal Kumiko geçme tekniği korunur',
              'Seçili Malzeme: Sapelli ve 1. sınıf sarı çam',
              'El Emeği: Seri üretim değil, her biri özel olarak yapılır',
              'Türk Malı: %100 yerli üretim',
            ],
          },
          {
            title: 'Kullanım ve Bakım Önerileri',
            items: [
              'Temizlik: Yumuşak, kuru veya hafif nemli bez kullanın. Sert fırça ve kimyasallardan kaçının.',
              'Bakım: Direkt güneş ışığından ve ısı kaynaklarından uzak tutun.',
              'Yerleştirme: Dengeli bir yüzeye yerleştirin. Nem oranı %40-60 arası idealdir.',
            ],
          },
        ],
        packageContents: [
          { text: '1 adet El Yapımı Kumiko Akari Asanoha Masa Lambası' },
          { text: 'E14 duy ve elektrik aksamı (gövde içinde kurulu)' },
          { text: 'Şık kumaş kaplı elektrik kablosu' },
          { text: 'Kablo üzerinde açma/kapama anahtarı' },
          { text: 'Kullanım ve bakım kılavuzu' },
          { text: 'Özel tasarım ambalaj - hediyeye hazır' },
          { text: 'LED ampul dahil değildir (ayrıca temin edilmelidir)', included: false },
        ],
        importantNotes: [
          { title: 'El Yapımı Ürün:', text: 'Her lamba benzersizdir, küçük farklılıklar olabilir' },
          { title: 'Doğal Ahşap:', text: 'Sapelli ve çam ağacının doku ve renk tonlarında varyasyonlar normaldir' },
          { title: 'Kusur Değildir:', text: 'Bu doğal farklılıklar ürünü daha da özel kılar' },
          { title: 'Ampul Dahil Değil:', text: 'E14 duy tipi LED ampul ayrıca temin edilmelidir' },
          { title: 'Ampul Önerisi:', text: '2-5W sıcak beyaz LED ampul kullanın (2700K-3000K)' },
          { title: 'Kırılgandır:', text: 'İnce ahşap kafes hassastır, darbelere karşı dikkatli olun' },
          { title: 'Nem:', text: 'Banyo, mutfak gibi yüksek nemli alanlarda kullanmayın' },
        ],
        dimensions: '15 x 15 x 30 cm',
        materials: 'Dış çerçeve: sapelli ahşap • İç kafes panel: 1. sınıf sarı çam',
        specifications: [
          'Asanoha Kumiko deseni',
          'Yapıştırıcısız geçme tekniği',
          'Dışı sapelli / içi 1. sınıf sarı çam',
          'E14 duy (gövde içinde kurulu)',
          'Fener formu, dört ayaklı'
        ],
        sku: 'JIZAYN-AKARI-ASANOHA-01',
        gtin: undefined,
        availability: 'InStock',
        priceRange: {
          min: 8000,
          max: 8000,
          currency: 'TRY'
        },
        // TODO: Gerçek Shopier ürün linki ile değiştirin
        shopierUrl: 'https://www.shopier.com/jizayn',
        amazonUrl: undefined,
        amazonOffer: undefined,
        etsyUrl: undefined,
        etsyOffer: undefined,
        metaTitle: 'Kumiko Akari Asanoha Masa Lambası – Sapelli | Jizayn',
        metaDescription: 'El yapımı Kumiko Akari Asanoha masa lambası. Dışı sapelli, içi 1. sınıf sarı çam, geleneksel Japon geçme tekniği. Fener formunda sıcak ahşap aydınlatma.',
        metaKeywords: ['kumiko', 'akari', 'asanoha', 'masa lambası', 'sapelli', 'japon fener', 'el yapımı ahşap lamba'],
        faq: [
          {
            question: 'Ampul dahil mi?',
            answer: 'Hayır, E14 duy tipi LED ampul ayrıca temin edilmelidir. 2-5W sıcak beyaz LED ampul öneriyoruz. Duy ve elektrik aksamı gövde içinde kuruludur.'
          },
          {
            question: 'Hangi ahşaplar kullanılıyor?',
            answer: 'Dış çerçeve sapelli ahşaptan, iç kafes panelleri 1. sınıf sarı çam ağacından yapılmıştır.'
          },
          {
            question: 'Nasıl temizlenir?',
            answer: 'Kuru veya hafif nemli yumuşak bez ile silin. Kimyasal temizleyici kullanmayın.'
          }
        ],
        reviews: []
      },
      en: {
        slug: 'kumiko-akari-asanoha-table-lamp',
        name: 'Handmade Kumiko Akari Asanoha Table Lamp – Sapele',
        description: 'Lantern-shaped Akari table lamp handcrafted with the traditional Japanese Kumiko technique. The outer frame is made of warm dark-toned Sapele wood, while the inner lattice panels are crafted from first-class yellow pine. Light filtering through the Asanoha (hemp leaf) pattern brings a peaceful lantern atmosphere to your space.',
        images: [
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-gunes-isiginda-konsol-ustunde.webp',
            alt: 'Kumiko Akari Asanoha Table Lamp - On Console in Sunlight',
            pinterestDescription: 'Kumiko Akari Asanoha table lamp on console in sunlight'
          },
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-olculu-urun-gorseli.webp',
            alt: 'Kumiko Akari Asanoha Table Lamp - Product Image with Dimensions',
            pinterestDescription: 'Kumiko Akari Asanoha table lamp measured product photo'
          },
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-ayna-onunde-konsol-ustunde.webp',
            alt: 'Kumiko Akari Asanoha Table Lamp - On Console in Front of Mirror',
            pinterestDescription: 'Kumiko Akari Asanoha lamp on console in front of mirror'
          },
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-salon-sehpa-ustunde.webp',
            alt: 'Kumiko Akari Asanoha Table Lamp - On Living Room Coffee Table',
            pinterestDescription: 'Kumiko Akari Asanoha table lamp on living room coffee table'
          },
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-dogal-isikli-oturma-odasi.webp',
            alt: 'Kumiko Akari Asanoha Table Lamp - Natural Light Living Room',
            pinterestDescription: 'Kumiko Akari Asanoha lamp in a naturally lit living room'
          },
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-komodin-ustunde-gece.webp',
            alt: 'Kumiko Akari Asanoha Night Lamp - On Nightstand',
            pinterestDescription: 'Kumiko Akari night lamp on nightstand with warm glow'
          },
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-gece-yatak-odasi-1.webp',
            alt: 'Kumiko Akari Asanoha Table Lamp - Night Bedroom Setting',
            pinterestDescription: 'Kumiko Akari Asanoha lamp in a night bedroom atmosphere'
          },
          {
            url: '/images/products/KumikoAkari/kumiko-ahsap-masa-lambasi-sicak-yatak-odasi-2.webp',
            alt: 'Kumiko Akari Asanoha Table Lamp - Warm Bedroom Setting',
            pinterestDescription: 'Kumiko Akari Asanoha lamp in a warm bedroom decor'
          }
        ],
        video: undefined,
        intro: 'The Kumiko Akari Asanoha Table Lamp is a lantern-shaped lighting piece handcrafted with the traditional Japanese Kumiko technique. Its outer frame is made of warm dark-toned Sapele wood, while the inner lattice panels are crafted from first-class yellow pine. The Asanoha (hemp leaf) pattern symbolizes growth, health and protection in Japanese culture. When lit, the warm light filtering through the asanoha geometry brings a peaceful lantern atmosphere to your space.',
        contentSections: [
          {
            title: 'The Asanoha Pattern and Its Meaning',
            body: 'Asanoha (hemp leaf) is a star-like, hexagon-based Kumiko motif used in Japanese art for centuries. Inspired by the fast, straight-growing hemp plant, it symbolizes growth, health and protection. Each piece is joined without glue, using only precise cutting and joinery.',
          },
          {
            title: 'Why Choose This Lamp?',
            items: [
              'Asanoha Kumiko Pattern: Hand-cut hemp leaf motif joined with traditional joinery',
              'Two Woods Combined: Sapele exterior with first-class yellow pine interior for a warm contrast',
              'Lantern Form: Elegant four-legged Japanese lantern silhouette',
              'Ready to Light: E14 socket and wiring pre-installed inside the body',
            ],
          },
          {
            title: 'Usage Areas and Decoration Ideas',
            items: [
              'Bedroom: As a night lamp for a relaxing atmosphere',
              'Living Room: Reading lamp or decorative accent lighting',
              'Desk: Modern and natural office decoration',
              'Special Gift: Meaningful choice for housewarmings and anniversaries',
            ],
          },
          {
            title: 'Light and Atmosphere',
            body: 'The light source behind the yellow pine panels filters through the Asanoha geometry, casting a warm, serene lantern glow. The Sapele outer frame looks dark and elegant during the day, while at night it highlights the warm tones of the pattern.',
          },
          {
            title: 'Perfect Gift Option',
            body: 'The handmade Akari Asanoha table lamp is an unforgettable gift for your special occasions:',
            items: [
              'Housewarming: Meaningful gift for loved ones moving to a new home',
              'Wedding Anniversary: A warm and elegant choice for couples',
              'Design Enthusiasts: For those who love Japanese aesthetics and craftsmanship',
            ],
          },
          {
            title: 'The Jizayn Difference',
            items: [
              'Master Craftsmen: Carefully crafted by experienced masters',
              'Traditional Technique: Original Kumiko joinery preserved',
              'Selected Materials: Sapele and first-class yellow pine',
              'Handcrafted: Not mass production, each made individually',
              'Turkish Made: 100% domestic production',
            ],
          },
          {
            title: 'Usage and Care Recommendations',
            items: [
              'Cleaning: Use a soft, dry or slightly damp cloth. Avoid hard brushes and chemicals.',
              'Care: Keep away from direct sunlight and heat sources.',
              'Placement: Place on a balanced surface. Humidity between 40-60% is ideal.',
            ],
          },
        ],
        packageContents: [
          { text: '1x Handmade Kumiko Akari Asanoha Table Lamp' },
          { text: 'E14 socket and wiring (pre-installed inside the body)' },
          { text: 'Elegant fabric-covered power cable' },
          { text: 'On/off switch on the cable' },
          { text: 'Usage and care guide' },
          { text: 'Special design packaging - ready for gifting' },
          { text: 'LED bulb is not included (must be purchased separately)', included: false },
        ],
        importantNotes: [
          { title: 'Handmade Product:', text: 'Each lamp is unique, small differences may occur' },
          { title: 'Natural Wood:', text: 'Variations in the texture and color of Sapele and pine are normal' },
          { title: 'Not a Defect:', text: 'These natural differences make the product even more special' },
          { title: 'Bulb Not Included:', text: 'E14 socket type LED bulb must be purchased separately' },
          { title: 'Bulb Recommendation:', text: 'Use 2-5W warm white LED bulb (2700K-3000K)' },
          { title: 'Fragile:', text: 'The thin wooden lattice is delicate, be careful against impacts' },
          { title: 'Moisture:', text: 'Do not use in high humidity areas like bathrooms and kitchens' },
        ],
        dimensions: '15 x 15 x 30 cm (5.9 x 5.9 x 11.8 inches)',
        materials: 'Outer frame: Sapele wood • Inner lattice panels: first-class yellow pine',
        specifications: [
          'Asanoha Kumiko pattern',
          'No glue joinery',
          'Sapele exterior / yellow pine interior',
          'E14 socket (pre-installed)',
          'Lantern form, four legs'
        ],
        sku: 'JIZAYN-AKARI-ASANOHA-01',
        gtin: undefined,
        availability: 'InStock',
        priceRange: {
          min: 175,
          max: 175,
          currency: 'USD'
        },
        // TODO: Gerçek Shopier ürün linki ile değiştirin
        shopierUrl: 'https://www.shopier.com/jizayn',
        amazonUrl: undefined,
        amazonOffer: undefined,
        etsyUrl: undefined,
        etsyOffer: undefined,
        metaTitle: 'Kumiko Akari Asanoha Table Lamp – Sapele | Jizayn',
        metaDescription: 'Handmade Kumiko Akari Asanoha table lamp. Sapele exterior, first-class yellow pine interior, traditional Japanese joinery. Lantern-shaped warm wooden lighting.',
        metaKeywords: ['kumiko', 'akari', 'asanoha', 'table lamp', 'sapele', 'japanese lantern', 'handmade wooden lamp'],
        faq: [
          {
            question: 'Is the bulb included?',
            answer: 'No, an E14 socket LED bulb must be purchased separately. We recommend a 2-5W warm white LED bulb. The socket and wiring are pre-installed inside the body.'
          },
          {
            question: 'Which woods are used?',
            answer: 'The outer frame is made of Sapele wood and the inner lattice panels are made of first-class yellow pine.'
          },
          {
            question: 'How to clean?',
            answer: 'Wipe with a dry or slightly damp soft cloth. Do not use chemical cleaners.'
          }
        ],
        reviews: []
      }
    }
  },
  {
    id: 'phoenix-wall-art',
    category: 'decor',
    tags: ['wall-art', 'phoenix', 'wood-sculpture', 'handmade', 'home-decor', '3d-art'],
    createdAt: '2026-06-30T10:00:00.000Z',
    updatedAt: '2026-06-30T10:00:00.000Z',
    brand: {
      name: 'Jizayn',
      url: 'https://www.jizayn.com',
      logo: 'https://www.jizayn.com/JizaynLogo.svg'
    },
    isFeatured: false,
    sortOrder: 3,
    locales: {
      tr: {
        slug: 'el-yapimi-anka-kusu-ahsap-duvar-sanati',
        name: 'El Yapımı Anka Kuşu Ahşap Duvar Sanatı',
        description: 'Katmanlı ahşap parçalardan elde üretilen, 90×95 cm boyutlarında etkileyici Anka Kuşu duvar dekoru. Doğal ahşap dokusu ile teal, turuncu ve ceviz tonlarının bir araya geldiği 3D duvar heykeli; oturma odası, antre ve ofis için modern dekoratif ahşap sanat eseri.',
        images: [
          {
            url: '/images/products/DuvarSanat/a_clean_well_lit_studio_style_image_of_a_decorati_3_batch_3.webp',
            alt: 'El Yapımı Anka Kuşu Ahşap Duvar Sanatı - Duvara Monte Görünüm',
            pinterestDescription: 'Katmanlı ahşap Anka Kuşu duvar heykeli duvar montaj görünümü'
          },
          {
            url: '/images/products/DuvarSanat/a_warm_moody_interior_architectural_scene_a_mode_6_batch_6.webp',
            alt: 'Anka Kuşu Ahşap Duvar Sanatı - Sıcak Atmosferli İç Mekân',
            pinterestDescription: 'Anka Kuşu ahşap duvar heykeli sıcak atmosferli modern iç mekânda'
          },
          {
            url: '/images/products/DuvarSanat/a_bright_modern_minimalist_interior_scene_with_a_2_batch_2.webp',
            alt: 'Anka Kuşu Duvar Sanatı - Modern Minimalist İç Mekân',
            pinterestDescription: 'Anka Kuşu ahşap duvar sanatı modern minimalist oturma odasında'
          },
          {
            url: '/images/products/DuvarSanat/interior_dining_room_scene_with_warm_natural_sunli_7_batch_7.webp',
            alt: 'Anka Kuşu Duvar Sanatı - Yemek Odası Dekorasyonu',
            pinterestDescription: 'Anka Kuşu duvar sanatı doğal ışıklı yemek odasında'
          },
          {
            url: '/images/products/DuvarSanat/a_bright_airy_minimalist_scandinavian_modern_liv_4_batch_4.webp',
            alt: 'Anka Kuşu Ahşap Duvar Sanatı - İskandinav Tarzı Salon',
            pinterestDescription: 'Phoenix ahşap duvar dekoru İskandinav tarzı aydınlık salonda'
          },
          {
            url: '/images/products/DuvarSanat/a_cozy_well_lit_home_office_interior_scene_warm_5_batch_5.webp',
            alt: 'Anka Kuşu Duvar Dekoru - Ev Ofisi İç Mekânı',
            pinterestDescription: 'El yapımı Anka Kuşu duvar sanatı ev ofisinde dekoratif aksan'
          },
          {
            url: '/images/products/DuvarSanat/a_bright_cozy_interior_scene_in_warm_natural_ligh_8_batch_8.webp',
            alt: 'Anka Kuşu Ahşap Duvar Sanatı - Doğal Işıklı Oturma Odası',
            pinterestDescription: 'Phoenix ahşap duvar dekoru doğal ışıklı oturma odası ortamında'
          },
          {
            url: '/images/products/DuvarSanat/a_clean_white_studio_graphic_product_image_with_a_1_batch_1.webp',
            alt: 'El Yapımı Anka Kuşu Ahşap Duvar Sanatı - 90×95 cm Ölçülü Ürün Görseli',
            pinterestDescription: 'El yapımı Anka Kuşu ahşap duvar sanatı 90x95 cm boyutlarında'
          }
        ],
        video: undefined,
        intro: 'El Yapımı Anka Kuşu Ahşap Duvar Sanatı, yeniden doğuşu ve zarafeti simgeleyen mitolojik Anka Kuşu formunda tasarlanmış, katmanlı ahşap parçalardan üretilen özel bir duvar heykelidir. 90 cm genişlik, 95 cm yükseklik ve 3,5 cm derinlik ölçüleriyle geniş duvarlarda güçlü bir dekoratif odak noktası oluşturur. Doğal ahşap dokusu; teal, turuncu ve ceviz tonlarıyla birleşerek modern ve sanatsal bir görünüm sunar.',
        contentSections: [
          {
            title: 'Anka Kuşu Sembolizmi ve Tasarım',
            body: 'Anka Kuşu, antik mitolojide yeniden doğuş, güç ve zarafetin simgesidir. Bu duvar sanatında kanatları yukarı açılmış dinamik bir Anka Kuşu silüeti, geometrik ahşap tüy katmanlarıyla üç boyutlu bir heykel estetiğine dönüştürülmüştür. Her parça özenle kesilip katmanlanarak derinlik ve hareket hissi yaratır.',
          },
          {
            title: 'Neden Bu Duvar Sanatını Tercih Etmelisiniz?',
            items: [
              'El Yapımı 3D Heykel: Katmanlı ahşap parçalarla derinlik kazanan duvar dekoru',
              'Etkileyici Boyut: 90×95 cm — geniş duvarlarda güçlü dekoratif odak noktası',
              'Renkli Ahşap Kontrastı: Doğal ahşap, teal, turuncu ve ceviz tonları',
              'Duvara Hazır: Montaj için uygun, ince profil (3,5 cm derinlik)',
            ],
          },
          {
            title: 'Kullanım Alanları ve Dekorasyon Fikirleri',
            items: [
              'Oturma Odası: Sofa arkasında statement duvar parçası',
              'Antre & Koridor: Giriş alanında etkileyici karşılama dekoru',
              'Ev Ofisi: Yaratıcı ve ilham verici çalışma alanı aksanı',
              'Yemek Odası: Sıcak ahşap tonlarıyla uyumlu duvar sanatı',
            ],
          },
          {
            title: 'Mekân ve Atmosfer',
            body: 'Anka Kuşu duvar sanatı, minimal ve modern iç mekânlarda doğal ahşabın sıcaklığını sanatsal bir ifadeyle birleştirir. Gün ışığında ahşap dokuları ve renk katmanları belirginleşir; akşam aydınlatmasıyla gölge oyunları derinlik katar. Japandi, modern rustik ve çağdaş dekorasyon stilleriyle uyumludur.',
          },
          {
            title: 'Mükemmel Hediye Seçeneği',
            body: 'El yapımı Anka Kuşu duvar sanatı, özel günler için anlamlı ve kalıcı bir hediyedir:',
            items: [
              'Ev Açılışı: Yeni eve taşınan sevdiklerinize sanatsal hediye',
              'Ofis Açılışı: Prestijli ve özgün ofis dekorasyonu',
              'Sanat & Tasarım Sevenler: El yapımı ahşap heykel koleksiyonu',
            ],
          },
          {
            title: 'Jizayn Farkı',
            items: [
              'Usta İşçilik: Deneyimli marangozlar tarafından elde üretilir',
              'Özgün Tasarım: Jizayn atölyesine özel Anka Kuşu formu',
              'Türk Malı: %100 yerli el emeği',
              'Kaliteli Malzeme: Seçilmiş masif ve renkli ahşap katmanlar',
            ],
          },
          {
            title: 'Montaj ve Bakım Önerileri',
            items: [
              'Montaj: Duvara vida veya askı aparatı ile sabitlenmelidir (aparat dahil değildir)',
              'Temizlik: Kuru veya hafif nemli yumuşak bez ile silin',
              'Konum: Direkt güneş ışığından ve yüksek nemli alanlardan uzak tutun',
              'Dikkat: Kırılgan ahşap parçalar — montaj sırasında dikkatli taşıyın',
            ],
          },
        ],
        packageContents: [
          { text: '1 adet El Yapımı Anka Kuşu Ahşap Duvar Sanatı' },
          { text: 'Özel koruyucu ambalaj' },
          { text: 'Montaj kılavuzu' },
          { text: 'Duvar montaj aparatı dahil değildir', included: false },
        ],
        importantNotes: [
          { title: 'El Yapımı Ürün:', text: 'Her parça benzersizdir, ahşap tonlarında küçük doğal farklılıklar olabilir' },
          { title: 'Doğal Ahşap:', text: 'Renk ve doku varyasyonları doğal ahşabın karakteristik özelliğidir' },
          { title: 'Montaj:', text: 'Duvara sabitleme kullanıcı tarafından yapılmalıdır; vida/askı aparatı dahil değildir' },
          { title: 'Boyut:', text: '90×95 cm geniş duvarlar için idealdir; küçük alanlarda orantıyı kontrol edin' },
          { title: 'Kırılgan:', text: 'Katmanlı ahşap yapı hassastır, taşıma ve montajda dikkatli olun' },
        ],
        dimensions: '90 x 95 x 3.5 cm (G x Y x D)',
        materials: 'Masif ahşap katmanlar — doğal, teal, turuncu ve ceviz tonlu ahşap',
        specifications: [
          '3D katmanlı ahşap heykel',
          'El yapımı montaj',
          'Duvar montajına uygun',
          '90×95 cm dekoratif boyut',
        ],
        sku: 'JIZAYN-PHOENIX-WALL-01',
        gtin: undefined,
        availability: 'InStock',
        priceRange: {
          min: 4000,
          max: 4000,
          currency: 'TRY'
        },
        shopierUrl: 'https://www.shopier.com/jizayn',
        amazonUrl: undefined,
        amazonOffer: undefined,
        etsyUrl: undefined,
        etsyOffer: undefined,
        metaTitle: 'El Yapımı Anka Kuşu Ahşap Duvar Sanatı 90×95 cm | Jizayn',
        metaDescription: 'Katmanlı ahşaptan el yapımı Anka Kuşu duvar sanatı. 90×95 cm, 3D heykel formu, teal ve turuncu ahşap tonları. Oturma odası, antre ve ofis için modern duvar dekoru.',
        metaKeywords: ['anka kuşu duvar sanatı', 'ahşap duvar dekoru', 'el yapımı duvar heykeli', 'phoenix wall art', '3d ahşap tablo', 'duvar dekorasyonu', 'Jizayn'],
        faq: [
          {
            question: 'Montaj aparatı dahil mi?',
            answer: 'Hayır, duvar montaj aparatı (vida/askı) dahil değildir. Ürün duvara sabitlenebilir yapıdadır; montaj kullanıcı tarafından yapılmalıdır.'
          },
          {
            question: 'Hangi odalarda kullanılabilir?',
            answer: 'Oturma odası, antre, yemek odası, ev ofisi ve geniş duvarlı tüm iç mekânlarda dekoratif duvar sanatı olarak kullanılabilir.'
          },
          {
            question: 'Nasıl temizlenir?',
            answer: 'Kuru veya hafif nemli yumuşak bez ile silin. Kimyasal temizleyici ve aşındırıcı bez kullanmayın.'
          },
          {
            question: 'Boyutlar nedir?',
            answer: 'Genişlik 90 cm, yükseklik 95 cm, derinlik 3,5 cm\'dir. Montaj öncesi duvar alanınızı ölçmenizi öneririz.'
          }
        ],
        reviews: []
      },
      en: {
        slug: 'handmade-phoenix-wooden-wall-art',
        name: 'Handmade Phoenix Wooden Wall Art',
        description: 'Striking phoenix wall decor handcrafted from layered wood panels, measuring 90×95 cm. A 3D wooden wall sculpture combining natural grain with teal, orange and walnut tones — modern decorative wood art for living rooms, entryways and offices.',
        images: [
          {
            url: '/images/products/DuvarSanat/a_clean_well_lit_studio_style_image_of_a_decorati_3_batch_3.webp',
            alt: 'Handmade Phoenix Wooden Wall Art - Wall-Mounted View',
            pinterestDescription: 'Layered wood phoenix wall sculpture mounted on wall'
          },
          {
            url: '/images/products/DuvarSanat/a_warm_moody_interior_architectural_scene_a_mode_6_batch_6.webp',
            alt: 'Phoenix Wooden Wall Art - Warm Moody Interior',
            pinterestDescription: 'Phoenix wood wall sculpture in warm modern interior'
          },
          {
            url: '/images/products/DuvarSanat/a_bright_modern_minimalist_interior_scene_with_a_2_batch_2.webp',
            alt: 'Phoenix Wall Art - Modern Minimalist Interior',
            pinterestDescription: 'Phoenix wooden wall art in modern minimalist living room'
          },
          {
            url: '/images/products/DuvarSanat/interior_dining_room_scene_with_warm_natural_sunli_7_batch_7.webp',
            alt: 'Phoenix Wall Art - Dining Room Decoration',
            pinterestDescription: 'Phoenix wall art in naturally lit dining room'
          },
          {
            url: '/images/products/DuvarSanat/a_bright_airy_minimalist_scandinavian_modern_liv_4_batch_4.webp',
            alt: 'Phoenix Wooden Wall Art - Scandinavian Style Living Room',
            pinterestDescription: 'Phoenix wood wall decor in bright Scandinavian living room'
          },
          {
            url: '/images/products/DuvarSanat/a_cozy_well_lit_home_office_interior_scene_warm_5_batch_5.webp',
            alt: 'Phoenix Wall Decor - Home Office Interior',
            pinterestDescription: 'Handmade phoenix wall art as home office accent'
          },
          {
            url: '/images/products/DuvarSanat/a_bright_cozy_interior_scene_in_warm_natural_ligh_8_batch_8.webp',
            alt: 'Phoenix Wooden Wall Art - Natural Light Living Room',
            pinterestDescription: 'Phoenix wooden wall decor in cozy living room with natural light'
          },
          {
            url: '/images/products/DuvarSanat/a_clean_white_studio_graphic_product_image_with_a_1_batch_1.webp',
            alt: 'Handmade Phoenix Wooden Wall Art - 90×95 cm Product Image with Dimensions',
            pinterestDescription: 'Handmade phoenix wooden wall art 90x95 cm dimensions'
          }
        ],
        video: undefined,
        intro: 'The Handmade Phoenix Wooden Wall Art is a unique wall sculpture crafted from layered wood panels in the form of the mythical phoenix — a symbol of rebirth and grace. At 90 cm wide, 95 cm tall and 3.5 cm deep, it creates a powerful decorative focal point on large walls. Natural wood grain combined with teal, orange and walnut tones delivers a modern, artistic statement piece.',
        contentSections: [
          {
            title: 'Phoenix Symbolism and Design',
            body: 'The phoenix is an ancient symbol of rebirth, strength and elegance. This wall art transforms a dynamic phoenix silhouette with wings spread upward into a three-dimensional sculpture through geometric layered wood feathers. Each piece is carefully cut and stacked to create depth and movement.',
          },
          {
            title: 'Why Choose This Wall Art?',
            items: [
              'Handmade 3D Sculpture: Layered wood panels creating depth and dimension',
              'Statement Size: 90×95 cm — a bold focal point for large walls',
              'Colored Wood Contrast: Natural wood with teal, orange and walnut tones',
              'Wall-Ready: Slim 3.5 cm profile suitable for wall mounting',
            ],
          },
          {
            title: 'Usage Areas and Decoration Ideas',
            items: [
              'Living Room: Statement piece behind the sofa',
              'Entryway & Hallway: Impressive welcome decor',
              'Home Office: Creative and inspiring workspace accent',
              'Dining Room: Warm wood tones complementing dining spaces',
            ],
          },
          {
            title: 'Space and Atmosphere',
            body: 'The phoenix wall art blends the warmth of natural wood with artistic expression in minimal and modern interiors. Daylight highlights wood textures and color layers; evening lighting adds shadow depth. Compatible with Japandi, modern rustic and contemporary decor styles.',
          },
          {
            title: 'Perfect Gift Option',
            body: 'Handmade phoenix wall art is a meaningful and lasting gift for special occasions:',
            items: [
              'Housewarming: Artistic gift for loved ones moving to a new home',
              'Office Opening: Prestigious and unique office decoration',
              'Art & Design Enthusiasts: Handmade wooden sculpture collection',
            ],
          },
          {
            title: 'The Jizayn Difference',
            items: [
              'Master Craftsmanship: Handcrafted by experienced woodworkers',
              'Original Design: Exclusive phoenix form from Jizayn workshop',
              'Turkish Made: 100% domestic hand labor',
              'Quality Materials: Selected solid and colored wood layers',
            ],
          },
          {
            title: 'Mounting and Care Recommendations',
            items: [
              'Mounting: Secure to wall with screws or hanging hardware (hardware not included)',
              'Cleaning: Wipe with a dry or slightly damp soft cloth',
              'Placement: Keep away from direct sunlight and high-humidity areas',
              'Caution: Fragile wood layers — handle carefully during mounting',
            ],
          },
        ],
        packageContents: [
          { text: '1× Handmade Phoenix Wooden Wall Art' },
          { text: 'Protective packaging' },
          { text: 'Mounting guide' },
          { text: 'Wall mounting hardware not included', included: false },
        ],
        importantNotes: [
          { title: 'Handmade Product:', text: 'Each piece is unique; small natural variations in wood tone may occur' },
          { title: 'Natural Wood:', text: 'Color and texture variations are characteristic of natural wood' },
          { title: 'Mounting:', text: 'Wall fastening must be done by the user; screws/hooks not included' },
          { title: 'Size:', text: '90×95 cm ideal for large walls; check proportions for smaller spaces' },
          { title: 'Fragile:', text: 'Layered wood structure is delicate — handle with care during transport and mounting' },
        ],
        dimensions: '90 x 95 x 3.5 cm (W x H x D)',
        materials: 'Solid wood layers — natural, teal, orange and walnut toned wood',
        specifications: [
          '3D layered wood sculpture',
          'Hand-assembled',
          'Wall-mount ready',
          '90×95 cm decorative size',
        ],
        sku: 'JIZAYN-PHOENIX-WALL-01',
        gtin: undefined,
        availability: 'InStock',
        priceRange: {
          min: 80,
          max: 80,
          currency: 'USD'
        },
        shopierUrl: 'https://www.shopier.com/jizayn',
        amazonUrl: undefined,
        amazonOffer: undefined,
        etsyUrl: undefined,
        etsyOffer: undefined,
        metaTitle: 'Handmade Phoenix Wooden Wall Art 90×95 cm | Jizayn',
        metaDescription: 'Handmade phoenix wall art from layered wood. 90×95 cm 3D sculpture with teal and orange wood tones. Modern wall decor for living room, entryway and office.',
        metaKeywords: ['phoenix wall art', 'wooden wall decor', 'handmade wall sculpture', '3d wood art', 'home decor', 'wall hanging', 'Jizayn'],
        faq: [
          {
            question: 'Is mounting hardware included?',
            answer: 'No, wall mounting hardware (screws/hooks) is not included. The piece is ready to be secured to the wall; mounting must be done by the user.'
          },
          {
            question: 'Which rooms is it suitable for?',
            answer: 'Living room, entryway, dining room, home office and any interior space with a large wall surface.'
          },
          {
            question: 'How to clean?',
            answer: 'Wipe with a dry or slightly damp soft cloth. Do not use chemical cleaners or abrasive cloths.'
          },
          {
            question: 'What are the dimensions?',
            answer: 'Width 90 cm, height 95 cm, depth 3.5 cm. We recommend measuring your wall space before mounting.'
          }
        ],
        reviews: []
      }
    }
  },
  {
    id: 'oak-coffee-table',
    category: 'furniture',
    tags: ['coffee-table', 'oak', 'spruce', 'solid-wood', 'drawers', 'handmade', 'living-room'],
    createdAt: '2026-11-24T10:00:00.000Z',
    updatedAt: '2026-11-24T12:00:00.000Z',
    brand: {
      name: 'Jizayn',
      url: 'https://www.jizayn.com',
      logo: 'https://www.jizayn.com/JizaynLogo.svg'
    },
    isFeatured: true,
    sortOrder: 4,
    locales: {
      tr: {
        slug: 'el-yapimi-cekmece-masif-ahsap-orta-sehpa',
        name: 'El Yapımı Çekmeceli Masif Ahşap Orta Sehpa',
        description: 'Altı çekmeceli, altında çıtalı raflı el yapımı masif ahşap orta sehpa. 100 x 70 x 50 cm. Oturma odasında kitap, sepet ve günlük eşya için hem tabla hem gizli çekmece hem açık raf sunar.',
        images: [
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-yan-aci.webp',
            alt: 'Jizayn orta sehpa - yan açı, altı çekmeceli masif ahşap',
            pinterestDescription: 'Jizayn çekmeceli orta sehpa yan açı oturma odası'
          },
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-onden.webp',
            alt: 'Jizayn orta sehpa - önden görünüm, kapalı çekmeceler',
            pinterestDescription: 'Jizayn masif ahşap orta sehpa önden kapalı çekmeceler'
          },
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-alcak-aci.webp',
            alt: 'Jizayn orta sehpa - alçak açı tabla ve kulplar',
            pinterestDescription: 'Jizayn orta sehpa alçak açı damar ve kulp detayı'
          },
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-cekmece-acik.webp',
            alt: 'Jizayn orta sehpa - açık çekmeceler',
            pinterestDescription: 'Jizayn orta sehpa çekmeceleri açık depolama'
          },
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-sepetli.webp',
            alt: 'Jizayn orta sehpa - alt rafta sepet ve battaniye',
            pinterestDescription: 'Jizayn orta sehpa alt çıtalı raf sepetli düzen'
          },
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-kulp-detay.webp',
            alt: 'Jizayn orta sehpa - kulp ve ahşap damar yakın detay',
            pinterestDescription: 'Jizayn orta sehpa yuvarlak kulp ve damar yakın plan'
          },
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-kullanim.webp',
            alt: 'Jizayn orta sehpa - kitap ve fincanla kullanım',
            pinterestDescription: 'Jizayn orta sehpa günlük kullanım oturma odası'
          },
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-gunes-golge.webp',
            alt: 'Jizayn orta sehpa - pencere ışığı ve gölge',
            pinterestDescription: 'Jizayn orta sehpa güneş ışığında gölge oyunlu'
          }
        ],
        video: undefined,
        intro: 'El Yapımı Çekmeceli Masif Ahşap Orta Sehpa, oturma odasının ortasında hem tabla hem depolama isteyenler için üretilmiş bir sehpadır. Uzun yüzde altı çekmece, altında çıtalı açık raf vardır. Aynı model iki ağaçtan yapılır: meşe veya ladin. Ölçü 100 x 70 x 50 cm.',
        contentSections: [
          {
            title: 'Tasarım',
            body: 'Dikdörtgen tabla, ön yüzde eşit bölünmüş altı çekmece ve siyah yuvarlak kulplar. Çekmecelerin altında, sepet, kitap ve örtü için çıtalı bir alt raf durur. Düz tabla servis, kitap ve vazo için geniş bir yüzey bırakır.',
          },
          {
            title: 'Ağaç Seçenekleri',
            items: [
              'Meşe',
              'Ladin',
              'İki seçenek de aynı ölçü ve aynı çekmeceli formdadır',
              'Masif ahşapta damar ve ton farkı her parçada değişir',
            ],
          },
          {
            title: 'Kullanım',
            items: [
              'Oturma odası: koltuk karşısında orta sehpa',
              'Çekmeceler: kumanda, not defteri ve küçük eşya',
              'Alt raf: sepet, kitap, battaniye',
              'Tabla: vazo, tepsi ve kitap',
            ],
          },
          {
            title: 'Jizayn Farkı',
            items: [
              'Atölyede el yapımı',
              'Masif meşe veya masif ladin',
              'Türk malı',
              'Seri üretim kalıbı değil, atölye işçiliği',
            ],
          },
          {
            title: 'Kullanım ve Bakım',
            items: [
              'Temizlik: kuru veya hafif nemli yumuşak bez. Kimyasal ve aşındırıcı bez kullanmayın.',
              'Sıvı ve ısı: bardak ve sıcak servis için altlık kullanın. Döküleni bekletmeden silin.',
              'Konum: direkt güneş ve ısı kaynağından uzak tutun. Yılda bir kez uygun ahşap bakım ürünü ile besleyin.',
            ],
          },
        ],
        packageContents: [
          { text: '1 adet el yapımı çekmeceli masif ahşap orta sehpa' },
          { text: '6 çekmece, gövde ile birlikte' },
          { text: 'Alt çıtalı raf' },
        ],
        importantNotes: [
          { title: 'Ağaç seçimi:', text: 'Meşe veya ladin. Siparişte ağaç seçilir. Fiyat için bize sorun.' },
          { title: 'El yapımı:', text: 'Damar ve renk tonu her parçada biraz değişir. Bu fark kusur değildir.' },
          { title: 'Ölçü:', text: '100 x 70 x 50 cm (uzunluk x genişlik x yükseklik). Yerleştirmeden önce alanı ölçün.' },
          { title: 'Doğal ahşap:', text: 'Mevsimle çok hafif çalışabilir. Aşırı kuru veya ıslak ortamda bırakmayın.' },
        ],
        careGuide: {
          name: 'Masif Ahşap Orta Sehpa Bakımı',
          description: 'Meşe veya ladin orta sehpanın yüzeyini ve çekmecelerini korumak için temel bakım.',
          steps: [
            { name: 'Günlük silme', text: 'Kuru veya hafif nemli yumuşak bir bezle silin. Sert sünger ve kimyasal temizleyici kullanmayın.' },
            { name: 'Sıvı ve ısı', text: 'Bardak ve sıcak tabak için altlık kullanın. Dökülen sıvıyı bekletmeden kurulayın.' },
            { name: 'Besleme', text: 'Direkt güneşten uzak tutun. Yılda bir kez ahşaba uygun bakım yağı veya bakım ürünü uygulayın.' },
          ],
        },
        dimensions: '100 x 70 x 50 cm (uzunluk x genişlik x yükseklik)',
        materials: 'Masif meşe veya masif ladin',
        specifications: [
          '6 çekmece',
          'Alt çıtalı raf',
          'El yapımı masif ahşap',
          '100 x 70 x 50 cm',
        ],
        sku: 'JIZAYN-SEHPA-001',
        gtin: undefined,
        availability: 'InStock',
        priceRange: {
          min: 30000,
          max: 40000,
          currency: 'TRY'
        },
        shopierUrl: 'https://www.shopier.com/jizayn',
        amazonUrl: undefined,
        amazonOffer: undefined,
        etsyUrl: undefined,
        etsyOffer: undefined,
        metaTitle: 'El Yapımı Çekmeceli Masif Ahşap Orta Sehpa 100 cm | Jizayn',
        metaDescription: 'Altı çekmeceli, alt raflı el yapımı masif ahşap orta sehpa. 100 x 70 x 50 cm. Oturma odası için Jizayn.',
        metaKeywords: ['meşe sehpa', 'orta sehpa', 'çekmeceli sehpa', 'masif ahşap sehpa', 'ladin sehpa', 'el yapımı sehpa', 'Jizayn'],
        faq: [
          {
            question: 'Fiyat nedir?',
            answer: 'Fiyat ağaç türüne (meşe veya ladin) göre değişir. Güncel fiyat için bize sorun. Siparişte ağaç seçilir.'
          },
          {
            question: 'Ölçüleri nedir?',
            answer: 'Uzunluk 100 cm, genişlik 70 cm, yükseklik 50 cm.'
          },
          {
            question: 'Kaç çekmece var?',
            answer: 'Uzun yüzde altı çekmece ve altında çıtalı bir açık raf vardır.'
          },
          {
            question: 'Nasıl temizlenir?',
            answer: 'Kuru veya hafif nemli yumuşak bezle silin. Kimyasal temizleyici kullanmayın. Bardak ve sıcak servis için altlık kullanın.'
          }
        ],
        reviews: []
      },
      en: {
        slug: 'handmade-solid-wood-drawer-coffee-table',
        name: 'Handmade Solid Wood Drawer Coffee Table',
        description: 'Handmade solid wood coffee table with six drawers and a slatted lower shelf. 100 x 70 x 50 cm. A living-room table with a clear top, closed storage and an open shelf.',
        images: [
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-yan-aci.webp',
            alt: 'Jizayn coffee table - three-quarter view, six drawers',
            pinterestDescription: 'Jizayn drawer coffee table three-quarter living room view'
          },
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-onden.webp',
            alt: 'Jizayn coffee table - front view, closed drawers',
            pinterestDescription: 'Jizayn solid wood coffee table front with closed drawers'
          },
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-alcak-aci.webp',
            alt: 'Jizayn coffee table - low angle top and knobs',
            pinterestDescription: 'Jizayn coffee table low angle grain and knobs'
          },
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-cekmece-acik.webp',
            alt: 'Jizayn coffee table - drawers open',
            pinterestDescription: 'Jizayn coffee table with drawers open for storage'
          },
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-sepetli.webp',
            alt: 'Jizayn coffee table - basket and blanket on lower shelf',
            pinterestDescription: 'Jizayn coffee table slatted shelf with basket and throw'
          },
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-kulp-detay.webp',
            alt: 'Jizayn coffee table - knob and wood grain close-up',
            pinterestDescription: 'Jizayn coffee table round knob and grain detail'
          },
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-kullanim.webp',
            alt: 'Jizayn coffee table - books and mug in use',
            pinterestDescription: 'Jizayn coffee table everyday living room use'
          },
          {
            url: '/images/products/MeseSehpa/jizayn-orta-sehpa-gunes-golge.webp',
            alt: 'Jizayn coffee table - window light and shadows',
            pinterestDescription: 'Jizayn coffee table in sunlight with window shadows'
          }
        ],
        video: undefined,
        intro: 'The Handmade Solid Wood Drawer Coffee Table is built for a living room that needs both a clear top and storage. Six drawers run along the long side, with a slatted shelf underneath. The same form is made in two woods: spruce and oak. Size is 100 x 70 x 50 cm.',
        contentSections: [
          {
            title: 'Design',
            body: 'A rectangular top, six equal drawers on the long face and round black knobs. Below the drawers, a slatted shelf holds baskets, books and throws. The top stays open for a tray, a vase or a stack of books.',
          },
          {
            title: 'Wood Options',
            items: [
              'Spruce',
              'Oak',
              'Both options share the same size and the same six-drawer form',
              'Grain and tone vary from piece to piece in solid wood',
            ],
          },
          {
            title: 'Use',
            items: [
              'Living room: coffee table in front of the sofa',
              'Drawers: remotes, notebooks and small items',
              'Lower shelf: baskets, books, blankets',
              'Top: vase, tray and books',
            ],
          },
          {
            title: 'The Jizayn Difference',
            items: [
              'Handmade in the workshop',
              'Solid oak or solid spruce',
              'Made in Turkey',
              'Workshop work, not a factory mould',
            ],
          },
          {
            title: 'Use and Care',
            items: [
              'Cleaning: dry or slightly damp soft cloth. No chemicals or abrasive pads.',
              'Liquid and heat: use coasters and trivets. Wipe spills immediately.',
              'Placement: keep out of direct sun and away from heat. Feed once a year with a wood-safe finish.',
            ],
          },
        ],
        packageContents: [
          { text: '1 handmade solid wood coffee table with drawers' },
          { text: '6 drawers, fitted in the body' },
          { text: 'Slatted lower shelf' },
        ],
        importantNotes: [
          { title: 'Wood choice:', text: 'Spruce or oak. The wood is chosen when you order. Ask us for the price.' },
          { title: 'Handmade:', text: 'Grain and colour shift slightly from piece to piece. That variation is not a defect.' },
          { title: 'Size:', text: '100 x 70 x 50 cm (length x width x height). Measure the spot before you place it.' },
          { title: 'Solid wood:', text: 'It can move slightly with the seasons. Do not leave it in a very dry or very damp room.' },
        ],
        careGuide: {
          name: 'Solid Wood Coffee Table Care',
          description: 'Basic care for an oak or spruce coffee table, the top and the drawers.',
          steps: [
            { name: 'Daily wipe', text: 'Wipe with a dry or slightly damp soft cloth. Do not use harsh sponges or chemical cleaners.' },
            { name: 'Liquid and heat', text: 'Use coasters and trivets. Dry spills right away.' },
            { name: 'Feeding', text: 'Keep it out of direct sun. Once a year, apply a finish made for wood furniture.' },
          ],
        },
        dimensions: '100 x 70 x 50 cm (length x width x height)',
        materials: 'Solid oak or solid spruce',
        specifications: [
          '6 drawers',
          'Slatted lower shelf',
          'Handmade solid wood',
          '100 x 70 x 50 cm',
        ],
        sku: 'JIZAYN-SEHPA-001',
        gtin: undefined,
        availability: 'InStock',
        priceRange: {
          min: 857,
          max: 1143,
          currency: 'USD'
        },
        shopierUrl: 'https://www.shopier.com/jizayn',
        amazonUrl: undefined,
        amazonOffer: undefined,
        etsyUrl: undefined,
        etsyOffer: undefined,
        metaTitle: 'Handmade Solid Wood Drawer Coffee Table 100 cm | Jizayn',
        metaDescription: 'Handmade solid wood coffee table with six drawers and a lower shelf. 100 x 70 x 50 cm. Made by Jizayn.',
        metaKeywords: ['oak coffee table', 'solid wood coffee table', 'drawer coffee table', 'spruce coffee table', 'handmade coffee table', 'living room table', 'Jizayn'],
        faq: [
          {
            question: 'How much does it cost?',
            answer: 'The price depends on the wood (spruce or oak). Ask us for the current price. You choose the wood when you order.'
          },
          {
            question: 'What are the dimensions?',
            answer: 'Length 100 cm, width 70 cm, height 50 cm.'
          },
          {
            question: 'How many drawers?',
            answer: 'Six drawers on the long side, plus a slatted open shelf underneath.'
          },
          {
            question: 'How do I clean it?',
            answer: 'Wipe with a dry or slightly damp soft cloth. Do not use chemical cleaners. Use coasters and trivets.'
          }
        ],
        reviews: []
      }
    }
  },
  {
    id: 'solid-wood-library',
    category: 'furniture',
    tags: ['library', 'bookcase', 'cabinet', 'spruce', 'solid-wood', 'handmade', 'living-room'],
    createdAt: '2026-11-24T12:00:00.000Z',
    updatedAt: '2026-11-24T12:00:00.000Z',
    brand: {
      name: 'Jizayn',
      url: 'https://www.jizayn.com',
      logo: 'https://www.jizayn.com/JizaynLogo.svg'
    },
    isFeatured: true,
    sortOrder: 5,
    locales: {
      tr: {
        slug: 'el-yapimi-masif-ahsap-kutuphane',
        name: 'El Yapımı Masif Ahşap Kütüphane',
        description: 'İki gövdeli el yapımı masif ladin kütüphane. Üstte açık raflar, altta iki çekmece ve panjurlu kapaklı dolap. 200 cm en, 230 cm yükseklik, alt derinlik 50 cm, üst derinlik 35 cm. Arka panel kavak kontraplak. Yapım süresi yaklaşık 6 hafta.',
        images: [
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-klasik.webp',
            alt: 'Jizayn el yapımı masif ahşap kütüphane - klasik salon görünümü, kitaplı raflar ve panjurlu dolap',
            pinterestDescription: 'Jizayn el yapımı masif ahşap kütüphane klasik salon ortamında'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-atolye.webp',
            alt: 'Jizayn el yapımı masif ahşap kütüphane - atölyede ham görünüm',
            pinterestDescription: 'Jizayn masif ladin kütüphane atölyede üretim sonrası'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-mese-kitapli.webp',
            alt: 'Jizayn masif ahşap kütüphane - kitaplı dolu raflar',
            pinterestDescription: 'Jizayn çift gövdeli kütüphane kitap ve dekorla dolu'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-mese-salon.webp',
            alt: 'Jizayn ahşap kütüphane - aydınlık oturma odası',
            pinterestDescription: 'Jizayn masif ahşap kütüphane pencere kenarı salonda'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-mese-kapak-acik.webp',
            alt: 'Jizayn kütüphane - alt panjurlu kapak açık',
            pinterestDescription: 'Jizayn kütüphane alt dolap kapağı açık iç raf'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-mese-yakin.webp',
            alt: 'Jizayn masif ahşap kütüphane - yakın detay',
            pinterestDescription: 'Jizayn kütüphane taç silme ve flütlü dikme detayı'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-mese-ortam.webp',
            alt: 'Jizayn ahşap kütüphane - salon ortamı',
            pinterestDescription: 'Jizayn kütüphane klasik salon düzeninde'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-mese-yan.webp',
            alt: 'Jizayn masif ahşap kütüphane - yan açı',
            pinterestDescription: 'Jizayn çift gövdeli kütüphane yan üç çeyrek açı'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-ceviz-olculu.webp',
            alt: 'Jizayn ahşap kütüphane - koyu tonlu görünüm',
            pinterestDescription: 'Jizayn kütüphane koyu ahşap tonunda ölçü bağlamlı görünüm'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-ceviz-pencere.webp',
            alt: 'Jizayn masif ahşap kütüphane - pencere ışığında',
            pinterestDescription: 'Jizayn kütüphane doğal pencere ışığında yan görünüm'
          }
        ],
        video: undefined,
        intro: 'El Yapımı Masif Ahşap Kütüphane, salon veya çalışma odası için üretilmiş çift gövdeli bir kitaplık-dolap birimidir. Üst bölümde açık raflar, altta iki çekmece ve panjurlu kapaklı dolap vardır. Gövde masif ladin, arka panel kavak kontraplaktır. Ölçü: 200 cm en, 230 cm yükseklik, alt derinlik 50 cm, üst derinlik 35 cm. Atölyede yapım süresi yaklaşık 6 haftadır.',
        contentSections: [
          {
            title: 'Tasarım',
            body: 'İki dikey gövde yan yana durur. Üstte taç silmeli açık raflar, yanlarda flütlü dikmeler vardır. Alt kaide gövdeden biraz daha derindir: iki çekmece ve dört panjurlu kapak. Kapaklar açılınca alt depolama görünür.',
          },
          {
            title: 'Malzeme ve Üretim',
            items: [
              'Gövde: masif ladin',
              'Arka panel: kavak kontraplak',
              'Atölyede el işçiliği',
              'Yapım süresi: yaklaşık 6 hafta',
            ],
          },
          {
            title: 'Ölçüler',
            items: [
              'En: 200 cm',
              'Yükseklik: 230 cm',
              'Alt derinlik: 50 cm',
              'Üst derinlik: 35 cm',
            ],
          },
          {
            title: 'Kullanım',
            items: [
              'Salon: kitap ve dekor için duvar kütüphanesi',
              'Çalışma odası: dosya, kutu ve kitap',
              'Alt dolap: görünmesini istemediğiniz eşya',
              'Çekmeceler: küçük aksesuar ve evrak',
            ],
          },
          {
            title: 'Jizayn Farkı',
            items: [
              'Atölyede siparişe göre üretilir',
              'Seri üretim kalıbı değil, yerli el emeği',
              'Büyük ölçü: 200 x 230 cm duvar odağı',
              'Türk malı',
            ],
          },
          {
            title: 'Kullanım ve Bakım',
            items: [
              'Temizlik: kuru veya hafif nemli yumuşak bez. Kimyasal kullanmayın.',
              'Yük: raflara aşırı ağır yığmayın; ağırlığı dengeli dağıtın.',
              'Konum: direkt güneş ve nemden uzak tutun. Duvara sabitlemeyi öneririz.',
            ],
          },
        ],
        packageContents: [
          { text: '1 adet el yapımı masif ahşap kütüphane (üst + alt gövde)' },
          { text: '2 çekmece ve panjurlu kapaklı alt dolap' },
          { text: 'Montaj / sabitleme aparatı dahil değildir', included: false },
        ],
        importantNotes: [
          { title: 'Fiyat:', text: 'Fiyat için bize sorun.' },
          { title: 'Yapım süresi:', text: 'Sipariş sonrası yaklaşık 6 hafta.' },
          { title: 'Malzeme:', text: 'Gövde masif ladin, arka panel kavak kontraplak.' },
          { title: 'Görseller:', text: 'Atölye fotoğrafı gerçek üründür. Ortam görselleri tasarımı farklı ahşap tonlarında gösterir; sipariş ladin gövdeye göredir.' },
          { title: 'El yapımı:', text: 'Damar ve ton farkı normaldir.' },
          { title: 'Montaj:', text: 'Büyük ve ağırdır; taşıma ve duvara sabitleme kullanıcıya aittir.' },
        ],
        careGuide: {
          name: 'Masif Ahşap Kütüphane Bakımı',
          description: 'Ladin gövdeli kütüphanenin yüzey ve raf bakımı.',
          steps: [
            { name: 'Toz alma', text: 'Kuru veya hafif nemli yumuşak bezle silin. Aşındırıcı bez ve kimyasal kullanmayın.' },
            { name: 'Raf yükü', text: 'Ağır kitapları alt raflara yakın ve dengeli yerleştirin. Tek noktaya aşırı yük binmesin.' },
            { name: 'Konum', text: 'Direkt güneş, kalorifer yanı ve nemli alanlardan uzak tutun. Devrilme riskine karşı sabitleyin.' },
          ],
        },
        dimensions: '200 x 230 cm (en x yükseklik); alt derinlik 50 cm, üst derinlik 35 cm',
        materials: 'Masif ladin gövde, kavak kontraplak arka panel',
        specifications: [
          'Çift gövdeli kütüphane',
          'Üst açık raflar + alt panjurlu dolap',
          '2 çekmece',
          'Yapım süresi ~6 hafta',
        ],
        sku: 'JIZAYN-KUTUPHANE-001',
        gtin: undefined,
        availability: 'InStock',
        priceRange: {
          min: 130000,
          max: 130000,
          currency: 'TRY'
        },
        shopierUrl: 'https://www.shopier.com/jizayn',
        amazonUrl: undefined,
        amazonOffer: undefined,
        etsyUrl: undefined,
        etsyOffer: undefined,
        metaTitle: 'El Yapımı Masif Ahşap Kütüphane 200×230 cm | Jizayn',
        metaDescription: 'Masif ladin el yapımı kütüphane. 200 cm en, 230 cm yükseklik, alt 50 cm / üst 35 cm derinlik. İki çekmece, panjurlu alt dolap. Yapım ~6 hafta.',
        metaKeywords: ['ahşap kütüphane', 'masif kütüphane', 'el yapımı kitaplık', 'ladin kütüphane', 'dolaplı kitaplık', 'Jizayn'],
        faq: [
          {
            question: 'Fiyat nedir?',
            answer: 'Güncel fiyat için bize sorun. Ölçü ve ağaç seçimine göre netleşir.'
          },
          {
            question: 'Hangi ağaçtan yapılıyor?',
            answer: 'Gövde masif ladindir. Arka panel kavak kontraplaktır.'
          },
          {
            question: 'Ölçüleri nedir?',
            answer: 'En 200 cm, yükseklik 230 cm, alt derinlik 50 cm, üst derinlik 35 cm.'
          },
          {
            question: 'Ne kadar sürede hazır olur?',
            answer: 'Sipariş sonrası yapım süresi yaklaşık 6 haftadır.'
          },
          {
            question: 'Montaj dahil mi?',
            answer: 'Hayır. Ürün büyük ve ağırdır; taşıma ve duvara sabitleme kullanıcıya aittir. Sabitleme aparatı dahil değildir.'
          }
        ],
        reviews: []
      },
      en: {
        slug: 'handmade-solid-wood-library-bookcase',
        name: 'Handmade Solid Wood Library Bookcase',
        description: 'Handmade two-bay solid spruce library. Open upper shelves, two drawers and louvered cupboard doors below. 200 cm wide, 230 cm high, lower depth 50 cm, upper depth 35 cm. Poplar plywood back. About 6 weeks to build.',
        images: [
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-klasik.webp',
            alt: 'Jizayn handmade solid wood library - classic living room view with books and louvered cupboard',
            pinterestDescription: 'Jizayn handmade solid wood library in a classic living room'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-atolye.webp',
            alt: 'Jizayn handmade solid wood library - workshop view',
            pinterestDescription: 'Jizayn solid spruce library in the workshop after build'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-mese-kitapli.webp',
            alt: 'Jizayn solid wood library - shelves with books',
            pinterestDescription: 'Jizayn two-bay library filled with books and decor'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-mese-salon.webp',
            alt: 'Jizayn wood library - bright living room',
            pinterestDescription: 'Jizayn solid wood library by a living-room window'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-mese-kapak-acik.webp',
            alt: 'Jizayn library - lower louvered door open',
            pinterestDescription: 'Jizayn library lower cupboard door open showing shelf'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-mese-yakin.webp',
            alt: 'Jizayn solid wood library - close detail',
            pinterestDescription: 'Jizayn library crown molding and fluted pilaster detail'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-mese-ortam.webp',
            alt: 'Jizayn wood library - living room setting',
            pinterestDescription: 'Jizayn library in a classic living room'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-mese-yan.webp',
            alt: 'Jizayn solid wood library - three-quarter view',
            pinterestDescription: 'Jizayn two-bay library three-quarter angle'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-ceviz-olculu.webp',
            alt: 'Jizayn wood library - darker tone view',
            pinterestDescription: 'Jizayn library in a darker wood tone'
          },
          {
            url: '/images/products/Kutuphane/jizayn-kutuphane-ceviz-pencere.webp',
            alt: 'Jizayn solid wood library - by the window',
            pinterestDescription: 'Jizayn library in natural window light'
          }
        ],
        video: undefined,
        intro: 'The Handmade Solid Wood Library Bookcase is a two-bay bookcase-cabinet for a living room or study. Open shelves above, two drawers and louvered cupboard doors below. The body is solid spruce; the back is poplar plywood. Size: 200 cm wide, 230 cm high, lower depth 50 cm, upper depth 35 cm. Workshop build time is about 6 weeks.',
        contentSections: [
          {
            title: 'Design',
            body: 'Two vertical bays stand side by side. Above: open shelves with crown molding and fluted pilasters. Below: a deeper base with two drawers and four louvered doors. Open a door and the lower storage is clear.',
          },
          {
            title: 'Material and Build',
            items: [
              'Body: solid spruce',
              'Back panel: poplar plywood',
              'Handmade in the workshop',
              'Build time: about 6 weeks',
            ],
          },
          {
            title: 'Dimensions',
            items: [
              'Width: 200 cm',
              'Height: 230 cm',
              'Lower depth: 50 cm',
              'Upper depth: 35 cm',
            ],
          },
          {
            title: 'Use',
            items: [
              'Living room: wall library for books and decor',
              'Study: files, boxes and books',
              'Lower cupboard: items you want out of sight',
              'Drawers: small accessories and papers',
            ],
          },
          {
            title: 'The Jizayn Difference',
            items: [
              'Built to order in the workshop',
              'Domestic handwork, not a factory mould',
              'Large scale: 200 x 230 cm wall presence',
              'Made in Turkey',
            ],
          },
          {
            title: 'Use and Care',
            items: [
              'Cleaning: dry or slightly damp soft cloth. No chemicals.',
              'Load: do not stack extreme weight on one shelf; spread the load.',
              'Placement: keep out of direct sun and damp rooms. Wall anchoring is recommended.',
            ],
          },
        ],
        packageContents: [
          { text: '1 handmade solid wood library (upper + lower body)' },
          { text: '2 drawers and louvered lower cupboard' },
          { text: 'Mounting / anchoring hardware not included', included: false },
        ],
        importantNotes: [
          { title: 'Price:', text: 'Ask us for the price.' },
          { title: 'Build time:', text: 'About 6 weeks after order.' },
          { title: 'Material:', text: 'Solid spruce body, poplar plywood back.' },
          { title: 'Images:', text: 'The workshop photo is the real piece. Lifestyle shots show the design in other wood tones; the ordered body is spruce.' },
          { title: 'Handmade:', text: 'Grain and tone variation is normal.' },
          { title: 'Mounting:', text: 'It is large and heavy; transport and wall anchoring are the buyer’s responsibility.' },
        ],
        careGuide: {
          name: 'Solid Wood Library Care',
          description: 'Basic care for a spruce-bodied library bookcase.',
          steps: [
            { name: 'Dusting', text: 'Wipe with a dry or slightly damp soft cloth. No abrasive pads or chemicals.' },
            { name: 'Shelf load', text: 'Put heavier books lower and spread the weight. Avoid one overloaded point.' },
            { name: 'Placement', text: 'Keep away from direct sun, radiators and damp rooms. Anchor it against tipping.' },
          ],
        },
        dimensions: '200 x 230 cm (W x H); lower depth 50 cm, upper depth 35 cm',
        materials: 'Solid spruce body, poplar plywood back panel',
        specifications: [
          'Two-bay library',
          'Open upper shelves + louvered lower cupboard',
          '2 drawers',
          'Build time ~6 weeks',
        ],
        sku: 'JIZAYN-KUTUPHANE-001',
        gtin: undefined,
        availability: 'InStock',
        priceRange: {
          min: 3714,
          max: 3714,
          currency: 'USD'
        },
        shopierUrl: 'https://www.shopier.com/jizayn',
        amazonUrl: undefined,
        amazonOffer: undefined,
        etsyUrl: undefined,
        etsyOffer: undefined,
        metaTitle: 'Handmade Solid Wood Library Bookcase 200×230 cm | Jizayn',
        metaDescription: 'Handmade solid spruce library. 200 cm wide, 230 cm high, lower depth 50 cm / upper 35 cm. Two drawers, louvered cupboard. About 6 weeks to build.',
        metaKeywords: ['wood library', 'solid wood bookcase', 'handmade bookcase', 'spruce library', 'cabinet bookcase', 'Jizayn'],
        faq: [
          {
            question: 'What is the price?',
            answer: 'Ask us for the current price. It is confirmed by size and wood choice.'
          },
          {
            question: 'What wood is it made from?',
            answer: 'The body is solid spruce. The back panel is poplar plywood.'
          },
          {
            question: 'What are the dimensions?',
            answer: 'Width 200 cm, height 230 cm, lower depth 50 cm, upper depth 35 cm.'
          },
          {
            question: 'How long does it take?',
            answer: 'Build time after order is about 6 weeks.'
          },
          {
            question: 'Is mounting included?',
            answer: 'No. The piece is large and heavy; transport and wall anchoring are the buyer’s responsibility. Anchoring hardware is not included.'
          }
        ],
        reviews: []
      }
    }
  },
  {
    id: 'floral-walnut-sofa',
    category: 'furniture',
    tags: ['sofa', 'settee', 'chaise', 'walnut', 'beech', 'handmade', 'floral', 'living-room'],
    createdAt: '2026-12-02T12:00:00.000Z',
    updatedAt: '2026-12-02T12:00:00.000Z',
    brand: {
      name: 'Jizayn',
      url: 'https://www.jizayn.com',
      logo: 'https://www.jizayn.com/JizaynLogo.svg'
    },
    isFeatured: true,
    sortOrder: 6,
    locales: {
      tr: {
        slug: 'el-yapimi-cicek-desenli-ceviz-detayli-kanepe',
        name: 'El Yapımı Çiçek Desenli Ceviz Detaylı Kanepe',
        description: 'El yapımı ahşap iskeletli, çiçek desenli baskı kumaşlı kanepe. Oval ahşap çerçeveli kadife sırt, yuvarlak yastık ve torna ceviz ayaklar. Ceviz veya kayın; diğer ağaçlar siparişe göre. Yaklaşık 165 x 70 x 90 cm. Yapım süresi 2 hafta.',
        images: [
          {
            url: '/images/products/Kanepe/jizayn-kanepe-on-gorunum.webp',
            alt: 'Jizayn çiçek desenli ceviz detaylı kanepe - ön görünüm, kahverengi kadife sırt ve torna ayaklar',
            pinterestDescription: 'Jizayn el yapımı çiçek desenli ahşap kanepe ceviz torna ayaklı'
          },
          {
            url: '/images/products/Kanepe/jizayn-kanepe-sicak-isik.webp',
            alt: 'Jizayn çiçek desenli kanepe - sıcak ışıkta salon ortamı',
            pinterestDescription: 'Jizayn çiçek desenli ahşap kanepe sıcak ışıklı oturma odasında'
          },
          {
            url: '/images/products/Kanepe/jizayn-kanepe-pencere-isigi.webp',
            alt: 'Jizayn çiçek desenli kanepe - pencere ışığında üst açı',
            pinterestDescription: 'Jizayn ahşap çerçeveli çiçek desenli kanepe pencere ışığında'
          },
          {
            url: '/images/products/Kanepe/jizayn-kanepe-lale-papatya-yakin.webp',
            alt: 'Jizayn çiçek desenli kanepe - lale ve papatya desenli kumaş yakın plan',
            pinterestDescription: 'Jizayn kanepe lale ve papatya desenli kumaş detayı'
          },
          {
            url: '/images/products/Kanepe/jizayn-kanepe-kumas-ceviz-ayak.webp',
            alt: 'Jizayn çiçek desenli kanepe - kumaş ve ceviz torna ayak detayı',
            pinterestDescription: 'Jizayn kanepe ceviz torna ayak ve kadife oturak detayı'
          }
        ],
        video: undefined,
        intro: 'El Yapımı Çiçek Desenli Ceviz Detaylı Kanepe, salon, yatak odası veya giriş için üretilmiş şezlong formunda bir kanepedir. Oval ahşap çerçeveli sırt, yuvarlak yastık ve torna ayaklar atölyede el işçiliğiyle yapılır. Kumaş, çiçek desenli baskı kumaştır; sırt ve oturağın bir bölümü kahverengi kadife ile birleşir. İskelet ceviz veya kayından yapılır; diğer ağaçlar siparişe göre seçilebilir. Ölçü yaklaşık 165 x 70 x 90 cm, yapım süresi 2 haftadır.',
        contentSections: [
          {
            title: 'Tasarım',
            body: 'Tek tarafı yükselen oval sırt, yanında yuvarlak bir yastık ve yumuşak kıvrımlı bir oturak vardır. Oturağın bir bölümü krem zeminli çiçek desenli kumaş, diğer bölümü kahverengi kadifedir. Alt kasa dalgalı hatlıdır; altında torna işlenmiş altı ayak durur.',
          },
          {
            title: 'Malzeme ve Üretim',
            items: [
              'İskelet ve ayaklar: ceviz veya kayın ahşap',
              'Diğer ağaç türleri: siparişe göre',
              'Kumaş: çiçek desenli baskı kumaş + kadife',
              'Atölyede el işçiliği',
              'Yapım süresi: 2 hafta',
            ],
          },
          {
            title: 'Ölçüler (yaklaşık)',
            items: [
              'En: yaklaşık 165 cm',
              'Derinlik: yaklaşık 70 cm',
              'Yükseklik (sırt dahil): yaklaşık 90 cm',
              'Kesin ölçü, siparişte alanınıza göre belirlenir.',
            ],
          },
          {
            title: 'Kullanım',
            items: [
              'Salon: pencere önü veya duvar kenarı oturma köşesi',
              'Yatak odası: yatak ucu veya okuma köşesi',
              'Giriş / koridor: şık oturma alanı',
            ],
          },
          {
            title: 'Jizayn Farkı',
            items: [
              'Atölyede siparişe göre üretilir',
              'Ahşap türü ve kumaş seçilebilir',
              'Seri üretim kalıbı değil, yerli el emeği',
              'Türk malı',
            ],
          },
          {
            title: 'Kullanım ve Bakım',
            items: [
              'Kumaş: kuru fırça veya elektrikli süpürge (düşük emiş). Islak bezle ovmayın.',
              'Ahşap: kuru veya hafif nemli yumuşak bez. Kimyasal kullanmayın.',
              'Konum: direkt güneş, kalorifer yanı ve nemden uzak tutun.',
            ],
          },
        ],
        packageContents: [
          { text: '1 adet el yapımı çiçek desenli ahşap kanepe' },
          { text: 'Yuvarlak sırt yastığı (kanepe ile birlikte)' },
          { text: 'Yan sehpa, halı ve dekor ürünleri dahil değildir', included: false },
        ],
        importantNotes: [
          { title: 'Fiyat:', text: 'Fiyat için bize sorun.' },
          { title: 'Yapım süresi:', text: 'Sipariş sonrası yaklaşık 2 hafta.' },
          { title: 'Malzeme:', text: 'Ceviz veya kayın ahşap; diğer ağaçlar siparişe göre. Kumaş baskı kumaştır.' },
          { title: 'Ölçü:', text: 'Ölçüler yaklaşıktır; kesin ölçü sipariş sırasında netleştirilir.' },
          { title: 'Görseller:', text: 'Görseller tasarımı gösterir. Ahşap tonu, kumaş deseni ve renk tonu siparişe göre farklılık gösterebilir.' },
          { title: 'El yapımı:', text: 'Damar ve ton farkı normaldir.' },
        ],
        careGuide: {
          name: 'Ahşap İskeletli Kumaş Kanepe Bakımı',
          description: 'Ahşap ayak ve kumaş yüzey için temel bakım.',
          steps: [
            { name: 'Kumaş temizliği', text: 'Düzenli olarak kuru fırça veya düşük emişli süpürgeyle tozu alın. Leke olursa hemen kuru bezle bastırın, ovmayın.' },
            { name: 'Ahşap bakımı', text: 'Ayak ve çerçeveyi kuru veya hafif nemli yumuşak bezle silin. Aşındırıcı ve kimyasal kullanmayın.' },
            { name: 'Konum', text: 'Direkt güneşten ve kalorifer yanından uzak tutun; kumaş solabilir, ahşap çatlayabilir.' },
          ],
        },
        dimensions: 'Yaklaşık 165 x 70 x 90 cm (en x derinlik x yükseklik)',
        materials: 'Ceviz veya kayın ahşap iskelet ve ayaklar (diğer ağaçlar siparişe göre), çiçek desenli baskı kumaş ve kadife',
        specifications: [
          'Şezlong formunda kanepe',
          'Oval ahşap çerçeveli sırt + yuvarlak yastık',
          'Torna ahşap ayaklar',
          'Yapım süresi 2 hafta',
        ],
        sku: 'JIZAYN-KANEPE-001',
        gtin: undefined,
        availability: 'InStock',
        priceRange: {
          min: 150000,
          max: 150000,
          currency: 'TRY'
        },
        shopierUrl: 'https://www.shopier.com/jizayn',
        amazonUrl: undefined,
        amazonOffer: undefined,
        etsyUrl: undefined,
        etsyOffer: undefined,
        metaTitle: 'El Yapımı Çiçek Desenli Ahşap Kanepe, Ceviz Detaylı | Jizayn',
        metaDescription: 'Ceviz veya kayın el yapımı ahşap kanepe. Çiçek desenli baskı kumaş, kadife sırt, torna ayaklar. Yaklaşık 165 x 70 x 90 cm. Yapım 2 hafta.',
        metaKeywords: ['ahşap kanepe', 'el yapımı kanepe', 'ceviz kanepe', 'çiçek desenli kanepe', 'şezlong kanepe', 'Jizayn'],
        faq: [
          {
            question: 'Hangi ağaçtan yapılıyor?',
            answer: 'Standart olarak ceviz veya kayın. Diğer ağaç türleri siparişe göre yapılabilir.'
          },
          {
            question: 'Kumaş nasıl?',
            answer: 'Çiçek desenli baskı kumaş kullanılır; sırt ve oturağın bir bölümü kahverengi kadifedir.'
          },
          {
            question: 'Ölçüleri nedir?',
            answer: 'Yaklaşık 165 cm en, 70 cm derinlik, 90 cm yükseklik. Kesin ölçü sipariş sırasında netleştirilir.'
          },
          {
            question: 'Ne kadar sürede hazır olur?',
            answer: 'Sipariş sonrası yapım süresi yaklaşık 2 haftadır.'
          },
          {
            question: 'Fiyat nedir?',
            answer: 'Güncel fiyat için bize sorun. Ağaç türü ve ölçüye göre netleşir.'
          }
        ],
        reviews: []
      },
      en: {
        slug: 'handmade-floral-print-walnut-detail-sofa',
        name: 'Handmade Floral Print Sofa with Walnut Details',
        description: 'Handmade wooden-frame sofa with floral print fabric. Oval wood-framed velvet back, round bolster and turned walnut legs. Walnut or beech; other woods on request. About 165 x 70 x 90 cm. Build time 2 weeks.',
        images: [
          {
            url: '/images/products/Kanepe/jizayn-kanepe-on-gorunum.webp',
            alt: 'Jizayn floral print sofa with walnut details - front view, brown velvet back and turned legs',
            pinterestDescription: 'Jizayn handmade floral print wooden sofa with turned walnut legs'
          },
          {
            url: '/images/products/Kanepe/jizayn-kanepe-sicak-isik.webp',
            alt: 'Jizayn floral print sofa - warm light living room setting',
            pinterestDescription: 'Jizayn floral print wooden sofa in a warm-lit living room'
          },
          {
            url: '/images/products/Kanepe/jizayn-kanepe-pencere-isigi.webp',
            alt: 'Jizayn floral print sofa - high angle in window light',
            pinterestDescription: 'Jizayn wood-framed floral sofa in window light'
          },
          {
            url: '/images/products/Kanepe/jizayn-kanepe-lale-papatya-yakin.webp',
            alt: 'Jizayn floral print sofa - close-up of tulip and daisy fabric',
            pinterestDescription: 'Jizayn sofa tulip and daisy print fabric detail'
          },
          {
            url: '/images/products/Kanepe/jizayn-kanepe-kumas-ceviz-ayak.webp',
            alt: 'Jizayn floral print sofa - fabric and turned walnut leg detail',
            pinterestDescription: 'Jizayn sofa turned walnut leg and velvet seat detail'
          }
        ],
        video: undefined,
        intro: 'The Handmade Floral Print Sofa with Walnut Details is a chaise-style sofa for a living room, bedroom or hallway. The oval wood-framed back, round bolster and turned legs are made by hand in the workshop. The fabric is a floral print; part of the back and seat is joined with brown velvet. The frame is walnut or beech; other woods can be chosen on request. Size is about 165 x 70 x 90 cm and build time is 2 weeks.',
        contentSections: [
          {
            title: 'Design',
            body: 'One side of the oval back rises, with a round bolster beside it and a softly curved seat. Part of the seat is cream floral print fabric, the rest is brown velvet. The apron has a wavy line, and six turned legs sit beneath it.',
          },
          {
            title: 'Material and Build',
            items: [
              'Frame and legs: walnut or beech',
              'Other woods: on request',
              'Fabric: floral print fabric + velvet',
              'Handmade in the workshop',
              'Build time: 2 weeks',
            ],
          },
          {
            title: 'Dimensions (approximate)',
            items: [
              'Width: about 165 cm',
              'Depth: about 70 cm',
              'Height (with back): about 90 cm',
              'Final size is set at order to suit your space.',
            ],
          },
          {
            title: 'Use',
            items: [
              'Living room: window or wall-side seating corner',
              'Bedroom: foot of the bed or reading corner',
              'Hallway / entry: an elegant seat',
            ],
          },
          {
            title: 'The Jizayn Difference',
            items: [
              'Built to order in the workshop',
              'Wood type and fabric can be chosen',
              'Domestic handwork, not a factory mould',
              'Made in Turkey',
            ],
          },
          {
            title: 'Use and Care',
            items: [
              'Fabric: dry brush or low-suction vacuum. Do not rub with a wet cloth.',
              'Wood: dry or slightly damp soft cloth. No chemicals.',
              'Placement: keep out of direct sun, radiators and damp.',
            ],
          },
        ],
        packageContents: [
          { text: '1 handmade floral print wooden sofa' },
          { text: 'Round back bolster (with the sofa)' },
          { text: 'Side table, rug and decor not included', included: false },
        ],
        importantNotes: [
          { title: 'Price:', text: 'Ask us for the price.' },
          { title: 'Build time:', text: 'About 2 weeks after order.' },
          { title: 'Material:', text: 'Walnut or beech; other woods on request. The fabric is a printed fabric.' },
          { title: 'Size:', text: 'Dimensions are approximate; the final size is confirmed at order.' },
          { title: 'Images:', text: 'Images show the design. Wood tone, fabric pattern and color may vary with the order.' },
          { title: 'Handmade:', text: 'Grain and tone variation is normal.' },
        ],
        careGuide: {
          name: 'Wood-Frame Fabric Sofa Care',
          description: 'Basic care for the wooden legs and fabric surface.',
          steps: [
            { name: 'Fabric cleaning', text: 'Dust regularly with a dry brush or low-suction vacuum. Blot spills at once with a dry cloth; do not rub.' },
            { name: 'Wood care', text: 'Wipe legs and frame with a dry or slightly damp soft cloth. No abrasives or chemicals.' },
            { name: 'Placement', text: 'Keep away from direct sun and radiators; fabric can fade and wood can crack.' },
          ],
        },
        dimensions: 'About 165 x 70 x 90 cm (W x D x H)',
        materials: 'Walnut or beech frame and legs (other woods on request), floral print fabric and velvet',
        specifications: [
          'Chaise-style sofa',
          'Oval wood-framed back + round bolster',
          'Turned wooden legs',
          'Build time 2 weeks',
        ],
        sku: 'JIZAYN-KANEPE-001',
        gtin: undefined,
        availability: 'InStock',
        priceRange: {
          min: 4286,
          max: 4286,
          currency: 'USD'
        },
        shopierUrl: 'https://www.shopier.com/jizayn',
        amazonUrl: undefined,
        amazonOffer: undefined,
        etsyUrl: undefined,
        etsyOffer: undefined,
        metaTitle: 'Handmade Floral Print Wooden Sofa, Walnut Details | Jizayn',
        metaDescription: 'Handmade walnut or beech wooden sofa. Floral print fabric, velvet back, turned legs. About 165 x 70 x 90 cm. 2 weeks to build.',
        metaKeywords: ['wooden sofa', 'handmade sofa', 'walnut sofa', 'floral sofa', 'chaise sofa', 'Jizayn'],
        faq: [
          {
            question: 'What wood is it made from?',
            answer: 'Walnut or beech as standard. Other woods can be made on request.'
          },
          {
            question: 'What is the fabric?',
            answer: 'A floral print fabric; part of the back and seat is brown velvet.'
          },
          {
            question: 'What are the dimensions?',
            answer: 'About 165 cm wide, 70 cm deep, 90 cm high. The final size is confirmed at order.'
          },
          {
            question: 'How long does it take?',
            answer: 'Build time after order is about 2 weeks.'
          },
          {
            question: 'What is the price?',
            answer: 'Ask us for the current price. It depends on the wood and size.'
          }
        ],
        reviews: []
      }
    }
  },
  {
    id: 'navy-bobbin-bergere',
    category: 'furniture',
    tags: ['armchair', 'bergere', 'bobbin', 'turned-wood', 'navy', 'handmade', 'living-room'],
    createdAt: '2026-12-04T13:00:00.000Z',
    updatedAt: '2026-12-04T13:00:00.000Z',
    brand: {
      name: 'Jizayn',
      url: 'https://www.jizayn.com',
      logo: 'https://www.jizayn.com/JizaynLogo.svg'
    },
    isFeatured: true,
    sortOrder: 7,
    locales: {
      tr: {
        slug: 'el-yapimi-lacivert-desenli-torna-ahsap-berjer',
        name: 'El Yapımı Lacivert Desenli Torna Ahşap Berjer',
        description: 'El yapımı torna (boncuk) işçilikli ahşap berjer. Koyu ahşap iskelet, krem zemin üzerinde lacivert geometrik desenli kumaş ve lacivert ikat bel yastığı. Tekli berjer veya eşleşen salon takımı siparişe göre üretilir.',
        images: [
          {
            url: '/images/products/Berjer/jizayn-berjer-on-gorunum.webp',
            alt: 'Jizayn lacivert desenli torna ahşap berjer - ön görünüm',
            pinterestDescription: 'Jizayn el yapımı lacivert desenli torna ahşap berjer ön görünüm'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-yan-profil.webp',
            alt: 'Jizayn lacivert desenli torna ahşap berjer - yan profil',
            pinterestDescription: 'Jizayn torna ahşap berjer yan profil lacivert krem kumaş'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-arka.webp',
            alt: 'Jizayn lacivert desenli torna ahşap berjer - arka görünüm, oyma ahşap işçilik',
            pinterestDescription: 'Jizayn berjer arka görünüm boncuk torna işçiliği'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-sicak-isik-1.webp',
            alt: 'Jizayn lacivert-krem ahşap koltuk - sıcak ışıkta',
            pinterestDescription: 'Jizayn lacivert krem ahşap berjer sıcak ışıkta'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-sicak-isik-2.webp',
            alt: 'Jizayn lacivert dokulu ahşap koltuk - sıcak ışıkta yakın görünüm',
            pinterestDescription: 'Jizayn lacivert dokulu ahşap koltuk sıcak ışık'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-salon-set.webp',
            alt: 'Jizayn torna ahşap berjer ve eşleşen salon takımı - dört koltuklu Türk salonu',
            pinterestDescription: 'Jizayn el yapımı torna ahşap salon takımı İstanbul tablolu salon'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-salon-istanbul-1.webp',
            alt: 'Jizayn klasik oturma odası - İstanbul tablosu altında lacivert berjer takımı',
            pinterestDescription: 'Jizayn klasik ahşap berjer takımı İstanbul tablolu oturma odası'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-salon-istanbul-2.webp',
            alt: 'Jizayn klasik salon görünümü - İstanbul tablosu ve torna ahşap koltuklar',
            pinterestDescription: 'Jizayn torna ahşap koltuklar klasik İstanbul tablolu salon'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-salon-yuksek-aci.webp',
            alt: 'Jizayn İstanbul tablolu salon - yüksek açıdan torna ahşap oturma grubu',
            pinterestDescription: 'Jizayn ahşap salon takımı yüksek açı İstanbul tablosu'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-salon-pencere.webp',
            alt: 'Jizayn pencereden görünen İstanbul tablolu salon - torna ahşap berjerler',
            pinterestDescription: 'Jizayn pencere ışığında İstanbul tablolu ahşap salon'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-atolye-1.webp',
            alt: 'Jizayn atölyesinde ahşap sandalye / berjer yapımı',
            pinterestDescription: 'Jizayn atölyesinde el yapımı ahşap berjer üretimi'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-atolye-2.webp',
            alt: 'Jizayn ahşap sandalye yapım atölyesi - torna parçalar',
            pinterestDescription: 'Jizayn ahşap berjer yapım atölyesi torna işçiliği'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-atolye-3.webp',
            alt: 'Jizayn ahşap sandalye yapım atölyesi - üretim aşaması',
            pinterestDescription: 'Jizayn atölyede ahşap koltuk iskeleti üretimi'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-atolye-4.webp',
            alt: 'Jizayn atölyesinde berjer yapım aşaması',
            pinterestDescription: 'Jizayn ahşap berjer yapım aşaması atölye'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-iskelet-montaj.webp',
            alt: 'Jizayn torna ahşap berjer iskeleti montaj aşaması - mengene ile tutturma',
            pinterestDescription: 'Jizayn el yapımı torna ahşap berjer iskelet montajı'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-iskelet-2.webp',
            alt: 'Jizayn torna ahşap berjer iskeleti - atölye görünümü',
            pinterestDescription: 'Jizayn torna ahşap berjer iskeleti atölyede'
          }
        ],
        video: undefined,
        intro: 'El Yapımı Lacivert Desenli Torna Ahşap Berjer, atölyede el işçiliğiyle üretilen klasik bir oturma parçasıdır. Koyu ahşap iskelette boncuk (torna) detaylar ayak, kol ve sırt dikmelerinde tekrar eder. Oturak ve sırt, krem zemin üzerinde lacivert geometrik desenli kumaşla kaplanır; üzerine lacivert-beyaz ikat bel yastığı gelir. Tekli berjer olarak veya eşleşen kanepe ve berjerlerden oluşan salon takımı olarak sipariş edilebilir.',
        contentSections: [
          {
            title: 'Tasarım',
            body: 'Yüksek sırtlı berjer formu; dikey torna milleri, boncuklu kolçaklar ve torna ayaklar. Kumaş krem zeminli, küçük lacivert geometrik desenlidir. Bel yastığı lacivert-beyaz ikat / geometrik desendedir.',
          },
          {
            title: 'Malzeme ve Üretim',
            items: [
              'İskelet: masif ahşap, torna (boncuk) işçiliği',
              'Ağaç türü ve ahşap tonu: siparişe göre',
              'Kumaş: krem zemin, lacivert geometrik desen',
              'Bel yastığı: lacivert-beyaz ikat desenli',
              'Atölyede el işçiliği',
              'Tekli berjer veya eşleşen salon takımı',
            ],
          },
          {
            title: 'Ölçüler',
            items: [
              'Ölçüler sipariş sırasında alanınıza göre netleştirilir.',
              'Tekli berjer veya kanepe + berjer takımı olarak üretilebilir.',
            ],
          },
          {
            title: 'Kullanım',
            items: [
              'Salon: tekli vurgu koltuğu veya tam oturma grubu',
              'Oturma odası / misafir salonu',
              'Okuma köşesi',
            ],
          },
          {
            title: 'Jizayn Farkı',
            items: [
              'Atölyede siparişe göre üretilir',
              'Ahşap türü, ton ve kumaş seçilebilir',
              'Seri üretim kalıbı değil, yerli el emeği',
              'Türk malı',
            ],
          },
          {
            title: 'Kullanım ve Bakım',
            items: [
              'Kumaş: kuru fırça veya elektrikli süpürge (düşük emiş). Islak bezle ovmayın.',
              'Ahşap: kuru veya hafif nemli yumuşak bez. Kimyasal kullanmayın.',
              'Konum: direkt güneş, kalorifer yanı ve nemden uzak tutun.',
            ],
          },
        ],
        packageContents: [
          { text: '1 adet el yapımı torna ahşap berjer (veya sipariş edilen salon takımı)' },
          { text: 'Lacivert ikat bel yastığı' },
          { text: 'Sehpa, halı ve dekor ürünleri dahil değildir', included: false },
        ],
        importantNotes: [
          { title: 'Fiyat:', text: 'Fiyat için bize sorun. Tekli berjer veya salon takımına göre değişir.' },
          { title: 'Yapım süresi:', text: 'Sipariş sonrası süre, adet ve modele göre atölyede bildirilir.' },
          { title: 'Malzeme:', text: 'Masif ahşap torna iskelet; ağaç türü ve kumaş siparişe göre seçilir.' },
          { title: 'Ölçü:', text: 'Ölçüler sipariş sırasında netleştirilir.' },
          { title: 'Görseller:', text: 'Görseller tasarımı gösterir. Ahşap tonu, kumaş deseni ve renk tonu siparişe göre farklılık gösterebilir. Salon görselleri eşleşen takım seçeneğini gösterir.' },
          { title: 'El yapımı:', text: 'Damar ve ton farkı normaldir.' },
        ],
        careGuide: {
          name: 'Ahşap İskeletli Kumaş Berjer Bakımı',
          description: 'Torna ahşap iskelet ve kumaş yüzey için temel bakım.',
          steps: [
            { name: 'Kumaş temizliği', text: 'Düzenli olarak kuru fırça veya düşük emişli süpürgeyle tozu alın. Leke olursa hemen kuru bezle bastırın, ovmayın.' },
            { name: 'Ahşap bakımı', text: 'Ayak, kol ve torna detayları kuru veya hafif nemli yumuşak bezle silin. Aşındırıcı ve kimyasal kullanmayın.' },
            { name: 'Konum', text: 'Direkt güneşten ve kalorifer yanından uzak tutun; kumaş solabilir, ahşap çatlayabilir.' },
          ],
        },
        dimensions: 'Sipariş sırasında netleştirilir',
        materials: 'Masif ahşap torna (boncuk) iskelet, krem-lacivert geometrik desenli kumaş, lacivert ikat bel yastığı',
        specifications: [
          'Torna (boncuk) ahşap berjer',
          'Lacivert geometrik desenli kumaş + ikat yastık',
          'Tekli veya salon takımı seçeneği',
          'Atölyede el işçiliği',
        ],
        sku: 'JIZAYN-BERJER-001',
        gtin: undefined,
        availability: 'InStock',
        priceRange: {
          min: 0,
          max: 0,
          currency: 'TRY'
        },
        shopierUrl: 'https://www.shopier.com/jizayn',
        amazonUrl: undefined,
        amazonOffer: undefined,
        etsyUrl: undefined,
        etsyOffer: undefined,
        metaTitle: 'El Yapımı Lacivert Desenli Torna Ahşap Berjer | Jizayn',
        metaDescription: 'El yapımı torna ahşap berjer. Lacivert geometrik desenli kumaş, ikat yastık. Tekli veya salon takımı. Fiyat sorun.',
        metaKeywords: ['ahşap berjer', 'el yapımı berjer', 'torna ahşap koltuk', 'lacivert berjer', 'salon takımı', 'Jizayn'],
        faq: [
          {
            question: 'Tekli mi, takım mı geliyor?',
            answer: 'Ürün tekli berjer olarak sipariş edilebilir. Görsellerdeki gibi eşleşen kanepe ve berjerlerden oluşan salon takımı da siparişe göre üretilir.'
          },
          {
            question: 'Hangi ağaçtan yapılıyor?',
            answer: 'Masif ahşap torna iskelet kullanılır. Ağaç türü ve ton sipariş sırasında seçilir.'
          },
          {
            question: 'Kumaş nasıl?',
            answer: 'Krem zemin üzerinde lacivert geometrik desenli kumaş; bel yastığı lacivert-beyaz ikat desendedir. Kumaş siparişe göre değiştirilebilir.'
          },
          {
            question: 'Ölçüleri nedir?',
            answer: 'Ölçüler sipariş sırasında alanınıza göre netleştirilir.'
          },
          {
            question: 'Fiyat nedir?',
            answer: 'Güncel fiyat için bize sorun. Tekli berjer veya salon takımına, ağaç ve kumaşa göre değişir.'
          }
        ],
        reviews: []
      },
      en: {
        slug: 'handmade-navy-pattern-bobbin-wooden-armchair',
        name: 'Handmade Navy Pattern Bobbin Wooden Armchair',
        description: 'Handmade bobbin-turned wooden armchair (bergere). Dark wood frame, cream fabric with navy geometric pattern and a navy ikat lumbar pillow. Order as a single armchair or a matching living-room set.',
        images: [
          {
            url: '/images/products/Berjer/jizayn-berjer-on-gorunum.webp',
            alt: 'Jizayn navy pattern bobbin wooden armchair - front view',
            pinterestDescription: 'Jizayn handmade navy pattern bobbin wooden armchair front view'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-yan-profil.webp',
            alt: 'Jizayn navy pattern bobbin wooden armchair - side profile',
            pinterestDescription: 'Jizayn bobbin wooden armchair side profile navy cream fabric'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-arka.webp',
            alt: 'Jizayn navy pattern bobbin wooden armchair - rear view, carved wood detail',
            pinterestDescription: 'Jizayn armchair rear view bobbin turned woodwork'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-sicak-isik-1.webp',
            alt: 'Jizayn navy-cream wooden armchair - warm light',
            pinterestDescription: 'Jizayn navy cream wooden armchair in warm light'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-sicak-isik-2.webp',
            alt: 'Jizayn navy textured wooden armchair - warm light close view',
            pinterestDescription: 'Jizayn navy textured wooden armchair warm light'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-salon-set.webp',
            alt: 'Jizayn bobbin wooden armchair and matching living-room set',
            pinterestDescription: 'Jizayn handmade bobbin wood living-room set'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-salon-istanbul-1.webp',
            alt: 'Jizayn classic living room - navy armchair set under Istanbul painting',
            pinterestDescription: 'Jizayn classic wooden armchair set with Istanbul painting'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-salon-istanbul-2.webp',
            alt: 'Jizayn classic salon view - Istanbul painting and bobbin wooden chairs',
            pinterestDescription: 'Jizayn bobbin wooden chairs classic Istanbul salon'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-salon-yuksek-aci.webp',
            alt: 'Jizayn living room with Istanbul painting - high angle bobbin seating set',
            pinterestDescription: 'Jizayn wooden living-room set high angle Istanbul painting'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-salon-pencere.webp',
            alt: 'Jizayn window view of Istanbul painting salon - bobbin wooden armchairs',
            pinterestDescription: 'Jizayn window-lit wooden salon with Istanbul painting'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-atolye-1.webp',
            alt: 'Jizayn workshop - making a wooden chair / armchair',
            pinterestDescription: 'Jizayn workshop handmade wooden armchair production'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-atolye-2.webp',
            alt: 'Jizayn wooden chair workshop - turned parts',
            pinterestDescription: 'Jizayn wooden armchair workshop bobbin turning'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-atolye-3.webp',
            alt: 'Jizayn wooden chair workshop - production stage',
            pinterestDescription: 'Jizayn workshop wooden armchair frame production'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-atolye-4.webp',
            alt: 'Jizayn workshop - armchair build stage',
            pinterestDescription: 'Jizayn wooden armchair build stage in workshop'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-iskelet-montaj.webp',
            alt: 'Jizayn bobbin wooden armchair frame assembly with clamps',
            pinterestDescription: 'Jizayn handmade bobbin wooden armchair frame assembly'
          },
          {
            url: '/images/products/Berjer/jizayn-berjer-iskelet-2.webp',
            alt: 'Jizayn bobbin wooden armchair frame - workshop view',
            pinterestDescription: 'Jizayn bobbin wooden armchair frame in the workshop'
          }
        ],
        video: undefined,
        intro: 'The Handmade Navy Pattern Bobbin Wooden Armchair is a classic seating piece built by hand in the workshop. The dark wood frame repeats bobbin turnings on the legs, arms and back spindles. Seat and back are upholstered in cream fabric with a small navy geometric pattern, finished with a navy-and-white ikat lumbar pillow. Order as a single armchair or as a matching sofa-and-armchair living-room set.',
        contentSections: [
          {
            title: 'Design',
            body: 'A high-back bergere form with vertical bobbin spindles, beaded arms and turned legs. The fabric is cream with a small navy geometric pattern. The lumbar pillow is a navy-and-white ikat / geometric design.',
          },
          {
            title: 'Material and Build',
            items: [
              'Frame: solid wood, bobbin (spool) turning',
              'Wood species and tone: chosen at order',
              'Fabric: cream ground, navy geometric pattern',
              'Lumbar pillow: navy-and-white ikat pattern',
              'Handmade in the workshop',
              'Single armchair or matching living-room set',
            ],
          },
          {
            title: 'Dimensions',
            items: [
              'Final size is confirmed at order to suit your space.',
              'Available as a single armchair or sofa + armchair set.',
            ],
          },
          {
            title: 'Use',
            items: [
              'Living room: accent chair or full seating group',
              'Sitting room / guest salon',
              'Reading corner',
            ],
          },
          {
            title: 'The Jizayn Difference',
            items: [
              'Built to order in the workshop',
              'Wood type, tone and fabric can be chosen',
              'Domestic handwork, not a factory mould',
              'Made in Turkey',
            ],
          },
          {
            title: 'Use and Care',
            items: [
              'Fabric: dry brush or low-suction vacuum. Do not rub with a wet cloth.',
              'Wood: dry or slightly damp soft cloth. No chemicals.',
              'Placement: keep out of direct sun, radiators and damp.',
            ],
          },
        ],
        packageContents: [
          { text: '1 handmade bobbin wooden armchair (or the living-room set ordered)' },
          { text: 'Navy ikat lumbar pillow' },
          { text: 'Side table, rug and decor not included', included: false },
        ],
        importantNotes: [
          { title: 'Price:', text: 'Ask us for the price. It depends on a single armchair or a full set.' },
          { title: 'Build time:', text: 'Lead time after order is confirmed in the workshop for quantity and model.' },
          { title: 'Material:', text: 'Solid wood bobbin frame; wood species and fabric are chosen at order.' },
          { title: 'Size:', text: 'Dimensions are confirmed at order.' },
          { title: 'Images:', text: 'Images show the design. Wood tone, fabric pattern and color may vary with the order. Salon images show the matching set option.' },
          { title: 'Handmade:', text: 'Grain and tone variation is normal.' },
        ],
        careGuide: {
          name: 'Wood-Frame Fabric Armchair Care',
          description: 'Basic care for the bobbin wood frame and fabric surface.',
          steps: [
            { name: 'Fabric cleaning', text: 'Dust regularly with a dry brush or low-suction vacuum. Blot spills at once with a dry cloth; do not rub.' },
            { name: 'Wood care', text: 'Wipe legs, arms and turned details with a dry or slightly damp soft cloth. No abrasives or chemicals.' },
            { name: 'Placement', text: 'Keep away from direct sun and radiators; fabric can fade and wood can crack.' },
          ],
        },
        dimensions: 'Confirmed at order',
        materials: 'Solid wood bobbin-turned frame, cream-navy geometric fabric, navy ikat lumbar pillow',
        specifications: [
          'Bobbin-turned wooden armchair',
          'Navy geometric fabric + ikat pillow',
          'Single or living-room set option',
          'Handmade in the workshop',
        ],
        sku: 'JIZAYN-BERJER-001',
        gtin: undefined,
        availability: 'InStock',
        priceRange: {
          min: 0,
          max: 0,
          currency: 'USD'
        },
        shopierUrl: 'https://www.shopier.com/jizayn',
        amazonUrl: undefined,
        amazonOffer: undefined,
        etsyUrl: undefined,
        etsyOffer: undefined,
        metaTitle: 'Handmade Navy Pattern Bobbin Wooden Armchair | Jizayn',
        metaDescription: 'Handmade bobbin wooden armchair. Navy geometric fabric, ikat pillow. Single or living-room set. Ask for price.',
        metaKeywords: ['wooden armchair', 'handmade bergere', 'bobbin chair', 'navy armchair', 'living room set', 'Jizayn'],
        faq: [
          {
            question: 'Is it a single chair or a set?',
            answer: 'You can order a single armchair. A matching sofa and armchair living-room set, as in the salon photos, can also be made to order.'
          },
          {
            question: 'What wood is it made from?',
            answer: 'A solid wood bobbin-turned frame. Species and tone are chosen at order.'
          },
          {
            question: 'What is the fabric?',
            answer: 'Cream fabric with a small navy geometric pattern; the lumbar pillow is navy-and-white ikat. Fabric can be changed at order.'
          },
          {
            question: 'What are the dimensions?',
            answer: 'Final size is confirmed at order to suit your space.'
          },
          {
            question: 'What is the price?',
            answer: 'Ask us for the current price. It depends on a single armchair or a full set, plus wood and fabric.'
          }
        ],
        reviews: []
      }
    }
  }
];

export const products: Product[] = rawProducts.map(normalizeProductDates);

/**
 * Tüm ürünleri getirir
 * @param locale - Opsiyonel locale filtresi (kullanılmıyor artık)
 * @returns Product array
 */
export async function getAllProducts(locale?: string): Promise<Product[]> {
  return products;
}

/**
 * Slug ile ürün getirir
 * @param slug - Ürün slug'ı
 * @param locale - Locale kodu (tr, en, vs.)
 * @returns Product veya null
 */
export async function getProductBySlug(slug: string, locale: string): Promise<Product | null> {
  const product = products.find(p => {
    // Tüm locale'leri kontrol et
    const locales = p.locales as any;
    for (const loc in locales) {
      if (locales[loc]?.slug === slug) {
        return true;
      }
    }
    return false;
  });
  
  return product || null;
}

/**
 * ID ile ürün getirir
 * @param id - Ürün ID'si
 * @returns Product veya null
 */
export async function getProductById(id: string): Promise<Product | null> {
  const product = products.find(p => p.id === id);
  return product || null;
}
