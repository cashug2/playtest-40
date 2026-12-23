// Own presentation only. The campaign commits the draw on a valid release.
const url=file=>new URL(file,import.meta.url).href
let images
function preheat(){
 if(document.querySelector('link[data-rite]')||navigator.connection?.saveData)return
 for(const name of ['rite59.html','square95321.webp','square4313838.webp']){
   const link=document.createElement('link')
   link.rel='prefetch';link.href=url(name);link.dataset.rite='1'
   document.head.append(link)
 }
}
export function warm59(){
 preheat()
 return images??=Promise.all(Array.from({length:15},async(_,i)=>{
  const art=new Image();art.src=url('s59/s'+i+'.webp');await art.decode();return art
 }))
}
export async function showRitual(host,commit,finish,options={}){
 if(!host?.open||document.querySelector('#ritual59'))return
 const frame=document.createElement('iframe')
 frame.id='ritual59';frame.title='Summoning Square'
 const cover=document.createElement('div')
 cover.id='opening59'
 cover.style.cssText='position:fixed!important;inset:0!important;margin:auto!important;width:100vw!important;height:100dvh!important;background:#191420!important;color:#ffe5a2!important;display:grid!important;place-content:center!important;z-index:2147483646!important;font:600 22px Grenze!important'
 const trigger=document.activeElement
 const loading=document.createElement('button')
 loading.type='button'
 const title=document.createElement('span')
 title.textContent='Summoning Square'
 title.style.cssText='text-align:center;font:600 24px G,serif;color:#ffdfa3;text-shadow:0 2px 3px #140e18'
 cover.append(title)
 cover.style.background='linear-gradient(#170f1ade,#1c121bed),url("'+url('keeper-load.webp')+'") center/cover'
 loading.className='courtKey'
 loading.hidden=true
 loading.style.cssText='min-height:46px;margin:18px auto;width:150px;font:600 17px G,serif;color:#ffedca'
 
 cover.append(loading);host.append(cover)
 frame.style.cssText='display:block!important;position:absolute!important;inset:0!important;margin:auto!important;width:100%!important;height:100%!important;border:0!important;z-index:2!important;visibility:hidden;background:#191420'
 const context=options.context||new AudioContext(),out=context.createGain()
 let result=null,list=[],closed=false,volume=Math.pow((options.effects??100)/100,2),timer
 out.gain.value=(options.route?1:volume)*.44;out.connect(options.route??context.destination)
 function cancel(ev){ev?.preventDefault();leave(false,true)}
 function leave(equip,collection=false,selected=null){
  if(closed)return
  closed=true
  clearTimeout(timer)
  host.removeEventListener('close',cancel)
  host.removeEventListener('cancel',cancel)
  frame.contentWindow?.stop59?.()
  out.gain.setTargetAtTime(0,context.currentTime,.014)
  setTimeout(()=>{out.disconnect();if(!options.context)context.close()},140)
  cover.remove()
  if(!host.open)return
  if(result&&options.equip&&!equip)return options.collection(result)
  if(equip&&result&&options.equip)return options.equip(result)
  if(collection&&result&&options.collection)return options.collection(result)
  if(selected&&options.inspect)return options.inspect(selected)
  finish(result)
  if(trigger?.isConnected)trigger.focus({preventScroll:true})
 }
 loading.onclick=cancel
 host.addEventListener('close',cancel);host.addEventListener('cancel',cancel)
 function fail(){
  if(closed)return
  clearTimeout(timer);loading.hidden=false
  if(result)return leave(false)
  images=null;frame.remove();title.textContent='Couldn’t load the square';loading.textContent='Back'
 }
 timer=setTimeout(fail,35000)
 try{
  const art=await warm59()
  if(closed||!loading.hidden)return
  frame.rite={out,deal74:options.deal74,tools:options.tools,quick:options.quick,setQuick:options.setQuick,guide:options.guide,buzz:options.buzz,setMode(m){if(closed||result||!options.setMode(m))return false;frame.rite.mode=m;return true},mode:options.mode||'free',equip:!!options.equip,reduce:options.reduce,
   skillArt:{get:i=>art[i]},audio:()=>context,soundOn:()=>options.sound!==false,sound:()=>{},
   skillText:i=>options.detail?.(i)||'',inventory:()=>({gems:options.balance?.()??options.gems??0,book:options.book(),results:list}),
   async purchase(){
    if(closed||result||document.hidden||!frame.isConnected||!host.open)return null
    const draw=await commit()
    if(!draw)return null
    list=Array.isArray(draw)?draw.slice():[draw]
    const ranks=options.ranks
    if(list.length>1&&ranks){const best=list.reduce((a,b)=>ranks[a.i]>ranks[b.i]?a:b);list.splice(list.indexOf(best),1);list.push(best)}
    return result=list.at(-1)
   },
   closeStage:cancel,collection:()=>leave(false,true),
   inspectDraw(j){
     const card=list[list.length-1-j]
     if(!card||closed)return
     if(options.preview)return options.preview(card,()=>leave(false,true))
     leave(false,false,card)
   },take:()=>leave(false),
   advance:()=>options.equip?leave(true):list.length===1?leave(false,false,result):leave(false),
   cost:options.cost,
   repeat(){
     if(closed||document.hidden||!result||!frame.isConnected||!host.open||!options.repeat())return false
     list=[];result=null
     return true
   },
   fail,stageReady(){if(closed||!loading.hidden)return;clearTimeout(timer);if(!options.reduce)frame.animate([{opacity:.2},{opacity:1}],{duration:160});frame.style.visibility='visible';loading.hidden=true;title.hidden=true;frame.focus()}
  }
  frame.onerror=fail
  frame.src=url('rite59.html')
  cover.append(frame)
 }catch{fail()}
}
