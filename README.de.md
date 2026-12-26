[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt-BR.md) · [Русский](README.ru.md)

<p align="center"><img src="web/art/icon.png" width="86" alt="OpenGame"></p>
<h1 align="center">OpenGame</h1>

<h2 align="center">Spiel, was dir gefällt. Erschaffe deine eigenen Welten.</h2>

[Jetzt spielen](https://superalways.github.io/html-playground/opengame/)　·　[Downloads](https://github.com/SuperAlways/dsh-opengame/releases)　·　[Offline-Demo](https://superalways.github.io/html-playground/opengame/qinglan-offline.html)　·　[Anleitung auf Chinesisch](docs/guide.zh-CN.md)　·　[Quellcode](https://github.com/SuperAlways/dsh-opengame/archive/refs/heads/main.zip)

OpenGame ist ein quelloffener Player für HTML-Spiele mit Anbindung an [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) und [DSH Go](https://github.com/ccch1mneyyy/dsh-go). Speichere Spiele auf deinem Gerät und probiere neue Ideen aus, ohne deinen bisherigen Spielstand zu verlieren.

![Bibliothek mit Original und eigener Variante](docs/images/library.png)

## Was wäre, wenn das Spiel dir zuhören könnte?

In *Qinglan* versperrt ein steinerner Tiger den Weg. Du hast nur drei Schwertschläge.

> „Für diesen Kampf brauche ich etwas mehr Kraft.“

Stelle in der **Spielhilfe** den Angriff auf 40. Nach dem Kampf gilt wieder der ursprüngliche Wert. Du kannst Qinghe im März auch zum Laternenfest im April einladen. Ob du ihr dort deine Liebe gestehst, entscheidest du selbst.

> „Ich möchte an dem Tiger vorbei, ohne ihn zu verletzen.“

Erstelle eine Variante, in der du das Schwert wegsteckst und die Laterne aufhebst. Probiere den neuen Weg vom selben Speicherpunkt aus. Wenn er dir gefällt, behalte die Kopie als eigene Version.

| Weiterspielen | Variante erstellen | Spielhilfe |
| :---: | :---: | :---: |
| ![Weiterspielen](docs/images/phone.png) | ![Variante erstellen](docs/images/remix.png) | ![Spielhilfe](docs/images/assist.png) |

*Aufnahmen der laufenden Anwendung. Die mobilen Ansichten stammen aus der Touch-Simulation von Chrome. Die Benutzeroberfläche ist auf Chinesisch.*

## Erste Schritte

Wähle **开始试玩** auf der Startseite. Trainiere viermal am Fähranleger oder teste die beiden Möglichkeiten oben. Die Demo enthält sechs kurze Kapitel und drei Storyboards.

- **Lokale Bibliothek.** Importiere HTML, ZIP, Ordner oder einen Link des Autors. Mit einem lesbaren Manifest können Spiele in Etappen geladen, Downloads fortgesetzt und vollständige Pakete offline gespielt werden. Bei normalen Webseiten versucht OpenGame, zugängliche statische Dateien zu speichern. Du kannst nach Updates suchen und beide Versionen mit eigenen Spielständen behalten. [Einladung an Kreative](docs/open-game.md) · [OpenGame 0.1 (中文)](docs/protocol.zh-CN.md)
- **Versionen und Spielstände.** Finde Unterhaltungen nach Projekt, lade frühere Spielstände und exportiere das Spiel als ZIP und den Spielstand getrennt.
- **Touch-Bedienung.** Unter 手机适配 kannst du die Steuerung anpassen und vier Bildschirmgrößen vergleichen. Die Vorschau erkennt kleine und verdeckte Schaltflächen.
- **Optionale KI.** Lokal eingerichtetes DSH kann alternative Wege, Spielhilfen oder mit [opengame-mobile](skills/opengame-mobile/SKILL.md) ein mobiles Layout vorschlagen. Du bestätigst die Änderungen. Zum Spielen und manuellen Bearbeiten brauchst du kein Modell.

## Für Entwickler

In [opengame.json](web/qinglan/opengame.json) definierst du Startdatei, Ressourcen, Version, Geschichte und veränderbare Werte. Das [Beispiel](web/qinglan/game.js) zeigt, wie du Spielstände speicherst. Eingriffe in die Handlung setzen passende Ereignisse im Spiel voraus.

Starte mit Node.js ab 22.19 den Befehl `node server.mjs` und öffne den [lokalen Player](http://127.0.0.1:45321/).

OpenGame ist ein unabhängiges Communityprojekt. Danke an [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) und [DSH Go](https://github.com/ccch1mneyyy/dsh-go). Der eigene Code steht unter der [MIT-Lizenz](LICENSE). Für [fflate](web/vendor/fflate.LICENSE) und importierte Werke gelten die jeweiligen Lizenzen.
