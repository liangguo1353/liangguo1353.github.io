'use strict';
// One recording per level. A lesson has three linked steps plus an optional prompt.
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
  const key=`${grade}-${current}`, chapter=mapleVoice[key]
  const card=main.querySelector('.classroom .card')
  const lab=state.step===0||current==='t'?0:state.lab
  const first=1+5*lab, steps=chapter?.clips.slice(first,first+3)
  if(!card||!steps?.[2])return
  const extra=chapter.clips[state.step===0?0:first+2+state.step]
  const recordingFile=prepare(chapter.src)
  const topic=current==='t'?L('梯形面积','Area of a trapezoid'):label(course[current].labs[lab].title)
  const panel=document.createElement('div')
  panel.className='mapleVoice'
  panel.setAttribute('role','group')
  panel.setAttribute('aria-label',L('小枫英文讲解','Maple’s English narration'))
  const again=L('从头重听','Replay from the start')
  const cc=L('显示英文字幕','Show English captions')
  const openLabel=L('看步骤','Read steps'),closeLabel=L('收起讲解','Hide steps')
  const cueLabel=[L('听故事引入','Hear the story'),L('听操作提示','Hear a hint'),L('听小贴士','Hear a tip')][state.step]
  panel.innerHTML=`<div class="mvTools">
    <button type="button" class="mvPlay" data-voice="play"></button>
    <button type="button" class="mvOpen" aria-expanded="false" aria-controls="mvSketch">${icon('book',19)} <span>${openLabel}</span></button>
    <div class="mvTrack" aria-hidden="true"><i></i></div>
    <span class="mvTime" aria-hidden="true"></span>
    <button type="button" data-voice="restart" aria-label="${again}" title="${again}">${icon('repeat',20)}</button>
    <select data-voice="rate" aria-label="${L('播放速度','Playback speed')}">${[.75,1,1.25,1.5].map(n=>`<option value="${n}" ${n===rate?'selected':''}>${n}×</option>`).join('')}</select>
    <button type="button" data-voice="cc" aria-pressed="true" aria-controls="mvSteps" title="${cc}" aria-label="${cc}"><b>CC</b></button>
   </div>
   <div class="mvStatus sr-only" role="status"></div>
   <div class="mvBoard">
    <div id="mvSketch" hidden><div class="mvTitle"><span>${L('分步例题','Worked example')}</span><strong></strong></div>
     <div class="gridPaper"><div class="labViz"></div></div>
    </div>
    <div id="mvSteps" lang="en-CA"></div>
   </div>`
  card.before(panel)
  const get=selector=>panel.querySelector(selector)
  const toggle=get('.mvPlay'),speed=get('select'),subtitles=get('[data-voice="cc"]')
  const time=get('.mvTime'),track=get('.mvTrack i'),status=get('.mvStatus')
  const open=get('.mvOpen'),board=get('#mvSketch'),list=get('#mvSteps')
  get('.mvTitle strong').textContent=topic
  const buttons=steps.map(([a,b,text,math],i)=>{
   const button=document.createElement('button')
   button.type='button'
   button.className='mvPart'
   button.innerHTML=`<b>${i+1}</b><strong></strong><span></span>`
   button.querySelector('strong').textContent=math
   button.querySelector('span').textContent=text
   button.querySelector('span').id='mvLine'+i
   button.setAttribute('aria-describedby','mvLine'+i)
   button.onclick=()=>reading?select(i):begin(i)
   list.append(button)
   return button
  })
  // Keep the original story / activity prompt separate from the worked solution.
  const cue=document.createElement('div')
  cue.className='mvCue'
  cue.innerHTML=`<button type="button">${icon('sound',17)}<span></span></button><div lang="en-CA" hidden></div>`
  const cueButton=cue.querySelector('button'),cueCaption=cue.querySelector('div')
  cueCaption.textContent=extra[2]
  const anchor=card.querySelector('.storyText h2,.labSide h3,.solution h2')
  if(anchor)anchor.after(cue)
  const names={
   idle:L('听小枫讲英文','Listen to Maple'),loading:L('加载中','Loading…'),
   playing:L('暂停讲解','Pause'),paused:L('继续听','Resume'),ended:L('再听一次','Replay'),
   failed:L('重试','Try again')
  }
  let reading=false,active=-1, media=null, speech=null, phase='idle',timer,seekTarget=null,offset=0
  let isCue=false, lines=steps, start=steps[0][0], end=steps[2][1],duration=end-start
  let useRecording=!!chapter.src,target=start
  function select(i,redraw=false){
   if(active===i&&!redraw)return
   active=i
   buttons.forEach((b,j)=>{
    if(i===j)b.setAttribute('aria-current','step')
    else b.removeAttribute('aria-current')
   })
   if(!board.hidden){
    const sketch=teachingDiagram(key,lab,i,chapter.draw[lab][i])
    get('.mvBoard .labViz').innerHTML=sketch
   }
  }
  function showText(visible){
   panel.classList.toggle('mvNoText',!visible)
   cueCaption.hidden=!visible||!isCue
   subtitles.setAttribute('aria-pressed',String(visible))
   subtitles.title=visible?L('隐藏英文字幕','Hide English captions'):cc
   subtitles.setAttribute('aria-label',subtitles.title)
  }
  function readMode(on){
   reading=on
   buttons.forEach((button,i)=>{
    const name=reading?L(`查看第 ${i+1} 步`,`Show step ${i+1}`):L(`从第 ${i+1} 步播放`,`Play from step ${i+1}`)
    button.setAttribute('aria-label',name+', '+steps[i][3])
   })
  }
  function showSteps(expanded){
   board.hidden=!expanded
   panel.classList.toggle('mvExpanded',expanded)
   open.setAttribute('aria-expanded',String(expanded))
   open.querySelector('span').textContent=expanded?closeLabel:openLabel
   if(expanded)select(Math.max(0,active),true)
  }
  function progress(p){
   const position=Math.max(0,Math.min(1,p))
   track.style.transform=`scaleX(${position})`
   time.textContent=useRecording?`${clock(duration*position)} / ${clock(duration)}`:L('英文','English')
  }
  function setPhase(next){
   phase=panel.dataset.phase=next
   const mainPhase=isCue?'idle':next
   const playing=mainPhase==='playing'||mainPhase==='loading'
   toggle.innerHTML=(playing?pauseIcon:icon(mainPhase==='ended'?'repeat':'play',17))+names[mainPhase]
   toggle.setAttribute('aria-label',mainPhase==='loading'?L('暂停加载','Pause loading'):names[mainPhase])
   cueButton.querySelector('span').textContent=isCue?L('停止','Stop'):cueLabel
   cueButton.setAttribute('aria-pressed',String(isCue))
   status.classList.toggle('sr-only',next!=='failed')
   status.textContent=next==='failed'?L('暂时无法播放，可以先读英文讲解。','Audio is unavailable. You can still read the explanation.'):isCue?cueLabel:names[next]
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
  function playlist(bonus){
   isCue=bonus
   lines=bonus?[extra]:steps
   start=lines[0][0]
   end=lines.at(-1)[1]
   duration=end-start
   target=start
   cueCaption.hidden=!bonus||!captions
   progress(0)
  }
  stop=()=>{
   release()
   playlist(false)
   useRecording=!!chapter.src
   setPhase('idle')
  }
  function finish(){
   clearTimeout(timer)
   if(media)media.pause()
   speech=null
   if(isCue){stop();return}
   select(2)
   progress(1)
   setPhase('ended')
  }
  function unavailable(){
   const bonus=isCue
   stop()
   if(bonus)cueCaption.hidden=false
   else {readMode(true);showSteps(true);showText(true)}
   setPhase('failed')
  }
  function speak(i,from=0){
   release()
   useRecording=false
   const synth=window.speechSynthesis
   if(!synth||!window.SpeechSynthesisUtterance){unavailable();return}
   try{
    if(!isCue)select(i)
    const [a,b,script]=lines[i]
    offset=from
    const u=speech=new SpeechSynthesisUtterance(script.slice(from))
    const voice=englishVoice(synth)
    if(voice)u.voice=voice
    u.lang=voice?.lang||'en-CA'
    u.rate=.94*rate
    setPhase('loading')
    u.onstart=()=>{if(speech===u)setPhase('playing')}
    u.onboundary=e=>{
     if(speech!==u)return
     offset=from+e.charIndex
     progress((a-start+(b-a)*offset/script.length)/duration)
    }
    u.onend=()=>{
     if(speech!==u)return
     speech=null
     if(i+1<lines.length)speak(i+1)
     else finish()
    }
    u.onerror=()=>{if(speech===u)unavailable()}
    synth.speak(u)
   }catch{unavailable()}
  }
  function makePlayer(){
   const a=media=new Audio()
   let local=!!recordingFile?.url
   function retryLocal(){
    if(media!==a||local||!recordingFile?.url||phase!=='loading')return false
    local=true
    a.src=recordingFile.url
    play()
    return true
   }
   function fail(){
    if(media===a&&(phase==='loading'||phase==='playing')&&!retryLocal())speak(isCue?0:active)
   }
   function seek(){
    if(media!==a||seekTarget===null||!a.readyState)return
    try{
     a.currentTime=seekTarget
     if(Math.abs(a.currentTime-seekTarget)<.08)seekTarget=null
    }catch{/* Retry after metadata arrives. */}
   }
   function tick(){
    if(media!==a||(phase!=='loading'&&phase!=='playing')||seekTarget!==null||a.seeking)return
    if(a.currentTime<target-.08){
     seekTarget=target
     seek()
     return
    }
    if(a.currentTime>=end){finish();return}
    if(a.paused)return
    clearTimeout(timer)
    a.muted=false
    if(phase!=='playing')setPhase('playing')
    if(!isCue)select(a.currentTime>=steps[2][0]-.02?2:a.currentTime>=steps[1][0]-.02?1:0)
    progress((a.currentTime-start)/duration)
    timer=setTimeout(tick,Math.max(12,Math.min(90,(end-a.currentTime)*1000/rate)))
   }
   a.onloadedmetadata=seek
   a.oncanplay=a.onplaying=()=>{seek();tick()}
   a.onseeked=a.ontimeupdate=tick
   a.onended=()=>{if(media===a)finish()}
   a.onerror=fail
   a.preload='auto'
   a.src=recordingFile?.url||chapter.src
   if(!local)recordingFile?.ready.then(()=>{
    if(media===a&&phase==='loading'&&(seekTarget!==null||a.currentTime<target-.08))retryLocal()
   })
   return {a,seek,fail}
  }
  let player
  function play(resume=false){
   if(!useRecording){
    if(resume&&speech&&window.speechSynthesis.paused){
     window.speechSynthesis.resume();setPhase('playing')
    }else speak(isCue?0:active,resume?offset:0)
    return
   }
   if(!media)player=makePlayer()
   const {a,seek,fail}=player
   if(!resume){
    a.muted=target>0
    progress((target-start)/duration)
    seekTarget=target
    seek()
   }
   setPhase('loading')
   a.playbackRate=rate
   clearTimeout(timer)
   timer=setTimeout(fail,12000)
   try{a.play()?.catch(e=>{if(e.name!=='AbortError'&&phase==='loading')fail()})}catch{fail()}
  }
  function begin(i){
   stop()
   readMode(false)
   select(i)
   if(board.hidden)showSteps(true)
   target=steps[i][0]
   showText(captions)
   play()
  }
  toggle.onclick=()=>{
   if(isCue){begin(0);return}
   if(phase==='playing'||phase==='loading'){
    clearTimeout(timer)
    setPhase('paused')
    if(media)media.pause()
    if(speech)window.speechSynthesis.pause()
   }else if(phase==='paused')play(true)
   else begin(reading?active:0)
  }
  open.onclick=()=>{
   const expand=board.hidden
   stop()
   readMode(expand)
   if(expand){captions=true;showText(true)}
   select(0)
   showSteps(expand)
  }
  cueButton.onclick=()=>{
   const wasCue=isCue
   stop()
   if(wasCue)return
   playlist(true)
   play()
  }
  get('[data-voice="restart"]').onclick=()=>begin(0)
  subtitles.onclick=()=>{
   captions=!captions
   showText(captions)
   if(captions&&!isCue&&board.hidden){readMode(true);showSteps(true)}
  }
  speed.onchange=()=>{
   rate=Number(speed.value)
   if(media)media.playbackRate=rate
   if(speech&&['playing','loading'].includes(phase))speak(isCue?0:active,offset)
  }
  readMode(false)
  select(0)
  showText(captions)
  progress(0)
  setPhase('idle')
 }


 // Worked examples use their own numbers. Never change a learner's sliders or simulated trials.
 function teachingDiagram(key,lab,i,values){
  if(key==='6-t'){
   const opts=[{separate:1},{turn:1,focus:'base'},{turn:1,focus:'height'}][i]
   return frame({a:6,b:10,h:4},opts)
  }
  const n=Number(current)
  if(grade===6){
   const picture=extraSix(n,lab,i)
   if(picture)return picture
   if(n===4&&lab===0&&i===2)return course[4].labs[1].draw(180,0)
   if(n===8&&lab===1&&i===2){
    return `<table><thead><tr><th>Row</th><th>Groups of 3</th><th>Fixed</th><th>Flags</th></tr></thead>
     <tbody>${[1,2,3,10].map(r=>`<tr><th>${r}</th><td>${r} × 3</td><td>+ 2</td><td>${3*r+2}</td></tr>`).join('')}</tbody></table>
     <div class="mathline">10 × 3 + 2 = 32</div>`
   }
  }
  if(grade===7){
   const picture=extraSeven(n,lab,i)
   if(picture)return picture
  }
  if(grade===8){
   if(n===8&&lab===0&&i===2)return course[8].labs[1].draw(-3,-2,1)
   if(n===14&&lab===2){
    if(i===0)return `<div class="mvOdds">★ × ★ × ★</div><p>Return each ticket</p><div class="mathline">½ × ½ × ½ = ⅛ = 12.5%</div>`
    if(i===1)return `<div class="mvOdds">★ × ★ × ★</div><p>Keep each ticket out</p><div class="mathline">3/6 × 2/5 × 1/4 = 1/20 = 5%</div>`
    return `<svg role="img" aria-label="Seven wins in one hundred rounds compared with five expected" viewBox="0 0 440 228">
     ${Array.from({length:100},(_,i)=>`<rect x="${22+(i%10)*20}" y="${15+Math.floor(i/10)*20}" width="17" height="17" rx="3" fill="${i<5?'#079789':i<7?'#ee9b37':'#d5e4f2'}"/>`).join('')}
     <g fill="#174563" font-size="18" font-weight="700"><text x="250" y="65">100 rounds</text>
     <text x="250" y="102" fill="#006f65">5 expected</text><text x="250" y="137" fill="#a05109">2 more</text>
     <text x="250" y="182" font-size="22">7 wins = 7%</text></g></svg>`
   }
   if(n===18&&lab===2){
    return `<svg viewBox="0 0 480 285" role="img" aria-label="A three metre northward path joins a four metre eastward path at a right angle. A five metre bridge connects the endpoints.">
     <path d="M110 232V52H350Z" fill="#e1f5f5" stroke="#068c7e" stroke-width="5" stroke-linejoin="round"/>
     <path d="M110 232L350 52" stroke="#7542af" stroke-width="6" />
     <path d="M110 72H130V52" fill="none" stroke="#15546d" stroke-width="3"/>
     <g font-size="20" fill="#153d5c" font-weight="750" text-anchor="middle">
     <text x="230" y="36">4 m east</text><text x="59" y="132">3 m</text><text x="59" y="158">north</text>
     <text x="251" y="166" fill="#6334a1" transform="rotate(-36.87 251 166)">${i<2?'Bridge':'5 m'}</text>
     <text x="110" y="262">Start</text><text x="385" y="60">End</text></g></svg>
     ${i===1?'<div class="mathline">9 m² + 16 m² = 25 m²</div>':''}`
   }
  }
  return course[current].labs[lab].draw(...values)
 }
