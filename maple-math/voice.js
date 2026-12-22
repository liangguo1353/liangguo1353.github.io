'use strict';
// One recording per level. A step plays only its own passage.
const {mountVoice,stopVoice}=(()=>{
 let stop=null, rate=1, captions=true, recording=null
 // Keep just this level in memory. A local blob also supports seeking on
 // hosts that serve an entire MP3 even when the browser requests a byte range.
 function prepare(src){
  if(!src||!window.fetch||!window.URL?.createObjectURL||location.protocol==='file:')return null
  if(recording?.src===src)return recording
  if(recording?.url)URL.revokeObjectURL(recording.url)
  recording?.controller.abort()
  const entry=recording={src,controller:new AbortController(),url:null}
  entry.ready=fetch(src,{signal:entry.controller.signal})
   .then(r=>r.ok?r.blob():null)
   .then(blob=>{
    if(recording===entry&&blob?.size)entry.url=URL.createObjectURL(blob)
    return entry.url
   }).catch(()=>null)
  return entry
 }
 const stopVoice=()=>{if(stop)stop()}
 window.addEventListener('pagehide',stopVoice)
 const clock=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`
 const pauseIcon='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 18 18" fill="currentColor"><rect x="3" y="2" width="4" height="14" rx="1"/><rect x="11" y="2" width="4" height="14" rx="1"/></svg>'

 function englishVoice(synth){
  const voices=synth.getVoices().filter(v=>/^en(-|_|$)/i.test(v.lang))
  const score=v=>
   (/Natural|Neural|Enhanced|Premium/i.test(v.name)?50:0)+
   (/Google US English|Ava|Aria|Jenny|Samantha|Serena/i.test(v.name)?20:0)+
   (/^en[-_](CA|US)/i.test(v.lang)?8:0)+(v.default?5:0)-
   (/Albert|Bahh|Boing|Bubbles|Cellos|Hysterical|Ralph|Trinoids|Whisper|Wobble|Zarvox/i.test(v.name)?100:0)
  return voices.sort((a,b)=>score(b)-score(a))[0]
 }

 function mountVoice(){
  stopVoice()
  stop=null
  main.querySelector('.mapleVoice')?.remove()
  if(typeof mapleVoice==='undefined'||mode!=='lesson'||challenge(current)||state.step>2)return
  const chapter=mapleVoice[`${grade}-${current}`]
  const index=state.step===0||current==='t'?state.step:state.step+state.lab*2
  const clip=chapter?.clips?.[index],card=main.querySelector('.classroom .card')
  if(!card||!clip?.[2])return
  const recordingFile=prepare(chapter.src)
  const [start,end,script]=clip, duration=end-start
  const panel=document.createElement('div')
  panel.className='mapleVoice'
  panel.setAttribute('role','group')
  panel.setAttribute('aria-label',L('小枫英文讲解','Maple’s English narration'))
  const again=L('从头重听','Replay from the start')
  const cc=L('显示英文字幕','Show English captions')
  panel.innerHTML=`<div class="mvTools">
   <button type="button" class="mvPlay" data-voice="play"></button>
   <div class="mvTrack" aria-hidden="true"><i></i></div>
   <span class="mvTime" aria-hidden="true"></span>
   <button type="button" data-voice="restart" aria-label="${again}" title="${again}">${icon('repeat',20)}</button>
   <select data-voice="rate" aria-label="${L('播放速度','Playback speed')}">${[.75,1,1.25,1.5].map(n=>`<option value="${n}" ${n===rate?'selected':''}>${n}×</option>`).join('')}</select>
   <button type="button" data-voice="cc" aria-pressed="false" aria-controls="mvCaption" title="${cc}" aria-label="${cc}"><b>CC</b></button>
  </div><div class="mvStatus sr-only" role="status"></div><div id="mvCaption" lang="en-CA" hidden></div>`
  card.before(panel)
  const get=selector=>panel.querySelector(selector)
  const toggle=get('.mvPlay'),speed=get('select'),caption=get('#mvCaption'),subtitles=get('[data-voice="cc"]')
  const time=get('.mvTime'),track=get('.mvTrack i'),status=get('.mvStatus')
  caption.textContent=script
  let media=null,speech=null,phase='idle',timer,seekTarget=null,offset=0
  let useRecording=Boolean(chapter.src&&start>=0&&duration>0)
  const names={
   idle:L('听小枫讲英文','Listen to Maple'),loading:L('加载中','Loading…'),
   playing:L('暂停讲解','Pause'),paused:L('继续听','Resume'),ended:L('再听一次','Replay'),
   failed:L('重试','Try again')
  }
  function showText(visible){
   caption.hidden=!visible
   subtitles.setAttribute('aria-pressed',String(visible))
   subtitles.title=visible?L('隐藏英文字幕','Hide English captions'):cc
   subtitles.setAttribute('aria-label',subtitles.title)
  }
  function progress(p){
   const position=Math.max(0,Math.min(1,p))
   track.style.transform=`scaleX(${position})`
   time.textContent=useRecording?`${clock(duration*position)} / ${clock(duration)}`:L('英文','English')
  }
  function setPhase(next){
   phase=panel.dataset.phase=next
   const active=next==='playing'||next==='loading'
   toggle.innerHTML=(active?pauseIcon:icon(next==='ended'?'repeat':'play',17))+names[next]
   toggle.setAttribute('aria-label',next==='loading'?L('暂停加载','Pause loading'):names[next])
   status.classList.toggle('sr-only',next!=='failed')
   status.textContent=next==='failed'?L('暂时无法播放，请先阅读英文讲解。','Audio is unavailable. You can still read Maple’s explanation.'):names[next]
  }
  function release(){
   clearTimeout(timer)
   const player=media
   media=null
   if(player){
    player.pause()
    player.removeAttribute('src')
    player.load()
   }
   if(speech){
    speech=null
    window.speechSynthesis.cancel()
    if(window.speechSynthesis.paused)window.speechSynthesis.resume()
   }
   seekTarget=null
   offset=0
  }
  stop=()=>{
   release()
   progress(0)
   setPhase('idle')
  }
  function finish(){
   clearTimeout(timer)
   if(media)media.pause()
   speech=null
   progress(1)
   setPhase('ended')
  }
  function unavailable(){
   release()
   setPhase('failed')
   showText(true)
  }

  // Only used when the audio cannot load. No lesson data or student input is sent by the site.
  function speak(from=0){
   release()
   useRecording=false
   const synth=window.speechSynthesis
   if(!synth||!window.SpeechSynthesisUtterance){unavailable();return}
   try{
    offset=from
    const u=speech=new SpeechSynthesisUtterance(script.slice(from))
    const voice=englishVoice(synth)
    if(voice)u.voice=voice
    u.lang=voice?.lang||'en-CA'
    u.rate=.94*rate
    progress(from/script.length)
    setPhase('loading')
    u.onstart=()=>{if(speech===u)setPhase('playing')}
    u.onboundary=e=>{
     if(speech!==u)return
     offset=from+e.charIndex
     progress(offset/script.length)
    }
    u.onend=()=>{if(speech===u)finish()}
    u.onerror=()=>{if(speech===u)unavailable()}
    synth.speak(u)
   }catch{unavailable()}
  }
  function createPlayer(){
   const a=media=new Audio()
   let local=!!recordingFile?.url
   function retryLocal(){
    if(media!==a||local||!recordingFile?.url||phase!=='loading')return false
    local=true
    a.src=recordingFile.url
    play(true)
    return true
   }
   const fail=()=>{if(media===a&&phase!=='paused'&&phase!=='ended'&&!retryLocal())speak()}
   function seek(){
    if(media!==a||seekTarget===null||!a.readyState)return
    try{
     a.currentTime=seekTarget
     if(Math.abs(a.currentTime-seekTarget)<.08)seekTarget=null
    }catch{/* Retry on canplay if this browser cannot yet seek. */}
   }
   function tick(){
    if(media!==a||phase==='paused'||phase==='ended')return
    if(seekTarget!==null||a.seeking)return
    if(a.currentTime<start-.08){
     // Some mobile players expose metadata before the recording is seekable.
     seekTarget=start
     seek()
     return
    }
    clearTimeout(timer)
    if(a.currentTime>=end){finish();return}
    if(a.paused)return
    a.muted=false
    if(phase!=='playing')setPhase('playing')
    progress((a.currentTime-start)/duration)
    // timeupdate fires only a few times a second. Also stop at the exact end of this clip.
    timer=setTimeout(tick,Math.max(12,Math.min(100,(end-a.currentTime)*1000/rate)))
   }
   a.onloadedmetadata=seek
   a.oncanplay=a.onplaying=()=>{seek();tick()}
   a.onseeked=a.ontimeupdate=tick
   a.onended=()=>{if(media===a)finish()}
   a.onerror=fail
   a.preload='auto'
   a.src=recordingFile?.url||chapter.src
   if(start>0&&!local)recordingFile?.ready.then(()=>{
    if(media===a&&phase==='loading'&&(seekTarget!==null||a.currentTime<start-.08))retryLocal()
   })
   return {a,seek,fail}
  }
  let player
  function play(restart=false){
   if(captions)showText(true)
   const resume=!restart&&phase==='paused'
   if(!useRecording){
    if(resume&&speech&&window.speechSynthesis.paused){
     window.speechSynthesis.resume();setPhase('playing')
    }else speak(resume?offset:0)
    return
   }
   if(!media)player=createPlayer()
   const {a,seek,fail}=player
   if(!resume){
    a.muted=start>0
    progress(0)
    seekTarget=start
    seek()
   }
   setPhase('loading')
   a.playbackRate=rate
   clearTimeout(timer)
   timer=setTimeout(fail,12000)
   // Request playback directly inside the tap, even when metadata arrives later on mobile.
   try{a.play()?.catch(e=>{if(e.name!=='AbortError'&&phase==='loading')fail()})}catch{fail()}
  }
  toggle.onclick=()=>{
   if(phase==='playing'||phase==='loading'){
    clearTimeout(timer)
    setPhase('paused')
    if(media)media.pause()
    if(speech)window.speechSynthesis.pause()
   }else play()
  }
  get('[data-voice="restart"]').onclick=()=>play(true)
  subtitles.onclick=()=>{
   captions=caption.hidden
   showText(captions)
  }
  speed.onchange=()=>{
   rate=Number(speed.value)
   if(media)media.playbackRate=rate
   if(speech&&(phase==='playing'||phase==='loading'))speak(offset)
  }
  progress(0)
  setPhase('idle')
 }
 return {mountVoice,stopVoice}
})()
