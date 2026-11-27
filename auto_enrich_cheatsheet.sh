#!/usr/bin/env bash
set -u

MODEL_CANDIDATES=("gemini-4-hydrogen-high" "gemini-4-hydrogen-medium" "gemini-3.8-flash-high")
COOLDOWN_SECONDS=8
TIMEOUT_SECONDS=900

# Deteksi cara pemanggilan agy CLI dari skrip sebelumnya atau help
AGY_MODE="pos"
if [[ -f "auto_generate_modules.sh" ]] && grep -q -- "-p " auto_generate_modules.sh; then
  AGY_MODE="flag_p"
elif agy --help 2>&1 | grep -q -- "-p,"; then
  AGY_MODE="flag_p"
fi

run_agy() {
  local model="$1"
  local prompt="$2"
  timeout -k 15 "$TIMEOUT_SECONDS" agy -p "$prompt" --model "$model" --dangerously-skip-permissions
}

verify_integrity() {
  npx --yes tsx << 'TSEOF'
import { ALL_MODULES } from './src/data';
import * as fs from 'fs';

if (ALL_MODULES.length !== 27) {
  console.error(`FAIL: Total modul berubah menjadi ${ALL_MODULES.length}`);
  process.exit(1);
}
for (const m of ALL_MODULES) {
  if (m.blueprint.length < 3 || m.microDrills.length !== 5 || m.hotsQuestions.length !== 15 || m.flashcards.length !== 12) {
    console.error(`FAIL: Struktur modul ${m.id} rusak (BP:${m.blueprint.length}, MD:${m.microDrills.length}, HOTS:${m.hotsQuestions.length}, FC:${m.flashcards.length})`);
    process.exit(1);
  }
}
if (!fs.existsSync('src/data/cheatsheet.ts') || !fs.existsSync('src/app/cheatsheet/page.tsx')) {
  console.error('FAIL: File cheatsheet belum lengkap');
  process.exit(1);
}
console.log('INTEGRITY_OK: 27 modul + 540 soal + 324 flashcard + halaman cheatsheet valid.');
TSEOF
}

STAGES=(
  "CS-01-HUB|Bangun Pusat Cheat Sheet (/cheatsheet) & Integrasi Navigasi"
  "CS-02-TIU-N12|Integrasi Tabel Pecahan Istimewa Lengkap & Pangkat/Akar ke TIU-N01 & TIU-N02"
  "CS-03-TIU-N37|Integrasi Matriks Rumus Pintas Numerik ke TIU-N03 s.d. TIU-N07"
  "CS-04-TIU-VF|Integrasi Tabel Ekuivalensi Logika, Matriks Analitis & Transformasi SVG ke TIU-V01..V03 & TIU-F01..F03"
  "CS-05-TWK-14|Integrasi Daftar Undang-Undang, 45 Butir Pancasila & Pilar Kebangsaan ke TWK-01 s.d. TWK-04"
  "CS-06-TWK-58|Integrasi Matriks Lengkap Pasal UUD 1945, 4x Amandemen, UU Kebahasaan & Sejarah ke TWK-05 s.d. TWK-08"
  "CS-07-TKP-16|Integrasi Matriks Regulasi ASN (UU ASN 20/2023, BerAKHLAK, UU PDP, SKB 11 K/L) & Kamus Skor 5 ke TKP-01 s.d. TKP-06"
)

get_prompt_for_stage() {
  local stage_id="$1"
  case "$stage_id" in
    "CS-01-HUB")
      cat << 'PEOF'
