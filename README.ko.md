# RobotFit 로봇핏

[English](README.md) | **한국어**

[![TestFlight](https://img.shields.io/badge/TestFlight-Try_RobotFit-0D96F6?logo=apple)](https://testflight.apple.com/join/nmvxqKDj)
[![Website](https://img.shields.io/badge/Website-Live_page-E65708?logo=githubpages&logoColor=white)](https://yujeongleeeee.github.io/robotfit-app/)
![Platform](https://img.shields.io/badge/platform-iOS_17+-black?logo=apple)
![Swift](https://img.shields.io/badge/Swift-SwiftUI-F05138?logo=swift)

**외식 소상공인이 자기 주방에 맞는 식품 로봇을 찾도록 돕는 iOS 앱입니다. 맞지 않으면 "도입 비추천"이라고 솔직하게 알려 줍니다.**

2026 K-푸드테크 해커톤에서 시작해 지금도 개발하고 있습니다.
소스 코드는 비공개이며, 이 저장소에서는 앱의 화면과 시연, 설계 내용을 소개합니다.

**소개 페이지:** 실제 로봇 카탈로그로 적합성 체험하기 → [yujeongleeeee.github.io/robotfit-app](https://yujeongleeeee.github.io/robotfit-app/)

<p align="center">
  <img src="docs/images/placement.gif" width="480" alt="사장님 주방 3D 화면에 튀김 로봇을 배치하고 작업 4단계를 보여 주는 장면">
  <br>
  <sub>사장님 주방을 3D로 만들고 튀김 로봇을 배치해, 일하는 순서(트레이 이동 → 튀김 → 흔들기 → 기름 털기)를 보여 줍니다.</sub>
</p>

| 사진 분석 | 주방 구조 확인 | 진단 결과 |
|---|---|---|
| <img src="docs/images/photo-analysis.png" width="240" alt="사진 분석"> | <img src="docs/images/kitchen-confirm.png" width="240" alt="주방 구조 확인"> | <img src="docs/images/diagnosis.png" width="240" alt="진단 결과"> |
| **로봇 추천** | **로봇 비교** | **도입 비추천** |
| <img src="docs/images/recommend.png" width="240" alt="로봇 추천"> | <img src="docs/images/compare.png" width="240" alt="로봇 비교"> | <img src="docs/images/not-recommended.png" width="240" alt="도입 비추천"> |

<details>
<summary>화면 더 보기</summary>

| 시작 화면 | 계산 근거 | 견적 비교 |
|---|---|---|
| <img src="docs/images/start.png" width="240" alt="시작 화면"> | <img src="docs/images/basis.png" width="240" alt="계산 근거"> | <img src="docs/images/quote.png" width="240" alt="견적 비교"> |
| **성과 리포트** | **출처·라이선스** | |
| <img src="docs/images/report.png" width="240" alt="성과 리포트"> | <img src="docs/images/sources.png" width="240" alt="출처·라이선스"> | |

</details>

## 해결하려는 문제

식품 로봇은 늘고 있지만 실제로 쓰는 작은 식당은 아주 적습니다.
사장님들이 꼽는 가장 큰 이유는 가격보다 적합성입니다. 사기 전에 우리 가게 주방·메뉴·작업량에 맞는지 알 방법이 없고, 물어볼 곳은 판매자뿐입니다.

로봇핏은 이 질문에 사장님 입장에서, 누구나 확인할 수 있는 기준으로 답합니다.

## 주요 기능

1. **주방 진단**: 메뉴판·주방 사진을 분석하고, LiDAR 기기에서는 주방을 3D로 스캔합니다. 하루 판매량으로 공정별 작업량을 계산해 병목을 찾습니다.
2. **로봇 매칭**: 공정·설치 공간·전원·후드·처리량 기준으로 로봇 카탈로그를 거르고, 기준별 판정 이유를 보여 줍니다. 3D 주방 위에 로봇을 배치해 볼 수 있습니다.
3. **비용·회수 기간**: 줄어드는 인건비, 월 비용, 회수 기간을 계산하고 지역 바우처 적용 여부를 반영합니다.
4. **견적**: 구입과 렌탈 조건을 비교하고 확인한 견적을 기록합니다.
5. **마이페이지**: 가게 등록(장소·주소 검색), 성과 리포트, 출처·라이선스를 제공합니다.

## 설계 원칙

- **설명할 수 있는 결과.** 사진 분석은 사진을 구조화된 데이터로 바꾸는 데에만 씁니다. 모든 판정과 금액은 공개된 규칙 기반 공식으로 계산해, 결과마다 이유를 보여 줍니다.
- **"도입 비추천"도 답이다.** 로봇이 가게에 이득이 되지 않으면 그렇게 알려 주고, 어떤 조건이면 달라지는지 보여 줍니다.
- **앱에 키를 두지 않는다.** 앱에는 API 키가 없습니다. 사진 분석과 장소 검색은 키를 보관하는 서버 API를 거칩니다.

## 동작 구조

```
iOS 앱 ──사진──▶ 서버 API (Cloudflare Pages Functions) ──▶ multimodal AI API
   │                        └────────────────────────────▶ 장소·주소 검색
   │
   └─ 기기 안의 규칙 기반 엔진: 작업량 계산 → 로봇 매칭 → 비용·회수 기간
```

## 기술 스택

- Swift, SwiftUI, Observation (iOS 17+)
- RoomPlan, SceneKit: LiDAR 스캔과 3D 배치
- AuthenticationServices: Apple로 로그인
- PhotosUI, AVFoundation, WebKit
- Cloudflare Pages Functions: 서버 API

## 개발 기록

- Swift 파일 37개, 약 7,800줄
- 커밋 100개 이상, 병합된 PR 30개 이상. 모든 변경을 브랜치와 PR로 진행
- 2026 K-푸드테크 해커톤(2026.10.31~11.1) 중에 시작해 본선에서 시연했고, 이후에도 계속 개발

## 계획

- **iPad 지원**: LiDAR가 있는 iPad Pro 지원, 큰 화면·가로 화면 레이아웃

## 팀

**로봇램지**, 2026 K-푸드테크 해커톤

| | 이름 | GitHub |
|---|---|---|
| <img src="https://github.com/lke6375.png" width="48" alt="lke6375"> | 이경은 | [@lke6375](https://github.com/lke6375) |
| <img src="https://github.com/YUJEONGLEEEEE.png" width="48" alt="YUJEONGLEEEEE"> | 이유정 | [@YUJEONGLEEEEE](https://github.com/YUJEONGLEEEEE) |
| <img src="https://github.com/urH97.png" width="48" alt="urH97"> | 주흥찬 | [@urH97](https://github.com/urH97) |

## 내 역할

**서비스 기획 (AI 활용)**
- 공공 통계로 문제와 페르소나를 정의했습니다. 사장님들이 로봇을 들이지 않는 가장 큰 이유는 우리 주방에 맞는지 확인할 방법이 없다는 점입니다.
- 줄어드는 인건비, 회수 기간, 바우처 시나리오를 계산하는 규칙 기반 비용 모델을 설계하고, 모든 가정값과 출처를 공개했습니다.
- Claude와 ChatGPT를 활용해 시장·통계 자료를 조사하고 비용 모델의 가정값을 검토했으며, 모든 수치는 공공 자료 원문과 대조해 확인했습니다.
- AI 기획 도구 [Manyfast](https://manyfast.io)를 활용해 팀원 세 명의 기획 문서를 하나의 기획서(PRD, 요구사항, 기능, 정책, 유저플로우, 와이어프레임 15화면)로 통합했습니다.
- 생성된 항목을 팀 결정 사항과 하나씩 대조해 숫자, 흐름, 버튼 연결을 직접 고쳤습니다.

**UI 디자인 (AI 활용)**
- 팀 디자인 시스템을 바탕으로, AI 디자인 도구를 활용해 앱의 모든 화면을 디자인했습니다.
- 유저플로우와 와이어프레임을 바탕으로 디자인 프롬프트를 쓰고, 여러 시안을 비교해 화면마다 하나를 골랐습니다.
- 고른 시안을 SwiftUI로 옮기면서 Apple Human Interface Guidelines에 맞춰 간격, 글자, 상태, 접근성을 다듬었습니다.

**개발 (전담)**
- SwiftUI로 iOS 앱을 개발했습니다: 사진 진단, LiDAR 주방 스캔, 3D 로봇 배치, 기기 안의 판정 엔진.
- Cloudflare Pages Functions로 AI 사진 분석과 장소 검색 서버 API를 만들고, API 키를 앱 밖에 두었습니다.
- 로봇 카탈로그(5종 × 항목 24개)와 모든 계산의 근거 데이터를 구축했습니다.

## 체험하기

TestFlight로 베타 버전을 설치할 수 있습니다: https://testflight.apple.com/join/nmvxqKDj
