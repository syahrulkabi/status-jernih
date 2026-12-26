# Status Jernih

Web app yang menyediakan video 1080p (H.264 High, 11 Mbps) untuk WhatsApp Status. Penukaran berlaku dalam telefon; tiada video dimuat naik, melainkan bot disambungkan.

Terbit: GitHub → Settings → Pages → Deploy from a branch → `main`, `/ (root)`. Setiap perubahan pada `main` akan diterbitkan.

`lib/mediabunny.mjs` ialah Mediabunny 1.66.4 (MPL-2.0, lihat `lib/mediabunny-LICENSE.txt`).

## Bot (pilihan, untuk Forward)

App boleh menghantar video ke chat WhatsApp pemilik terus melalui WhatsApp Cloud API rasmi. Isi Phone number ID, nombor WhatsApp dan token dalam "Sambungan bot". Semuanya disimpan dalam telefon sahaja; jangan simpan token dalam repo ini.
