'use strict'
const $=s=>document.querySelector(s),view=$('#view')
const STORE='maple.senior.1'
const data={en:true,languageChosen:false,sound:true,last:'p1',recent:'p',step:{},stars:[],saved:[],wrong:[],mastered:[],runs:{},notes:{},cards:{},record:{},history:[]}
let persist=true,ac,timer,modal=$('#zoom')
try{Object.assign(data,JSON.parse(academyStorage.getItem(STORE)))}catch{persist=false}
// Older saves included the Chinese default even if the student never chose a language.
if(!data.languageChosen)data.en=true
const L=(a,b)=>data.en?b:a,T=pair=>esc(pair[data.en?1:0]),number=x=>String(x).padStart(2,'0')
const label=s=>T(subjects[s].name)
const courses=s=>Object.values(byId).filter(v=>!s||v.s===s).sort((a,b)=>a.n-b.n)
const units=s=>Object.keys(subjects[s].units)
const unitName=l=>T(subjects[l.s].units[l.unit])
const unitCode=l=>l.unit==='Methods'?L('研究方法','Methods'):l.s==='p'?'Unit '+l.unit.slice(1):subjects[l.s].tag+' · '+l.unit
const tag=s=>s==='p'&&data.en?'College Board':subjects[s].tag
const pic=(s,u,more='')=>`<div aria-hidden="true" class="unitPic ${more}" style="--poster:url(art/${s}.webp);--col:${u%2};--row:${Math.floor(u/2)}"></div>`
const count=l=>l.quiz.filter((_,i)=>data.stars.includes(l.id+'-'+i)).length
const done=l=>tierCount(l,0)===3
const total=s=>courses(s).filter(done).length
const progress=(n,of)=>`<span class="bar"><i style="width:${100*n/of}%"></i></span>`
const next=l=>byId[l.s+(l.n+1)]
const last=()=>byId[data.last]||byId.p1
const recommended=s=>{const l=last();return l.s===s&&(!done(l)||!next(l))?l:courses(s).find(x=>!done(x))||courses(s)[0]}
const more=(list,item)=>{if(!list.includes(item))list.push(item)}
const omit=(list,item)=>{const i=list.indexOf(item);if(i>=0)list.splice(i,1)}
const shuffle=xs=>{const a=[...xs];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const save=()=>{try{academyStorage.setItem(STORE,JSON.stringify(data));persist=true}catch{persist=false}}
const navTo=(hash,inner,cls='',extra='')=>`<a href="#${hash}" class="${cls}" ${extra}>${inner}</a>`
const act=(op,t,cls='',extra='')=>`<button type="button" data-act="${op}" class="${cls}" ${extra}>${t}</button>`
const circle=(op,i,text)=>act(op,icon(i),'round',`title="${text}" aria-label="${text}"`)
const intro=(t,sub)=>`<div class="intro"><h1>${t}</h1><p>${sub}</p></div>`
const goLesson=(l,copy=L('继续学习','Continue'),cls='primary')=>navTo('lesson/'+l.id,icon('play',18)+copy,cls)
const note=t=>{const n=$('#notice');n.textContent=t;n.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>n.classList.remove('show'),2000)}
function audio(ok=false){
 if(!data.sound)return
 try{
 ac??=new (window.AudioContext||window.webkitAudioContext)()
 if(ac.state==='suspended')ac.resume()
 ;(ok?[523,659,784]:[630]).forEach((f,i)=>{
  const start=ac.currentTime+i*.085,osc=ac.createOscillator(),g=ac.createGain()
  osc.frequency.value=f;osc.connect(g);g.connect(ac.destination)
  g.gain.setValueAtTime(.001,start);g.gain.exponentialRampToValueAtTime(.048,start+.012);g.gain.exponentialRampToValueAtTime(.001,start+(ok?.28:.09));osc.start(start);osc.stop(start+.3)
 })
 }catch{}
}
function header(page){
 const active=page==='story'?'stories':['lesson','quiz','write'].includes(page)?'course':page
 const tabs=[['map','map',L('学科地图','Map')],['course','book',L('课程目录','Courses')],['stories','stories',L('故事集','Stories')],['cards','cards',L('记忆卡','Flashcards')],['review','review',L('复习本','Review')]]
 $('#header').innerHTML=`<div class="navBar">
 ${navTo('map',logo+`<b>${L('枫叶研习岛','Maple Academy')}</b><em>${L('12 年级','Grade 12')}</em>`,'brand',`aria-label="${L('返回学科地图','Go to map')}"`)}
 <nav>${tabs.map(([key,i,copy])=>navTo(key+(key==='course'?'/'+data.recent:''),icon(i)+`<span>${copy}</span>`,'',active===key?'aria-current="page"':'')).join('')}</nav>
 <div class="utils">${navTo('review/progress',star+data.stars.length,'points',`aria-label="${L('学习进度','Progress')} ${data.stars.length}"`)}
 ${circle('sound',data.sound?'sound':'mute',data.sound?L('关闭音效','Mute'):L('开启音效','Enable sound'))}
 ${act('lang',icon('globe',19)+L('English','中文'),'lang')}</div></div>`
}
function home(){
 const l=last(),r=done(l)&&next(l)?next(l):l
 const fresh=!data.history.length
 return `<section class="lake"><h1 class="sr">${L('选择一座学科岛','Choose a subject island')}</h1>
 <div class="scenery"></div>
 <div class="pins">${ids.map((s,i)=>{
  const n=total(s)
  return navTo('course/'+s,`<span class="pinFace"><span class="glyph">${icon(s,29)}</span><span class="pinText"><b>${label(s)}</b><small>${tag(s)} · ${n}/18</small></span><span class="circleArrow">${icon('right',18)}</span></span>`,`marker ${s}`,`data-sub="${s}" aria-label="${label(s)}, ${n}/18"`)
 }).join('')}</div>
 <div class="dock"><img src="art/maple.webp" alt="${L('向导小枫','Maple the guide')}">
 <div class="dockPaper"><div class="pointer"></div>
 <div class="dockCopy"><small>${icon('flag',16)}${fresh?L('第一站','First stop'):L('下一站','Up next')} · ${label(r.s)}</small><b>${T(r.title)}</b></div>
 ${goLesson(r,fresh?L('开始探索','Start exploring'):L('继续学习','Continue'))}
 <div class="routeStats">${navTo('review/progress',`<span>${L('已完成','Completed')}</span> <strong>${total()} / 54</strong>${progress(total(),54)}`)}</div>
 </div></div></section>`
}
function tabs(s,section,all=false){
 return `<div class="tabs">${(all?['all']:[]).concat(ids).map(id=>navTo(section+'/'+id,(id==='all'?icon('list',18)+L('全部','All'):icon(id,20)+label(id)),id===s?'selected':'',`data-sub="${id}"`)).join('')}</div>`
}
function sources(){
 return `<footer>${navTo('about',icon('info',17)+L('课程依据与使用说明','Sources and study guide'))}<span>${persist?L('自动保存状态见顶部','See save status above'):L('无法访问存储，仅本次保留','Storage unavailable for this session')}</span></footer>`
}
function course(s,query=''){
 const rec=recommended(s)
 return `<div class="wrap">${tabs(s,'course')}<div class="heading">${intro(label(s),`${tag(s)} · ${L('6 个单元 · 18 节课','6 units · 18 lessons')} · ${L('已完成','Completed')} ${total(s)}/18`)}
 <div class="actions">${navTo('write/'+s,icon('pencil',18)+(s==='p'?'AAQ / EBQ':L('材料题','Written response')),'outline')}${act('mix:'+s,icon('cup',19)+L('综合挑战','Challenge'),'outline')}${goLesson(rec,data.history.some(x=>x.startsWith(s))?L('继续学习','Continue'):L('开始学习','Start'))}</div></div>
 ${paperLinks(s)}<div class="units">${units(s).map((u,i)=>{
 const list=courses(s).filter(l=>l.unit===u)
 return `<article class="unitTile"><div class="poster">${pic(s,i)}<span>${unitCode(list[0])}</span></div>
 <h2>${T(subjects[s].units[u])}</h2><div>${list.map(l=>lessonRow(l)).join('')}</div></article>`
 }).join('')}</div>${sources()}</div>`
}
function lessonRow(l,stat=''){
 return navTo('lesson/'+l.id,`<span class="seq ${done(l)?'full':''}">${done(l)?icon('check',16):number(l.n)}</span><b>${T(l.title)}</b><small>${stat||(count(l)?star+count(l):'')}</small>${icon('right',17)}`,'lessonRow')
}
function neighbours(l){
 const a=byId[l.s+(l.n-1)],b=next(l)
 return `<div class="jump">
 ${a?navTo('lesson/'+a.id,icon('left',16)+L('上一课','Previous'),'soft'):navTo('course/'+l.s,icon('list',17)+L('目录','Course'),'soft')}
 ${b?navTo('lesson/'+b.id,L('下一课','Next lesson')+icon('right',16),'soft'):act('mix:'+l.s,L('综合挑战','Challenge')+icon('cup',16),'soft')}</div>`
}
function bread(s,where,other=''){
 return `<div class="bread">${navTo('course/'+s,icon('left',18)+label(s),'return')}<span class="crumb">${esc(where)}</span>${other}</div>`
}
function study(l){
 const {s,id,unit}=l,i=data.step[id]||0,step=l.frames[i],fav=data.saved.includes(id)
 data.last=id;data.recent=s;omit(data.history,id);data.history.unshift(id);save()
 return `<div class="wrap lesson">
 ${bread(s,unitName(l),neighbours(l))}
 ${resumeLink(l)}<article class="lessonSheet">
 <div class="lessonLead"><div><small class="over">${unitCode(l)} &nbsp; / &nbsp; ${L('第 '+l.n+' 课','Lesson '+l.n)}</small>
 <h1>${T(l.title)} ${data.en?'':`<small>${esc(l.title[1])}</small>`}</h1>
 <p>${T(l.hook)}</p></div>${act('mark:'+id,icon(fav?'saved':'bookmark',20)+`<span>${fav?L('已收藏','Saved'):L('收藏','Save')}</span>`,'soft bookMark',`aria-pressed="${fav}"`)}</div>
 <div class="lab">
 <div class="diagram"><figure><div class="drawing">${l.art(i,data.en)}</div><figcaption>${L('图解','Figure')} ${i+1} / 3 · ${T(step[0])}</figcaption></figure>${circle('zoom:'+id,'expand',L('放大图解','Enlarge figure'))}</div>
 <div class="narrative">
 <div class="frames">${l.frames.map(([name],j)=>act('step:'+id+':'+j,`<b>${j+1}</b>${T(name)}`,i===j?'chosen':'',`aria-pressed="${i===j}"`)).join('')}</div>
 <p class="explain">${T(step[1])}</p>
 <div class="key"><b>${icon('bulb',19)}${L('一句话记住','Key idea')}</b><p>${T(l.key)}</p></div>
 <div class="actions">
 ${i>0?act('step:'+id+':'+(i-1),icon('left',16)+L('上一步','Back'),'soft'):''}
 ${i!==2?act('step:'+id+':'+(i+1),L('下一步','Next step')+icon('next',18),'primary'):act('practice:'+id,L('随堂练习','Practise')+icon('next',18),'primary')}</div></div></div></article>
 ${storyPrompt(l)}${practiceLinks(l)}
 <div class="studyTools">${navTo('cards/'+id,icon('cards')+L('本课记忆卡','Lesson flashcards')+' · 3','outline')}
 ${next(l)?navTo('lesson/'+next(l).id,`<span>${L('下一课','Next')} · ${T(next(l).title)}</span>`+icon('right',17),'nextLesson'):navTo('write/'+s,L('材料分析','Written response')+icon('right',17),'nextLesson')}</div></div>`
}


