# LanScanner

A free browser-based LAN scanner for checking which devices respond on your Wi-Fi or local network.

- [Official website](https://lanscanner.toptstudio.xyz/)

## What it does

LanScanner checks IPv4 addresses on the local network your device is connected to. It detects the local IPv4 address exposed by the browser, uses its first three octets as a /24 network prefix, probes the selected host range with HTTP requests and displays responding addresses as results arrive. Networks using another subnet mask may not be scanned correctly.

The scanner runs in the browser. It does not require an account or an application backend, and scan results are not uploaded to a LanScanner server.

## Features

- Automatic local IPv4 address detection where the browser permits it
- Host range selection from 1 to 254 within the detected subnet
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

The local IP detection step must succeed before host probes begin. Browser permissions and network security settings can prevent local network requests. Recent Chrome versions may ask for Local network permission before probes can reach devices on your Wi-Fi; allow access for the site to scan.

## Understanding the results

LanScanner uses browser HTTP requests to check port 80 on selected IPv4 addresses.

| Result | Meaning |
|---|---|
| Online | The browser request completed with a response. |
| Active | The request failed quickly, which can indicate that the host is reachable but port 80 is closed. |
| Responded | The request returned a delayed network error; the host may be reachable. |
| Timeout | No response arrived before the selected timeout. This does not prove that the device is offline. |

These results are best-effort. They are not a complete inventory of every device on the network.

## Limitations

- The scan assumes a /24 network by using the first three IPv4 octets; networks with other subnet masks may produce incomplete or incorrect results. Arbitrary CIDR ranges are not supported.
- It checks HTTP reachability on port 80; it does not scan other ports.
- It does not identify hostnames, device models or MAC addresses.
- Devices that block requests or do not answer browser HTTP probes may not appear.
- Browser security policies, local network permissions, guest Wi-Fi isolation and firewalls can affect the scan.
- The app interface can load from its offline cache after a successful online visit. Finding devices still requires an active connection to the local network.

Use LanScanner only on networks you own or have permission to test.

## Privacy

Scanning takes place in the browser, and scan results are not sent to a LanScanner application server. The informational homepage loads the Google AdSense advertising script; the scanner page does not load that script. See the [privacy notice](https://lanscanner.toptstudio.xyz/privacy.html) for details about hosting, advertising and browser storage.

## Source code and issues

LanScanner is a single-page HTML application with a service worker and web app manifest. To report a problem or suggest a change, [open an issue on GitHub](https://github.com/toptstudio/LanScanner/issues).
