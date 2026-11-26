<div align="center">

[简体中文](README.md) · **English**

<img src="public/assets/icons/icon-192.png" width="88" alt="RestCal icon">

# RestCal · 休历

**Leave, attendance, payroll estimates, and ticket reminders — one calendar for the Chinese workplace**

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Verify](https://github.com/skywalker23241/restcal-abohack/actions/workflows/verify.yml/badge.svg)](https://github.com/skywalker23241/restcal-abohack/actions/workflows/verify.yml)
![Release](https://img.shields.io/badge/release-v2.3.1-b4382a)
![PWA](https://img.shields.io/badge/PWA-offline--ready-5A0FC8)
![Zero Build](https://img.shields.io/badge/build-zero%20dependency-orange)
![Platform](https://img.shields.io/badge/platform-Web%20%7C%20Windows%20%7C%20Android-blue)

**[🌐 Open RestCal](https://restcal.abohack.com/app.html)** · [Product site](https://restcal.abohack.com) · [Telegram](https://t.me/restcalabohack) · **[Download v2.3.1](https://github.com/skywalker23241/restcal-abohack/releases/tag/v2.3.1)** · [Report an issue](https://github.com/skywalker23241/restcal-abohack/issues)

<img src="public/assets/images/screenshots/overview-light.png" alt="RestCal day view with the daily calendar card, leave balance, attendance, and estimated take-home pay" width="100%">

*All screenshots use demonstration data.*

</div>

An iOS development preview is available in source. See the [iOS setup guide](ios/README.md) for Mac setup and current limitations. No installable release is available yet.

---

RestCal is a leave and attendance calendar designed for people working in China. Record attendance and leave across day, week, month, and year views; calculate working days, salary deductions, and estimated take-home pay; receive advance reminders for train-ticket sales around public holidays; and generate polished leave notes and salary slips.

It is a **zero-build, dependency-free frontend** written in native HTML, CSS, and JavaScript. No account is required, and data stays in your browser by default. RestCal works offline and supports optional CSV or WebDAV backups. Lunar dates, solar terms, statutory holidays, and adjusted working days for 2004–2026 are bundled locally.

The application interface can switch between Chinese and English. Language, theme, and all business settings are included in complete CSV and WebDAV backups.

## 🆕 What's new in v2.3.1

- Train reminders now support station search, reversed return routes, ordered transfers, and dated 12306 links.
- Added separate airport selection for 270 mainland transport airports, with Air China and China Southern booking entries.
- Added four color palettes—Cinnabar paper, Bamboo, Open sea, and Dusk violet—each in light and dark modes.
- Restored the lightweight CSS desk calendar and refined calendar export, buttons, scrollbars, and mobile settings.
- Integrated all v2.2.0 modularization, Google Calendar, payroll, and WebDAV stability updates. See the full [changelog](CHANGELOG.md).

## ✨ Features

### 📅 Day, week, month, and year views

- The day view emphasizes the current date, lunar date, solar terms, and record status; week, month, and year views support planning at different levels.
- The day view uses a lightweight CSS desk calendar with layered pages, a stand and page-turn effects, without requiring WebGL.
- Every view combines Gregorian and lunar dates, solar terms, statutory holidays, adjusted working days, and weekends.
- Mark attendance and four leave statuses with one click. Overtime is stored alongside the day's status, and weekends support both overtime and standalone notes.
- Apply a status to a date range while automatically skipping weekends and holidays.
- Search leave records by keyword, status, or date range.

### 📊 Monthly and yearly statistics

<img src="public/assets/images/screenshots/statistics.png" alt="Statistics page with monthly and yearly views, charts, and leave balances" width="100%">

<table>
  <tr>
    <td width="50%"><img src="public/assets/images/screenshots/year-stats.png" alt="Yearly statistics with monthly leave-day bars"></td>
    <td width="50%"><img src="public/assets/images/screenshots/year-heatmap.png" alt="Yearly status heatmap"></td>
  </tr>
</table>

- Monthly statistics cover expected working days, recorded attendance, leave by type, remaining annual leave, and a full monthly heatmap.
- Yearly statistics provide a monthly leave chart and a daily status heatmap for the entire year.
- Leave balances show total, used, and remaining annual leave and time off in lieu.

### 🧰 Five focused tools

<img src="public/assets/images/screenshots/tools.png" alt="Tools page with payroll calculation, leave-note generation, and ticket reminders" width="100%">

- Payroll calculator and salary slip: calculate leave deductions and estimated take-home pay, then export a salary-slip image.
- Leave-note generator: turn saved records into a formal leave note that can be copied or downloaded.
- Ticket reminders: list outbound and return train-ticket sale dates and countdowns for statutory holidays.
- Habit tracking: create daily habits and follow streaks and monthly completion rates.
- Calendar and email: connect Google Calendar, open the default email app, or export an ICS file for major calendar apps.

### 👋 Lightweight interface tour

<div align="center"><img src="public/assets/images/screenshots/onboarding.png" alt="RestCal quick-start introduction" width="480"></div>

The first-run experience covers only the most common tasks. Focused highlights move through the calendar, records, statistics, tools, and settings without saving any demonstration records. The tour can be reopened from the top bar at any time.

### 💰 Payroll calculator and salary slip

<div align="center"><img src="public/assets/images/screenshots/salary-slip.png" alt="Thermal-receipt-style salary slip preview" width="420"></div>

- Estimate monthly leave deductions and take-home pay from monthly salary, fixed deductions such as social insurance and housing fund contributions, and configurable deduction rates.
- Generate a thermal-receipt-style salary slip and download it as a PNG. See [Payroll calculation](#-payroll-calculation).

### 📝 Leave-note generator

<div align="center"><img src="public/assets/images/screenshots/leave-note.png" alt="Leave-note generator with fields on the left and a live receipt preview on the right" width="820"></div>

- Enter the leave type, date range, and reason to generate formal leave-note text and a live receipt preview.
- Applicant, salutation, handover notes, and other defaults are remembered automatically. Copy the text or download the image.

### 🚄 Train-ticket reminders

RestCal calculates train-ticket sale dates for Chinese statutory holidays using a configurable advance-sale window of 15 days by default.

Choose outbound stations in Settings → Ticket reminders. The station picker supports Chinese names, pinyin, initials, and an alphabet index. Each trip's Open 12306 link prefills its stations and travel date, reversing the stations for return trips. Available booking dates follow 12306's advance-sale window.

Add and reorder multiple transfer stations; return trips reverse the whole route. Search each leg with stations and date prefilled, adjusting later dates for overnight transfers. The official transfer entry may require login and manual station selection. Train-ticket sale reminders do not apply to flights.

Choose flight airports separately on the same settings page. The offline picker includes 270 mainland transport airports from CAAC's end-2025 list, with name/city, pinyin and initials search plus an alphabet index. Return trips reverse the airports. Airline websites expands official Air China and China Southern booking entries without third-party platforms. China Southern links include airport codes and dates for matched routes; Air China and unmatched routes require manual entry. Copy the itinerary as a fallback; actual search behavior follows each airline's website.

### 🌙 Dark mode

<img src="public/assets/images/screenshots/overview-dark.png" alt="RestCal dark theme" width="100%">

The theme follows the system by default and can be switched manually between automatic, light, and dark modes.

Settings → Appearance offers four palettes: Cinnabar paper, Bamboo, Open sea, and Dusk violet. Each supports light and dark modes with a paired preview. Your selection is saved locally and included in CSV / WebDAV settings backups.

### 📱 Mobile and PWA

<div align="center"><img src="public/assets/images/screenshots/overview-mobile.png" alt="Mobile day view with the daily card, overview, and bottom navigation" width="340"></div>

- The responsive mobile layout uses a compact overview, day cards, bottom navigation, and touch-friendly record sheets.
- Settings subpages provide clear back navigation, while record dialogs use a bottom-sheet interaction.
- Install RestCal on a desktop or home screen and use it completely offline. See [Install as a PWA](#install-as-a-pwa).

### ☁️ Backup and cloud sync

<div align="center"><img src="public/assets/images/screenshots/settings.png" alt="Settings page with work schedule, salary, leave balances, templates, and data sync" width="560"></div>

- Data is stored in the browser's `localStorage` by default and is not sent to a server.
- CSV import and export includes calendar records, profile, work schedule, salary, leave balances, leave-note defaults, theme, and language. Imports are validated before existing data is changed.
- WebDAV backup saves and restores the same complete dataset across devices. The WebDAV address and credentials remain on the current device and are never written to backup files. It works in the desktop app, local server, and Netlify deployment.

### 📆 System calendar integration

- Open any daily record and choose “Add to calendar” to carry its status, reason, overtime, and notes into the system calendar.
- The Android APK opens the system calendar's event editor for confirmation. The Windows app opens the default calendar application, while the web app downloads a single-event ICS file.
- Exported events include a `restcal://day/YYYY-MM-DD` return link. With the Android APK or Windows app installed, that link opens the matching date directly in RestCal.
- The web app also accepts date links in the form `https://restcal.abohack.com/app?date=YYYY-MM-DD`.

### 🔗 Google Calendar and email

<div align="center"><img src="public/assets/images/screenshots/connections.png" alt="Connections settings for Google Calendar, the default email app, and privacy" width="900"></div>

- The Windows desktop app can sync RestCal-created leave, attendance, comp time, and notes to Google Calendar without reading or changing other events.
- After generating a leave note, RestCal can open the default email app with the recipient, subject, and message already filled in.
- ICS exports work with Apple Calendar, Google Calendar, Outlook, Feishu, and WeCom.

## 🚀 Quick start

| Option | Best for | How to start |
|---|---|---|
| **Web app** | Most users | Open [restcal.abohack.com/app.html](https://restcal.abohack.com/app.html); it can be installed as a PWA |
| **Windows app** | Browser-free use | Download the portable app, installer, or ZIP from the [v2.3.1 release](https://github.com/skywalker23241/restcal-abohack/releases/tag/v2.3.1) |
| **Local server** | Development or intranet use | Clone the repository, run `node server.js`, and open `http://localhost:8765/app.html` |

You can also open `public/app.html` directly (`public/index.html` is the product page). The application works offline under `file://`, but browsers do not register Service Workers or allow PWA installation in that mode. Use HTTP(S) when you need PWA features.

### Install as a PWA

Open RestCal over HTTP(S), either from the local server or an online deployment:

- Chrome or Edge on desktop: use the Install icon in the address bar.
- Android: choose “Add to Home screen” from the browser menu.
- iOS Safari: choose “Add to Home Screen” from the Share menu.

The application shell and bundled holiday, lunar-calendar, and solar-term data for 2004–2026 are cached from `public/assets/vendor/`. Only display fonts come from a CDN; system fonts are used when offline.

## 💻 Windows desktop app

Latest Android release: [RestCal v2.3.1](https://github.com/skywalker23241/restcal-abohack/releases/tag/v2.3.1)

Windows offline release: [RestCal v2.3.1](https://github.com/skywalker23241/restcal-abohack/releases/tag/v2.3.1)

| Download | Purpose |
|---|---|
| [`RestCal-2.3.0-portable.exe`](https://github.com/skywalker23241/restcal-abohack/releases/download/v2.3.0/RestCal-2.3.0-portable.exe) | Portable executable; no installation required |
| [`RestCal-2.3.0-setup.exe`](https://github.com/skywalker23241/restcal-abohack/releases/download/v2.3.0/RestCal-2.3.0-setup.exe) | Windows installer with a selectable installation directory |
| [`RestCal-2.3.0-win.zip`](https://github.com/skywalker23241/restcal-abohack/releases/download/v2.3.0/RestCal-2.3.0-win.zip) | Extract and run `休历.exe` |
| [`SHA256SUMS-2.3.0.txt`](https://github.com/skywalker23241/restcal-abohack/releases/download/v2.3.0/SHA256SUMS-2.3.0.txt) | File-integrity checksums |

All three packages include the application and Chinese calendar data for 2004–2026. The current builds are not code-signed, so Windows SmartScreen may display a warning on first launch.

The repository includes an Electron shell and can be built locally:

```bash
npm install
npm run dist
```

The `dist/` directory will contain a portable EXE, installer EXE, and ZIP. Users do not need Node.js or a browser to run them.

Notes:

- The desktop app loads the frontend through a custom `app://` protocol and uses the same lunar and holiday data as the web version.
- Electron stores data under `%APPDATA%\休历`, independently from browser storage. Use CSV or WebDAV backup to migrate between them.
- Run `npm start` to launch the desktop app in development.
- Electron downloads use the npmmirror mirror by default. If `npm install` is slow in mainland China, add `--registry=https://registry.npmmirror.com`.
- If the build fails with `Cannot create symbolic link` while extracting winCodeSign, enable Developer Mode in Windows and retry. Alternatively, extract [winCodeSign-2.6.0.7z](https://npmmirror.com/mirrors/electron-builder-binaries/winCodeSign-2.6.0/winCodeSign-2.6.0.7z) to `%LOCALAPPDATA%\electron-builder\Cache\winCodeSign\winCodeSign-2.6.0`; failures involving the two macOS symlinks can be ignored.

## 📱 Android APK

The Android build uses Capacitor to bundle the app pages and assets into an installable APK. It does not rely on the browser's PWA installation flow. Building requires JDK 17 and the Android SDK (Platform, Build-Tools, and Platform-Tools).

```bash
npm install
npm run build:android
```

The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk` and can be installed directly on an Android phone for testing. `mobile/` is generated from `public/app.html` and `public/assets/` by `scripts/build-android-web.cjs`; do not edit it manually.

Installable APK: [RestCal-2.3.0-android.apk](https://github.com/skywalker23241/restcal-abohack/releases/download/v2.3.0/RestCal-2.3.0-android.apk). This build includes native Android WebDAV and system-calendar bridges; see [SHA256SUMS-2.3.0.txt](https://github.com/skywalker23241/restcal-abohack/releases/download/v2.3.0/SHA256SUMS-2.3.0.txt) for the checksum.

## 🛠 Deploy your own instance

### Netlify and WebDAV

Browsers cannot directly access WebDAV servers that do not permit CORS. A Netlify deployment automatically enables the repository's same-origin Function. Requests to `/__webdav` are forwarded securely, so users do not need a browser extension or a separate proxy URL.

1. In Netlify, choose `Add new project` → `Import an existing project` and connect this repository.
2. Leave the build command empty and set the publish directory to `public`.
3. Bind a custom domain under `Domain management` and follow Netlify's DNS instructions.
4. Open Settings → WebDAV Backup in RestCal, enter the URL, username, and password, then test the connection. Jianguoyun users should create an app-specific password under its security settings.

Only `dav.jianguoyun.com` is allowed by default to prevent the endpoint from becoming an open proxy. To use Nextcloud, Synology, or another service, add this variable under Netlify's `Project configuration` → `Environment variables`:

```text
WEBDAV_ALLOWED_HOSTS=dav.jianguoyun.com,dav.example.com
```

Enter comma-separated hostnames without protocols or paths, then redeploy. WebDAV is available through Netlify, the local `npm run serve` server, and the desktop application.

## 🔒 Data and privacy

Data is stored only in the browser's `localStorage` by default. RestCal does not collect or upload it automatically. WebDAV backup is optional: credentials remain on the current device and are not written to CSV or WebDAV backup files. During a backup, credentials and backup content pass through the site's Netlify Function but are not stored by the server. An app-specific WebDAV password is recommended.

Export a CSV regularly under Settings → Data & Sync, or configure WebDAV backup. Browser storage may be lost when changing browsers, clearing site data, or replacing a device.

### CSV fields

Exported CSV files use these columns:

```text
日期,状态,请假类型,请假理由,加班工时,调休倍率,加班事由,是否节假日,是否周末,备注,更新时间,用户设置(JSON)
```

The `用户设置(JSON)` column appears once in the first data row and contains the profile, work schedule, salary, leave balances, leave-note defaults, theme, and language. A settings row is retained even when no calendar records exist. Older CSV files without overtime fields or this settings column remain supported.

Supported status values:

```text
出勤,事假,病假,年假,调休
```

Export filename:

```text
休历-完整备份-YYYY-MM-DD.csv
```

Imports validate the columns, date format, and status values before replacing any existing data.

## 🧮 Payroll calculation

Default calculation rules:

- Expected attendance days: weekdays plus adjusted working days, excluding weekends and statutory holidays.
- Actual attendance days: working days explicitly marked as present.
- Daily pay: monthly salary / expected attendance days.
- Leave deduction: days of each leave type × daily pay × the configured deduction rate.

Default deduction rates:

- Personal leave: 100%
- Sick leave: 50%
- Annual leave: 0%
- Time off in lieu: 0%

All rates can be changed in Settings.

## 📅 Holiday data

Holiday, adjusted-working-day, lunar-calendar, and solar-term data comes from [Chinese Days](https://chinese-days.yaavi.me/). Data for 2004–2026 is bundled under `public/assets/vendor/chinese-days/` and does not require a network connection.

For years that are not bundled, RestCal requests the official annual dataset from jsDelivr and caches successful responses for offline use. If official data has not yet been published, attendance, payroll, and ticket-reminder calculations for that year are paused instead of treating ordinary weekend rules as an official holiday schedule.

When a new annual dataset is released, download `https://cdn.jsdelivr.net/npm/chinese-days/dist/years/<year>.json` into `public/assets/vendor/chinese-days/years/`, then run:

```bash
npm run build:calendar
```

## 🧱 Project structure

```text
.
├── public/               # Publish root for Netlify and the local server
│   ├── index.html        # Bilingual product landing page
│   ├── app.html          # Main application page
│   ├── manifest.webmanifest
│   ├── sw.js             # PWA offline cache
│   └── assets/
│       ├── css/          # Stylesheets
│       ├── js/           # Standalone modules (pure calculation, i18n, offline calendar bundle)
│       │   └── app/      # Main script, split by concern; load order is defined in app.html
│       ├── icons/        # PWA and desktop icons
│       ├── images/       # Social image and product screenshots
│       └── vendor/       # Bundled lunar and holiday data
├── scripts/              # Icon, screenshot, calendar-data, and layout tools
├── docs/roadmap.md       # Product roadmap
├── netlify/functions/webdav.mjs  # Same-origin WebDAV proxy
├── netlify.toml          # Netlify publish and Function configuration
├── desktop/main.js       # Electron shell for Windows
├── package.json          # Desktop dependencies and packaging configuration
├── shared/               # Server-side config shared by web, desktop and local server
├── server.js             # Local static server and same-origin WebDAV proxy
├── README.md             # Chinese documentation
└── README.en.md          # English documentation
```

## 🤝 Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow.

Increment `CACHE_VERSION` at the top of `public/sw.js` before publishing static-resource changes, otherwise installed PWA clients may continue using an old cache.

## 📄 License

RestCal is released under the [MIT License](LICENSE).