const unpack=key=>{const [id,num]=key.split('-');return [byId[id],+num]}
const bank=s=>courses(s).flatMap(l=>l.quiz.map((_,i)=>`${l.id}-${i}`))
function pickQuestions(runId){
 if(runId==='errors')return shuffle(data.wrong)
 const group=groupOf(runId),j=levelOf(runId)
 if(byId[group])return [0,1,2].map(n=>group+'-'+(n+3*j))
 // Use different lessons within a paper. Prioritize unseen items, then missed items.
 const levels=j?Array(10).fill(j):shuffle([0,1,2,0,1,2,0,1,2,1])
 const used=new Set(),pool=shuffle(bank(group))
 const rank=k=>data.wrong.includes(k)?1:data.stars.includes(k)?2:0
 return levels.map(tier=>{
  const item=pool.filter(k=>!used.has(unpack(k)[0].id)&&Math.floor(unpack(k)[1]/3)===tier).sort((a,b)=>rank(a)-rank(b))[0]
  used.add(unpack(item)[0].id)
  return item
 })
}
function begin(runId){
 const questions=pickQuestions(runId)
 if(!questions.length)return
 data.runs[runId]={keys:questions,order:questions.map(()=>shuffle([0,1,2,3])),i:0,missed:[],picked:[],solved:false}
 save();go('quiz/'+runId)
}
function runTitle(id){
 const l=byId[groupOf(id)],kind=practiceKinds()[levelOf(id)]
 if(l)return kind+' · '+T(l.title)
 return id==='errors'?L('错题重练','Retry mistakes'):levelOf(id)?kind+' · 10':L('综合挑战','Mixed challenge')
}
function quiz(id){
 const run=data.runs[id]
 if(!run)return `<div class="wrap">${intro(L('准备好了吗？','Ready to practise?'),runTitle(id))}${act((byId[groupOf(id)]?'practice:':'mix:')+id,L('开始练习','Start practice'),'primary')}</div>`
 const {keys,i,solved,picked,order,missed}=run
 const size=keys.length,base=byId[groupOf(id)],correct=size-missed.length
 const [l,q]=unpack(keys[Math.min(i,size-1)])
 const here=id==='errors'?`<div class="bread">${navTo('review',icon('left',19)+runTitle(id),'return')}</div>`:bread(l.s,runTitle(id),navTo('lesson/'+l.id,icon('book',18)+L('看图解','Open lesson'),'soft'))
 if(i>=size){
 const advance=base&&next(base)
 const list=[...new Set(missed.map(k=>unpack(k)[0]))]
 return `<div class="wrap compact">${here}<section class="results sheet">
 <img src="art/maple.webp" alt=""><div class="over">${runTitle(id)}</div>
 <h1>${L('本轮完成！','Round complete!')}</h1>
 <div class="resultsStats">${star}<b>${correct} / ${size}</b>${L('首次答对','correct on first try')}</div>
 <p>${missed.length?L('以下知识点值得回看。下次一遍答对，题目就会移出错题本。','Revisit these ideas. Get a question right on the first try next time to clear it from Review.'):L('全部一次答对！试着用自己的话解释其中一个概念。','All correct on the first try! Explain a concept in your own words.')}</p>
 ${list.map(x=>lessonRow(x)).join('')}
 ${base?practiceLinks(base):''}
 ${base&&levelOf(id)!==2?navTo(studyRef(base),icon('stories',20)+L('故事研读','Story study'),'return'):''}
 <div class="actions">${id==='errors'?navTo('review',L('返回复习本','Back to review'),'outline'):act('restart:'+id,icon('repeat',17)+L('再来一轮','Try again'),'outline')}
 ${advance?goLesson(advance,L('下一课','Next lesson')):navTo('course/'+l.s,L('课程目录','Courses')+icon('next',17),'primary')}</div></section></div>`
 }
 const [prompt,options,hint,why]=l.quiz[q],start=!!picked.length
 return `<div class="wrap compact">${here}<section class="sheet quiz">
 <div class="qHead"><b>${L('第','Q ')} ${i+1} / ${size} ${L('题','')}</b>${progress(i+Number(solved),size)}<span>${star}${i+Number(solved)}</span></div>
 ${isStory(q)?l.refs.map(ref=>quoteCard(ref,true)).join(''):''}
 <p class="over">${practiceKinds()[Math.floor(q/3)]} · ${unitCode(l)} · ${T(l.title)}</p><h1>${T(prompt)}</h1>
 <div class="options">${order[i].map((choice,j)=>{
  const selected=picked.includes(choice)
  return act('choose:'+id+':'+choice,`<small>${'ABCD'[j]}</small><span>${T(options[choice])}</span>${selected?icon(choice===0?'check':'close',20):''}`,selected?(choice===0?'correct':'miss'):'',selected||solved?'disabled':'')
 }).join('')}</div>
 ${solved||start||run.help?`<div class="key ${solved?'success':''}" role="status"><b>${icon(solved?'check':'bulb',19)}${solved?L('答对了','Correct'):start?L('换个角度再试','Try another angle'):L('提示','Hint')}</b><p>${T(solved?why:hint)}</p></div>`:''}
 <div class="actions">${isStory(q)?navTo(studyRef(l),icon('stories',18)+L('研读故事','Story study'),'return toStory'):''}${solved?act('advance:'+id,(i+1===size?L('查看小结','See results'):L('下一题','Next question'))+icon('next',19),'primary'):
 !start&&!run.help?act('help:'+id,icon('bulb',19)+L('看提示','Show hint'),'soft'):navTo('lesson/'+l.id,icon('book',19)+L('回看知识点','Review lesson'),'soft')}</div></section></div>`
}
function choose(id,answer){
 const r=data.runs[id]
 if(!r||r.solved||r.picked.includes(answer)||!r.keys[r.i])return
 const key=r.keys[r.i]
 r.picked.push(answer)
 if(answer===0){
  r.solved=true
  more(data.stars,key)
  if(!r.missed.includes(key))omit(data.wrong,key)
  const [l]=unpack(key)
  if(byId[groupOf(id)])data.last=l.id
  audio(true)
 }else{more(r.missed,key);more(data.wrong,key)}
 save();render(false)
 if(r.solved||r.picked.length===1)$('#view .key')?.scrollIntoView({block:'nearest'})
}
function cardKeys(s){
 return (byId[s]?[byId[s]]:courses(s==='all'?null:s)).flatMap(l=>l.cards.map((_,i)=>l.id+'-'+i))
}
function deck(group){
 const all=cardKeys(group),only=byId[group],pack=data.cards[group]??={i:0,all,side:false}
 const left=all.filter(x=>!data.mastered.includes(x))
 if(pack.pending){
  const ref=pack.all[pack.i]
  const order=pack.all.filter(k=>left.includes(k))
  pack.all=left.length?[...order,...left.filter(k=>!order.includes(k))]:all
  pack.pending=left.length>0
  if(!pack.all.includes(ref))pack.side=false
  pack.i=pack.all.includes(ref)?pack.all.indexOf(ref):Math.min(pack.i,pack.all.length-1)
 }
 const n=pack.all.length,ref=pack.all[pack.i],[l,k]=unpack(ref),[zh,en,dz,de]=l.cards[k],learned=data.mastered.includes(ref)
 const title=only?T(only.title):L('记忆卡','Flashcards')
 return `<div class="wrap compact">
 ${only?`<div class="bread">${navTo('lesson/'+l.id,icon('left',18)+L('返回本课','Back to lesson'),'return')}</div>`:tabs(group,'cards',true)}
 <div class="heading">${intro(title,L(`已掌握 ${all.length-left.length} / ${all.length} 个术语`,`Mastered ${all.length-left.length} of ${all.length} terms`))}
 <div class="actions">${act('shuffle:'+group,icon('shuffle',18)+L('随机','Shuffle'),'outline')}${act('pending:'+group,pack.pending?L('显示全部','Show all'):L('只看未掌握','Unlearned'),'outline',!left.length&&!pack.pending?'disabled':'')}</div></div>
 <article class="sheet deck" data-sub="${l.s}">
 <div class="cardTop">${navTo('lesson/'+l.id,icon('book',18)+T(l.title),'return')}<b>${pack.i+1} / ${n}</b></div>
 ${act('flip:'+group,`${pic(l.s,units(l.s).indexOf(l.unit))}<span class="cardFace">${pack.side?`<strong>${esc(en)}</strong><span>${esc(L(dz,de))}</span>`:`<b>${esc(en)}</b>${data.en?'':`<span>${esc(zh)}</span>`}`}<small>${icon('repeat',17)}${pack.side?L('返回词面','Show term'):L('点击翻面看解释','Tap to reveal')}</small></span>`,'flip '+(pack.side?'back':''))}
 <div class="deckBtns">${act('move:'+group+':-1',icon('left',17)+L('上一张','Previous'),'soft')}${act('master:'+group,icon(learned?'check':'plus',18)+(learned?L('已掌握','Mastered'):L('我掌握了','Got it')),learned?'soft':'primary',`aria-pressed="${learned}"`)}${act('move:'+group+':1',L('下一张','Next')+icon('right',17),'soft')}</div>
 </article>${sources()}</div>`
}
function review(part){
 const wrong=data.wrong.slice().reverse(),list=part==='saved'?data.saved.slice().reverse():data.history
 return `<div class="wrap compact"><div class="heading">${intro(L('复习本','Review'),L('重练不会扣星。','Retries never cost stars.'))}</div>
 <div class="tabs">${[['wrong',L('错题','Mistakes')+' '+wrong.length],['saved',L('收藏','Saved')+' '+data.saved.length],['progress',L('学习进度','Progress')]].map(([key,t])=>navTo('review/'+key,t,key===part?'selected':'')).join('')}</div>
 ${part==='wrong'?wrong.length?`<div class="heading"><p>${L('下次首次答对后自动移出。','A first-try correct answer clears the question.')}</p>${act('retry',L('重练错题','Practise mistakes')+icon('next',18),'primary')}</div>
 ${wrong.map(ref=>{const [l,i]=unpack(ref);return `<article class="mistake sheet" data-sub="${l.s}"><small class="over">${label(l.s)} · ${T(l.title)} · ${practiceKinds()[Math.floor(i/3)]}</small><h3>${T(l.quiz[i][0])}</h3><div class="actions">${goLesson(l,L('回看图解','See diagram'),'soft')}${isStory(i)?navTo(studyRef(l),icon('stories',18)+titleOf(l.refs[0].book),'soft'):''}${act('single:'+ref,L('重做此题','Retry')+icon('right',16),'outline')}</div></article>`}).join('')}`:empty(L('还没有待复习的错题','No mistakes to revisit'),L('答错的题会收在这里，下次可直接重练。','Questions you miss will appear here so you can retry them.')):
 `${part==='progress'?`<div class="stats">${ids.map(s=>navTo('course/'+s,`<b>${icon(s,21)} ${label(s)}</b><strong>${total(s)} / 18</strong>${progress(total(s),18)}<small>${star} ${data.stars.filter(x=>x.startsWith(s)).length} / ${bank(s).length}</small>`,'sheet',`data-sub="${s}"`)).join('')}</div><h2>${L('最近学习','Recently studied')}</h2>`:''}
 ${list.length?`<div class="sheet history">${list.map(id=>lessonRow(byId[id],label(byId[id].s))).join('')}</div>`:empty(part==='saved'?L('收藏喜欢的课','Save a lesson'):L('还没开始学习','Your first lesson awaits'),L('点课程右上角的书签，就能快速回到那节课。','Use the bookmark in a lesson to find it here.') )}`}
 ${sources()}</div>`
}
function empty(t,d){
 return `<article class="sheet empty"><img src="art/maple.webp" alt=""><h2>${t}</h2><p>${d}</p>${navTo('course/'+data.recent,L('去选课','Choose a lesson')+icon('next',18),'primary')}</article>`
}


