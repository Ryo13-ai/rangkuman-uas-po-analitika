# Rangkuman UAS — Riset Operasi & Analitika Data

Rangkuman materi UAS dengan bahasa sehari-hari, contoh angka yang dikerjakan langkah demi langkah,
dan latihan soal beserta pembahasannya.

**Buka di sini → https://ryo13-ai.github.io/rangkuman-uas-po-analitika/**

---

## Isinya

| Halaman | Isi |
|---|---|
| **Transportasi** | Model dan asumsi · seimbang/tidak seimbang dan dummy · solusi awal NWC, biaya terkecil baris/kolom, least cost, VAM, RAM · degenerasi · uji optimal metode u-v · maksimasi |
| **Heuristik** | Ledakan kombinatorial · optimum lokal vs global · nearest neighbor · local search · operator 2-opt, 3-opt, swap, relocation · best vs first improvement |
| **Metaheuristik** | Klasifikasi dan taksonomi · simulated annealing · algoritma genetika (representasi, fitness, seleksi, persilangan, mutasi) · perbandingan dengan optimum sejati |
| **Klasifikasi** | Supervised learning · training vs test · KNN · regresi logistik · SVM · confusion matrix dan Type I/II error |
| **Pohon keputusan** | Hunt's algorithm · Gini, entropi, error · information gain dan gain ratio · atribut kontinu · overfitting, error pesimistis, pruning · missing value |
| **ANN** | Neuron biologis vs tiruan · fungsi aktivasi · topologi · AND vs XOR · forward propagation · backpropagation · masalah pelatihan |
| **Klaster** | Metodologi 10 langkah · standardisasi · ukuran jarak · linkage dan dendrogram · Ward · k-means dan k-means++ · validasi dan profiling |
| **Python** | Tiga kasus: regresi logistik (penerimaan mahasiswa), pohon keputusan (diabetes), k-means (segmentasi nasabah) |
| **Latihan** | **44 soal** dengan pembahasan yang bisa dibuka-tutup, bisa disaring per topik |
| **Ringkasan** | Semua rumus dan langkah · tabel "kapan pakai metode apa" · daftar koreksi slide |

## Cara setiap topik dijelaskan

Setiap topik dibuka dengan empat kotak — **apa itu, untuk apa, kenapa perlu, bagaimana caranya** —
lalu analogi sehari-hari, satu contoh angka yang dikerjakan langkah demi langkah, dan soal cek pemahaman
di akhir halaman.

## Catatan tentang angkanya

Semua contoh angka dihitung ulang dengan Python. Delapan angka di slide yang tidak cocok dengan perhitungan
ulang ditandai kotak **Koreksi** (daftar lengkapnya ada di halaman Ringkasan). Contoh tambahan yang bukan
dari slide diberi keterangan.

## Teknis

Situs statis murni — HTML, CSS, dan JavaScript biasa, tanpa kerangka kerja. Rumus dirender dengan
[KaTeX](https://katex.org/) dari CDN. Fitur: mode terang/gelap, daftar isi otomatis, bar progres baca,
penyaringan latihan per topik, tombol buka-semua-pembahasan, dan gaya cetak yang rapi.

Menjalankan secara lokal:

```
python -m http.server 8000
```

## Lisensi

Bebas dipakai dan dibagikan untuk keperluan belajar.
