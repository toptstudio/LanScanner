# LanScanner

**See every device on your Wi-Fi — instantly, from your browser.**

No install. No backend. No tracking.
Just open the page and scan.

[**GitHub Pages**](https://toptstudio.github.io/LanScanner/) · [**Cloudflare Workers (after deployment)**](https://lanscanner.toptstudio.workers.dev/)

---

## What is LanScanner?

LanScanner is a **free network scanner that runs entirely in your browser**. It finds every active device connected to your Wi-Fi — phones, laptops, smart TVs, printers, IoT gadgets, routers — without installing any software, without a backend, and without sending a single byte of your data anywhere.

It's one HTML file. Open it. Hit scan. Done.

If you've ever wondered *"who's on my Wi-Fi?"* or *"why won't my printer show up?"* — this is the tool for you.

---

## What makes it smart

Most scanners are either heavy desktop apps, sketchy "free" utilities that phone home, or CLI tools that expect you to know what `nmap -sn` means.

**LanScanner takes a different path:**

- **It lives in your browser.** No install. No admin rights. No terminal. Works on Windows, macOS, Linux, Android, iOS.
- **It scans in parallel.** Probes up to 254 hosts at once — the whole subnet in seconds, not minutes.
- **It's smart about where to look first.** Starts with hosts closest to your own IP, so results appear instantly instead of waiting for a full sweep.
- **It stays out of your way.** No pop-ups, no upsells, no sign-up walls. Just the tool.
- **It's honest about its limits.** If the browser blocks the scan, it tells you exactly why — not a vague spinner.
- **It works offline.** Download the file, double-click, scan. No internet required.

---

## Features at a glance

| Feature | What it means for you |
|---|---|
| **Auto IP detection** | Finds your own IP and subnet automatically — no configuration, no prompts |
| **Parallel host probing** | Scans up to 254 addresses concurrently — full subnet in seconds |
| **Neighbor-first strategy** | Probes devices near your IP first, so results show up instantly |
| **Live results table** | Sorted IP list updates in real time with status badges |
| **Dark & light mode** | Follows your system theme automatically — both hand-tuned |
| **Mobile responsive** | Works beautifully on phones, tablets, laptops, and ultrawide monitors |
| **Custom scan range** | Scan all 254 hosts, or narrow it down to a slice for speed |
| **Tunable timeout** | Slow network? Crank it up. Fast LAN? Drop it to 100 ms |
| **Privacy-first** | No cookies, no analytics, no third-party scripts — ever |
| **Single-file deploy** | Host anywhere: GitHub Pages, USB stick, Netlify, your own server |

---

## What you can use it for

- **Find devices on your Wi-Fi** — phones, tablets, smart TVs, printers, cameras
- **Troubleshoot a device** — is that printer actually reachable right now?
- **Audit your home network** — spot unexpected devices and unknown IPs
- **Check your router's DHCP leases** — see what got which IP
- **Test connectivity** before buying a new smart home gadget
- **Learn network basics** — clean, readable, dependency-free code

---

## How to use it

### Option 1 — Just open it (no setup)

Download `index.html`, double-click it, and scan. It runs entirely offline.

### Option 2 — Use the live version

**[Click Here](https://toptstudio.github.io/LanScanner/)**

> **Best in Chrome or Edge** on the same Wi-Fi you want to scan. Firefox restricts LAN probes from HTTPS pages by default.

### Option 3 — Host your own copy

1. Fork or clone the full repository.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, then choose `LanScanner` and `/ (root)`.
4. Save and open the published Pages URL.

### Option 4 — Cloudflare Workers

From the repository root, deploy with Wrangler:

```bash
npx wrangler deploy
```

The project uses `wrangler.jsonc` to publish its static files. After deployment, the Worker URL will be [lanscanner.toptstudio.workers.dev](https://lanscanner.toptstudio.workers.dev/).

---

## How it works (the 30-second version)

1. **Detect** — WebRTC reveals your local IPv4 address
2. **Derive** — Extracts your `/24` subnet automatically (e.g. `192.168.1.x`)
3. **Probe** — Fires concurrent `fetch` requests at each host with a configurable timeout
4. **Classify** — Fast reset = device online; HTTP response = service alive; timeout = offline
5. **Render** — Sorts and displays every responding device with live status badges

No port-scan libraries. No server. No WebSockets. Just the browser's Fetch API doing its job.

---

## Settings explained

| Setting | What it does |
|---|---|
| **First / Last Host** | Restrict the scan range (e.g. `1`–`100` to scan just the first 100 IPs) |
| **Probe Timeout** | How long to wait for each host to respond (100–5000 ms) |
| **Concurrent Probes** | How many hosts to probe at once (1–64) |
| **Nearby Hosts Radius** | Prioritize hosts around your own IP (± N addresses) |

**Recommended defaults** work great for most home networks. Only tweak if you know why.

---

## Privacy & security

LanScanner runs its scanning logic in your browser. It sends probes only to the local IP addresses you choose to scan; it does not upload scan results to an application backend.

- ❌ No analytics
- ❌ No external CDNs
- ❌ No cookies
- ❌ No telemetry
- ❌ No third-party scripts
- ✅ 100% client-side execution

Close the tab and nothing persists. Your network stays your business.

---

## Honest limitations

- **Browser policy is the biggest variable.** Some browsers (especially Firefox) restrict `http://` LAN probes from HTTPS pages. **Chrome and Edge** handle it best.
- **It's a discovery tool, not a vulnerability scanner.** It tells you which IPs respond — not what ports are open or what software is running.
- **Not all devices respond.** Hosts with firewalls or that only answer ICMP (ping) may stay silent. That's normal.
- **Your own network only.** Use this on networks you own or have explicit permission to scan. Never scan public Wi-Fi or third-party networks.
- **Mixed content rules apply.** If you host this on HTTPS (like GitHub Pages), your browser may prompt or block `http://` LAN probes. That's a browser security policy — not a bug in the code.

---

## Tech stack

- ✅ HTML5
- ✅ CSS3
- ✅ Vanilla JavaScript
- ✅ Zero dependencies
- ✅ Zero build tools
- ✅ Zero `node_modules`
- ✅ ~20 KB single file
- ✅ No framework, no bundler, no transpiler

Just clean, hand-written code.

---

## Design notes

- Hand-tuned **light and dark palettes** — both WCAG-friendly on every badge
- Automatic theme switching via `prefers-color-scheme`
- Touch-optimized mobile layout — pan-y scroll only, pinch-zoom locked, horizontal swipe disabled
- Monospace typography for IP addresses; system fonts everywhere else for a native feel
- Smooth transitions, no layout shift, no jarring redraws

---

## FAQ

**Is it free?**
Yes. Free, open-source, MIT licensed.

**Do I need to install anything?**
No. Runs entirely in your browser. No install, no admin rights, no terminal.

**Does it work on my phone?**
Yes — fully responsive and touch-optimized for Android and iOS.

**Can it scan networks I'm not on?**
No. Browsers can only reach devices on the network the host machine is currently connected to.

**Is my data sent to a server?**
No. Everything happens in your tab. Nothing leaves your device.

**Why doesn't it find all my devices?**
Some devices don't answer HTTP probes. Browser-based scanning is best-effort, not exhaustive.

**Is it legal?**
Scanning **your own** network is fine. Scanning networks you don't own or have permission to scan may violate policy or law. Use responsibly.

---

## Contributing

Ideas, PRs, and issues are welcome! If you find a browser where LAN scanning works unexpectedly well (or poorly), please [open an issue](https://github.com/toptstudio/LanScanner/issues) with your browser, OS, and result.

---

## License

**MIT** — free to use, modify, and redistribute. A ⭐ is appreciated if this saved you time.

---

**Built for people who want to know what's on their network — without installing anything to find out.**
