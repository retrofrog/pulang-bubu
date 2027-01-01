#!/bin/sh
# Merender semua gambar dalam empat proses, lalu mengemasnya: sh alat/render.sh FOLDER_HASIL
cd "$(dirname "$0")/.." && mkdir -p "$1"
B="/c/Program Files/Blender Foundation/Blender 5.3/blender.exe"; H="$1"
R() { "$B" -b --factory-startup -P alat/blender/pulang.py -- "$H" "$@" 2>&1 | grep -E 'SELESAI|Error|Traceback|line '; }
R s-balaikota s-dinas s-kerja s-makan s-kampung s-banjir s-bendungan s-kamar s-rs s-kerja-malam s-makan-kecil s-kamar-terang s-rs-terang s-makan-2130 s-makan-2200 s-makan-2230 s-makan-2315 s-cg-sungai s-cg-genggam s-cg-payung s-cg-peluk s-cg-peluk-2200 s-cg-peluk-kecil s-cg-meja s-cg-meja-tirta &
R s-penjara s-longsor s-bukit f-meja f-meja-dingin f-kerja f-ranjang f-ranjang-rs f-kaca f-gerobak b-buku b-lukisan b-serum b-kertas b-surat b-mangkuk b-mangkuk-dingin b-gembok b-koin b-piala b-hati &
R walikota bubu-rumah bubu-hitam bubu-tahanan dudu-jas dudu-rumah dudu-tua dudu-tahanan &
R dudu-sakit dudu bubu-lama senin keuangan dokter sekar kakek kiki kiki-besar kelinci1 kucing1 beruang1 tikus0 berang0 kancil0 &
wait
[ -f alat/kemas_gambar.py ] && uv run --no-project --with pillow python alat/kemas_gambar.py "$H"
