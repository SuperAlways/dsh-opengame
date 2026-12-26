import {mkdirSync,readFileSync,writeFileSync,statSync,existsSync,readdirSync} from 'node:fs'
import {dirname,join,relative,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {mime} from '../web/player.js'

const base=fileURLToPath(new URL('../',import.meta.url))
const [target,sdk]=process.argv.slice(2)
if(!target||!sdk||!/^\.\.[\\/]/.test(relative(base,resolve(target)))||existsSync(target))throw Error('Specify an empty project directory outside the repo and the public SDK root')
function file(name,data){
  const path=join(target,name)
  mkdirSync(dirname(path),{recursive:true})
  writeFileSync(path,typeof data==='string'||Buffer.isBuffer(data)?data:JSON.stringify(data,null,2))
}
const source='entry/src/main/'
const resources=source+'resources/'
const version='26.0.0'
const pkg={version:'1.0.0',description:'OpenGame',license:'MIT',dependencies:{}}
file('oh-package.json5',{...pkg,name:'opengame',modelVersion:'6.0.0'})
file('entry/oh-package.json5',{...pkg,name:'entry'})
file('local.properties','sdk.dir='+resolve(sdk)+'\n')
file('hvigor/hvigor-config.json5',{modelVersion:'6.0.0',dependencies:{}})
for(const [path,task] of [['','appTasks'],['entry/','hapTasks']]){
  file(path+'hvigorfile.ts',`import { ${task} } from '@ohos/hvigor-ohos-plugin'\nexport default { system: ${task}, plugins: [] }\n`)
}
file('build-profile.json5',{
  app:{signingConfigs:[],products:[{name:'default',runtimeOS:'OpenHarmony',compileSdkVersion:version,compatibleSdkVersion:version,targetSdkVersion:version}],buildModeSet:[{name:'debug'},{name:'release'}]},
  modules:[{name:'entry',srcPath:'./entry',targets:[{name:'default',applyToProducts:['default']}]}]
})
file('entry/build-profile.json5',{apiType:'stageMode',targets:[{name:'default',runtimeOS:'OpenHarmony'}]})
file('AppScope/app.json5',{app:{bundleName:'io.github.superalways.opengame',vendor:'SuperAlways',versionCode:6,versionName:'0.0.6',icon:'$media:book',label:'$string:app_name'}})
file('AppScope/resources/base/element/string.json',{string:[{name:'app_name',value:'OpenGame'}]})
file('AppScope/resources/base/media/book.png',readFileSync(join(base,'web/art/icon512.png')))
file(source+'module.json5',{module:{name:'entry',type:'entry',mainElement:'EntryAbility',deviceTypes:['default','tablet'],deliveryWithInstall:true,installationFree:false,pages:'$profile:main_pages',
  abilities:[{name:'EntryAbility',srcEntry:'./ets/entryability/EntryAbility.ets',label:'$string:app_name',icon:'$media:book',startWindowIcon:'$media:book',startWindowBackground:'$color:surface',exported:true,skills:[{entities:['entity.system.home'],actions:['ohos.want.action.home']}]}],
  requestPermissions:[{name:'ohos.permission.INTERNET'}]}})
file(resources+'base/element/color.json',{color:[{name:'surface',value:'#F7F9FF'}]})
file(resources+'base/profile/main_pages.json',{src:['pages/Index']})
file(source+'ets/entryability/EntryAbility.ets',readFileSync(join(base,'ohos/EntryAbility.ets')))
file(source+'ets/pages/Index.ets',readFileSync(join(base,'ohos/Index.ets')))
// Suppress browser installation, service workers and folder selection inside ArkWeb.
const shell=readFileSync(join(base,'web/index.html'),'utf8')
file(resources+'rawfile/web/start.html',shell.replace('<head>','<head><meta name="og-native" content="">'))
const list=["bundledFiles.set('start.html', 'text/html')"]
for(const name of readdirSync(join(base,'web'),{recursive:true})){
  const key=name.replaceAll('\\','/')
  const path=join(base,'web',key)
  if(!statSync(path).isFile()||key==='art/logo.png')continue
  list.push(`bundledFiles.set(${JSON.stringify(key)}, ${JSON.stringify(mime(key))})`)
  file(resources+'rawfile/web/'+key,readFileSync(path))
}
file(resources+'rawfile/LICENSE',readFileSync(join(base,'LICENSE')))
file(source+'ets/pages/Files.ets','export const bundledFiles: Map<string, string> = new Map<string, string>()\n'+list.join('\n')+'\n')
