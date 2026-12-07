<div align="center">

<img src="src/icons/icon128.png" width="96" alt="">

# Gemini Auto Incognito

Opens Gemini in a temporary chat automatically, with a small on-page switch to go back to a normal chat.

[![Download](https://img.shields.io/badge/Download-Latest%20release-4285F4?logo=github)](https://github.com/ksa402/gemini-auto-incognito/releases/latest)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/ksa402)

</div>

> **بالعربية:** تفعيل المحادثة المؤقتة (الوضع الخفي) تلقائياً عند فتح Gemini، مع نافذة مصغرة للرجوع للوضع العادي.

![Screenshot](store/screenshot1_1280x800.png)

## Features

- 18 languages: Arabic, English, Spanish, Portuguese, French, German, Italian, Turkish, Indonesian, Filipino, Russian, Chinese, Japanese, Korean, Hindi, Bengali, Urdu and Persian; light or dark with your system
- Turns on the temporary chat when you open Gemini
- Small floating switch on the page, which can be minimised
- Respects your choice when you go back to a normal chat
- Automatic activation can be turned off from the popup

![Screenshot](store/screenshot2_1280x800.png)

## Install

1. Download the zip from the [latest release](https://github.com/ksa402/gemini-auto-incognito/releases/latest) and extract it to a folder you will keep.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Press **Load unpacked** and choose that folder (`src` if you cloned the repository).

## Permissions and privacy

| Access | Why |
| --- | --- |
| `storage` | Saves your two preferences |
| `gemini.google.com` | Runs only on Gemini |

The extension makes no network requests of its own. It presses Gemini's own temporary chat button, so how a
temporary chat is stored is decided by Google.

## Project structure

```text
src/                 # the extension
├── manifest.json
├── _locales/        # store name and description translations
├── content/         # scripts and styles that run on the page
├── icons/           # extension icons
├── popup/           # toolbar popup
└── shared/          # the design and code every popup shares
tools/package.py     # builds the release zip
```

## Development

```sh
npm install
npm run lint
npm run format
npm run package
```

## Support

If this saves you time, you can [buy me a coffee](https://buymeacoffee.com/ksa402).

This is an independent project, not affiliated with or endorsed by Google.
