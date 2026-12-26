[简体中文](README.md) · **繁體中文** · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt-BR.md) · [Русский](README.ru.md)

<p align="center"><img src="web/art/icon.png" width="86" alt="OpenGame"></p>
<h1 align="center">OpenGame</h1>

<h2 align="center">玩你想玩的遊戲，創造你想要的世界。</h2>

[立即試玩](https://superalways.github.io/html-playground/opengame/)　·　[下載應用程式](https://github.com/SuperAlways/dsh-opengame/releases)　·　[單檔離線版](https://superalways.github.io/html-playground/opengame/qinglan-offline.html)　·　[使用與建置指南（簡中）](docs/guide.zh-CN.md)　·　[原始碼 ZIP](https://github.com/SuperAlways/dsh-opengame/archive/refs/heads/main.zip)

OpenGame 是開放原始碼的 HTML 遊戲平台，整合 [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) 與 [DSH Go](https://github.com/ccch1mneyyy/dsh-go)。把喜歡的作品收進自己的遊戲庫。想改變故事，就從眼前這一幕開始。

![電腦版遊戲庫，可同時保留原版與二創版](docs/images/library.png)

## 如果遊戲聽得懂你的想法

《青嵐劍錄》的山門前，一頭石虎擋住去路。你只有三次出劍的機會。

> 「這一場先讓我厲害一點。」

開啟**遊玩輔助**，把本場攻擊力調到 40。戰鬥結束就會恢復原值。三月還能約沈青禾一起去四月燈會，見面後要不要告白，由你自己決定。

> 「我不想傷害牠，可以換個方式過關嗎？」

開啟**遊戲二創**，新增「收劍取燈」。從同一個存檔試玩，滿意再保留。原版和二創版各有獨立進度。

| 繼續遊戲 | 遊戲二創 | 遊玩輔助 |
| :---: | :---: | :---: |
| ![繼續遊戲](docs/images/phone.png) | ![遊戲二創](docs/images/remix.png) | ![遊玩輔助](docs/images/assist.png) |

*實際執行畫面。手機畫面採用 Chrome 觸控模擬，介面為簡體中文。*

## 三分鐘試玩

在首頁點「开始试玩」。你可以先在渡口練劍四次，或試試上面兩種方法。作品另附六篇小說短章和三集圖文分鏡。

- **自己的遊戲庫**　匯入 HTML、ZIP、資料夾或作者提供的連結。有資源清單的作品會先下載啟動檔案，支援續傳和離線遊玩。一般網頁會嘗試保存靜態檔案。手動檢查更新後，可保留兩版與各自的存檔。 [作者倡議](docs/open-game.md) · [OpenGame 0.1 (中文)](docs/protocol.zh-CN.md)
- **自己的版本**　按專案查找最近對話、還原存檔，也能分別匯出遊戲 ZIP 與存檔。清除網站資料前請先備份。
- **手機操作**　「手机适配」可以調整畫面與按鍵大小，在四種螢幕尺寸下比較原版與副本，檢查按鍵遮擋及橫向溢出。
- **選用 AI**　在電腦設定 DSH 後，可請它提出新路線、遊玩輔助或 [opengame-mobile](skills/opengame-mobile/SKILL.md) 版面調整建議，最後由你確認。一般遊玩和手動編輯不需要模型。

## 給創作者

透過 [opengame.json](web/qinglan/opengame.json) 宣告入口、版本、資源、故事目錄與可調整的數值。[範例程式](web/qinglan/game.js) 示範存檔介面。劇情導演需要遊戲本身提供事件與規則。

安裝 Node.js 22.19 或更新版本，在專案根目錄執行 `node server.mjs`，開啟[本機播放器](http://127.0.0.1:45321/)。

OpenGame 是獨立社群專案。感謝 [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) 與 [DSH Go](https://github.com/ccch1mneyyy/dsh-go)。自有程式碼採用 [MIT](LICENSE) 授權，[fflate](web/vendor/fflate.LICENSE) 及匯入作品保留各自的授權條款。
