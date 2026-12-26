[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

<p align="center"><img src="web/art/icon.png" width="86" alt="OpenGame"></p>
<h1 align="center">OpenGame</h1>

<h2 align="center">Jogue do seu jeito. Crie seus próprios mundos.</h2>

[Jogar agora](https://superalways.github.io/html-playground/opengame/)　·　[Downloads](https://github.com/SuperAlways/dsh-opengame/releases)　·　[Demo offline](https://superalways.github.io/html-playground/opengame/qinglan-offline.html)　·　[Guia em chinês](docs/guide.zh-CN.md)　·　[Código-fonte](https://github.com/SuperAlways/dsh-opengame/archive/refs/heads/main.zip)

O OpenGame é um aplicativo de código aberto para jogar e editar jogos HTML, com integração ao [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) e ao [DSH Go](https://github.com/ccch1mneyyy/dsh-go). Guarde os jogos no seu dispositivo e experimente novas ideias sem perder o progresso original.

![Biblioteca com a versão original e a versão modificada](docs/images/library.png)

## E se o jogo pudesse ouvir você?

Em *Qinglan*, um tigre de pedra bloqueia a passagem. Você só tem três golpes de espada.

> “Quero um pouco mais de força só para esta luta.”

Em **Assistência no jogo**, ajuste o ataque para 40. Ao fim da luta, ele volta ao valor inicial. Em março, você também pode convidar Qinghe para o festival das lanternas de abril. Na hora do encontro, você decide se vai se declarar.

> “Quero passar sem machucar o tigre.”

Crie uma versão com a opção de guardar a espada e pegar a lanterna. Experimente o novo caminho a partir do mesmo ponto de salvamento e guarde a cópia se gostar do resultado.

| Continuar jogando | Criar uma versão | Assistência no jogo |
| :---: | :---: | :---: |
| ![Continuar jogando](docs/images/phone.png) | ![Criar uma versão](docs/images/remix.png) | ![Assistência no jogo](docs/images/assist.png) |

*Capturas do aplicativo em execução. As telas de celular usam a emulação de toque do Chrome. A interface está em chinês.*

## Primeira partida

Selecione **开始试玩** na página inicial. Treine quatro vezes no cais ou experimente as opções acima. A demo inclui seis capítulos curtos e três episódios em forma de storyboard.

- **Biblioteca local.** Importe HTML, ZIP, pastas ou links do autor. Com um manifesto válido, você pode carregar arquivos por etapas, retomar downloads e jogar offline após baixar tudo. Para páginas comuns, o OpenGame tenta salvar arquivos estáticos acessíveis. Procure atualizações e mantenha as duas versões com partidas separadas. [Convite aos criadores](docs/open-game.md) · [OpenGame 0.1 (中文)](docs/protocol.zh-CN.md)
- **Versões e progresso.** Encontre conversas por projeto, restaure pontos de salvamento e exporte o jogo em ZIP e a partida em arquivos separados.
- **Controles de toque.** Em 手机适配, ajuste os botões e compare quatro tamanhos de tela. A prévia sinaliza controles pequenos ou encobertos.
- **IA opcional.** O DSH local pode sugerir caminhos, ajustes compatíveis e adaptações com [opengame-mobile](skills/opengame-mobile/SKILL.md). Você confirma as mudanças. Jogar e editar manualmente dispensa o uso de modelos.

## Para quem cria jogos

Descreva a entrada, os recursos, a versão, a história e os valores ajustáveis em [opengame.json](web/qinglan/opengame.json). Confira o [exemplo de salvamento](web/qinglan/game.js). A direção da história depende dos eventos que o jogo oferece.

Com Node.js 22.19 ou superior, execute `node server.mjs` e abra o [aplicativo local](http://127.0.0.1:45321/).

OpenGame é um projeto independente da comunidade. Agradecemos ao [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) e ao [DSH Go](https://github.com/ccch1mneyyy/dsh-go). O código próprio usa a licença [MIT](LICENSE). [fflate](web/vendor/fflate.LICENSE) e as obras importadas mantêm suas respectivas licenças.
