# Gaya "flat editorial" (carousel Acemoglu)

Dipelajari dari carousel ringkasan *What Happened to Liberal Democracy?* Bab 6
(`reference/slide-1.png` … `slide-6.png`). Ini gaya yang disukai pemilik repo.
Gaya yang **tidak** disukai: serif italik, nuansa "buku antik", tekstur grain,
gradien/glow, label monospace huruf kapital renggang,
label bab/buku ("Bab 3 · …") di story kutipan — biarkan kutipannya berdiri sendiri.

## Prinsip
- **Datar dan bersih.** Satu warna latar solid per slide, tanpa gradien, tanpa tekstur.
- **Sans-serif tebal dan rapat** untuk judul; tracking negatif besar.
- **Satu warna aksen: koral.** Dipakai untuk kata kunci dalam judul, tag, angka penting.
- **Infografis, bukan dekorasi.** Kartu, pil, diagram alur, grafik garis sederhana.
- Rata kiri, margin lebar (~7,5% lebar kanvas), ruang kosong lega.

## Tipografi — Inter (variabel, `fonts/Inter-var.woff2`, SIL OFL)
| Peran | Ukuran (kanvas 1080) | Berat | Tracking | Line-height |
|---|---|---|---|---|
| Judul / kutipan besar | 90–150px | 700 | −0.05em | ~0.98 |
| Judul slide | 64–80px | 600–700 | −0.04em | ~1.05 |
| Isi | 26–44px | 400–500 | −0.01 s/d −0.02em | 1.3–1.4 |
| Label kecil / sumber | 20–26px | 500–600 | −0.01em | — |

Kutipan memakai tanda kutip lengkung (“ ”) yang ikut berwarna seperti kata di sekitarnya.

## Palet
| Token | Hex | Pemakaian |
|---|---|---|
| koral | `#e0625a` | aksen, tag, kata kunci, garis grafik |
| gelap | `#1e1e1e` | latar slide kutipan; kartu/pil hitam di latar terang |
| kartu gelap | `#2a2a2a` / pil `#3a3a3a` | kartu di latar gelap |
| putih | `#ffffff` | latar terang, kartu di latar berwarna |
| abu kartu | `#f0f0f0` | kartu di latar putih |
| kuning | `#f2cb66` | latar slide alternatif |
| ungu | `#7f6cc4` | latar slide alternatif (pil pudar `#a497d8`) |
| teks redup | `#b9b9b9` (gelap) / `#555` (terang) | paragraf isi |

## Komponen
- **Tag pil**: latar koral, teks putih 500, titik putih di kiri, `border-radius: 999px`.
- **Penghitung** (carousel): pil abu di kanan atas, "3/9".
- **Kartu**: `border-radius: 32–36px`, padding ~40px, tanpa bayangan; tag pil hitam kecil di
  atas judul kartu.
- **Kotak alur**: pil putih lebar dengan panah tipis ↓ di antaranya; versi "dibatalkan" =
  coretan koral + label pil koral kecil.
- **Tombol hasil**: pil penuh lebar (hitam atau koral) dengan teks putih tebal.
- **Grafik**: garis koral, titik bulat, angka besar tebal di atas titik, sumbu tipis abu.
- **Angka besar**: "2,2% → 3,9%" tebal; perubahan buruk diberi warna koral.

## Format
- Carousel 1080 × 1350 (4:5). Story 1080 × 1920 — konten di antara y=250 dan y=1580
  (zona aman), boleh dipusatkan vertikal.
- Contoh story: `stories/beveridge/story.html` (render: `node render.js`). Untuk story kutipan
  pemilik repo memilih **latar hampir hitam `#0a0a0a`** dengan **aksen kuning `#f2cb66`**
  (koral/merah tidak disukai di sini) dan isi minimal: kutipan + nama tokoh saja, tanpa tag
  bab dan tanpa kartu info tambahan di bawah.
- Di latar kuning/ungu, aksen koral kurang kontras untuk teks: sorot kata kunci dengan
  **blok** (hitam di kuning, koral di ungu) berteks terang, bukan warna teks.
