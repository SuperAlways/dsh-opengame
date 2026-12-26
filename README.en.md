[简体中文](README.md) · [繁體中文](README.zh-TW.md) · **English** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt-BR.md) · [Русский](README.ru.md)

<p align="center"><img src="web/art/icon.png" width="86" alt="OpenGame"></p>
<h1 align="center">OpenGame</h1>

<h2 align="center">Play Your Games. Create Your Worlds.</h2>

[Play now](https://superalways.github.io/html-playground/opengame/)　·　[Downloads](https://github.com/SuperAlways/dsh-opengame/releases)　·　[Single-file demo](https://superalways.github.io/html-playground/opengame/qinglan-offline.html)　·　[Guide (中文)](docs/guide.zh-CN.md)　·　[Source ZIP](https://github.com/SuperAlways/dsh-opengame/archive/refs/heads/main.zip)

OpenGame is an open-source player and creative workspace for HTML games. It integrates with [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) and [DSH Go](https://github.com/ccch1mneyyy/dsh-go). Bring a game you love, keep a copy on your device, and try a different idea without losing your original save.

![Desktop library with the original game and a remix side by side](docs/images/library.png)

## What if the game could hear you?

A stone tiger blocks the mountain pass in *Qinglan*. You have three strikes. What do you do?

> “Give me a little more power for this fight.”

Open **Play assistance** and set your attack to 40. It returns to normal when the fight ends. In March you can also arrange to meet Qinghe at the April lantern festival. What you tell her is still up to you.

> “I don't want to hurt the tiger. Can I pass another way?”

Open **Remix** and add an option to put away your sword and pick up the lantern. Try the new route from your current checkpoint. Keep it as a separate version or discard it. Your original game stays in the library.

| Continue playing | Remix a game | Play assistance |
| :---: | :---: | :---: |
| ![Continue playing](docs/images/phone.png) | ![Remix a game](docs/images/remix.png) | ![Play assistance](docs/images/assist.png) |

*Captured in the running app. The phone views use Chrome touch emulation. The interface is in Chinese.*

## Try it in three minutes

Choose **开始试玩** in the [player](https://superalways.github.io/html-playground/opengame/). You can train four times at the ferry, adjust your attack during the fight, or create the peaceful route above. The demo includes six short chapters and three illustrated storyboards.

- **Your library.** Import an HTML file, ZIP, folder or publisher link. A readable manifest lets the player fetch startup files first, resume downloads and reuse verified assets. For ordinary pages, OpenGame tries to save discoverable static files. Check for updates manually and keep both versions with separate saves. [Invitation to creators](docs/open-game.md) · [OpenGame 0.1 (中文)](docs/protocol.zh-CN.md)
- **Your versions.** Find a conversation by project, restore checkpoints, and export a game ZIP and save file separately. Back up important data before clearing browser storage.
- **Phone layouts.** In Remix, choose 手机适配 to adjust the viewport and control size. Compare the original and copy in four preview sizes. The preview checks visible controls for small targets and blocked centers.
- **Optional AI.** A locally configured DSH session can suggest a route, supported save changes or a layout through [opengame-mobile](skills/opengame-mobile/SKILL.md). You approve the result. Playing and editing by hand require no account or model.

## For creators

Use [opengame.json](web/qinglan/opengame.json) to describe the entry point, resource stages, version, story and editable stats. See the [sample game](web/qinglan/game.js) for the save API. Story controls require game-specific events.

With Node.js 22.19 or later, run `node server.mjs` in the project root and open [the local player](http://127.0.0.1:45321/). Run `node tools/pack.mjs ./web/qinglan ../qinglan.zip` to package the example.

## Credits and license

OpenGame is an independent community project. Thanks to [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) for its agent loop and tool system, and to [DSH Go](https://github.com/ccch1mneyyy/dsh-go) for its mobile plugin interface. Our code is licensed under [MIT](LICENSE). [fflate](web/vendor/fflate.LICENSE) and imported works retain their own licenses. Remix and share only content you have permission to use.
