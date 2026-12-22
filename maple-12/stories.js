'use strict'
Object.assign(paths,{
 stories:'<path d="M3 4h4v16H3zm5 0h4v16H8zm6 2 4-1 4 14-4 1zM3 8h4m1 8h4m4-5 3-1"/>',
 listen:'<path d="M3 16v-4a9 9 0 0 1 18 0v4M3 13h4v8H5a2 2 0 0 1-2-2zm18 0h-4v8h2a2 2 0 0 0 2-2z"/>',
 external:'<path d="M14 3h7v7m0-7L11 13m0-9H4v16h16v-7"/>',
 stopClip:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>'
})
const booksRoot='https://liangguo1353.github.io/'
const imprint={p:'Mindscene',b:'LifeScene',k:'Motion Lab'}
const editionsList=Object.values(anthology)
const paired=str=>str.split('|').map(x=>x.trim())
function q(prompt,choices,hint,why){
 return [paired(prompt),choices.map(paired),paired(hint),paired(why)]
}
function deepen(id,storyIds,cueNumbers,paragraphs,questions){
 const l=byId[id]
 l.refs=[].concat(storyIds).map((key,i)=>{
  const book=anthology[key],index=[].concat(cueNumbers)[i]
  ;(book.lessons??=[]).push(id)
  return {book,index}
 })
 l.analysis=paragraphs.map(paired)
 // Keep 0, 1 and 2 stable for students who started before the story edition.
 l.quiz.push(...questions)
}
const titleOf=b=>esc(b.cues[0][data.en?2:3])
const cueText=(b,i)=>esc(b.cues[i][data.en?2:3])
const cover=(b,extra='')=>`<span class="sceneArt ${extra}" aria-hidden="true" style="background-image:url(art/story-${b.name}.webp);background-size:300% ${100*b.rows}%;background-position:${b.col*50}% ${100*b.row/Math.max(1,b.rows-1)}%"></span>`
const timeAt=t=>Math.floor(t/60)+':'+number(Math.floor(t%60))
const storyUrl=b=>booksRoot+editions[b.s]+'#story/'+b.id
const sourceLink=b=>`<a href="${storyUrl(b)}" class="sourceLink" target="_blank" rel="noopener noreferrer">${L('读原作','Original story')}${icon('external',15)}</a>`
const studyRef=(l,b=l.refs[0].book)=>'story/'+l.id+'/'+b.id
const practiceKinds=()=>[L('基础巩固','Core'),L('故事应用','Story'),L('进阶推理','Reasoning')]
const runKey=(id,k)=>['','story-','deep-'][k]+id
const levelOf=id=>id.startsWith('story-')?1:id.startsWith('deep-')?2:0
const groupOf=id=>id?.replace(/^(story|deep)-/,'')
const tierCount=(l,j)=>l.quiz.slice(j*3,j*3+3).filter((_,i)=>data.stars.includes(l.id+'-'+(j*3+i))).length
const isStory=i=>i>=3&&i<6
function practiceLinks(l){
 return `<section class="practiceLinks" aria-label="${L('本课题库','Practice by level')}">${practiceKinds().map((kind,j)=>{
  const key=runKey(l.id,j),run=data.runs[key],n=tierCount(l,j)
  return act('practice:'+key,`<span>${icon(['pencil','stories','bulb'][j],20)}${kind}</span><small>${run&&run.i<run.keys.length?L('继续','Resume')+' · ':''}${star} ${n}/3</small>${icon('right',18)}`,n===3?'earned':'')
 }).join('')}</section>`
}
function paperLinks(s){
 return `<div class="paperLinks"><b>${icon('pencil',19)}${L('本岛题库','Question bank')} · ${bank(s).length}</b><div class="actions">
 ${[1,2].map(j=>act('mix:'+runKey(s,j),practiceKinds()[j]+' · '+L('10 题','10 Qs'),'soft')).join('')}
 ${navTo('stories/'+s,icon('stories',18)+L('故事集','Stories')+icon('right',15),'soft')}</div></div>`
}
function storyPrompt(l){
 const b=l.refs[0].book
 return navTo(studyRef(l),`${cover(b)}<span><small>${icon('stories',17)}${L('故事研读','Story study')} · ${imprint[b.s]}</small><b>${titleOf(b)}${l.refs.length>1?L(' 等两篇',' + 1 more'):''}</b></span><strong>${L('读故事，找证据','Read for evidence')}${icon('next',20)}</strong>`,'storyPrompt')
}
function shelf(s){
 const books=editionsList.filter(b=>s==='all'||b.s===s)
 return `<div class="wrap bookshelf">${tabs(s,'stories',true)}
 <div class="heading">${intro(L('故事集','Story library'),L(`${books.length} 篇故事 · 点选一篇，听原声、读线索、做情境题。`,`${books.length} illustrated stories. Listen, trace the evidence and test your thinking.`))}
 <label class="lookup">${icon('search',20)}<input type="search" id="lookup" autocomplete="off" aria-label="${L('搜索故事','Search stories')}" placeholder="${L('搜故事、人物或知识点','Search titles, characters or topics')}"></label></div>
 <div class="shelf">${books.map(b=>{
 const lessons=b.lessons.map(id=>byId[id]).sort((a,c)=>Number(c.s===b.s)-Number(a.s===b.s))
 return `<article data-sub="${b.s}" data-book="${b.id}" class="bookTile sheet">
 ${navTo(studyRef(lessons[0],b),`${cover(b)}<span class="imprint">${imprint[b.s]} <span>${icon('listen',15)}${timeAt(b.cues.at(-1)[1])}</span></span><h2>${titleOf(b)}</h2>`,'bookCover')}
 <div class="connections">${lessons.map(l=>navTo(studyRef(l,b),icon(l.s,19)+`<span>${T(l.title)}</span>`+icon('right',16),'',`data-sub="${l.s}"`)).join('')}</div></article>`
 }).join('')}</div><p id="noBooks" hidden>${L('没有找到这篇故事，试试另一个关键词。','No matches. Try another search.')}</p>${sources()}</div>`
}
document.addEventListener('input',e=>{
 if(e.target.id!=='lookup')return
 const query=e.target.value.trim().toLowerCase()
 let hits=0
 for(const card of document.querySelectorAll('[data-book]')){
  const b=anthology[card.dataset.book]
  const text=[imprint[b.s],...b.cues.flatMap(row=>row.slice(2)),...b.lessons.flatMap(id=>[...byId[id].title,...byId[id].key])].join(' ')
  card.hidden=!text.toLowerCase().includes(query)
  if(!card.hidden)hits++
 }
 $('#noBooks').hidden=hits>0
})
const lineLabel=(b,i)=>i?L(`第 ${i} 句 / ${b.cues.length-1}`,`Line ${i} / ${b.cues.length-1}`):L('标题','Title')
function cueActions(b,i,short=false){
 const prev=L('听上一句','Previous line'),next=L('听下一句','Next line')
 return `<div class="cueActions" data-audio-book="${b.id}" data-quote="${i}" data-pos="${i}">
 <span class="listenGroup">
 ${act('prevLine',icon('left',17),'prevLine',`title="${prev}" aria-label="${prev}" ${i===0?'disabled':''}`)}
 ${act(`listen:${b.id}:${i}`,icon('play',14)+L('听原句','Listen'),'listenCue',`aria-pressed="false"`)}
 ${act('nextLine',icon('right',17),'nextLine',`title="${next}" aria-label="${next}" ${i===b.cues.length-1?'disabled':''}`)}
 </span>
 ${act(`read:${b.id}:${i}`,icon('listen',16)+L('逐句听读','Read along'),'readCue','aria-haspopup="dialog"')}${short?'':sourceLink(b)}
 <div class="clipTools" hidden>
 <label class="linePicker"><span></span><select class="lineSelect" aria-label="${L('选择一句播放','Choose a line to play')}"></select></label>
 ${act('resetLine',icon('repeat',15)+L('回到引文','Back to quote'),'resetLine','hidden')}
 <span class="audioStatus" role="status"></span></div></div>`
}
function quoteCard({book:b,index:i},short=false){
 return `<figure class="quoteCard ${short?'mini':''}" data-sub="${b.s}">
 ${cover(b)}<div class="quoteBody"><small>${imprint[b.s]} &nbsp;·&nbsp; <span class="quoteTime">${timeAt(b.cues[i][0])}</span></small>
 <h2>${titleOf(b)}</h2>${i>1&&!short?`<p class="leadIn">${cueText(b,1)}${i>2?' …':''}</p>`:''}<blockquote cite="${storyUrl(b)}">${cueText(b,i)}</blockquote>
 ${cueActions(b,i,short)}</div></figure>`
}
function resumeLink(l){
 const key=history.state?.fromQuiz,run=data.runs[key]
 if(!run||!run.keys[run.i]?.startsWith(l.id+'-'))return ''
 return navTo('quiz/'+key,icon('left',18)+L('返回正在做的题','Back to question')+' · '+(run.i+1)+' / '+run.keys.length,'resumeQuestion')
}
function storyStudy(l,focus){
 const {s,id}=l
 data.last=id;data.recent=s;omit(data.history,id);data.history.unshift(id);save()
 const refs=[...l.refs].sort((a,b)=>Number(b.book.id===focus)-Number(a.book.id===focus))
 const compare=writing[s].findIndex(w=>w.refs?.some(([key])=>refs.some(r=>r.book.id===key)))
 return `<div class="wrap storyStudy"><div class="bread">${navTo('lesson/'+id,icon('left',18)+L('本课图解','Lesson diagram'),'return')}<span class="crumb">${unitCode(l)} · ${unitName(l)}</span>${navTo('stories/'+refs[0].book.s,icon('stories',19)+L('故事集','Stories'),'outline')}</div>
 ${resumeLink(l)}<div class="storySpread">
 <div class="sources">${refs.map(ref=>quoteCard(ref)).join('')}</div>
 <article class="sheet reasoning"><small class="over">${L('故事研读','Story study')} · ${label(s)} ${number(l.n)}</small><h1>${T(l.title)}</h1>
 ${l.analysis.map((pair,j)=>`<section><h2><span>${j+1}</span>${[L('故事线索','Evidence in the story'),L('推理过程','How it works'),L('换个条件','What if?')][j]}</h2><p>${T(pair)}</p></section>`).join('')}
 <div class="actions">${act('practice:story-'+id,L('做故事题','Story questions')+icon('next',18),'primary')}
 ${compare>=0?navTo('write/'+s+'/'+compare,icon('pencil',18)+L('跨篇比较','Compare stories'),'soft'):navTo('lesson/'+id,icon('book',17)+L('回看图解','See diagram'),'soft')}</div></article></div>
 ${practiceLinks(l)}
 <div class="studyTools">${navTo('course/'+s,icon('list',17)+label(s),'outline')}${next(l)?goLesson(next(l),L('下一课','Next lesson')+' · '+T(next(l).title),'nextLesson'):navTo('write/'+s,L('材料分析','Written response')+icon('right',17),'nextLesson')}</div></div>`
}
function clipLine(bar,index){
 const b=anthology[bar.dataset.audioBook],i=Number(index),original=+bar.dataset.quote
 if(!b?.cues[i])return
 const card=bar.closest('.quoteCard'),select=bar.querySelector('.lineSelect')
 if(!select.options.length){
  select.innerHTML=b.cues.map((cue,j)=>`<option value="${j}">${timeAt(cue[0])} · ${esc(cue[data.en?2:3].slice(0,68))}</option>`).join('')
 }
 bar.dataset.pos=i
 select.value=String(i)
 card.querySelector('blockquote').textContent=b.cues[i][data.en?2:3]
 card.querySelector('.quoteTime').textContent=timeAt(b.cues[i][0])
 const lead=card.querySelector('.leadIn')
 if(lead)lead.hidden=i!==original
 bar.querySelector('.clipTools').hidden=false
 bar.querySelector('.linePicker span').textContent=lineLabel(b,i)
 bar.querySelector('.resetLine').hidden=i===original
 bar.querySelector('.prevLine').disabled=i===0
 bar.querySelector('.nextLine').disabled=i===b.cues.length-1
 const button=bar.querySelector('.listenCue')
 if(spoken?.button!==button)preparePlayer(b,button)
 spoken.jump(i)
}
document.addEventListener('change',e=>{
 if(e.target.matches('.lineSelect'))clipLine(e.target.closest('.cueActions'),e.target.value)
})
function listenAction(button,op){
 const bar=button.closest('.cueActions'),i=+bar.dataset.pos
 if(op==='listen'&&spoken?.button===button&&button.getAttribute('aria-pressed')==='true'){
  spoken.stopClip()
  return
 }
 clipLine(bar,op==='prevLine'?i-1:op==='nextLine'?i+1:op==='resetLine'?+bar.dataset.quote:i)
}
// One player per active story. Keep the latest requested line through metadata loading.
let spoken=null
function stopReading(){
 const old=spoken
 spoken=null
 old?.dispose()
}
function preparePlayer(b,button=null){
 stopReading()
 const audio=button?new Audio():$('#recording')
 const status=button?button.closest('.cueActions').querySelector('.audioStatus'):modal.querySelector('.audioStatus')
 const session=spoken={button,audio,jump,stopClip,dispose}
 let pending=null,limit=null,request=0,tick=0,attempts=0
 const live=()=>spoken===session
 function textStatus(message){if(status&&status.textContent!==message)status.textContent=message}
 function setButton(running){
  if(!button)return
  button.setAttribute('aria-pressed',String(running))
  button.innerHTML=running?icon('stopClip',14)+L('停止','Stop'):icon('repeat',14)+L('重听','Replay')
 }
 function stopClip(){
  ++request
  pending=null
  limit=null
  cancelAnimationFrame(tick)
  audio.pause()
  setButton(false)
  textStatus('')
 }
 function dispose(){
  audio.onplaying=audio.onpause=audio.onended=audio.onwaiting=audio.onerror=null
  audio.onloadedmetadata=audio.oncanplay=audio.ontimeupdate=audio.onseeked=null
  stopClip()
 }
 function fail(){
  if(!live())return
  stopClip()
  textStatus(L('播放失败，请重试或打开原作。','Audio unavailable. Try again or open the original.'))
 }
 function mark(i,follow){
  if(button||i<0)return
  const line=modal.querySelector(`[data-line="${i}"]`)
  if(!line||line.hasAttribute('aria-current'))return
  modal.querySelector('[aria-current]')?.removeAttribute('aria-current')
  line.setAttribute('aria-current','true')
  if(follow)line.scrollIntoView({block:'nearest'})
 }
 function applySeek(){
  if(!live()||pending===null||audio.readyState<1)return
  const target=b.cues[pending][0]
  try{
   audio.currentTime=target
   attempts++
   if(Math.abs(audio.currentTime-target)<.12)pending=null
  }catch{attempts++}
  if(pending!==null&&attempts>=4)fail()
 }
 function update(){
  if(!live()||pending!==null||audio.seeking)return
  if(button){
   if(limit!==null&&audio.currentTime>=limit)stopClip()
   return
  }
  const t=audio.currentTime
  const i=b.cues.findIndex(([start,end])=>t>=start&&t<end)
  if(i<0)return
  mark(i,!audio.paused)
  textStatus((audio.paused?L('暂停','Paused'):L('播放中','Playing'))+' · '+lineLabel(b,i))
 }
 function watch(){
  if(!live()||limit===null)return
  update()
  if(limit!==null)tick=requestAnimationFrame(watch)
 }
 function jump(i){
  if(!live()||!b.cues[i])return
  const token=++request
  cancelAnimationFrame(tick)
  limit=button?b.cues[i][1]:null
  pending=i
  attempts=0
  setButton(true)
  mark(i,false)
  textStatus(L('加载中…','Loading…'))
  if(audio.error)audio.load()
  applySeek()
  // Call play during the tap so tablet browsers keep the user gesture.
  try{audio.play()?.catch(err=>{if(token===request&&err.name!=='AbortError')fail()})}catch{fail()}
  if(button&&limit!==null)tick=requestAnimationFrame(watch)
 }
 audio.onloadedmetadata=applySeek
 audio.oncanplay=applySeek
 audio.onplaying=()=>{
  applySeek()
  if(button&&pending===null)textStatus('')
  update()
 }
 audio.ontimeupdate=audio.onseeked=update
 audio.onwaiting=()=>{if(!audio.paused)textStatus(L('加载中…','Loading…'))}
 audio.onpause=()=>{if(!button&&!audio.ended)update()}
 audio.onended=()=>{
  if(button)stopClip()
  else textStatus(L('播放完毕','Finished'))
 }
 audio.onerror=fail
 if(button)audio.src=booksRoot+b.src
}
function reader(b,i,focus=i){
 stopReading()
 modal.classList.add('reader')
 modal.dataset.sub=b.s
 modal.innerHTML=`<div class="readerHead"><div class="zoomTitle"><strong>${titleOf(b)}</strong>${circle('close','close',L('关闭','Close'))}</div>
 <div class="audioRow"><audio id="recording" controls preload="metadata" src="${booksRoot+b.src}"></audio>${sourceLink(b)}</div>
 <div class="readerHint"><p>${L('点任意一句，从这里连续播放。','Tap any line to play from there to the end.')}</p><span class="audioStatus" role="status"></span></div></div>
 <div class="transcript">${b.cues.map((cue,j)=>act(`line:${b.id}:${j}`,`<small>${icon('play',12)}${timeAt(cue[0])}</small><span lang="en">${esc(cue[2])}${data.en?'':`<span lang="zh-Hans">${esc(cue[3])}</span>`}${i===j?`<em class="quoteTag">${L('本课引文','Lesson quote')}</em>`:''}</span>`,i===j?'cited':'',`data-line="${j}"`)).join('')}</div>`
 modal.showModal()
 preparePlayer(b)
 modal.querySelector(`[data-line="${focus}"]`)?.scrollIntoView({block:'nearest'})
}