Baca `src/types/skd.ts`, `src/components/layout/Navbar.tsx`, `src/components/study/MathText.tsx`, dan `src/components/study/StudyRoomClient.tsx`.
Tugasmu adalah membangun pusat referensi hafalan cepat (Cheat Sheet) yang komprehensif dan terintegrasi:
1. Buat `src/data/cheatsheet.ts` berisi struktur data terketik rapi dengan kategori `'TIU' | 'TWK' | 'TKP'` dan pemetaan `moduleIds: string[]` pada setiap bagian, mencakup seluruh tabel wajib hafal SKD CPNS:
   - **Pecahan Istimewa Lengkap** (`1/2` s.d. `1/25`, termasuk kelipatan penting seperti `2/3`, `3/4`, `2/5`–`4/5`, `5/6`, pola berulang `1/7`–`6/7` (`142857`), `1/8`–`7/8`, `1/9`–`8/9`, `1/11`–`10/11`, `1/12`–`11/12`, `1/15`, `1/16`, `1/20`, `1/25`, beserta trik konversi persen cepat).
   - **Bilangan Kuadrat ($1^2$–$30^2$), Kubik ($1^3$–$12^3$), Pangkat Basis 2 ($2^1$–$2^{10}$) & Basis 3 ($3^1$–$3^6$), dan Tripel Pythagoras**.
   - **Rumus Pintas TIU Numerik** (Identitas Aljabar, SWO Perbandingan Senilai/Berbalik Nilai & Proyek Terhenti, Kolaborasi & Pipa Penguras, Berpapasan & Susul-Menyusul, Kecepatan Rata-Rata Harmonik, Diskon Ganda, Untung/Rugi & Bunga Tunggal, Rata-Rata Gabungan, Diagram Venn 2 & 3 Himpunan, Permutasi, Kombinasi, Peluang).
   - **Hukum Logika, Ekuivalensi (Kontraposisi/Disjungsi), Negasi Implikasi & Kuantor, serta Matriks Penalaran Analitis & Transformasi Figural**.
   - **Katalog Undang-Undang & Regulasi Langganan TWK** (UU No. 24/2009 Bendera-Bahasa-Lambang-Lagu, UU No. 3/2002 Pertahanan Negara, UU No. 23/2019 PSDN Bela Negara, UU No. 31/1999 jo. UU No. 20/2001 Tipikor, UU No. 23/2014 Pemda, UU No. 12/2011 Pembentukan Peraturan Perundang-undangan & Hierarki Hukum).
   - **Matriks Pasal Kunci UUD 1945 (Pasal 1–37), Rincian 4 Kali Amandemen (1999–2002), 45 Butir Pengamalan Pancasila, & Kronologi Sejarah Kebangsaan**.
   - **Regulasi ASN & Kamus Skor 5 vs Jebakan Skor 4 TKP** (UU No. 20/2023 ASN, Core Values BerAKHLAK, UU No. 25/2009 Pelayanan Publik, UU No. 27/2022 PDP, PP No. 94/2021 Disiplin PNS, SKB 11 K/L Penanganan Radikalisme ASN).
   Gunakan notasi LaTeX `$...$` yang valid untuk komponen `MathText`.
2. Buat `src/app/cheatsheet/page.tsx` dengan UI modern konsisten (`slate` + `indigo`, mendukung dark mode, anchor `#id` pada tiap kartu tabel, pencarian instan, filter kategori `ALL | TIU | TWK | TKP`, tautan balik ke modul terkait, serta **Mode Uji Hafalan / Active Recall** yang menyembunyikan kolom nilai/rumus/pasal dan bisa diklik untuk mengintip).
3. Update `src/components/layout/Navbar.tsx` untuk menambahkan menu `Cheat Sheet` (`/cheatsheet`).
4. Update `src/components/study/StudyRoomClient.tsx` untuk menambahkan tombol pintasan halus di header modul (misal: "Buka Cheat Sheet Terkait") yang mengarah ke `/cheatsheet` (atau `/cheatsheet#<sectionId>` berdasarkan `module.id`).
5. Jalankan `npm run build` dan pastikan 0 error TypeScript maupun Next.js 16.
PEOF
      ;;
    "CS-02-TIU-N12")
      cat << 'PEOF'
