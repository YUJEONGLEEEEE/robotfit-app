# RobotFit

**English** | [한국어](README.ko.md)

[![TestFlight](https://img.shields.io/badge/TestFlight-Try_RobotFit-0D96F6?logo=apple)](https://testflight.apple.com/join/nmvxqKDj)
[![Website](https://img.shields.io/badge/Website-Live_page-E65708?logo=githubpages&logoColor=white)](https://yujeongleeeee.github.io/robotfit-app/)
![Platform](https://img.shields.io/badge/platform-iOS_17+-black?logo=apple)
![Swift](https://img.shields.io/badge/Swift-SwiftUI-F05138?logo=swift)

**An iOS app that helps small restaurant owners find food robots that fit their kitchen, or get an honest "not recommended".**

RobotFit started at the 2026 K-Food Tech Hackathon and is still in development.
The source code is kept private. This repository introduces the app, with screenshots, a demo and the design behind it.

**Live page:** try the fit check with the real robot catalog → [yujeongleeeee.github.io/robotfit-app](https://yujeongleeeee.github.io/robotfit-app/)

<p align="center">
  <img src="docs/images/placement.gif" width="480" alt="A frying robot placed in the owner's 3D kitchen, going through its four steps">
  <br>
  <sub>A frying robot placed in the owner's kitchen in 3D, going through its steps: tray, fry, shake, drain.</sub>
</p>

| Photo analysis | Kitchen layout | Diagnosis |
|---|---|---|
| <img src="docs/images/photo-analysis.png" width="240" alt="Photo analysis"> | <img src="docs/images/kitchen-confirm.png" width="240" alt="Kitchen layout"> | <img src="docs/images/diagnosis.png" width="240" alt="Diagnosis"> |
| **Robot matching** | **Robot comparison** | **Not recommended** |
| <img src="docs/images/recommend.png" width="240" alt="Robot matching"> | <img src="docs/images/compare.png" width="240" alt="Robot comparison"> | <img src="docs/images/not-recommended.png" width="240" alt="Not recommended"> |

<details>
<summary>More screens</summary>

| Start | How it was calculated | Quotes |
|---|---|---|
| <img src="docs/images/start.png" width="240" alt="Start"> | <img src="docs/images/basis.png" width="240" alt="How it was calculated"> | <img src="docs/images/quote.png" width="240" alt="Quotes"> |
| **Impact report** | **Sources and licenses** | |
| <img src="docs/images/report.png" width="240" alt="Impact report"> | <img src="docs/images/sources.png" width="240" alt="Sources and licenses"> | |

</details>

## The problem

Food robots are becoming more common, but very few small restaurants use them.
The main reason owners give is not price but fit: they cannot tell before buying whether a robot suits their own kitchen, menu and workload, and the only people to ask are the sellers.

RobotFit answers that question from the owner's side, with rules anyone can check.

## Features

1. **Kitchen diagnosis**: reads menu and kitchen photos, scans the kitchen in 3D on LiDAR devices, and calculates the workload of each cooking process from daily sales to find the bottleneck.
2. **Robot matching**: filters the robot catalog by process, space, power, hood and throughput, explains the result for each criterion, and places robots in the 3D kitchen.
3. **Cost and payback**: calculates labor savings, monthly cost and payback period, including regional voucher support.
4. **Quotes**: compares purchase and rental options and keeps a history of viewed quotes.
5. **My page**: store registration with place and address search, an impact report, and data sources and licenses.

## Design decisions

- **Explainable results.** Image analysis only turns photos into structured data. Every verdict and amount comes from public, rule-based formulas, so each result shows why.
- **"Not recommended" is a valid answer.** If a robot does not pay off for a store, the app says so and shows the conditions under which it would.
- **No secrets in the app.** The app holds no API keys. Photo analysis and place search go through a server API that keeps the keys.

## How it works

```
iOS app ──photos──▶ Server API (Cloudflare Pages Functions) ──▶ multimodal AI API
   │                        └──────────────────────────────▶ place and address search
   │
   └─ rule-based engine on device: workload → robot matching → cost and payback
```

## Tech stack

- Swift, SwiftUI, Observation (iOS 17+)
- RoomPlan and SceneKit for LiDAR scanning and 3D placement
- AuthenticationServices for Sign in with Apple
- PhotosUI, AVFoundation, WebKit
- Cloudflare Pages Functions for the server API

## Development

- About 7,800 lines of Swift in 37 files
- 100+ commits and 30+ merged pull requests, using a branch and pull request flow for every change
- Started during the 2026 K-Food Tech Hackathon (Oct 31 – Nov 1, 2026), demoed there, and developed further afterwards

## Roadmap

- **iPad support** for LiDAR iPad Pro models, with layouts for larger screens and landscape.

## Team

Team **RobotRamsay (로봇램지)**, 2026 K-Food Tech Hackathon

| | Name | GitHub |
|---|---|---|
| <img src="https://github.com/lke6375.png" width="48" alt="lke6375"> | Kyeong eun Lee | [@lke6375](https://github.com/lke6375) |
| <img src="https://github.com/YUJEONGLEEEEE.png" width="48" alt="YUJEONGLEEEEE"> | Yujeong Lee | [@YUJEONGLEEEEE](https://github.com/YUJEONGLEEEEE) |
| <img src="https://github.com/urH97.png" width="48" alt="urH97"> | Heung Chan Joo | [@urH97](https://github.com/urH97) |

## My role

**Product planning (AI-assisted)**
- Defined the problem and persona from public statistics: owners skip robots mainly because they cannot check the fit for their own kitchen.
- Designed the rule-based cost model (labor savings, payback period, voucher scenarios), showing every assumption and its source.
- Used Claude and ChatGPT for market and statistics research and to review the cost model's assumptions, then checked every figure against the original public sources.
- Used [Manyfast](https://manyfast.io), an AI product planning tool, to merge the team's three planning documents into one spec: PRD, requirements, features, policies, a user flow and 15 wireframe screens.
- Reviewed every generated item against the team's decisions and corrected numbers, flows and button links by hand.

**UI design (AI-assisted)**
- Designed every app screen with AI design tools, on top of the team's design system.
- Wrote design prompts from the user flow and wireframes, compared the variations and picked one per screen.
- Refined the chosen designs in SwiftUI against Apple's Human Interface Guidelines: spacing, type, states and accessibility.

**Development (sole developer)**
- Built the iOS app in SwiftUI: photo diagnosis, LiDAR kitchen scan, 3D robot placement and an on-device decision engine.
- Built the server API on Cloudflare Pages Functions for AI photo analysis and place search, keeping all API keys off the device.
- Built the robot catalog (5 robots × 24 fields) and the source data behind every calculation.

## Try it

Install the beta with TestFlight: https://testflight.apple.com/join/nmvxqKDj
