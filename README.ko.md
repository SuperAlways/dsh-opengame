[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt-BR.md) · [Русский](README.ru.md)

<p align="center"><img src="web/art/icon.png" width="86" alt="OpenGame"></p>
<h1 align="center">OpenGame</h1>

<h2 align="center">좋아하는 게임을 즐기고 나만의 세계를 만드세요.</h2>

[바로 플레이](https://superalways.github.io/html-playground/opengame/)　·　[다운로드](https://github.com/SuperAlways/dsh-opengame/releases)　·　[오프라인 체험판](https://superalways.github.io/html-playground/opengame/qinglan-offline.html)　·　[사용 안내(중국어)](docs/guide.zh-CN.md)　·　[소스 ZIP](https://github.com/SuperAlways/dsh-opengame/archive/refs/heads/main.zip)

OpenGame은 [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) 및 [DSH Go](https://github.com/ccch1mneyyy/dsh-go)와 연동되는 오픈 소스 HTML 게임 플레이어입니다. 좋아하는 게임을 기기에 저장하고, 원하는 장면에서 새로운 전개를 직접 시험해 보세요.

![원본과 새 버전이 함께 있는 게임 보관함](docs/images/library.png)

## 산문을 지키는 돌호랑이를 만났다면

《청람검록》에서 돌호랑이가 길을 막습니다. 검을 휘두를 기회는 세 번뿐입니다.

> “이번 전투에서만 조금 더 강해지고 싶어.”

**플레이 도우미**에서 공격력을 40으로 설정해 보세요. 전투가 끝나면 원래대로 돌아옵니다. 3월에 청하에게 4월 등불 축제에 함께 가자고 제안할 수도 있습니다. 고백할지는 직접 결정하세요.

> “호랑이를 다치게 하지 않고 지나갈 방법이 있을까?”

**게임 재창작**에서 검을 거두고 등불을 줍는 선택지를 추가해 보세요. 같은 저장 지점에서 사본을 플레이하고, 마음에 들면 별도 버전으로 보관하세요. 원본의 진행 상황은 그대로 유지됩니다.

| 이어서 플레이 | 게임 재창작 | 플레이 도우미 |
| :---: | :---: | :---: |
| ![이어서 플레이](docs/images/phone.png) | ![게임 재창작](docs/images/remix.png) | ![플레이 도우미](docs/images/assist.png) |

*실제 실행 화면입니다. 휴대폰 화면은 Chrome 터치 에뮬레이션으로 캡처했습니다. 앱 화면은 중국어입니다.*

## 첫 플레이

홈에서 ‘开始试玩’을 누르세요. 나루터에서 네 번 수련하거나 위의 두 가지 방법을 시험할 수 있습니다. 짧은 소설 여섯 장과 스토리보드 세 편도 들어 있습니다.

- **보관함**　HTML, ZIP, 폴더, 제작자 링크를 가져옵니다. 매니페스트가 있으면 시작에 필요한 파일부터 내려받고, 중단한 다운로드를 재개하거나 오프라인으로 플레이할 수 있습니다. 일반 웹 페이지에서는 읽을 수 있는 정적 파일을 저장합니다. 업데이트를 직접 확인하고 각 버전과 저장 데이터를 따로 보관할 수 있습니다. [제작자 제안](docs/open-game.md) · [OpenGame 0.1 (中文)](docs/protocol.zh-CN.md)
- **버전과 저장**　프로젝트별 대화를 찾고 이전 저장 지점으로 돌아갑니다. 게임 ZIP과 저장 파일은 따로 내보낼 수 있습니다.
- **휴대폰 최적화**　‘手机适配’에서 화면과 버튼 크기를 조절하세요. 네 가지 화면 크기에서 원본과 사본을 비교하고 가려진 버튼을 확인할 수 있습니다.
- **선택적 AI 기능**　로컬 DSH를 연결하면 새 경로, 플레이 지원 또는 [opengame-mobile](skills/opengame-mobile/SKILL.md) 레이아웃을 제안받고 직접 승인할 수 있습니다. 일반 플레이와 수동 편집에는 모델이 필요 없습니다.

## 제작자 안내

[opengame.json](web/qinglan/opengame.json)에 시작 파일, 버전, 리소스, 이야기와 조정 가능한 값을 정의하세요. 저장 API는 [예제](web/qinglan/game.js)를 참고하세요. 이야기 진행을 바꾸려면 게임이 해당 이벤트를 지원해야 합니다.

Node.js 22.19 이상에서 `node server.mjs`를 실행한 뒤 [로컬 플레이어](http://127.0.0.1:45321/)를 여세요.

OpenGame은 독립 커뮤니티 프로젝트입니다. [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness)와 [DSH Go](https://github.com/ccch1mneyyy/dsh-go)에 감사드립니다. 자체 코드는 [MIT](LICENSE)를 따르며 [fflate](web/vendor/fflate.LICENSE)와 가져온 게임에는 각각의 라이선스가 적용됩니다.