Baca `src/data/cheatsheet.ts`, `src/data/tiu/tiu-n01-berhitung.ts`, dan `src/data/tiu/tiu-n02-deret.ts`.
Perkaya materi `blueprint` di dalam kedua modul tersebut agar terintegrasi penuh dengan Cheat Sheet tanpa mengubah `microDrills` (tetap 5), `hotsQuestions` (tetap 15), dan `flashcards` (tetap 12):
1. Di `src/data/tiu/tiu-n01-berhitung.ts`, tambahkan section `blueprint` bertipe `comparison_table` berisi **Tabel Lengkap Pecahan Istimewa ($1/2$ s.d. $1/25$ beserta kelipatan penting, desimal, persen, dan pola digit berulang seperti $1/7$ dan $1/11$)** serta trik konversi cepatnya.
2. Di `src/data/tiu/tiu-n02-deret.ts`, tambahkan section `blueprint` bertipe `comparison_table` berisi **Tabel Referensi Hafalan Kuadrat ($1^2$–$30^2$), Kubik ($1^3$–$12^3$), Pangkat Basis 2 ($2^1$–$2^{10}$) & Basis 3 ($3^1$–$3^6$)** beserta pola aplikasi deretnya.
3. Jalankan `npm run build` dan pastikan 0 error.
PEOF
      ;;
    "CS-03-TIU-N37")
      cat << 'PEOF'
Baca `src/data/cheatsheet.ts` dan kelima file berikut:
- `src/data/tiu/tiu-n03-perbandingan-xy.ts`
- `src/data/tiu/tiu-n04-rasio-pekerja.ts`
- `src/data/tiu/tiu-n05-jarak-kecepatan.ts`
- `src/data/tiu/tiu-n06-aritmetika-tabel.ts`
- `src/data/tiu/tiu-n07-statistika-peluang.ts`
Pada setiap modul di atas, tambahkan 1 section `blueprint` baru bertipe `comparison_table` berjudul "Lembar Hafalan Cepat & Matriks Anti-Jebakan" yang merangkum seluruh rumus pintas, kasus khusus, dan jebakan hitungan yang relevan dengan modul tersebut (selaras dengan `src/data/cheatsheet.ts`). JANGAN hapus atau kurangi `microDrills` (5), `hotsQuestions` (15), maupun `flashcards` (12).
Jalankan `npm run build` dan pastikan 0 error.
PEOF
      ;;
    "CS-04-TIU-VF")
      cat << 'PEOF'
Baca `src/data/cheatsheet.ts` dan keenam file berikut:
- `src/data/tiu/tiu-v01-analogi.ts`
- `src/data/tiu/tiu-v02-silogisme.ts`
- `src/data/tiu/tiu-v03-analitis.ts`
- `src/data/tiu/tiu-f01-analogi-gambar.ts`
- `src/data/tiu/tiu-f02-ketidaksamaan.ts`
- `src/data/tiu/tiu-f03-serial-matriks.ts`
Pada setiap modul di atas, tambahkan 1 section `blueprint` baru bertipe `comparison_table` berjudul "Lembar Hafalan Cepat & Peta Pola Eliminasi 15 Detik" yang mengintegrasikan tabel ekuivalensi logika/negasi kuantor (untuk V02), jembatan relasi verbal (V01), matriks kendala analitis (V03), dan protokol eliminasi rotasi/refleksi/matriks SVG (F01–F03). JANGAN ubah jumlah `microDrills` (5), `hotsQuestions` (15), atau `flashcards` (12).
Jalankan `npm run build` dan pastikan 0 error.
PEOF
      ;;
    "CS-05-TWK-14")
      cat << 'PEOF'
