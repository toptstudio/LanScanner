# LanScanner

A free browser-based LAN scanner for checking which devices respond on your Wi-Fi or local network.

- [Official website](https://lanscanner.toptstudio.xyz/)

## What it does

LanScanner checks IPv4 addresses on the local network your device is connected to. It detects the local IPv4 address exposed by the browser, uses its first three octets as a /24 network prefix, probes the selected host range with HTTP requests and displays responding addresses as results arrive. Networks using another subnet mask may not be scanned correctly.

The scanner runs in the browser. It does not require an account or an application backend, and scan results are not uploaded to a LanScanner server.

## Features

- Automatic local IPv4 address detection where the browser permits it
- Configurable host offsets within a selected IPv4 subnet prefix (/16–/30)
- Concurrent HTTP probes with an adjustable timeout
- Nearby-host-first scan order
- Live results table with response status
- Light and dark color schemes
- Responsive layout for desktop and mobile browsers
- Service-worker caching for the hosted app shell after its first successful online load

## Using the scanner

1. Open LanScanner in a browser on the Wi-Fi or LAN you are authorized to check.
2. Set the first and last host values. The default range checks host addresses 1 through 254 in the detected subnet.
3. Adjust the probe timeout and concurrent probe count if needed.
4. Select **Begin Discovery** and review the results as they appear.

The scanner attempts to detect a private IPv4 address through browser WebRTC. When the address is not exposed, enter it manually. The browser does not expose the subnet mask, so confirm the configurable CIDR prefix before scanning. Recent Chrome versions may ask for Local network permission; allow it for the site to scan.

## Understanding the results

LanScanner uses browser HTTP requests to check port 80 on selected IPv4 addresses.

| Result | Meaning |
|---|---|
| Responded | The browser request completed on port 80. The browser does not expose the response status to this cross-origin check. |
| Timeout | No response arrived before the selected timeout. The host may be offline, filtered or too slow to answer. |
| Unconfirmed | The browser could not confirm a response. A permission block, browser restriction, closed port or network error may be responsible. |

These results are best-effort. They are not a complete inventory of every device on the network.

## Limitations

- The scan accepts a private IPv4 address and a configurable /16–/30 CIDR prefix. The browser does not provide the subnet mask automatically; users must confirm the prefix. Each run is limited to 4,096 selected host offsets.
- It checks HTTP reachability on port 80; it does not scan other ports.
- It does not identify hostnames, device models or MAC addresses.
- Devices that block requests or do not answer browser HTTP probes may not appear. Failed browser requests are reported as Unconfirmed rather than treated as proof that a device is active or offline.
- Browser security policies, local network permissions, guest Wi-Fi isolation and firewalls can affect the scan.
- The app interface can load from its offline cache after a successful online visit. Finding devices still requires an active connection to the local network.

Use LanScanner only on networks you own or have permission to test.

## Privacy

Scanning takes place in the browser, and scan results are not sent to a LanScanner application server. The informational homepage loads the Google AdSense advertising script; the scanner page does not load that script. See the [privacy notice](https://lanscanner.toptstudio.xyz/privacy.html) for details about hosting, advertising and browser storage.

## Source code and issues

LanScanner is a single-page HTML application with a service worker and web app manifest. To report a problem or suggest a change, [open an issue on GitHub](https://github.com/toptstudio/LanScanner/issues).
