# Active Context — Jizayn

Son güncelleme: 2026-12-04

## Oturum 2026-12-04
- **Hakkımızda güncellendi:** Kurucu **Özcan Kutlu**, 52, **İstanbul**. Sahte Mehmet Demir / İzmir metni kaldırıldı. Atölye + kanepe/berjer yapım galerisi eklendi; hero/CTA görselleri atölye ve mobilyaya çekildi. İletişim adresi: İstanbul, Türkiye.
- **Lacivert torna berjer eklendi** (id: navy-bobbin-bergere, sortOrder 7): görseller `public/images/products/Berjer/jizayn-berjer-*.webp` (kaynak: `public/uploads/products/LacivertBerjer/`). TR slug `el-yapimi-lacivert-desenli-torna-ahsap-berjer`, EN `handmade-navy-pattern-bobbin-wooden-armchair`. Ölçü/fiyat kullanıcıdan gelmedi → ölçü siparişte, `priceRange` 0 (SHOW_PRICES zaten false). Tekli berjer + eşleşen salon takımı seçeneği metinde.
- **Öne çıkanlar:** `kumiko-lamp` `isFeatured: false`; yeni berjer `isFeatured: true`. Öne çıkanlar: oak-coffee-table, solid-wood-library, floral-walnut-sofa, navy-bobbin-bergere.

## Oturum 2026-12-02
- **Kanepe eklendi** (id: floral-walnut-sofa, sortOrder 6): görseller `public/images/products/Kanepe/jizayn-kanepe-*.webp` (kaynak PNG: `public/uploads/products/Jizayn Çiçek işlemeli ceviz detaylı kanepe/`). 150.000 TL, ceviz/kayın (diğer ağaçlar siparişe göre), baskı kumaş, 2 hafta; ölçü ~165x70x90 cm **tahmini** (kullanıcı resme göre tahmin istedi). TR slug `el-yapimi-cicek-desenli-ceviz-detayli-kanepe`, EN `handmade-floral-print-walnut-detail-sofa`.
- **Ana sayfa öne çıkanlar** artık `isFeatured: true` filtresiyle çalışır (`app/[locale]/page.tsx`). Öne çıkanlar: kumiko-lamp, oak-coffee-table, solid-wood-library, floral-walnut-sofa. Akari ve Anka kuşu `isFeatured: false`.
- Kütüphane ilk görseli `jizayn-kutuphane-klasik.webp`, atölye fotoğrafı 2. sırada.

- **Fiyatlar gizlendi (2026-12-02, kullanıcı kararı):** `utils/currency.ts` içinde `SHOW_PRICES = false`. Kartlar/detay/OG görseli `Fiyat Sorunuz` / `Ask for Price` yazar; JSON-LD `offers` fiyatı, `product:price` meta, fiyat filtresi/sıralaması ve Google Shopping feed (boş) kapalı. `priceRange` verisi `data/products.ts`'te duruyor; metin/SSS/meta içindeki fiyat cümleleri silindi. Geri açmak için flag'i true yap + metinlere fiyat ekle.

## GitHub push notu (Cursor)
Push başarısız olursa sebep: Git for Windows SSH ≠ Windows OpenSSH. Çözüm:
`$env:GIT_SSH_COMMAND = 'C:/Windows/System32/OpenSSH/ssh.exe'` sonra `git push origin main`.
Tam prosedür: **`memory-bank/git-workflow.md`**

## ⏸️ ERTELENEN: Avrupa & Amerika SEO planı
Kullanıcı kararı (2026-06-23): Uluslararası SEO adımları planlandı ama **atölyenin yeri
belli olunca** uygulanacak (gerçek NAP/adres gerektiriyor). Tam yol haritası:
**`memory-bank/seo-roadmap.md`**. Sıra: (A) Organization NAP düzelt → (B) GSC/Bing/Merchant
kayıt → (C) DE/FR dil ekle → (D) blog/içerik → (E) backlink/Pinterest → (F) pazaryeri SEO.