function writePage(s,n=0){
 const cases=writing[s],w=cases[n]
 return `<div class="wrap compact">${bread(s,L('材料分析','Written practice'))}${cases.length>1?`<div class="tabs paperTabs">${cases.map((v,i)=>navTo('write/'+s+'/'+i,T(v.title),n===i?'selected':'')).join('')}</div>`:''}
 <article class="sheet reading"><div class="over">${L('原创练习 · 模拟资料','Original practice · Simulated data')}</div><h1>${T(w.title)}</h1><p>${T(w.intro)}</p>
 <div class="writingRefs">${(w.refs||[]).map(([key,index])=>quoteCard({book:anthology[key],index},true)).join('')}</div>
 ${w.materials.map((m,i)=>`<section><b>${L('材料','Source')} ${i+1}</b><p>${T(m)}</p></section>`).join('')}</article>
 <p class="tip">${L('可以直接用英文作答。草稿自动保存，展开参考答案自行核对。','Draft your answer here. Your work is saved automatically. Open the model response to check it.')}</p>
 ${w.parts.map(([q,a],i)=>{const k=`${s}-${n}-${i}`;return `<article class="sheet writing"><label for="resp${i}">${String.fromCharCode(65+i)}. ${T(q)}</label>
 <textarea id="resp${i}" rows="4" data-note="${k}" maxlength="4000" placeholder="${L('写下你的分析…','Write your response…')}">${esc(data.notes[k]||'')}</textarea>
 <details><summary>${L('对照参考答案','Check model response')}</summary><p>${T(a)}</p></details></article>`}).join('')}${sources()}</div>`
}
function about(){
 return `<div class="wrap compact"><div class="bread">${navTo('map',icon('left',18)+L('学科地图','Map'),'return')}</div>
 <section class="reading sheet">${intro(L('课程依据与使用说明','Sources and study guide'),L('这套双语复习课按三个课程框架选取重点，用于理解概念和练习应用。请结合学校课堂、教材与作业使用。','This bilingual review covers selected concepts from three course frameworks. Use it alongside your lessons, textbook and assignments.'))}
 <section><b>${L('故事集与原声','Stories and narration')}</b><p>${L('插图、节选与录音来自以下三套双语故事。每课的研读、假设情境和试题为延伸练习。点“读原作”可回到相应篇目。','Art, excerpts and narration come from these bilingual collections. The analyses and hypothetical questions extend the originals. Choose Original story to visit the source.')}</p>${ids.map(s=>'<a href="'+booksRoot+editions[s]+'" target="_blank" rel="noopener noreferrer">'+imprint[s]+' ↗</a>').join('')}</section>
 <section><b>${L('课程框架','Course frameworks')}</b>
 ${[['AP Psychology · College Board','https://apcentral.collegeboard.org/courses/ap-psychology'],['AP Psychology · AAQ & EBQ','https://apcentral.collegeboard.org/courses/ap-psychology/exam'],['SBI4U · Ontario Science, Grades 11–12','https://www.edu.gov.on.ca/eng/curriculum/secondary/2009science11_12.pdf#page=75'],['PSK4U · Ontario Health and Physical Education','https://www.edu.gov.on.ca/eng/curriculum/secondary/health9to12.pdf#page=179']].map(([n,h])=>`<a href="${h}" target="_blank" rel="noopener noreferrer">${esc(n)} ↗</a>`).join('')}</section>
 <p>${L('独立制作，与 College Board 无隶属关系。题目为原创，模拟数据只用于推理练习。插图和示意图用于辅助理解，未必按实物比例。心理和健康内容仅用于课堂学习。','Independent study resource, unaffiliated with College Board. Exercises are original. Simulated data are for practice. Illustrations and diagrams are schematic. Health topics are for classroom study only.')}</p>
 <p>${L('每道不同的选择题答对一次可得一星。每课完成三道基础题就记为已完成。故事题和进阶题另计星星。错题下次一次答对后从复习本移出。访客资料保存在本机。家庭档案会同步星星、作答草稿与进度，状态见顶部。','Earn one star per distinct question answered correctly. Solve all three core questions to complete a lesson. Story and reasoning sets earn extra stars. A first-try correct answer on a later attempt clears a mistake. Guest progress stays here. Family profiles sync stars, responses and progress. Check the status at the top.')}</p>
 </section></div>`
}
function render(top=true){
 stopReading()
 let [page,id,n]=location.hash.slice(1).split('/')
 if(!['course','lesson','cards','review','quiz','write','about','stories','story'].includes(page))page='map'
 if((page==='lesson'||page==='story')&&!byId[id])page='map'
 if(page==='quiz'&&!(id==='errors'&&data.runs.errors)&&(!/^(?:(?:story|deep)-)?[pbk](?:[1-9]|1[0-8])?$/.test(id)))page='map'
 if((page==='cards'&&!byId[id]||page==='stories')&&!ids.includes(id))id='all'
 if(page==='review'&&!['saved','progress'].includes(id))id='wrong'
 const group=page==='quiz'?groupOf(id):id
 let s=byId[group]?.s||(ids.includes(group)?group:data.recent)
 if(page==='course'||page==='lesson'||page==='write'){data.recent=s;save()}
 if(page==='quiz'&&id==='errors'&&data.runs.errors.keys.length){const run=data.runs.errors;s=run.keys[Math.min(run.i,run.keys.length-1)][0]}
 document.documentElement.lang=data.en?'en-CA':'zh-Hans'
 document.title=L('枫叶研习岛','Maple Academy')+' · '+(page==='stories'?L('故事集','Stories'):page==='story'||page==='lesson'?T(byId[id].title):page==='course'?label(s):'Grade 12')
 header(page)
 view.dataset.sub=['map','review','about'].includes(page)||id==='all'?'all':s
 view.className=page==='map'?'homePage':'inside'
 view.innerHTML=page==='map'?home():page==='stories'?shelf(id):page==='story'?storyStudy(byId[id],n):page==='course'?course(s):page==='lesson'?study(byId[id]):page==='quiz'?quiz(id):page==='review'?review(id):page==='cards'?deck(id):page==='write'?writePage(s,Number.isInteger(+n)&&writing[s][+n]?+n:0):about()
 if(top){window.scrollTo(0,0);view.focus({preventScroll:true})}
}
function go(h){
 const [from,key]=location.hash.slice(1).split('/')
 const fromQuiz=from==='quiz'?key:history.state?.fromQuiz
 const state=fromQuiz&&/^(lesson|story)\//.test(h)?{fromQuiz}:{}
 if(location.hash!=='#'+h)history.pushState(state,'',location.pathname+location.search+'#'+h)
 render()
}
window.addEventListener('popstate',()=>{if(modal.open)modal.close();render()})
document.addEventListener('input',e=>{if(e.target.dataset.note){data.notes[e.target.dataset.note]=e.target.value;save()}})
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0){e.preventDefault();audio();go(a.getAttribute('href').slice(1));return}
 const b=e.target.closest('[data-act]')
 if(!b||b.disabled)return
 const [op,id,v]=b.dataset.act.split(':'),r=data.runs[id],deckState=data.cards[id]
 if(!['choose','sound','read','listen','prevLine','nextLine','resetLine','line','close'].includes(op))audio()
 switch(op){
 case 'listen':case 'prevLine':case 'nextLine':case 'resetLine':listenAction(b,op);return
 case 'read':reader(anthology[id],+v,+b.closest('.cueActions').dataset.pos);return
 case 'line':spoken?.jump(+v);return
 case 'sound':data.sound=!data.sound;audio();save();header(location.hash.split('/')[0].slice(1)||'map');return
 case 'lang':data.en=!data.en;data.languageChosen=true;break
 case 'mark':if(data.saved.includes(id))omit(data.saved,id);else more(data.saved,id);break
 case 'step':data.step[id]=+v;break
 case 'zoom':{
  const l=byId[id],i=data.step[id]||0
  modal.innerHTML=`<div class="zoomTitle"><strong>${T(l.frames[i][0])}</strong>${circle('close','close',L('关闭','Close'))}</div>${l.art(i,data.en)}<p>${T(l.frames[i][1])}</p>`
  modal.showModal();return
 }
 case 'close':modal.close();return
 case 'practice':case 'mix':if(r&&r.i<r.keys.length)go('quiz/'+id);else begin(id);return
 case 'restart':begin(id);return
 case 'retry':begin('errors');return
 case 'single':data.runs.errors={keys:[id],order:[shuffle([0,1,2,3])],i:0,missed:[],picked:[],solved:false};save();go('quiz/errors');return
 case 'help':r.help=true;break
 case 'choose':choose(id,+v);return
 case 'advance':if(!r.solved)return
  Object.assign(r,{i:r.i+1,picked:[],solved:false,help:false})
  if(r.i===r.keys.length)data.record[id]=Math.max(data.record[id]||0,r.keys.length-r.missed.length)
  save();render();return
 case 'flip':deckState.side=!deckState.side;break
 case 'move':deckState.i=(deckState.i+deckState.all.length+Number(v))%deckState.all.length;deckState.side=false;break
 case 'shuffle':deckState.all=shuffle(deckState.all);deckState.i=0;deckState.side=false;break
 case 'master':{
  const card=deckState.all[deckState.i]
  if(data.mastered.includes(card))omit(data.mastered,card)
  else{
   more(data.mastered,card);note(L('已标记掌握','Marked as mastered'))
   if(deckState.pending){
    deckState.all.splice(deckState.i,1);deckState.side=false
    if(!deckState.all.length){deckState.pending=false;deckState.all=cardKeys(id);note(L('这组卡片全部掌握了！','All cards in this set mastered!'))}
    deckState.i%=deckState.all.length
   }
  }break
 }
 case 'pending':{
  deckState.pending=!deckState.pending
  deckState.all=cardKeys(id).filter(x=>!deckState.pending||!data.mastered.includes(x))
  if(!deckState.all.length){deckState.pending=false;deckState.all=cardKeys(id)}
  deckState.i=0;deckState.side=false;break
 }
 }
 save();render(false)
 if(op==='step'&&matchMedia('(max-width: 780px)').matches)$('.diagram').scrollIntoView({block:'start'})
})
modal.addEventListener('close',()=>{stopReading();modal.classList.remove('reader');delete modal.dataset.sub;modal.replaceChildren()})
window.addEventListener('pagehide',stopReading)
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()})
render()