// These examples follow a fixed worked calculation, independent of the learner's controls.
function extraSix(level, lab, step) {
  if (![0, 1, 2].includes(step)) return null
  const ink = '#143451', teal = '#007c71', orange = '#b9510b', purple = '#6950ac'
  const pale = '#dff6f0', sand = '#fff0d8', faint = '#e3edf4', lilac = '#eee9ff'
  const svg = (label, body) => `<svg viewBox="0 0 500 240" xmlns="http://www.w3.org/2000/svg" role="img" lang="en" aria-label="${label}" font-weight="700" fill="${ink}" text-anchor="middle">${body}</svg>`
  const repeat = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('')
  const text = (x,y,s,c=ink,size=19,anchor='middle') =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${anchor}">${s}</text>`
  const rect = (x,y,w,h,c,r=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
  const dot = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
  const line = (x,y,u,v,c=ink,w=2,dash='none') =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`
  const arrow = (x,y,u,v,c) => {
    const angle = Math.atan2(v-y,u-x)*180/Math.PI
    return line(x,y,u,v,c,3.5)+`<path transform="translate(${u},${v}) rotate(${angle})" d="M0 0L-11 -6V6Z" fill="${c}"/>`
  }
  if (level===13 && lab===0) {
    if (step===2) {
      const ticks = repeat(21,i => line(50+20*i,117,50+20*i,117+(i%4===0?20:i%2===0?14:8)))
      return svg('A travel time of two and a half minutes lies halfway between two and three minutes.',
        text(250,28,'Continuous data · travel time')+rect(50,91,400,26,faint)+rect(50,91,200,26,pale)+
        line(50,117,450,117)+ticks+repeat(6,i=>text(50+80*i,161,i))+
        line(250,76,250,117,orange,3)+dot(250,117,7,orange)+text(250,68,'2.5 min',orange,22)+
        rect(57,185,386,42,pale,13)+text(250,212,'Group · 0 to under 5 minutes',teal))
    }
    const names = ['Walk','Bike','Bus']
    const rows = names.map((name,i) => {
      const y=58+i*52, c=step===1&&i!==1?'#9cbbca':[teal,purple,orange][i]
      return text(111,y+24,name,c,19,'end')+rect(130,y,280,32,c)+text(437,y+24,4,c,21)+
        (step===1 && i===1?repeat(3,j=>line(200+70*j,y,200+70*j,y+32,'white',3)):'')
    }).join('')
    return svg('Of twelve students, four walk, four cycle and four take the bus.',
      text(250,28,step?'Discrete count · each cyclist adds one':'Travel categories · 12 students')+
      rows+line(130,48,130,204)+text(270,231,step?'4 students cycle':'Students in each category',step?purple:ink,18))
  }
  if (level===13 && lab===2) {
    const riders=[7,9,11,12,15], days=['Mon','Tue','Wed','Thu','Fri']
    const X=i=>53+91*i, Y=n=>195-8*n
    let body=text(250,24,'Students cycling to school')
    body+=repeat(5,i=>line(45,Y(i*5),455,Y(i*5),i?'#c9dee9':ink,1.5)+text(31,Y(i*5)+6,i*5,ink,16,'end'))
    body+=line(45,Y(20),45,Y(0))+repeat(5,i=>text(X(i),222,days[i],ink,17))
    if (step===2) body+=line(X(3),Y(12),X(4),Y(12),orange,2,'5 4')+
      arrow(X(4),Y(12),X(4),Y(15)+6,orange)+text(449,94,'+3',orange,20)
    const n=step===0?4:5
    body+=repeat(n-1,i=>line(X(i),Y(riders[i]),X(i+1),Y(riders[i+1]),i===3?purple:teal,4))
    body+=repeat(n,i=>dot(X(i),Y(riders[i]),6,i>=3?purple:teal)+text(X(i),Y(riders[i])-12,riders[i],i>=3?purple:ink,18))
    return svg(step?'Twelve cyclists on Thursday and fifteen on Friday. The rise is three riders.':'Thursday shows twelve cyclists.',body)
  }
  if (level===15 && lab===2) {
    const wins=[0,2,6,9,14,18]
    let body=text(250,27,'20 plays · 6 wins in green')
    body+=repeat(20,i=>{
      const x=61+42*(i%10), y=56+34*Math.floor(i/10), won=wins.includes(i)
      return dot(x,y,13,won?teal:'#d4e4ee')+(won?`<path d="M${x-6} ${y}l4 4 8 -9" fill="none" stroke="white" stroke-width="3"/>`:'')
    })
    if (step===0) body+=rect(50,133,400,67,pale,13)+text(250,160,'Win on heads and a spin of 1 or 2',teal)+text(250,186,'6 wins + 14 losses = 20 plays',teal,17)
    else {
      const percentBar=(y,title,n,c)=>text(140,y+17,title,c,17,'end')+
        rect(154,y,260,22,faint)+rect(154,y,n*2.6,22,c)+text(451,y+17,n+'%',c)
      body+=percentBar(119,'Observed',30,teal)
      if (step===1) body+=text(250,195,'6 ÷ 20 = 0.30 = 30%',teal,23)
      else body+=percentBar(158,'Theoretical',25,purple)+text(250,219,'Difference · 5 percentage points',ink,18)
    }
    return svg('Six wins in twenty plays give thirty percent. The theoretical chance is twenty five percent.',body)
  }
  if (level===17 && lab>=1 && lab<=4) {
    // All four examples use the same square grid and the same unit length.
    const X=x=>153+x*30, Y=y=>118-y*30
    const point=([x,y],c)=>dot(X(x),Y(y),8,'white')+dot(X(x),Y(y),6,c)
    const vector=([x,y],[u,v],c)=>arrow(X(x),Y(y),X(u),Y(v),c)
    const turn=([x,y],[u,v])=>{
      const r=Math.hypot(x,y)*30
      return line(X(0),Y(0),X(x),Y(y),purple,2,'4 4')+line(X(0),Y(0),X(u),Y(v),purple,2,'4 4')+
        `<path d="M${X(x)} ${Y(y)} A${r} ${r} 0 0 0 ${X(u)} ${Y(v)}" stroke="${orange}" stroke-width="3" fill="none"/>`
    }
    let body=rect(32,27,242,182,'white')+
      repeat(9,i=>line(X(i-4),Y(-3),X(i-4),Y(3),'#c4dbe8',1.4)+text(X(i-4),229,i-4,ink,14))+
      repeat(7,i=>line(X(-4),Y(i-3),X(4),Y(i-3),'#c4dbe8',1.4)+text(17,Y(i-3)+5,i-3,ink,14))+
      line(X(-4),Y(0),X(4),Y(0),ink)+line(X(0),Y(-3),X(0),Y(3),ink)+
      text(287,123,'x',ink,17)+text(153,19,'y',ink,17)
    const card=(title,a,b,c)=>{
      const row=(y,label,col,fill)=>rect(307,y,184,40,fill,11)+text(399,y+26,label,col,18)
      return svg([title,a,b,c].join('. '),body+text(399,41,title,ink,18)+row(57,a,teal,pale)+
        row(110,b,purple,lilac)+row(163,c,orange,sand))
    }
    if (lab===1) {
      const p=[-2,1], q=[3,1], end=[3,-2]
      if (step===0) body+=line(X(-2),Y(1),X(3),Y(-2),purple,2,'5 5')
      else body+=vector(p,q,purple)+point(q,purple)
      if (step===2) body+=vector(q,end,orange)
      body+=point(p,teal)+point(end,orange)
      return card('Translation','Start (−2, 1)',['Slide the point','5 right','5 right, 3 down'][step],'Goal (3, −2)')
    }
    if (lab===2) {
      const p=[3,1], q=[-3,1]
      body+=line(X(0),Y(-3),X(0),Y(3),purple,4)+line(X(0),Y(1),X(3),Y(1),teal,3,'5 3')
      if (step>0) body+=line(X(0),Y(1),X(-3),Y(1),orange,3,'5 3')+
        text(X(-1.5),Y(1)-10,'3',orange,18)+point(q,orange)
      body+=text(X(1.5),Y(1)-10,'3',teal,18)+point(p,teal)
      return card('Reflection','Start (3, 1)','Mirror on y-axis',step?'Image (−3, 1)':'3 right, 1 up')
    }
    if (lab===3) {
      const p=[3,1], q=[-1,3]
      body+=vector([0,0],[3,0],teal)+vector([3,0],p,teal)
      if (step>0) body+=turn(p,q)+vector([0,0],[0,3],orange)+vector([0,3],q,orange)+point(q,orange)
      body+=point(p,teal)+point([0,0],ink)
      return card('Quarter turn','Start (3, 1)',step?'90° left':'Pivot (0, 0)',step?'Image (−1, 3)':'3 right, 1 up')
    }
    const a=[1,1], b=[-2,1], c=[-2,-1], d=[1,-2]
    if (step===1) body+=line(X(-4),Y(0),X(4),Y(0),purple,4)
    body+=vector(a,b,teal)+point(a,teal)
    if (step>0) body+=vector(b,c,purple)
    if (step===2) body+=turn(c,d)+point(d,orange)+point([0,0],ink)
    body+=point(b,step===0?orange:teal)
    if (step>0) body+=point(c,step===1?orange:purple)
    return card(['Slide','Reflect','Rotate'][step],['Start (1, 1)','Start (−2, 1)','Start (−2, −1)'][step],
      ['3 left','Across x-axis','90° left'][step],['Now (−2, 1)','Now (−2, −1)','Now (1, −2)'][step])
  }
  if (level===21 && lab===0) {
    if (step===0) return svg('The rink stall takes cash only. The gloves cost fifteen dollars.',
      text(250,32,'Ottawa rink · glove stall')+rect(70,52,360,130,pale,16)+
      text(250,92,'One pair of gloves',teal,22)+text(250,155,'$15',teal,48)+
      text(250,220,'Cash only · no cards accepted',orange))
    return svg('The twenty dollar bill covers fifteen dollars for gloves and five dollars in change.',
      text(250,31,step===1?'Pay with a $20 bill':'Check the change')+
      rect(50,53,400,50,lilac,10)+text(250,86,'$20 cash',purple,23)+
      rect(50,119,300,50,pale)+rect(350,119,100,50,sand)+
      text(200,150,'$15 gloves',teal,20)+text(400,150,'$5',orange,22)+
      text(400,193,'Change',orange,17)+text(216,220,step===1?'$20 − $15 = $5':'$15 + $5 = $20',ink,23))
  }
  if (level===21 && lab===1) {
    if (step===0) return svg('Earn ten dollars a week, spend two and save eight.',
      text(250,37,'Earn $10 each week')+rect(50,62,320,72,pale)+rect(370,62,80,72,sand)+
      text(210,105,'Save $8',teal,25)+text(410,94,'Spend',orange,17)+text(410,119,'$2',orange,19)+
      text(250,194,'$10 − $2 = $8 saved',teal,23))
    const weeks=step===1?4:5
    return svg(weeks+' weekly deposits of eight dollars for a forty dollar goal.',
      text(250,34,'Savings goal · $40')+
      repeat(5,i=>rect(32+88*i,62,82,68,i<weeks?pale:faint,10)+
        text(73+88*i,104,'$8',i<weeks?teal:'#647689',22)+
        text(73+88*i,154,i<weeks?'Week '+(i+1):'To go',i<weeks?ink:'#647689',16))+
      text(250,208,step===1?'$32 saved · $8 to go':'$40 saved · goal reached',teal,22))
  }
  if (level===22 && lab===2) {
    const ball=(x,y)=>dot(x,y,17,'#ffbf7e')+
      `<g transform="translate(${x},${y})" stroke="${orange}" stroke-width="1.8" fill="none"><circle r="17"/><path d="M0 -17V17M-17 0H17M-11 -13Q-1 0 -11 13M11 -13Q1 0 11 13"/></g>`
    const balls=(x,y)=>repeat(3,i=>ball(x+43*i,y))
    if (step===2) return svg('A donation is a gift of three balls. A trade exchanges three balls for three skipping ropes.',
      rect(14,19,472,90,pale,14)+text(107,50,'Donation',teal,19)+balls(64,80)+arrow(205,66,276,66,teal)+
      text(379,60,'Club keeps',teal)+text(379,85,'all 3 balls',teal)+
      rect(14,129,472,91,lilac,14)+text(107,160,'Trade',purple,19)+balls(64,190)+
      arrow(205,165,276,165,purple)+arrow(276,187,205,187,purple)+
      text(379,170,'3 skipping',purple)+text(379,194,'ropes',purple))
    const out=step===0
    return svg(out?'Maple lends the club three balls.':'On Friday the club returns all three balls to Maple.',
      text(250,33,out?'One loan · two roles':'Friday · return all 3 balls')+
      rect(12,56,153,99,pale,14)+rect(335,56,153,99,lilac,14)+
      text(88,96,'Maple',teal,21)+text(88,127,'Lender',teal,18)+
      text(411,96,'Club',purple,21)+text(411,127,'Borrower',purple,18)+
      balls(207,85)+arrow(out?187:313,133,out?313:187,133,out?teal:purple)+
      text(250,201,out?'Maple still owns the balls.':'All 3 balls are back with Maple.',ink,19))
  }
  return null
}
function extraSeven(level,lab,step){
 if(!(level===14&&lab===1&&[0,1,2].includes(step))&&!(level===21&&lab===0&&step===0))return null
 const ink='#143451',teal='#006e64',violet='#6642a4',pale='#d9e8ed'
 const svg=(desc,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 240" role="img" aria-label="${desc}" text-anchor="middle" font-weight="700">${body}</svg>`
 const row=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
 const text=(x,y,s,size=20,colour=ink)=>`<text x="${x}" y="${y}" fill="${colour}" font-size="${size}">${s}</text>`
 const box=(x,y,w,h,c,r=7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
 if(level===21){
  return svg('Kingston camp is six months away. A friend remembers paying $180 last year.',
   text(250,27,'Kingston camp in six months',23)+
   box(26,49,448,148,'#e5f4f0',18)+
   '<circle cx="79" cy="88" r="21" fill="#f6bc4b"/><path d="M46 162h148" stroke="#006e64" stroke-width="5" stroke-linecap="round"/>'+
   '<path d="M53 160l60-87 58 87z" fill="#e8a028"/><path d="M113 73l58 87h-34z" fill="#b65c14"/><path d="M81 160l26-45 14 45z" fill="#143451"/>'+
   text(325,97,'A friend remembers',19)+text(325,144,'$180',39,teal)+text(325,172,'last year',18)+
   text(250,225,"This year's fee is still unconfirmed.",19,violet))
 }
 if(step===0){
  // Two symbols per round, with the six winning pairs highlighted.
  const pairs=['SS','OS','OO','SO','SS','SO','SS','OO','OS','OS','SS','OO','SO','SS','OO','SO','SO','OS','OO','SS']
  const ticket=(x,y,star,colour)=>star
   ? `<path transform="translate(${x} ${y})" fill="${colour}" d="M0 -11l3.3 7 7.5.9-5.5 5.3 1.4 7.5L0 6.2l-6.7 3.5 1.4-7.5-5.5-5.3 7.5-.9Z"/>`
   : `<circle cx="${x}" cy="${y}" r="6" fill="${ink}"/>`
  return svg('Twenty sample rounds with replacement. Six pairs contain two stars.',
   text(250,25,'20 rounds with replacement',22)+
   row(20,i=>{
    const x=38+86*(i%5),y=40+40*Math.floor(i/5),pair=pairs[i],win=pair==='SS'
    return box(x,y,79,33,win?teal:pale)+row(2,j=>ticket(x+24+31*j,y+16,pair[j]==='S',win?'white':ink))
   })+text(250,226,'One pair per round. Two stars win.',19,teal))
 }
 if(step===1){
  return svg('Six of twenty rounds is equivalent to thirty out of a hundred. Each row has the same fraction shaded.',
   text(250,28,'6 out of 20',22,teal)+
   row(5,i=>row(20,j=>box(42+21*j,46+i*29,17,23,j<6?teal:pale,4)))+
   text(250,217,'(6 &#215; 5) / (20 &#215; 5) = 30 / 100 = 30%',21))
 }
 const strip=(y,n,c)=>row(20,j=>box(42+21*j,y,17,27,j<n?c:pale,4))
 return svg('Each tile represents five percent. Theoretical probability is twenty five percent and observed probability is thirty percent.',
  text(250,29,'Expected share of wins   25%',21,violet)+strip(43,5,violet)+
  text(250,107,'Observed share of wins   30%',21,teal)+strip(121,6,teal)+
  '<path d="M155 156v21h48" stroke="#143451" stroke-width="2.5" fill="none"/>'+
  text(302,183,'1 extra tile',19)+text(250,222,'A gap of 5 percentage points',21))
}
 return {mountVoice,stopVoice}
})()
