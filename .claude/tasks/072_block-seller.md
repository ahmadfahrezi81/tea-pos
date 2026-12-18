# Task 072 — Block the seller app, send everyone to the new one

**Status: done 2026-12-18 (PR #115, follow-up PR #116 with v2 task 127). Checked on the Android emulator against production: the installed old app shows the block, the button opens the new app's install card, and Install works.**

## The goal

Sellers move to the new app (tea-pos v2). This app stops working and shows one full screen instead: this app is out of date, tap the button, install the new one. The button opens the new app's install link in Chrome, where one more tap installs it. This is item 16 of the v2 RFC "Install the app in one tap".

```
┌──────────────────────────────┐
│                              │
│           [ logo ]           │
│                              │
│  Aplikasi ini sudah tidak    │
│  dipakai lagi                │
│                              │
│  Pasang aplikasi Tea-Seller  │
│  yang baru untuk lanjut      │
│  jualan.                     │
│                              │
│ ┌──────────────────────────┐ │
│ │   Pasang aplikasi baru   │ │
│ └──────────────────────────┘ │
│                              │
│  Sudah dipasang? Buka dari   │
│  layar utama HP.             │
└──────────────────────────────┘
```

English when the person chose English in the app (the `locale` cookie or their saved language), Indonesian otherwise.

## The plan

1. **`apps/seller/public/launch.html` becomes the block screen.** It is already the first thing the installed app shows (the service worker serves it for `/`, from the precache, with no network), so every open lands on it. Plain HTML, the logo inlined, no app code, works offline.
2. **The button** goes to `https://tea-pos.lykostech.app/install` (`tea-pos-staging.lykostech.app` when this app runs on a staging address). On Android it opens through Chrome's intent link (`intent://…;package=com.android.chrome`), so it leaves the installed app and lands in full Chrome, where the install works; without Chrome, Android opens the plain link. On an iPhone it is a plain link.
3. **Every page shows it.** `apps/seller/proxy.ts` becomes a few lines: every page address (anything but `/api`, `/_next` and files) is rewritten to `/launch.html`. The old sign-in and tenant checks go: no page is served any more, and the API routes check access themselves, as before.
4. **Offline too.** `next.config.ts`: the service worker's fallback serves `launch.html` for every page, not only `/`, so a phone with old pages saved still sees the block.
5. Seller version 5.4.23.

## Not in this task

- The backoffice app: not blocked; its Vercel project was paused on 2026-12-18 instead (nobody uses it).
- The API routes and cron jobs keep running: the block is on screens only.

## Done when

- Checked locally 2026-12-18 (`next start`): `/`, `/login` and a tenant page show the block; `/api/version` still answers. On the Android emulator in Chrome, the button opened the new app's install page. ✅
- On the PR's Vercel preview, `/`, `/login` and a tenant page all show the block.
- On the Android emulator, the button opens Chrome at the new app's install page.
