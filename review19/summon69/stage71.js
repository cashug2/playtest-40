// Decorative layers share the scene's existing mute, FX slider and exit route.
window.hall69 = function(ac,out,scene) {
 const [wheel,hit]=[['hub','seat'],['orb','fracture'],['chain','anvil']][scene]
 const seal=['oak','glass','iron'][scene]
 const body=['wheel71','oracle71','press70'][scene]
 const cue=document.createElement('div')
 cue.setAttribute('role','status')
 cue.style.cssText='pointer-events:none;position:fixed;bottom:calc(155px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);padding:7px 18px 10px;background:#21121ee8;color:#ffe5a2;border:solid transparent;border-image:var(--brassFrame) 14 fill / 8px;font:600 clamp(26px,7vw,34px)/1.16 G,serif;text-shadow:0 2px #241228;white-space:nowrap;z-index:1000'
 function ready(){
  if(cue.isConnected)return
  cue.textContent='Release now'
  document.body.append(cue)
  play('ready70',0,.44,.91)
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
  play('army70',time+.25,(scene===0?.36:.21)*[.29,.46,.6,.8,1][r],.97)
  play('banner',time+.095,.11,.84)
 }
 function draw(rank,time,many){
  stop()
  // A short release and one primary landing on the exact card frame.
  play(hit,0,scene===0?.28:.21,.74)
  play('banner',Math.max(.05,time-.39),.17,.82)
  play(body,time, (scene===0?1.32:.85)*(1+.035*rank))
  reveal(rank,time,many)
 }
 function deal(){
  // Three soft beats follow the three rows, not one for every copy.
  for(let j=0;j<3;j++)play('banner',j*.095,.128-j*.015,1.03+.155*j)
 }
 function skip(){stop();play('banner',0,.23,1.27)}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 window.addEventListener('pagehide',stop)
 return {ready,stop,hold,draw,deal,skip,reveal}
}
