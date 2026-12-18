[![make.fun · u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3](https://make.fun/badge/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3.svg)](https://make.fun/bounty/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3)
[![rank](https://make.fun/badge/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3/Hellboys87/worst-alarm-clock-cat/rank.svg)](https://make.fun/bounty/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3)
[![reward](https://make.fun/badge/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3/Hellboys87/worst-alarm-clock-cat/reward.svg)](https://make.fun/bounty/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3)

# Alarm Clock

Entry gambar alarm clock untuk make.fun. Gambar finalnya adalah
`entry.png` yang sudah dirender dan disimpan di folder ini.

## Cara kerja

`main.ts` adalah program Node.js yang hanya memakai standard library.
Saat dijalankan, program ini menyalin `entry.png` yang berada di samping
`main.ts` (dicari secara script-relative lewat `import.meta.url`) ke
folder output:

- ke `$MAKEFUN_OUTPUT_DIR/entry.png` jika variabel lingkungan
  `MAKEFUN_OUTPUT_DIR` terisi, atau
- ke `/output/entry.png` sebagai fallback.

Folder output dibuat terlebih dahulu dengan `mkdir` rekursif, jadi
program tetap jalan meskipun folder tujuannya belum ada. Tidak ada
proses rendering ulang, font, atau dependensi eksternal yang dibutuhkan.
