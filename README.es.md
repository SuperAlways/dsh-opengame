[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt-BR.md) · [Русский](README.ru.md)

<p align="center"><img src="web/art/icon.png" width="86" alt="OpenGame"></p>
<h1 align="center">OpenGame</h1>

<h2 align="center">Juega a tu manera. Crea tus propios mundos.</h2>

[Jugar ahora](https://superalways.github.io/html-playground/opengame/)　·　[Descargas](https://github.com/SuperAlways/dsh-opengame/releases)　·　[Demo sin conexión](https://superalways.github.io/html-playground/opengame/qinglan-offline.html)　·　[Guía en chino](docs/guide.zh-CN.md)　·　[Código fuente](https://github.com/SuperAlways/dsh-opengame/archive/refs/heads/main.zip)

OpenGame es un reproductor de juegos HTML de código abierto con integración para [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) y [DSH Go](https://github.com/ccch1mneyyy/dsh-go). Guarda tus juegos en el dispositivo y prueba ideas nuevas sin perder tu partida original.

![Biblioteca con el juego original y una versión alternativa](docs/images/library.png)

## ¿Y si el juego te escuchara?

En *Qinglan*, un tigre de piedra bloquea el paso. Solo puedes dar tres golpes de espada.

> «Quiero un poco más de fuerza para este combate».

En **Ayuda durante la partida**, sube el ataque a 40. Al terminar el combate recuperarás el valor anterior. También puedes invitar a Qinghe en marzo al festival de los faroles de abril. Tú decides si le declaras tu amor.

> «Prefiero pasar sin hacerle daño al tigre».

Crea una variante y añade la opción de guardar la espada y recoger el farol. Prueba la nueva ruta desde el mismo punto de guardado. Si te gusta, consérvala como versión independiente.

| Seguir jugando | Crear una variante | Ayuda durante la partida |
| :---: | :---: | :---: |
| ![Seguir jugando](docs/images/phone.png) | ![Crear una variante](docs/images/remix.png) | ![Ayuda durante la partida](docs/images/assist.png) |

*Capturas de la aplicación en ejecución. Las vistas móviles usan la emulación táctil de Chrome. La interfaz está en chino.*

## Primera partida

Pulsa **开始试玩** en la página de inicio. Puedes entrenar cuatro veces en el embarcadero o probar las dos opciones anteriores. La demo incluye seis capítulos breves y tres episodios en forma de guion gráfico.

- **Biblioteca local.** Importa HTML, ZIP, carpetas o enlaces de autor. Con un manifiesto válido puedes jugar mientras se descargan los recursos, reanudar la descarga y jugar sin conexión al completarla. En páginas normales se intenta guardar los archivos estáticos accesibles. Puedes buscar actualizaciones y conservar dos versiones con partidas separadas. [Invitación a autores](docs/open-game.md) · [OpenGame 0.1 (中文)](docs/protocol.zh-CN.md)
- **Versiones y partidas.** Busca conversaciones por proyecto, restaura puntos de guardado y exporta por separado el ZIP y la partida.
- **Pantallas táctiles.** Usa 手机适配 para ajustar los controles y comparar cuatro tamaños de pantalla. La vista previa detecta botones pequeños o tapados.
- **IA opcional.** Una instalación local de DSH puede proponer rutas, ajustes compatibles y cambios de interfaz con [opengame-mobile](skills/opengame-mobile/SKILL.md). Tú confirmas cada cambio. Para jugar y editar a mano no hace falta un modelo.

## Para autores

Define la entrada, los recursos, la versión, la historia y los valores editables en [opengame.json](web/qinglan/opengame.json). Consulta la [API de guardado](web/qinglan/game.js). Las intervenciones en la historia dependen de los eventos que admita cada juego.

Con Node.js 22.19 o posterior, ejecuta `node server.mjs` y abre el [reproductor local](http://127.0.0.1:45321/).

OpenGame es un proyecto comunitario independiente. Gracias a [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) y [DSH Go](https://github.com/ccch1mneyyy/dsh-go). Código propio bajo licencia [MIT](LICENSE). [fflate](web/vendor/fflate.LICENSE) y las obras importadas conservan sus licencias.
