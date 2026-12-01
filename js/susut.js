// Bahan terbuang (basi, rusak, tumpah, ...) & susut stok. Murni (tanpa UI).
//
// - Buang: stok berkurang, riwayat stok alasan "buang" + sebab + nilai rupiah saat dicatat (qty x harga bahan).
//   Kas nggak berubah (bahannya sudah dibayar waktu belanja); ini cuma bikin kelihatan berapa uang yang kebuang.
// - Selisih hitung fisik: opname yang bikin stok berkurang (bukan "stok awal") = susut yang belum ketahuan sebabnya.
// - Persen susut dibandingkan nilai bahan yang terpakai buat jualan (riwayat "jual") di periode yang sama.
//
// stokLog buang = { id, tanggal, bahanId, delta (negatif), alasan: "buang", sebab, catatan, nilai, oleh? }
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export const SEBAB = [
  ["basi", "Basi / kedaluwarsa"],
  ["rusak", "Rusak / jatuh"],
  ["gagal", "Gosong / gagal masak"],
  ["salah", "Salah pesanan / dikembalikan"],
  ["sampel", "Tester / makan karyawan"],
  ["lain", "Lainnya"],
];
export const namaSebab = (id) => SEBAB.find(([k]) => k === id)?.[1] || "Lainnya";

const round2 = (n) => Math.round(n * 100) / 100;
const sum = (arr, f = (x) => x) => arr.reduce((a, x) => a + f(x), 0);

/** Patch stok untuk bahan yang dibuang. Return { bahan, stokLog, log }. Throw kalau isian nggak valid. */
export function catatBuang(s, { bahanId, qty, sebab = "lain", catatan = "", tanggal, oleh = null, id = uid() }) {
  const b = (s.bahan || []).find((x) => x.id === bahanId);
  if (!b) throw new Error("Bahan nggak ketemu");
  if (!b.tracked) throw new Error("Isi stok bahan ini dulu");
  const q = round2(Number(qty) || 0);
  if (!(q > 0)) throw new Error("Isi jumlah yang dibuang");
  const stok = Number(b.stok) || 0;
  if (q > round2(stok) + 1e-9) throw new Error(`Stok ${b.nama} cuma ${round2(stok)} ${b.satuan || ""}`.trim());
  const log = {
    id,
    tanggal,
    bahanId,
    delta: -q,
    alasan: "buang",
    sebab: SEBAB.some(([k]) => k === sebab) ? sebab : "lain",
    catatan: String(catatan || "").trim().slice(0, 120),
    nilai: Math.round(q * (Number(b.harga) || 0)),
    ...(oleh ? { oleh } : {}),
  };
  return {
    bahan: s.bahan.map((x) => (x.id === bahanId ? { ...x, stok: round2(stok - q) } : x)),
    stokLog: [...(s.stokLog || []), log],
    log,
  };
}

/** Opname yang mengurangi stok (bukan pengisian stok awal). */
export const selisihOpname = (l) => l.alasan === "opname" && Number(l.delta) < 0 && !/stok awal/i.test(l.catatan || "");

/**
 * Ringkasan susut tanggal dari..sampai (inklusif).
 * Return { buang, perSebab: [{ id, nama, nilai, n }], perBahan: [{ bahanId, nama, satuan, qty, nilai }],
 *          selisih, total, pakai, persen, n }
 */
export function ringkasSusut(s, dari, sampai) {
  const harga = Object.fromEntries((s.bahan || []).map((b) => [b.id, Number(b.harga) || 0]));
  const nilaiNow = (l) => Math.abs(Number(l.delta) || 0) * (harga[l.bahanId] || 0);
  const log = (s.stokLog || []).filter((l) => l.tanggal >= dari && l.tanggal <= sampai);
  const buangLog = log.filter((l) => l.alasan === "buang");
  const nilaiBuang = (l) => (Number.isFinite(Number(l.nilai)) && l.nilai !== undefined ? Number(l.nilai) : nilaiNow(l));
  const sebab = new Map();
  const bahan = new Map();
  for (const l of buangLog) {
    const v = nilaiBuang(l);
    const k = SEBAB.some(([id]) => id === l.sebab) ? l.sebab : "lain";
    const x = sebab.get(k) || { id: k, nama: namaSebab(k), nilai: 0, n: 0 };
    x.nilai += v;
    x.n++;
    sebab.set(k, x);
    const b = (s.bahan || []).find((z) => z.id === l.bahanId);
    const y = bahan.get(l.bahanId) || { bahanId: l.bahanId, nama: b?.nama || "(bahan dihapus)", satuan: b?.satuan || "", qty: 0, nilai: 0 };
    y.qty = round2(y.qty + Math.abs(Number(l.delta) || 0));
    y.nilai += v;
    bahan.set(l.bahanId, y);
  }
  const buang = Math.round(sum(buangLog, nilaiBuang));
  const selisih = Math.round(sum(log.filter(selisihOpname), nilaiNow));
  const pakai = Math.round(sum(log.filter((l) => l.alasan === "jual" && Number(l.delta) < 0), nilaiNow));
  const total = buang + selisih;
  return {
    buang,
    selisih,
    total,
    pakai,
    persen: pakai ? (total / pakai) * 100 : 0,
    n: buangLog.length,
    perSebab: [...sebab.values()].map((x) => ({ ...x, nilai: Math.round(x.nilai) })).sort((a, b) => b.nilai - a.nilai),
    perBahan: [...bahan.values()].map((x) => ({ ...x, nilai: Math.round(x.nilai) })).sort((a, b) => b.nilai - a.nilai),
  };
}

/** Teks riwayat stok: "terbuang · Basi / kedaluwarsa". */
export const labelAlasan = (l) => (l.alasan === "buang" ? `terbuang · ${namaSebab(l.sebab)}` : l.alasan);
