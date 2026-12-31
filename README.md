# LanScanner

LanScanner is a browser-based IPv4 reachability utility for checking selected addresses on a local Wi-Fi or LAN. It sends HTTP requests to port 80 and displays the responses it can confirm.


[Scanner application](https://lanscanner.toptstudio.xyz/app.html)

[Open LanScanner](https://lanscanner.toptstudio.xyz/)

[Privacy notice](https://lanscanner.toptstudio.xyz/privacy.html)

## How the current scanner works

1. Open the scanner in a current browser while connected to the network you are authorised to check.
2. The page attempts to obtain the device's private IPv4 address through WebRTC. If the browser hides the IPv4 address, for example by exposing only an mDNS hostname, the scanner may be unable to start.
3. The current application uses the detected address's first three octets as a /24 range. It does not currently provide manual IP entry or a custom CIDR-prefix field.
4. Choose the first and last host offsets (1–254), then adjust the probe timeout (100–5,000 ms), concurrency (1–64) and nearby-host radius (0–50).
5. Start discovery and review the results as they arrive. The selected addresses are checked in two passes, with a three-second pause between passes.

## Understanding the results

LanScanner uses browser HTTP requests on port 80 and does not follow HTTP redirects to other destinations. Cross-origin browser requests do not expose every detail of the remote HTTP response, so the labels are intentionally limited.

- **Online** means the browser request completed and received a response on port 80.
- **Active** is a timing heuristic: a fast connection failure may indicate a reset or closed port. It is not definitive proof that a device is online.
- **Not listed** means the scanner did not confirm a response. A timeout or missing row does not prove that the device is offline.

A separate lightweight gateway diagnostic may check likely gateway addresses. Results are a best-effort snapshot and can change with browser permissions, network conditions, firewalls, host sleep states and router settings.

The scanner currently requires an active network connection. It does not provide a guaranteed offline app shell.

## What LanScanner does not do

- It is not a general TCP or UDP port scanner.
- It does not identify device models, MAC addresses or hostnames.
- It does not provide a complete network inventory or security audit.
- It does not guarantee that an unresponsive address is offline.
- The current interface does not support manual IP entry or custom subnet ranges.

Only scan networks you own or have explicit permission to check.

## Privacy

The scan runs in your browser. Requests go from your browser to the selected local addresses and gateway candidates; scan results are not uploaded to a LanScanner application server. Devices, routers and firewalls on the local network may receive and log those requests. The homepage loads Google AdSense; the privacy notice and separate scanner app do not. See the [privacy notice](https://lanscanner.toptstudio.xyz/privacy.html) for hosting, advertising and browser-storage details.

## Project source

[LanScanner source repository](https://github.com/toptstudio/LanScanner)
