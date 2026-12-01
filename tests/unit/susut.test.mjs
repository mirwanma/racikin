// Bahan terbuang: stok berkurang + riwayat "buang" dengan sebab & nilai, Kas tetap; ringkasan susut per periode
// (terbuang + selisih hitung fisik, dibanding pemakaian jual), dan data contoh tetap konsisten.
import assert from "node:assert/strict";
globalThis.localStorage = { getItem: () => null, setItem() {} };
const S = await import("../../js/susut.js");
const { buatDataDummy } = await import("../../js/dummy.js");

const s = {
  bahan: [
    { id: "t", nama: "Tahu", satuan: "pcs", harga: 600, stok: 100, tracked: true },
    { id: "c", nama: "Cabai", satuan: "gram", harga: 80, stok: 500, tracked: true },
    { id: "x", nama: "Belum diisi", satuan: "pcs", harga: 1000, stok: 0, tracked: false },
  ],
  stokLog: [
    { id: "j1", tanggal: "2026-11-10", bahanId: "t", delta: -50, alasan: "jual" },
    { id: "j2", tanggal: "2026-11-10", bahanId: "c", delta: -250, alasan: "jual" },
    { id: "o1", tanggal: "2026-11-15", bahanId: "c", delta: -50, alasan: "opname", catatan: "" },
    { id: "o2", tanggal: "2026-11-15", bahanId: "t", delta: 10, alasan: "opname", catatan: "" },
    { id: "o3", tanggal: "2026-11-01", bahanId: "t", delta: -5, alasan: "opname", catatan: "stok awal" },
    { id: "lama", tanggal: "2026-10-30", bahanId: "t", delta: -9, alasan: "buang", sebab: "basi", nilai: 5400 },
  ],
  transactions: [{ id: "k", tanggal: "2026-11-01", jenis: "masuk", kategori: "Penjualan", nominal: 1000 }],
};

// --- Catat buang
const p = S.catatBuang(s, { bahanId: "t", qty: 12, sebab: "basi", catatan: " sisa kemarin ", tanggal: "2026-11-20", oleh: { id: "u", nama: "Rina" } });
assert.equal(p.bahan.find((b) => b.id === "t").stok, 88);
assert.equal(p.log.delta, -12);
assert.equal(p.log.alasan, "buang");
assert.equal(p.log.sebab, "basi");
assert.equal(p.log.nilai, 7200, "nilai = qty x harga saat dicatat");
assert.equal(p.log.catatan, "sisa kemarin");
assert.deepEqual(p.log.oleh, { id: "u", nama: "Rina" });
assert.equal(p.stokLog.length, s.stokLog.length + 1);
assert.equal(p.transactions, undefined, "Kas nggak berubah");
assert.equal(s.bahan[0].stok, 100, "state lama nggak diubah");
assert.equal(S.catatBuang(s, { bahanId: "c", qty: 20, sebab: "ngawur", tanggal: "2026-11-20" }).log.sebab, "lain");
assert.throws(() => S.catatBuang(s, { bahanId: "t", qty: 0, tanggal: "2026-11-20" }), /jumlah/);
assert.throws(() => S.catatBuang(s, { bahanId: "t", qty: 101, tanggal: "2026-11-20" }), /cuma 100/);
assert.throws(() => S.catatBuang(s, { bahanId: "x", qty: 1, tanggal: "2026-11-20" }), /Isi stok/);
assert.throws(() => S.catatBuang(s, { bahanId: "zz", qty: 1, tanggal: "2026-11-20" }), /nggak ketemu/);
assert.equal(S.catatBuang(s, { bahanId: "t", qty: 100, tanggal: "2026-11-20" }).bahan[0].stok, 0, "boleh buang semua");

// --- Ringkasan
const s2 = { ...s, ...S.catatBuang(s, { bahanId: "t", qty: 12, sebab: "basi", tanggal: "2026-11-20" }) };
const s3 = { ...s2, ...S.catatBuang({ ...s2, bahan: s2.bahan.map((b) => (b.id === "t" ? { ...b, harga: 1000 } : b)) }, { bahanId: "t", qty: 3, sebab: "rusak", tanggal: "2026-11-21" }) };
s3.bahan = s2.bahan.map((b) => (b.id === "t" ? { ...b, stok: 85 } : b)); // harga sekarang tetap 600
const r = S.ringkasSusut(s3, "2026-11-01", "2026-11-30");
assert.equal(r.buang, 7200 + 3000, "pakai nilai saat dicatat, bukan harga sekarang");
assert.equal(r.selisih, 4000, "cuma opname minus selain stok awal (50 g x 80)");
assert.equal(r.total, 14200);
assert.equal(r.pakai, 50 * 600 + 250 * 80);
assert.equal(Math.round(r.persen * 10), Math.round((14200 / 50000) * 1000));
assert.equal(r.n, 2);
assert.deepEqual(r.perSebab.map((x) => [x.id, x.nilai, x.n]), [["basi", 7200, 1], ["rusak", 3000, 1]]);
assert.deepEqual(r.perBahan.map((x) => [x.nama, x.qty, x.nilai]), [["Tahu", 15, 10200]]);
assert.equal(S.ringkasSusut(s3, "2026-10-01", "2026-10-31").buang, 5400, "periode lain terpisah");
const kosong = S.ringkasSusut({ bahan: [], stokLog: [] }, "2026-11-01", "2026-11-30");
assert.equal(kosong.total, 0);
assert.equal(kosong.persen, 0);
assert.equal(S.labelAlasan({ alasan: "buang", sebab: "gagal" }), "terbuang · Gosong / gagal masak");
assert.equal(S.labelAlasan({ alasan: "jual" }), "jual");

// --- Data contoh: ada bahan terbuang, stok tetap = total riwayat & nggak pernah minus
const d = buatDataDummy({ today: "2026-12-01", jam: "20:00" });
const rd = S.ringkasSusut(d, "2026-11-01", "2026-11-30");
assert.ok(rd.n >= 10, "ada catatan terbuang");
assert.ok(rd.persen > 0.5 && rd.persen < 5, `susut wajar (${rd.persen.toFixed(2)}%)`);
assert.ok(rd.perSebab.length >= 3);
for (const b of d.bahan) {
  const tot = Math.round(d.stokLog.filter((l) => l.bahanId === b.id).reduce((a, l) => a + l.delta, 0) * 100) / 100;
  assert.ok(Math.abs(tot - b.stok) < 0.05 && b.stok >= 0, `stok ${b.nama}`);
}
let jalan = {};
for (const l of [...d.stokLog].sort((a, b) => a.tanggal.localeCompare(b.tanggal) || (a.alasan === "buang") - (b.alasan === "buang"))) {
  jalan[l.bahanId] = (jalan[l.bahanId] || 0) + l.delta;
  if (l.alasan === "buang") assert.ok(jalan[l.bahanId] >= -0.01, "nggak buang melebihi stok");
}
assert.ok(d.stokLog.filter((l) => l.alasan === "buang").every((l) => l.nilai > 0 && l.tanggal <= "2026-12-01"));

console.log("susut OK");
