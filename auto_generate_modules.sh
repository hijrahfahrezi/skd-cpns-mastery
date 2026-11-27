#!/usr/bin/env bash
set -u

# ==============================================================================
# KONFIGURASI MODEL & FLAG RESMI AGY CLI
# ==============================================================================
MODEL_LIGHT="gemini-3.8-flash-medium"
EFFORT_LIGHT="medium"

MODEL_HEAVY="gemini-4-hydrogen-high"
EFFORT_HEAVY="high"

TIMEOUT_PER_TURN="900s"
COOLDOWN_SECONDS=10
# ==============================================================================

# Pastikan log otomasi tidak ikut ter-commit atau terhapus saat git clean
grep -qxF 'generation.log' .gitignore 2>/dev/null || echo 'generation.log' >> .gitignore
grep -qxF 'failed_modules.log' .gitignore 2>/dev/null || echo 'failed_modules.log' >> .gitignore
grep -qxF 'auto_generate_modules.sh' .gitignore 2>/dev/null || echo 'auto_generate_modules.sh' >> .gitignore

# Pastikan working tree bersih sebelum memulai batch
if [[ -n $(git status --porcelain) ]]; then
  echo "[!] Working directory Git belum bersih. Jalankan 'git add . && git commit -m \"chore: checkpoint\"' dulu."
  exit 1
fi

# Ambil daftar ID modul dari CURRICULUM_CATALOG yang belum masuk ke ALL_MODULES
PENDING_MODULES=$(python3 - << 'PY'
import os, re

with open("src/data/index.ts", "r", encoding="utf-8") as f:
    content = f.read()

catalog_match = re.search(r"CURRICULUM_CATALOG[\s\S]*?=\s*\[([\s\S]*?)\];", content)
catalog_ids = re.findall(r"id:\s*['\"]([A-Z0-9-]+)['\"]", catalog_match.group(1)) if catalog_match else []

existing_files = []
for root, _, files in os.walk("src/data"):
    for fn in files:
        existing_files.append(fn.lower())

joined_files = " ".join(existing_files)
for mid in catalog_ids:
    if mid.lower() not in joined_files:
        print(mid)
PY
)

if [[ -z "$PENDING_MODULES" ]]; then
  echo "[✓] Seluruh 27 modul di CURRICULUM_CATALOG sudah lengkap!"
  exit 0
fi

TOTAL_PENDING=$(echo "$PENDING_MODULES" | wc -l | tr -d ' ')
echo "=== Ditemukan $TOTAL_PENDING modul tersisa untuk di-generate ==="
echo "$PENDING_MODULES"
echo "=========================================================="

> failed_modules.log
COUNT=0

for MODULE_ID in $PENDING_MODULES; do
  COUNT=$((COUNT + 1))

  if [[ "$MODULE_ID" == TIU-F* ]]; then
    SELECTED_MODEL="$MODEL_HEAVY"
    SELECTED_EFFORT="$EFFORT_HEAVY"
    REF_FILE="src/data/tiu/tiu-f01-analogi-gambar.ts"
  elif [[ "$MODULE_ID" == TIU-* ]]; then
    SELECTED_MODEL="$MODEL_HEAVY"
    SELECTED_EFFORT="$EFFORT_HEAVY"
    REF_FILE="src/data/tiu/tiu-n02-deret.ts"
  elif [[ "$MODULE_ID" == TKP-* ]]; then
    SELECTED_MODEL="$MODEL_LIGHT"
    SELECTED_EFFORT="$EFFORT_LIGHT"
    REF_FILE="src/data/tkp/tkp-01-pelayanan.ts"
  else
    SELECTED_MODEL="$MODEL_LIGHT"
    SELECTED_EFFORT="$EFFORT_LIGHT"
    REF_FILE="src/data/twk/twk-04-pancasila.ts"
  fi

  echo ""
  echo ">>> [$COUNT/$TOTAL_PENDING] [$(date '+%H:%M:%S')] Memulai $MODULE_ID | Model: $SELECTED_MODEL | Ref: $REF_FILE"

  PROMPT_TEXT="Baca docs/ANTIGRAVITY_INSTRUCTIONS.md, docs/CURRICULUM_ROADMAP.md, src/types/skd.ts, src/data/index.ts, dan contoh modul gold-standard di ${REF_FILE}.

Tugas kamu:
1. Buat file modul lengkap untuk ID ${MODULE_ID} di subfolder yang sesuai (src/data/twk/, src/data/tiu/, atau src/data/tkp/) mengikuti konvensi penamaan file yang ada.
2. Pastikan standar kualitas penuh terpenuhi: minimal 3 section blueprint mendalam, 5 microDrills, 15 hotsQuestions unik dengan optionAnalysis lengkap untuk setiap opsi A sampai E, dan 12 flashcards.
3. Daftarkan modul ${MODULE_ID} ke array ALL_MODULES di src/data/index.ts.
4. Centang status modul ${MODULE_ID} di docs/CURRICULUM_ROADMAP.md.
5. Jalankan npm run build dan pastikan kompilasi Next.js serta TypeScript 100% sukses tanpa error."

  agy \
    --dangerously-skip-permissions \
    --mode auto \
    --model "$SELECTED_MODEL" \
    --effort "$SELECTED_EFFORT" \
    --print-timeout "$TIMEOUT_PER_TURN" \
    -p "$PROMPT_TEXT"

  # Gerbang Validasi Build #1
  BUILD_OUTPUT=$(npm run build 2>&1)
  BUILD_STATUS=$?

  # Jika gagal, beri 1 kesempatan perbaikan otomatis ke agy menggunakan log error build
  if [[ $BUILD_STATUS -ne 0 ]]; then
    echo "[!] Build pertama untuk $MODULE_ID gagal. Menjalankan auto-fix 1x..."
    FIX_PROMPT="Pembuatan modul ${MODULE_ID} baru saja gagal saat 'npm run build'. Perbaiki error berikut sampai 'npm run build' berhasil tanpa error:

${BUILD_OUTPUT: -3000}"

    agy \
      --dangerously-skip-permissions \
      --mode auto \
      --model "$SELECTED_MODEL" \
      --effort "$SELECTED_EFFORT" \
      --print-timeout "$TIMEOUT_PER_TURN" \
      -p "$FIX_PROMPT"

    npm run build
    BUILD_STATUS=$?
  fi

  # Evaluasi Akhir Modul
  if [[ $BUILD_STATUS -eq 0 ]]; then
    git add -A
    git commit -m "feat(curriculum): add module ${MODULE_ID} via ${SELECTED_MODEL}"
    echo "[✓] Modul ${MODULE_ID} SUKSES tervalidasi & di-commit ke Git."
  else
    echo "[✗] Modul ${MODULE_ID} tetap GAGAL setelah auto-fix. Melakukan rollback aman..."
    echo "${MODULE_ID} (model: ${SELECTED_MODEL})" >> failed_modules.log
    git reset --hard HEAD
    git clean -fd -e auto_generate_modules.sh -e generation.log -e failed_modules.log
  fi

  echo "Jeda ${COOLDOWN_SECONDS} detik sebelum modul berikutnya..."
  sleep "$COOLDOWN_SECONDS"
done

echo ""
echo "================ RINGKASAN OTOMASI ================"
if [[ -s failed_modules.log ]]; then
  echo "Modul yang gagal (bisa dijalankan ulang dengan MODEL_HEAVY='claude-sonnet-4-6'):"
  cat failed_modules.log
else
  echo "SEMUA MODUL BERHASIL DIBUAT DAN LOLOS PRODUCTION BUILD!"
fi
