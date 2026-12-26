[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt-BR.md) · [Русский](README.ru.md)

<p align="center"><img src="web/art/icon.png" width="86" alt="OpenGame"></p>
<h1 align="center">OpenGame</h1>

<h2 align="center">好きなゲームで遊ぼう。自分の世界を作ろう。</h2>

[今すぐ遊ぶ](https://superalways.github.io/html-playground/opengame/)　·　[ダウンロード](https://github.com/SuperAlways/dsh-opengame/releases)　·　[オフライン版](https://superalways.github.io/html-playground/opengame/qinglan-offline.html)　·　[ガイド（中国語）](docs/guide.zh-CN.md)　·　[ソース ZIP](https://github.com/SuperAlways/dsh-opengame/archive/refs/heads/main.zip)

OpenGame は [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) と [DSH Go](https://github.com/ccch1mneyyy/dsh-go) に連携できる、オープンソースの HTML ゲームプレイヤーです。手元の作品をライブラリに入れて、気になった場面から自分だけの展開を試せます。

![原作と自分のバージョンを並べたライブラリ](docs/images/library.png)

## 山門を守る虎をどうする？

『青嵐剣録』で行く手を遮るのは石の虎。剣を振るえるのは三度だけです。

> 「この戦いだけ、もう少し強くなりたい」

**プレイ補助**で攻撃力を 40 に設定すると、戦闘終了時に元に戻ります。三月に青禾を四月の灯籠祭りに誘うこともできます。告白するかどうかは、当日のあなた次第です。

> 「虎を傷つけずに通りたい」

**二次創作**で「剣を収め、灯籠を拾う」という選択肢を追加しましょう。同じセーブ地点からコピーを試し、気に入ったら別バージョンとして保存できます。

| 続きから遊ぶ | 二次創作 | プレイ補助 |
| :---: | :---: | :---: |
| ![続きから遊ぶ](docs/images/phone.png) | ![二次創作](docs/images/remix.png) | ![プレイ補助](docs/images/assist.png) |

*実際の画面です。スマートフォンは Chrome のタッチ操作エミュレーションを使用しています。画面の言語は中国語です。*

## まず遊んでみる

ホームの「开始试玩」を選択。渡し場で四回稽古するか、上の二つの方法を試してください。短い小説全六章と絵コンテ全三話も収録しています。

- **ライブラリ**　HTML、ZIP、フォルダー、作者のリンクを取り込めます。マニフェストがあれば起動用ファイルから順に取得し、中断や再開、オフラインプレイが可能です。通常のページでは取得できる静的ファイルを保存します。更新を手動で確認し、両方の版とセーブを残せます。 [作者への提案](docs/open-game.md) · [OpenGame 0.1 (中文)](docs/protocol.zh-CN.md)
- **バージョンとセーブ**　会話をプロジェクトごとに整理し、チェックポイントに戻れます。ゲーム ZIP とセーブは個別に書き出せます。
- **スマホ対応**　「手机适配」で表示領域とボタンの大きさを調整。四つの画面サイズで原作とコピーを比較し、ボタンの重なりを確認できます。
- **AI 連携**　ローカルで DSH を設定すると、分岐やプレイ補助、[opengame-mobile](skills/opengame-mobile/SKILL.md) によるレイアウト調整の提案を受けられます。採用はプレイヤーが決めます。通常のプレイと手動編集にはモデル不要です。

## 制作者向け

[opengame.json](web/qinglan/opengame.json) で起動ファイル、バージョン、リソース、物語と調整可能な数値を指定します。セーブは[サンプル](web/qinglan/game.js)を参照してください。イベントの調整にはゲーム側の対応が必要です。

Node.js 22.19 以降で `node server.mjs` を実行し、[ローカルプレイヤー](http://127.0.0.1:45321/)を開きます。

OpenGame は独立したコミュニティプロジェクトです。[DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) と [DSH Go](https://github.com/ccch1mneyyy/dsh-go) に感謝します。独自コードは [MIT](LICENSE) ライセンスで、[fflate](web/vendor/fflate.LICENSE) と各作品にはそれぞれのライセンスが適用されます。
