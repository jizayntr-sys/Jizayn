/**
 * IndexNow: sitemap'teki tüm URL'leri Bing/Yandex ve diğer IndexNow
 * motorlarına bildirir.
 *
 * Kullanım:  npm run indexnow
 * Not: Önce değişiklikler deploy edilmiş olmalı (anahtar dosyası canlıda erişilebilir olmalı).
 */
import sitemap from '../app/sitemap';

const HOST = 'www.jizayn.com';
const KEY = '05f46db9fb26206985c19a5a39ffab97';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

async function main() {
  const entries = await sitemap();
  const urlList = Array.from(new Set(entries.map((e) => e.url)));

  console.log(`📤 ${urlList.length} URL IndexNow'a gönderiliyor...`);

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  });

  // 200 = alındı, 202 = alındı (anahtar doğrulaması bekleniyor)
  if (res.status === 200 || res.status === 202) {
    console.log(`✅ Başarılı (HTTP ${res.status})`);
    return;
  }

  console.error(`❌ Hata: HTTP ${res.status} ${await res.text()}`);
  process.exit(1);
}

main();
