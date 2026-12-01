// E2E Racikin (susut.js): catat bahan terbuang (basi / rusak / ...) dengan data contoh, tanpa akun.
// Cek: tombol Buang di bahan, stok berkurang, Kas nggak berubah, riwayat stok "terbuang · sebab", kartu
// "Terbuang 30 hari terakhir" di Stok, kartu "Bahan terbuang & susut" di Laporan, cek kesehatan menyebut terbuang,
// buang melebihi stok ditolak.
const { chromium } = require('playwright');
const B = (process.env.RACIKIN_URL || 'http://localhost:8766/'), OUT = process.argv[2];
const st = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('racikin:v1')));
const txt = async (p, sel) => (await p.textContent(sel)).replace(/\s+/g, ' ').trim();
const ok = (cond, label) => { console.log((cond ? 'OK   ' : 'GAGAL') + ' ' + label); if (!cond) process.exitCode = 1; };

(async () => {
  const b = await chromium.launch();
  for (const vp of [{ width: 390, height: 844 }, { width: 1280, height: 860 }]) {
    const hp = vp.width < 900;
    const p = await (await b.newContext({ viewport: vp })).newPage();
    const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    p.on('dialog', (d) => d.accept());
    await p.goto(B); await p.click('[data-action=dummy]'); await p.waitForSelector('.journey', { timeout: 20000 });
    let s = await st(p);
    const tahu = s.bahan.find((x) => x.nama === 'Tahu putih');
    const kas0 = JSON.stringify(s.transactions);
    const log0 = s.stokLog.length;
    ok(s.stokLog.some((l) => l.alasan === 'buang'), 'data contoh punya catatan bahan terbuang');

    await p.goto(B + '#/stok?tab=bahan'); await p.waitForSelector('.bahan');
    ok((await txt(p, '#view')).includes('Terbuang 30 hari terakhir'), 'kartu "Terbuang bulan ini" di Stok');
    const row = `.bahan:has(b:text-is("${tahu.nama}"))`;
    await p.click(`${row} [data-action=open][data-type=buang]`);
    const f = `form[data-form=buang][data-id="${tahu.id}"]`;
    await p.waitForSelector(f);
    // Melebihi stok: ditolak
    await p.fill(`${f} input[name=qty]`, String(tahu.stok + 5));
    await p.evaluate((sel) => document.querySelector(sel).noValidate = true, f);
    await p.click(`${f} button.danger`); await p.waitForTimeout(200);
    ok((await st(p)).stokLog.length === log0, 'buang melebihi stok ditolak');
    await p.fill(`${f} input[name=qty]`, '7');
    await p.selectOption(`${f} select[name=sebab]`, 'basi');
    await p.fill(`${f} input[name=catatan]`, 'Kulkas mati semalam');
    await p.screenshot({ path: `${OUT}/susut-form-${hp ? 'hp' : 'lebar'}.png` });
    await p.click(`${f} button.danger`); await p.waitForTimeout(200);
    s = await st(p);
    const l = s.stokLog[s.stokLog.length - 1];
    ok(s.bahan.find((x) => x.id === tahu.id).stok === Math.round((tahu.stok - 7) * 100) / 100, 'stok berkurang 7');
    ok(l.alasan === 'buang' && l.sebab === 'basi' && l.delta === -7 && l.nilai === Math.round(7 * tahu.harga) && l.catatan === 'Kulkas mati semalam', 'riwayat buang + sebab + nilai');
    ok(JSON.stringify(s.transactions) === kas0, 'Kas nggak berubah');
    ok((await txt(p, '#view')).includes('terbuang · Basi / kedaluwarsa'), 'riwayat stok: terbuang · Basi');
    await p.screenshot({ path: `${OUT}/susut-stok-${hp ? 'hp' : 'lebar'}.png` });

    await p.goto(B + '#/laporan'); await p.waitForSelector('.lr-statement');
    const lap = await txt(p, '#view');
    ok(lap.includes('Bahan terbuang & susut') && lap.includes('Basi / kedaluwarsa') && lap.includes('Tahu putih'), 'kartu susut di Laporan');
    const kartu = p.locator('section.card:has(h2:text-is("Bahan terbuang & susut"))');
    await kartu.scrollIntoViewIfNeeded();
    await kartu.screenshot({ path: `${OUT}/susut-laporan-${hp ? 'hp' : 'lebar'}.png` });

    await p.goto(B + '#/sehat'); await p.waitForTimeout(800);
    ok((await txt(p, '#view')).includes('terbuang'), 'cek kesehatan menyebut bahan terbuang');
    ok(!errs.length, 'tanpa error console ' + errs.join(' | '));
    await p.context().close();
  }
  await b.close();
})();
