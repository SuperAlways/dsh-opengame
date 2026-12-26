import { common } from '@kit.AbilityKit'
import { webview } from '@kit.ArkWeb'
import { picker } from '@kit.CoreFileKit'
import { resourceManager } from '@kit.LocalizationKit'
import { bundledFiles } from './Files'

const origin: string = 'https://opengame.example/'
const index: string = origin + 'start.html'

@Entry
@Component
struct Index {
  private controller: webview.WebviewController = new webview.WebviewController()

  private local(url: string): WebResourceResponse | null {
    if (!url.startsWith(origin)) {
      return null
    }
    const file = url.slice(origin.length).split('?')[0].split('#')[0]
    const type = bundledFiles.get(file)
    const result = new WebResourceResponse()
    const manager: resourceManager.ResourceManager | undefined = this.getUIContext().getHostContext()?.resourceManager
    if (!type || !manager) {
      result.setResponseMimeType('text/plain')
      result.setResponseCode(404)
      result.setReasonMessage('Not Found')
      result.setResponseData('')
      return result
    }
    try {
      const data = manager.getRawFileContentSync('web/' + file)
      result.setResponseData(data.buffer as ArrayBuffer)
      result.setResponseMimeType(type)
      result.setResponseEncoding('utf-8')
      result.setResponseCode(200)
      result.setReasonMessage('OK')
    } catch (_) {
      result.setResponseMimeType('text/plain')
      result.setResponseCode(500)
      result.setReasonMessage('Resource Error')
      result.setResponseData('OpenGame 无法读取游戏文件。')
    }
    return result
  }

  private async importFile(result: FileSelectorResult): Promise<void> {
    try {
      const options = new picker.DocumentSelectOptions()
      options.maxSelectNumber = 1
      const selection = new picker.DocumentViewPicker()
      const paths = await selection.select(options)
      result.handleFileList(paths)
    } catch (_) {
      result.handleFileList([])
    }
  }

  onBackPress(): boolean {
    this.controller.runJavaScript('window.openGameBack?.() ?? false').then((handled: string) => {
      if (handled === 'false') {
        const context = this.getUIContext().getHostContext() as common.UIAbilityContext
        context.terminateSelf()
      }
    }).catch(() => {})
    return true
  }

  build() {
    Column() {
      Web({ src: index, controller: this.controller })
        .width('100%').height('100%')
        .javaScriptAccess(true)
        .domStorageAccess(true)
        .fileAccess(false)
        // ArkWeb documents null as pass-through, despite the non-null callback type in API 26.
        .onInterceptRequest(event => this.local(event?.request.getRequestUrl() ?? '')!)
        .onLoadIntercept(event => {
          if (!event || !event.data.isMainFrame()) {
            return false
          }
          return !event.data.getRequestUrl().startsWith(origin)
        })
        .onShowFileSelector(event => {
          if (!event) {
            return false
          }
          this.importFile(event.result)
          return true
        })
    }.width('100%').height('100%')
  }
}
