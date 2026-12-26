const home='https://superalways.github.io/html-playground/opengame/'
// Keep the author's link in a fragment until the player confirms the import.
function gameLink(raw){
  if(!raw?.trim())return home
  const url=new URL(raw.trim())
  if(url.protocol!=='https:'||url.username||url.password||/\s/.test(raw.trim()))throw Error('请只输入一条 HTTPS 游戏链接')
  return home+'#import='+encodeURIComponent(url.href)
}
function apply(ctx){
  ctx.inject(['commands'],({commands})=>commands.register({
    name:'opengame',description:'打开 OpenGame 或导入游戏链接',
    input:{hint:'https://…/index.html'},recordInput:false,
    handler:({rawInput})=>{
      try{return {kind:'success',text:gameLink(rawInput)}}
      catch{return {kind:'error',text:'请只输入一条 HTTPS 游戏链接'}}
    }
  }))
  ctx.inject(['dshGo'],({dshGo})=>dshGo.on('game.open',scope=>{
    try{return {type:'link',url:gameLink(scope.draft)}}
    catch{return {type:'toast',text:'请只输入一条 HTTPS 游戏链接'}}
  }))
}

export { gameLink, apply }
