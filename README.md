# KidLearn (monorepo)

## Layout

- `apps/mobile` — Expo **SDK 54** / React Native (letter tracing module)
- `apps/api` — Express API (progress sync + Supabase)
- `packages/shared-types` — shared TypeScript contracts
- `supabase/migrations` — SQL migrations

## Setup

```bash
npm install
```

Copy `.env.example` to `.env` in `apps/api` and set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.

For the mobile app, set `EXPO_PUBLIC_API_URL` (e.g. `http://localhost:4000` or your LAN IP for a device).

## Run

```bash
npm run mobile
npm run api
```

The app opens on a **Landing** screen (yellow theme). **Get Started** opens the main **tab bar** (Home, Learn, Activity, Stories, Mine). Letter practice lives under **Learn**; progress under **Activity**; optional Supabase token under **Mine**.

Letter practice works fully offline. Sync requires a Supabase access token saved on the **Mine** tab.

If an old top-level `mobile/` folder still exists from an earlier scaffold, delete it manually (Windows may block very long paths under `node_modules`; removing `mobile/node_modules` first helps).

## Phone: “Failed to download remote update” (Android / Expo Go)

That message almost always means **Expo Go cannot download the JS bundle from your dev PC** (Metro). It is **not** your KidLearn API or Supabase. The app config disables EAS OTA checks for local dev; fixing the **PC ↔ phone network path** is what matters.

**Do this first**

1. **Tunnel mode** (works when LAN / firewalls / “AP isolation” block device-to-device traffic):
   ```bash
   npm run mobile:tunnel
   ```
   Run **only** that line (do not type `or` or a second command on the same line).  
   From `apps/mobile` you can also run: `npm run start:tunnel` — same effect, **as its own command**.
   Wait until the QR appears, then scan in **Expo Go**. First load can take 30–60s.

### “Packager is not running at …exp.direct” (tunnel)

The tunnel **dropped and reconnected** (see “Tunnel connection has been closed”) or Expo Go is still using an **old** `*.exp.direct` link. The packager URL changes when you restart.

1. Stop the dev server (**Ctrl+C**).
2. Start again with a clean cache: `npm run mobile:tunnel:clear` (from repo root) or `npm run start:tunnel:clear` in `apps/mobile`.
3. Wait until you see **Metro running** and **Tunnel connected**, then scan the **new** QR code (do not reopen an old session from Expo Go history).
4. If the tunnel keeps flapping, check [ngrok status](https://status.ngrok.com/), try another network/VPN off, or use **LAN** / **USB + adb reverse** instead of tunnel.

**If you insist on LAN (same Wi‑Fi)**

2. **Windows Firewall:** Allow **Node.js** for **Private** networks, or allow inbound **TCP** on the port Metro prints (often **8081**).

3. **Phone:** Turn **mobile data off** while testing (some phones won’t use Wi‑Fi for `exp://` to a local IP). Turn **VPN** off on phone and PC.

4. **Wi‑Fi:** Same SSID as the PC; avoid **guest** networks. If the router uses **client isolation**, only **tunnel** will work.

5. **Manual URL in Expo Go:** `ipconfig` → IPv4 e.g. `192.168.1.10`, port from the terminal →  
   `exp://192.168.1.10:8081`

6. **USB (Android):** With USB debugging on:
   ```bash
   adb reverse tcp:8081 tcp:8081
   ```
   Then open `exp://127.0.0.1:8081` in Expo Go (match the port Metro uses).

7. **Expo Go:** Install/update from the Play Store. This project uses **Expo SDK 54** — keep Expo Go current.

### Monorepo: clean install after dependency changes

If `expo-doctor` reports duplicate `expo` versions, delete the root `node_modules` and `package-lock.json`, then run `npm install` again from the repo root so **npm overrides** (SDK 54) apply cleanly.
