# LanScanner

LanScanner is a free, browser-based IPv4 LAN reachability scanner. It checks selected addresses on your Wi-Fi or local network with HTTP requests to port 80 and displays the results as they arrive.

[Open LanScanner](https://lanscanner.toptstudio.xyz/)

[Privacy notice](https://lanscanner.toptstudio.xyz/privacy.html)

[Source repository](https://github.com/toptstudio/LanScanner)

## Features

- Attempts to detect a private or link-local IPv4 address through WebRTC; scanning is unavailable when the browser does not expose one.
- Derives a /24 from the detected address; manual IP entry and custom CIDR prefixes are not currently available.
- Lets you choose host offsets (1–254), probe timeouts (100–5,000 ms), concurrent probes (1–64) and nearby-host radius (0–50).
- Checks nearby hosts first and updates the results table during a scan.
- Provides responsive light and dark interfaces.
- Caches the app shell after its first successful online load.

## How to use

1. Open LanScanner in a modern browser while connected to the Wi-Fi or LAN you are authorized to check.
2. Keep the device connected to the intended Wi-Fi or LAN and allow local-network access if the browser requests permission. The app derives a /24 from the detected address; manual IP and prefix entry are not available.
3. Choose the first and last host offsets and adjust the timeout or concurrency settings.
4. Select **Begin Discovery** and review the results as they appear.

## Result meanings

LanScanner makes browser HTTP requests to port 80. For cross-origin requests, the browser does not expose the HTTP response status to the scanner.

| Result | Meaning |
|---|---|
| **Responded** | The browser request completed, indicating a response on port 80. |
| **Timeout** | No response arrived before the selected timeout. The host may be offline, filtered or too slow to answer. |
| **Unconfirmed** | The browser could not confirm a response. Permissions, browser security rules, a closed port or a network error may be responsible. |

Treat results as best-effort reachability checks, not a complete inventory of the network. A timeout or unconfirmed result does not prove that a device is offline.

## Limitations and safe use

- Checks HTTP reachability on port 80 only; it is not a general port scanner.
- Uses the detected address's /24; custom CIDR prefixes and manual IP entry are not available.
- Scans host offsets 1–254, for up to 254 addresses.
- Does not identify hostnames, device models or MAC addresses.
- Browser permissions, firewalls, closed ports and Wi-Fi client isolation can affect results.
- The app shell may load from its offline cache, but device discovery still requires an active connection to the local network.

Only scan networks you own or have permission to check.

## Privacy

Scanning runs in your browser. Requests go to the selected local IPv4 addresses, and results are not uploaded to a LanScanner application server. The informational homepage loads Google AdSense; the scanner and privacy notice do not. See the [privacy notice](https://lanscanner.toptstudio.xyz/privacy.html) for details about hosting, advertising and browser storage.

## Project

- [WEBSITE](https://lanscanner.toptstudio.xyz/)
- [SCANNER](https://lanscanner.toptstudio.xyz/app.html)
- [MAINTAINER](https://toptstudio.xyz/)
