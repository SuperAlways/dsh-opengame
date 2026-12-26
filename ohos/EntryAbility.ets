import { UIAbility } from '@kit.AbilityKit'
import { window } from '@kit.ArkUI'

export default class EntryAbility extends UIAbility {
  onWindowStageCreate(stage: window.WindowStage): void {
    try {
      stage.loadContent('pages/Index').catch(() => {
        console.error('OpenGame failed to load its main page')
      })
    } catch (_) {
      console.error('OpenGame failed to create its main window')
    }
  }
}