## Bu oturumda yapılanlar (2026-11-24)
**Meşe sehpa eklendi** (`id: oak-coffee-table`).
- Kaynak: `public/uploads/products/Meşe Sehpa/` (8 PNG + not: 1 m / 70 cm / 50 cm, meşe 40.000 TL, ladin 30.000 TL).
- Görseller WebP: `public/images/products/MeseSehpa/jizayn-mese-sehpa-*.webp` (+ alt’ta Jizayn).
- TR slug: `el-yapimi-cekmece-masif-ahsap-orta-sehpa`. EN slug: `handmade-solid-wood-drawer-coffee-table`.
- Fiyat aralığı: TR 30.000–40.000 TRY. EN, sitedeki sabit kurla (1 USD = 35 TRY) 857–1.143 USD.
- `formatLocalizedPriceRange` eklendi; min ≠ max ise kart ve detayda aralık görünür.
- Shopier hâlâ jenerik `https://www.shopier.com/jizayn`.
- **SSS düzeltmesi**: accordion artık `productData.faq` + ortak q1–q6; lamba/Kumiko q7–q10 yalnız `category === 'lighting'`.
- **Kütüphane eklendi** (`id: solid-wood-library`): 200×230 cm, alt 50 / üst 35 cm derinlik, masif ladin + kavak kontraplak arka, ~6 hafta, 130.000 TL kargo+KDV hariç. Görseller `public/images/products/Kutuphane/jizayn-kutuphane-*.webp` (atölye fotoğrafı ana).

## Önceki oturumda yapılanlar
1. **Teknik + SEO denetimi** yapıldı (genel altyapı güçlü).
2. **Shopier entegrasyonu**:
   - `types/product.ts`'e `shopierUrl` + `shopierOffer` eklendi.
   - `data/products.ts` (kumiko tr+en) `shopierUrl` eklendi — şu an **placeholder** `https://www.shopier.com/jizayn` (TODO: gerçek link).
   - Ürün detayda butonlar gerçek linklere bağlandı, yalnızca linki olan gösteriliyor; `offers.url` Shopier'e yönlendirildi.
3. **SEO düzeltmeleri**:
   - Manifest 404: `app/[locale]/layout.tsx` `/site.webmanifest` → `/manifest.webmanifest`.
   - Editör indekslemeden çıkarıldı: `robots.ts`'e `/editor/` + `/*/editor/`, sayfaya `robots:{index:false}`.
   - Kırık marka logosu: `data/products.ts` brand `logo:'/logo.png'` → `https://www.jizayn.com/JizaynLogo.svg`, `url` www'lu yapıldı.
   - Ürünler sayfası karışık dil bug'ı: `/en/products` açıklaması/keyword'leri locale-aware yapıldı.
   - Ürün detay meta'sı sabit "Kumiko" metninden arındırıldı → `metaTitle/metaDescription/metaKeywords`'ten besleniyor.

## Oturum 2 — Vitrin modeli iyileştirmeleri (3 adım)
Hedef netleşti: **satış yok**, ürün vitrini + dış pazaryeri linkleri (Shopier öncelik) + Jizayn hikayesi + yapım videoları.
1. **Structured data vitrin modeline uyarlandı**: ürün `offers`'tan uydurma `shippingDetails` ve `hasMerchantReturnPolicy` kaldırıldı (siz göndermiyor/iade almıyorsunuz). Veriden ölü `aggregateRating` (4.8/12) silindi. JSON-LD'de sahte rating yoktu (yalnızca gerçek `reviews` varsa çıkıyor).
2. **Video altyapısı kuruldu**: `components/ProductVideo.tsx` poster+title alacak şekilde iyileştirildi; ürün detaya FAQ öncesi "Yapım/Tanıtım Videosu" bölümü + `VideoObject` JSON-LD eklendi (yalnızca `productData.video` doluysa). Veride `video` hâlâ undefined → YouTube/Vimeo linki eklenince otomatik görünür.
3. **Ürün gövdesi veriye taşındı**: `types/product.ts`'e `intro`, `contentSections[]`, `packageContents[]`, `importantNotes[]` eklendi. Kumiko içeriği `data/products.ts`'e (tr+en) taşındı. Ürün sayfası bu alanlardan render ediyor; alan yoksa bölüm gizlenir. Sabit "Kumiko" gövde metni kalktı. (Doğrulandı: /tr/urunler/... 200.)

