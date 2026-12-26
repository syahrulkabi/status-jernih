// Terima video dari app, hantar ke chat WhatsApp pemilik melalui WhatsApp Cloud API rasmi.
// Rahsia (Settings → Variables and Secrets): WA_TOKEN, PHONE_ID, TO, KUNCI
const ORIGIN = 'https://syahrulkabi.github.io';
const GRAPH = 'https://graph.facebook.com/v27.0';
const MAX = 16e6;

const enc = new TextEncoder();
async function same(a, b) {   // banding tanpa bocor masa
  const [x, y] = await Promise.all([a, b].map(s => crypto.subtle.digest('SHA-256', enc.encode(s))));
  const p = new Uint8Array(x), q = new Uint8Array(y);
  let d = 0;
  for (let i = 0; i < p.length; i++) d |= p[i] ^ q[i];
  return d === 0;
}

export default {
  async fetch(req, env) {
    const origin = env.ORIGIN || ORIGIN;
    const reply = (status, data) => new Response(data ? JSON.stringify(data) : null, { status, headers: {
      'content-type': 'application/json', 'access-control-allow-origin': origin, vary: 'origin',
      'access-control-allow-headers': 'x-kunci, content-type', 'access-control-allow-methods': 'POST', 'access-control-max-age': '86400',
    } });
    if (req.method === 'OPTIONS') return reply(204);
    if (req.method !== 'POST') return reply(405, { ralat: 'Guna app Status Jernih.' });
    if (!env.WA_TOKEN || !env.PHONE_ID || !env.TO || !env.KUNCI) return reply(500, { ralat: 'Tetapan Cloudflare belum lengkap.' });
    if (!await same(req.headers.get('x-kunci') || '', env.KUNCI)) return reply(401, { ralat: 'Kunci salah.' });
    const auth = { authorization: `Bearer ${env.WA_TOKEN}` };
    const graph = async (path, init = {}) => {
      const r = await fetch(`${env.GRAPH || GRAPH}/${env.PHONE_ID}${path}`, { ...init, headers: { ...auth, ...init.headers } });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error?.code === 190 ? 'Token WhatsApp dah tamat. Buat token baru.' : `WhatsApp: ${j.error?.message || r.status}`);
      return j;
    };
    if (new URL(req.url).pathname === '/semak') {   // sahkan token, dan beri nombor bot kepada app
      try { return reply(200, { ok: true, bot: (await graph('?fields=display_phone_number')).display_phone_number?.replace(/\D/g, '') }); }
      catch (e) { return reply(502, { ralat: e.message }); }
    }
    if (+req.headers.get('content-length') > MAX) return reply(413, { ralat: 'Video melebihi 16 MB.' });

    const video = await req.arrayBuffer();
    if (!video.byteLength || video.byteLength > MAX) return reply(413, { ralat: 'Video kosong atau melebihi 16 MB.' });
    try {
      const form = new FormData();
      form.set('messaging_product', 'whatsapp');
      form.set('type', 'video/mp4');
      form.set('file', new Blob([video], { type: 'video/mp4' }), 'status.mp4');
      const { id } = await graph('/media', { method: 'POST', body: form });
      await graph('/messages', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messaging_product: 'whatsapp', recipient_type: 'individual', to: env.TO, type: 'video', video: { id } }) });
      return reply(200, { ok: true });
    } catch (e) { return reply(502, { ralat: e.message }); }
  },
};
