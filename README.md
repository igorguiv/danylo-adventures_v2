# Пригоди Данила

Детективний квест у піксельно-кубічному світі, портретна орієнтація. ~30 хвилин гри:
4 розділи, 12 локацій, сцени з пошуком предметів, 4 головоломки, крафт, один несподіваний фінал.
Уся графіка та звук генеруються кодом (Canvas + Web Audio), без зовнішніх файлів.

## Структура
- `www/index.html`, `www/styles.css`, `www/game.js` — гра
- `assets/` — іконка (голова Данила) і сплеш (`python3 tools/make_icons.py`)
- `capacitor.config.json`, `package.json`, `.github/workflows/android.yml` — збірка APK
- `tools/smoke_test.js` — автотест: проходить гру від початку до фіналу (`node tools/smoke_test.js`)

## APK
Запуште в GitHub (гілка `main`) → Actions → *Build Android APK* → артефакт `app-debug.apk`.
Workflow також фіксує портретну орієнтацію в AndroidManifest.