## Oturum 3 — SEO denetimi + şema düzeltmeleri (2026-11-09)
Kod + canlı site (www.jizayn.com) SEO denetimi yapıldı. Temel güçlü. Yapılanlar:
1. **HowTo şeması genelleştirildi** (`app/[locale]/products/[slug]/page.tsx`): eskiden tüm
   ürünlere "Ahşap Masa Lambası Bakımı" basıyordu (anka kuşu duvar sanatı için yanlış). Artık
   jenerik "El Yapımı Ahşap Ürün Bakımı" (temizlik/koruma/bakım) + ürüne özel `careGuide`
   alanı (opsiyonel). `types/product.ts`'e `ProductCareGuide`/`CareGuideStep` + `careGuide?` eklendi.
2. **Organization şeması** sahte NAP'tan arındırıldı (`utils/organization-schema.ts`): placeholder
   adres/telefon/e-posta kaldırıldı; name/url/logo/sameAs + `knowsLanguage` kaldı. `sameAs` sosyal
   linklere dokunulmadı (gerçek olabilir; 200 dönüyor ama login-wall nedeniyle kesin değil).
3. **Deploy açığı kapatıldı**: yerel `main` origin'in 2 commit önündeydi; 3. ürün (anka kuşu duvar
   sanatı) canlıda yoktu/sitemap'te eksikti. Push edildi (`0edd364..5593493`), Vercel deploy tetiklendi.

Denetimde tespit edilen, kullanıcı aksiyonu bekleyen diğer maddeler: gerçek NAP, ürüne özel Shopier
linkleri, gerçek yorumlar (yıldız için), About sayfası placeholder, blog/DE-FR (roadmap).
Not: Search Console/GA MCP `mcp_auth` sonrası bile Unauthorized → canlı GSC verisi çekilemedi.

## Kategori kaldırıldı (2026-11-09, kullanıcı kararı)
Kategori **filtre UI'ı** (ProductFilters butonları) ve ürün **breadcrumb'ındaki kategori seviyesi**
(ekran + BreadcrumbList şema) kaldırıldı. Sebep: az ürün + boş kategoriler (lighting) soft 404
üretiyordu. `product.category` alanı VERİDE KALDI — Google Shopping feed (`google_product_category`)
ve "benzer ürünler" için gerekli, görünür kategori URL'si üretmiyor → SEO'ya zarar yok.
Ürünler sayfasında hâlâ fiyat + sıralama filtresi var. Ana sayfa arka planı `JizaynAtolye-v2.webp`.

## Açık konular / kullanıcı kararı bekleyen
- `data/products.ts` içindeki `shopierUrl` **gerçek linkle** doldurulmalı.
- `utils/organization-schema.ts` **placeholder** veriler içeriyor: adres `'Atölye Adresi'`, telefon `+905551234567`, e-posta `info@jizayn.com` → gerçek bilgilerle güncellenmeli.
- Ürün şemasında `shippingDetails` para birimi sabit `TRY` (çok para birimi planlanırsa düzeltilmeli).
- Ürün detay sayfası **gövde içeriği** hâlâ Kumiko'ya özel sabit (renkli bloklar, giriş paragrafı). Birden fazla ürün tipi için veriye/çeviriye taşınmalı.
- Meta `keywords` etiketi tüm sayfalarda var ama Google/Bing kullanmıyor (zararsız; istenirse kaldırılır).

## Çalıştırma notu
- Dev sunucu `npm run dev`; port 3000 dolu → genelde **http://localhost:3001**.
