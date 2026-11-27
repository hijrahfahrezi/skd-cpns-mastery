# Panduan Ekspansi Modul SKD CPNS 2027 (Google Antigravity)

## Aturan Baku Arsitektur
1. **Strict TypeScript:** Setiap file modul di `src/data/{twk|tiu|tkp}/*.ts` wajib mengimpor dan mengekspor objek bertipe `StudyModule` dari `@/types/skd`.
2. **Next.js App Router (Next 15+):** Ingat bahwa `params` pada dynamic route bersifat `Promise<{ moduleId: string }>`.
3. **Kurasi Berbasis Pola (Bukan Repetisi):**
   - Setiap modul wajib memiliki tepat:
     - `blueprint`: Minimal 3 section visual (`summary`, `comparison_table`, `timeline`, atau `formula_derivation`).
     - `microDrills`: 5 soal tingkat dasar-menengah untuk menguji pemahaman langsung tiap sub-konsep.
     - `hotsQuestions`: 15 soal HOTS unik. Tidak boleh ada 2 soal dengan arketipe pola yang sama.
     - `flashcards`: 12 kartu hafalan tajam (`front`, `back`, `memoryHook`).
4. **Standar Pembahasan per Kategori:**
   - **TWK:** `fundamentalApproach` wajib merujuk pada dasar hukum (Pasal UUD/UU/Tap MPR) atau fakta sejarah spesifik, serta menyertakan `optionAnalysis` pada setiap opsi A–E.
   - **TIU:** `fundamentalApproach` wajib menurunkan konsep matematis/logika dari dasar menggunakan LaTeX (`$...$`), diikuti `fastTrick` (cara cepat) dan `trapWarning`. Untuk soal figural, gunakan `ParametricSvgRenderer` (jangan gunakan URL gambar eksternal).
   - **TKP:** Wajib mengisi `tkpScore` (1 sampai 5, unik untuk tiap opsi A–E) dan `optionAnalysis` pada kelima opsi.
5. **Validasi Wajib:** Setelah membuat atau mengubah modul dan mendaftarkannya di `src/data/index.ts`, selalu jalankan `npm run build` untuk memastikan nol error TypeScript dan nol error SSR/build Vercel.
