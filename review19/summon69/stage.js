// Decorative layers share the scene's existing mute, FX slider and exit route.
window.hall69 = function(ac,out,scene) {
 const [wheel,hit]=[['hub','seat'],['orb','fracture'],['chain','anvil']][scene]
 const seal=['oak','glass','iron'][scene]
 const body=['wheel70','oracle70','press70'][scene]
 const cue=document.createElement('div')
 cue.setAttribute('role','status')
 cue.style.cssText='pointer-events:none;position:fixed;bottom:calc(155px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);padding:7px 18px 10px;background:#21121ee8;color:#ffe5a2;border:solid transparent;border-image:var(--brassFrame) 14 fill / 8px;font:600 clamp(26px,7vw,34px)/1.16 G,serif;text-shadow:0 2px #241228;white-space:nowrap;z-index:1000'
 function ready(){
  if(cue.isConnected)return
  cue.textContent='Release now'
  document.body.append(cue)
  play('ready70',0,.75)
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)cue.animate([{opacity:.2,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:118})
 }
 const clips=new Map(),voices=new Set()
 for(const k of [wheel, hit,'banner','crowd',seal,body,'ready70','army70']){
  fetch('./summon69/'+k+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject())
   .then(b=>ac.decodeAudioData(b)).then(b=>clips.set(k,b)).catch(()=>{})
 }
 function play(k,delay,level,rate=1,loop=false){
  if(!clips.has(k)||document.hidden||ac.state==='closed')return
  const src=ac.createBufferSource(),v=ac.createGain(),at=ac.currentTime+delay
  src.buffer=clips.get(k);src.loop=loop;src.playbackRate.value=rate;v.gain.value=level
  src.connect(v).connect(out)
  const voice={src,v};voices.add(voice)
  src.onended=()=>{voices.delete(voice);src.disconnect();v.disconnect()}
  src.start(at)
  return voice
 }
 function stop(){
  cue.remove()
  const t=ac.currentTime
  for(const {src,v} of voices){
   v.gain.cancelScheduledValues(t)
   v.gain.setTargetAtTime(0,t,.012)
   src.stop(t+.075)
  }
  voices.clear()
 }
 function hold(seconds){
  stop()
  const v=play(wheel,0,.055,.78,true)
  if(!v)return
  const t=ac.currentTime
  v.v.gain.setValueAtTime(.055,t)
  v.v.gain.linearRampToValueAtTime(scene===1?.26:.285,t+seconds)
  v.src.playbackRate.setValueAtTime(.78,t)
  v.src.playbackRate.linearRampToValueAtTime(scene===1?1.04:1.22,t+seconds)
  
 }
 function reveal(rank,time,many){
  const r=Math.min(4,Math.max(0,rank))
  play(seal,time,scene===2?.38:many?.43:.54+.047*r,many?1.13:1)
  play('army70',time+.12,(scene===0?.66:.32)*[.30,.44,.6,.8,1][r],1.025-r*.025)
  play('banner',time,many?.24:.30,.95+r*.04)
  if(r>=2)play('crowd',time+.044,[0,0,.103,.21,.35][r],1.07-.035*r)
 }
 function draw(rank,time,many){
  stop()
  play(body,0,scene===1?.98:2.08)
  play(hit,.015,.48,.79)
  play(hit,time,.66+.052*rank,many?1.13:1)
  play(body,time,scene===1?.54:1.18,1.08)
  reveal(rank,time+.048,many)
 }
 function deal(){
  // Three soft beats follow the three rows, not one for every copy.
  for(let j=0;j<3;j++)play('banner',j*.095,.128-j*.015,1.03+.155*j)
 }
 function skip(){stop();play('banner',0,.23,1.27)}
 function hammer(rank){
  stop()
  play(hit,0,.56,.73)
  const strikes=1+Number(rank>=2)+Number(rank===4)
  for(let j=0;j<strikes;j++){
   const t=[.86,2.32,5.04][j]
   play(hit,t,j===strikes-1?.62:.47,[1,.91,.79][j])
   play(body,t,j===strikes-1?.85:.66,[1,.94,.83][j])
  }
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 window.addEventListener('pagehide',stop)
 return {ready,stop,hold,draw,deal,skip,hammer,reveal}
}
