# SettleLah

Web prototype of SettleLah: a bill-splitting and e-receipt app for students.

## What's inside

```
settlelah/
├── index.html              App page
├── css/styles.css          All styles (Marina palette, light and dark mode)
├── js/app.js               App logic and sample data
├── js/ai-bridge.js         Connects the AI features to api/claude.php
├── api/claude.php          Server endpoint that calls the Anthropic API
└── api/config.example.php  Template for your API key
```

## Option 1: Just open it (no AI)

Double-click `index.html`. Everything works except the voice assistant and reading receipt photos:

- Home dashboard, Activity, Friends tabs
- Receipts, choosing your items, splitting by item or equally
- Adding people from contacts or by QR (simulated)
- Owed to you / You owe, with full or part payments
- Scan receipt using **Load an example scan**

An internet connection is needed for the fonts. Without one the app falls back to system fonts.

## Option 2: Run with PHP (AI on)

1. Copy `api/config.example.php` to `api/config.php`.
2. Paste your Anthropic API key into `config.php` (get one at https://console.anthropic.com/).
3. Start a server in the `settlelah` folder:

   ```
   php -S localhost:8000
   ```

   Or with XAMPP: copy the `settlelah` folder into `htdocs` and start Apache.
4. Open http://localhost:8000 (or http://localhost/settlelah with XAMPP).

PHP needs the cURL extension. It is on by default in XAMPP. If it's off, enable `extension=curl` in `php.ini`.

You can also set the key as an environment variable instead of `config.php`:

```
ANTHROPIC_API_KEY=sk-ant-... php -S localhost:8000
```

### Microphone

Voice input uses the browser's speech recognition. It works in Chrome and Edge on `localhost` or an `https://` site. Other browsers fall back to typing.

## Notes

- All data is sample data held in memory. Refreshing the page resets it.
- The QR scanning and contacts are simulated. A real app would use the camera and the phone's contacts.
- Anyone who can open your server can use the AI features on your API key. Keep it on localhost for demos, or add a login before putting it online.
- Do not upload `api/config.php` to GitHub.
