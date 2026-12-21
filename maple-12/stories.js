'use strict'
Object.assign(paths,{
 stories:'<path d="M3 4h4v16H3zm5 0h4v16H8zm6 2 4-1 4 14-4 1zM3 8h4m1 8h4m4-5 3-1"/>',
 listen:'<path d="M3 16v-4a9 9 0 0 1 18 0v4M3 13h4v8H5a2 2 0 0 1-2-2zm18 0h-4v8h2a2 2 0 0 0 2-2z"/>',
 external:'<path d="M14 3h7v7m0-7L11 13m0-9H4v16h16v-7"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>'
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
function cueActions(b,i,short=false){
 return `<div class="cueActions">${act(`listen:${b.id}:${i}`,icon('play',14)+L('听原句','Listen'),'listenCue',`aria-pressed="false"`)}
 ${act(`read:${b.id}:${i}`,icon('listen',16)+L('逐句听读','Read along'),'readCue')}${short?'':sourceLink(b)}</div>`
}
function quoteCard({book:b,index:i},short=false){
 return `<figure class="quoteCard ${short?'mini':''}" data-sub="${b.s}">
 ${cover(b)}<div class="quoteBody"><small>${imprint[b.s]} &nbsp;·&nbsp; ${timeAt(b.cues[i][0])}</small>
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
// A short excerpt uses the same time boundaries as the full, user-initiated narration.
let spoken=null
function stopReading(){
 if(!spoken)return
 const {audio,button,tick}=spoken
 spoken=null
 cancelAnimationFrame(tick)
 audio.pause()
 if(button){button.setAttribute('aria-pressed','false');button.innerHTML=icon('play',14)+L('听原句','Listen')}
}
function playRecording(b,i,button=null){
 const same=button&&spoken?.button===button
 stopReading()
 if(same)return
 const a=button?new Audio():$('#recording')
 const state=spoken={audio:a,button,tick:0}
 const stop=()=>{if(spoken===state)stopReading()}
 const fail=()=>{if(spoken!==state)return;stop();note(L('录音暂时无法播放，可先读文字或打开原作。','Audio unavailable. Read the text or open the original story.'))}
 if(button){
  button.setAttribute('aria-pressed','true')
  button.innerHTML=icon('pause',14)+L('暂停','Pause')
  const tick=()=>{
   if(spoken!==state)return
   if(a.currentTime>=b.cues[i][1])stop()
   else state.tick=requestAnimationFrame(tick)
  }
  a.onplaying=tick
  a.onended=stop
  a.ontimeupdate=()=>{if(a.currentTime>=b.cues[i][1])stop()}
  a.onerror=fail
  a.src=booksRoot+b.src
 }else{
  a.onerror=fail
  a.ontimeupdate=()=>{
   if(spoken!==state)return
   const line=b.cues.findIndex(([start,end])=>start<=a.currentTime&&a.currentTime<end)
   const el=modal.querySelector(`[data-line="${line}"]`)
   if(!el||el.hasAttribute('aria-current'))return
   modal.querySelector('[aria-current]')?.removeAttribute('aria-current')
   el.setAttribute('aria-current','true')
   if(!a.paused)el.scrollIntoView({block:'nearest'})
  }
 }
 if(i!=null)a.currentTime=b.cues[i][0]
 if(button||i!=null)a.play().catch(fail)
}
function reader(b,i){
 stopReading()
 modal.classList.add('reader')
 modal.dataset.sub=b.s
 modal.innerHTML=`<div class="readerHead"><div class="zoomTitle"><strong>${titleOf(b)}</strong>${circle('close','close',L('关闭','Close'))}</div>
 <div class="audioRow"><audio id="recording" controls preload="metadata" src="${booksRoot+b.src}"></audio>${sourceLink(b)}</div>
 <p>${L('点任意一句从这里开始播放。高亮处是本课引用。','Tap a line to play from there. The tinted passage is cited in this lesson.')}</p></div>
 <div class="transcript">${b.cues.map((cue,j)=>act(`line:${b.id}:${j}`,`<small>${timeAt(cue[0])}</small><span lang="en">${esc(cue[2])}${data.en?'':`<span lang="zh-Hans">${esc(cue[3])}</span>`}</span>`,i===j?'cited':'',`data-line="${j}"`)).join('')}</div>`
 modal.showModal()
 playRecording(b,null)
 modal.querySelector('.cited')?.scrollIntoView({block:'nearest'})
}