Baca `src/data/cheatsheet.ts` dan keempat file berikut:
- `src/data/twk/twk-01-nasionalisme.ts`
- `src/data/twk/twk-02-integritas.ts`
- `src/data/twk/twk-03-bela-negara.ts`
- `src/data/twk/twk-04-pancasila.ts`
Perkaya `blueprint` masing-masing modul dengan menambahkan section `comparison_table` yang mendalam dan akurat secara hukum:
- `TWK-01`: Matriks Regulasi & Tonggak Nasionalisme (Sumpah Pemuda, UU Kewarganegaraan No. 12/2006, UU Kebudayaan, Wawasan Nusantara).
- `TWK-02`: Matriks Undang-Undang Anti-Korupsi & Kode Etik (UU No. 31/1999 jo. UU No. 20/2001, 9 Nilai Integritas KPK, Perbedaan Suap/Gratifikasi/Pemerasan, UU No. 20/2023 ASN).
- `TWK-03`: Matriks Dasar Hukum Bela Negara & Pertahanan (Pasal 27 Ayat 3, Pasal 30 Ayat 1–5 UUD 1945, UU No. 3/2002 Pertahanan Negara, UU No. 23/2019 PSDN, 5 Nilai Dasar Bela Negara).
- `TWK-04`: Matriks Lengkap Sila 1–5, Lambang Perisai Garuda, & Ringkasan 45 Butir Pengamalan Pancasila (TAP MPR No. I/MPR/2003).
JANGAN ubah jumlah `microDrills` (5), `hotsQuestions` (15), atau `flashcards` (12).
Jalankan `npm run build` dan pastikan 0 error.
PEOF
      ;;
    "CS-06-TWK-58")
      cat << 'PEOF'
Baca `src/data/cheatsheet.ts` dan keempat file berikut:
- `src/data/twk/twk-05-uud1945.ts`
- `src/data/twk/twk-06-nkri-bhinneka.ts`
- `src/data/twk/twk-07-bahasa-negara.ts`
- `src/data/twk/twk-08-sejarah.ts`
Perkaya `blueprint` masing-masing modul dengan menambahkan section `comparison_table` yang mendalam:
- `TWK-05`: Matriks Lengkap Pasal-Pasal Kunci UUD 1945 (Pasal 1–37) + Perbandingan Rinci Amandemen I (1999), II (2000), III (2001), dan IV (2002) + Hierarki Peraturan Perundang-undangan (UU No. 12/2011 jo. UU No. 13/2022).
- `TWK-06`: Matriks Regulasi NKRI, Otonomi Daerah & Kebhinekaan (Pasal 18/18A/18B, UU No. 23/2014 Pemda, Daerah Khusus/Istimewa, Sishankamrata, Ancaman Ideologi/Pol/Eko/Sosbud/Hankam).
- `TWK-07`: Matriks Lengkap UU No. 24 Tahun 2009 (Bendera Merah Putih, Bahasa Indonesia, Lambang Negara Garuda Pancasila, Lagu Kebangsaan Indonesia Raya) + EYD V / PUEBI Kata Baku Sering Salah.
- `TWK-08`: Matriks Kronologi Peristiwa & Tokoh Kunci Pergerakan Nasional hingga Proklamasi & Pertahanan Kemerdekaan (1908–1949).
JANGAN ubah jumlah `microDrills` (5), `hotsQuestions` (15), atau `flashcards` (12).
Jalankan `npm run build` dan pastikan 0 error.
PEOF
      ;;
    "CS-07-TKP-16")
      cat << 'PEOF'
Baca `src/data/cheatsheet.ts` dan keenam file berikut:
- `src/data/tkp/tkp-01-pelayanan.ts`
- `src/data/tkp/tkp-02-jejaring-kerja.ts`
- `src/data/tkp/tkp-03-sosial-budaya.ts`
- `src/data/tkp/tkp-04-tik.ts`
- `src/data/tkp/tkp-05-profesionalisme.ts`
- `src/data/tkp/tkp-06-antiradikalisme.ts`
Pada setiap modul TKP di atas, tambahkan 1 section `blueprint` baru bertipe `comparison_table` berjudul "Landasan Regulasi ASN & Kamus Eksekusi Skor 5" yang menghubungkan aspek TKP tersebut dengan dasar hukum resminya (UU Pelayanan Publik No. 25/2009, UU ASN No. 20/2023 & Core Values BerAKHLAK, UU PDP No. 27/2022 & Perpres SPBE, PP Disiplin PNS No. 94/2021, serta SKB 11 K/L Penanganan Radikalisme ASN) beserta pola kata kunci Skor 5. JANGAN ubah jumlah `microDrills` (5), `hotsQuestions` (15), atau `flashcards` (12).
Jalankan `npm run build` dan pastikan 0 error.
PEOF
      ;;
  esac
}

