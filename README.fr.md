[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt-BR.md) · [Русский](README.ru.md)

<p align="center"><img src="web/art/icon.png" width="86" alt="OpenGame"></p>
<h1 align="center">OpenGame</h1>

<h2 align="center">Jouez à votre façon. Créez vos propres mondes.</h2>

[Jouer](https://superalways.github.io/html-playground/opengame/)　·　[Téléchargements](https://github.com/SuperAlways/dsh-opengame/releases)　·　[Démo hors ligne](https://superalways.github.io/html-playground/opengame/qinglan-offline.html)　·　[Guide en chinois](docs/guide.zh-CN.md)　·　[Code source](https://github.com/SuperAlways/dsh-opengame/archive/refs/heads/main.zip)

OpenGame est un lecteur de jeux HTML libre qui s’intègre à [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) et à [DSH Go](https://github.com/ccch1mneyyy/dsh-go). Gardez vos jeux sur votre appareil et donnez une autre tournure à une scène sans perdre votre sauvegarde.

![Bibliothèque avec le jeu original et sa variante](docs/images/library.png)

## Et si le jeu vous écoutait ?

Dans *Qinglan*, un tigre de pierre bloque le passage. Vous n’avez droit qu’à trois coups d’épée.

> « Pour ce combat, j’aimerais avoir un peu plus de force. »

Dans **Aide en jeu**, réglez l’attaque sur 40. Elle reviendra à sa valeur initiale à la fin du combat. En mars, vous pouvez aussi inviter Qinghe à la fête des lanternes d’avril. Libre à vous de lui déclarer votre flamme.

> « Je voudrais passer sans blesser le tigre. »

Créez une variante et ajoutez la possibilité de rengainer l’épée et de ramasser la lanterne. Essayez cette voie à partir de la même sauvegarde. Conservez la copie si elle vous plaît.

| Reprendre | Créer une variante | Aide en jeu |
| :---: | :---: | :---: |
| ![Reprendre](docs/images/phone.png) | ![Créer une variante](docs/images/remix.png) | ![Aide en jeu](docs/images/assist.png) |

*Captures de l’application en fonctionnement. Les vues mobiles utilisent l’émulation tactile de Chrome. L’interface est en chinois.*

## Première partie

Sélectionnez **开始试玩** sur l’écran d’accueil. Entraînez-vous quatre fois au débarcadère ou essayez les deux options ci-dessus. La démo comprend aussi six courts chapitres et trois épisodes sous forme de storyboards.

- **Bibliothèque locale.** Importez un fichier HTML, un ZIP, un dossier ou le lien de l’auteur. Le manifeste permet le chargement progressif, la reprise des téléchargements et le jeu hors ligne après téléchargement complet. Pour les autres pages, OpenGame tente de sauvegarder les fichiers statiques accessibles. Vérifiez les mises à jour et gardez chaque version avec ses propres sauvegardes. [Appel aux créateurs](docs/open-game.md) · [OpenGame 0.1 (中文)](docs/protocol.zh-CN.md)
- **Versions et sauvegardes.** Retrouvez vos conversations par projet, revenez à un point de sauvegarde et exportez séparément le jeu et la partie.
- **Écrans tactiles.** Avec 手机适配, ajustez les commandes et comparez quatre formats d’écran. L’aperçu signale les boutons trop petits ou masqués.
- **IA facultative.** DSH en local peut proposer un passage alternatif, une aide compatible ou une adaptation mobile avec [opengame-mobile](skills/opengame-mobile/SKILL.md). Vous validez les changements. Jouer ou modifier à la main ne nécessite aucun modèle.

## Pour les créateurs

Décrivez le point d’entrée, les ressources, la version, le récit et les paramètres modifiables dans [opengame.json](web/qinglan/opengame.json). Consultez [l’exemple de sauvegarde](web/qinglan/game.js). Les choix narratifs dépendent des événements prévus par le jeu.

Avec Node.js 22.19 ou une version ultérieure, lancez `node server.mjs`, puis ouvrez le [lecteur local](http://127.0.0.1:45321/).

OpenGame est un projet communautaire indépendant. Merci à [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) et [DSH Go](https://github.com/ccch1mneyyy/dsh-go). Le code du projet est sous licence [MIT](LICENSE). [fflate](web/vendor/fflate.LICENSE) et les œuvres importées conservent leurs propres licences.
