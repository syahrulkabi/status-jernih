# Status Jernih

Web app yang menyediakan video 1080p (H.264 High, 11 Mbps) untuk WhatsApp Status. Penukaran berlaku dalam telefon; tiada video dimuat naik, melainkan bot disambungkan.

Terbit: GitHub → Settings → Pages → Deploy from a branch → `main`, `/ (root)`. Setiap perubahan pada `main` akan diterbitkan.

`lib/mediabunny.mjs` ialah Mediabunny 1.66.4 (MPL-2.0, lihat `lib/mediabunny-LICENSE.txt`).

## Bot (pilihan, untuk Forward)

`worker/worker.js` ialah Cloudflare Worker yang menghantar video ke chat WhatsApp pemilik melalui WhatsApp Cloud API rasmi. Ia perlukan empat rahsia: `WA_TOKEN`, `PHONE_ID`, `TO` (nombor penerima, format antarabangsa tanpa +) dan `KUNCI` (kata kunci rawak yang juga diisi dalam app). Jangan simpan rahsia dalam repo ini.