> failed_stages.log
TOTAL=${#STAGES[@]}
IDX=0

for ENTRY in "${STAGES[@]}"; do
  IDX=$((IDX + 1))
  STAGE_ID="${ENTRY%%|*}"
  STAGE_TITLE="${ENTRY#*|}"
  PROMPT_TEXT="$(get_prompt_for_stage "$STAGE_ID")"

  echo ""
  echo ">>> [$IDX/$TOTAL] [$(date +%H:%M:%S)] Memulai $STAGE_ID: $STAGE_TITLE"
  STAGE_DONE=0
  QUOTA_EXHAUSTED_COUNT=0

  for TRY_MODEL in "${MODEL_CANDIDATES[@]}"; do
    echo "   -> Mencoba model: $TRY_MODEL"
    OUTPUT=$(run_agy "$TRY_MODEL" "$PROMPT_TEXT" 2>&1)
    EXIT_CODE=$?
    echo "$OUTPUT"

    if echo "$OUTPUT" | grep -Eqi "RESOURCE_EXHAUSTED|quota reached|429"; then
      echo "   [!] Kuota $TRY_MODEL habis (429). Beralih ke model cadangan..."
      QUOTA_EXHAUSTED_COUNT=$((QUOTA_EXHAUSTED_COUNT + 1))
      git reset --hard HEAD >/dev/null 2>&1
      git clean -fd -e auto_enrich_cheatsheet.sh -e auto_generate_modules.sh -e 'generation*.log' -e 'cheatsheet*.log' -e failed_stages.log >/dev/null 2>&1
      continue
    fi

    if [[ $EXIT_CODE -eq 124 ]]; then
      echo "   [!] Timeout pada $TRY_MODEL. Melakukan rollback..."
      git reset --hard HEAD >/dev/null 2>&1
      git clean -fd -e auto_enrich_cheatsheet.sh -e auto_generate_modules.sh -e 'generation*.log' -e 'cheatsheet*.log' -e failed_stages.log >/dev/null 2>&1
      continue
    fi

    npm run build && verify_integrity
    BUILD_STATUS=$?

    if [[ $BUILD_STATUS -eq 0 ]] && [[ -n $(git status --porcelain) ]]; then
      git add -A
      git commit -m "feat(cheatsheet): complete ${STAGE_ID} via ${TRY_MODEL}"
      echo "[✓] Tahap ${STAGE_ID} SUKSES tervalidasi & di-commit ke Git."
      STAGE_DONE=1
      break
    else
      echo "   [✗] Build/validasi gagal pada $TRY_MODEL. Melakukan rollback..."
      git reset --hard HEAD >/dev/null 2>&1
      git clean -fd -e auto_enrich_cheatsheet.sh -e auto_generate_modules.sh -e 'generation*.log' -e 'cheatsheet*.log' -e failed_stages.log >/dev/null 2>&1
    fi
  done

  if [[ $STAGE_DONE -eq 0 ]]; then
    echo "$STAGE_ID" >> failed_stages.log
    if [[ $QUOTA_EXHAUSTED_COUNT -eq ${#MODEL_CANDIDATES[@]} ]]; then
      echo "[!] Seluruh kandidat model Claude terkena limit kuota (429). Menghentikan batch."
      break
    fi
  fi

  echo "Jeda ${COOLDOWN_SECONDS} detik sebelum tahap berikutnya..."
  sleep "$COOLDOWN_SECONDS"
done

echo ""
echo "================ RINGKASAN INTEGRASI CHEAT SHEET ================"
if [[ -s failed_stages.log ]]; then
  echo "Tahap yang belum selesai:"
  cat failed_stages.log
else
  echo "SELURUH 7 TAHAP CHEAT SHEET & INTEGRASI 27 MODUL BERHASIL SEMPURNA!"
fi
