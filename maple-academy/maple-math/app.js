'use strict';
const $=s=>document.querySelector(s), main=$('#app'), panel=$('#panel')
const PREFS='maple.math.preferences'
const storageKey=g=>`maple.math.on${g}.v2`
const defaults=()=>({seen:false,step:0,a:6,b:10,h:4,fold:0,experimented:false,quiz:null,stars:0,completed:false,review:[],lab:0,params:{},visited:[]})
const books=new Map()
let saved=true
function readSaved(k){
 try{return JSON.parse(academyStorage.getItem(k)||'null')}
 catch{saved=false;return null}
}
function loadGrade(g){
 if(books.has(g))return books.get(g)
 const data={last:'1',en:true,audio:true,records:{}}
 const raw=readSaved(storageKey(g))
 if(raw?.records)Object.assign(data,raw)
 else if(g===6){
  const old=readSaved('maple.math.on6.v1')||{}
  data.audio=old.audio!==false
  if(old.seen){data.records.t={...defaults(),...old};data.last=old.completed?'21':'t'}
 }
 // Check imported controls against this grade's current lesson definitions.
 for(const [id,rec] of Object.entries(data.records)){
  const labs=curricula[g].course[id]?.labs
  for(const [j,vals] of Object.entries(rec.params||{})){
   const controls=labs?.[j]?.controls
   if(!controls||controls.length!==vals.length||!controls.every((c,i)=>{
    const v=vals[i]
    if(Array.isArray(c[2]))return Number.isInteger(v)&&v>=0&&v<c[2].length
    const delta=(v-c[2])/(c[5]||1)
    return v>=c[2]&&v<=c[3]&&Math.abs(delta-Math.round(delta))<1e-6
   }))delete rec.params[j]
  }
 }
 books.set(g,data)
 return data
}
const prefs=readSaved(PREFS)||{}
function routeGrade(){
 const match=/^#grade-([678])(?:\/|$)/.exec(location.hash)
 if(match)return +match[1]
 // Original, unprefixed lesson links always address the Grade 6 course.
 return location.hash?6:[6,7,8].includes(prefs.grade)?prefs.grade:6
}
let grade=routeGrade(),book=loadGrade(grade)
book.audio=prefs.audio??book.audio
// The old app wrote its Chinese default to every grade, even without a language selection.
book.en=!(prefs.languageChosen&&prefs.en===false)
const L=(zh,en)=>state.en?en:zh
const label=pair=>Array.isArray(pair)?L(...pair):pair??''
const gradeName=g=>L('六七八'[g-6]+'年级',`Grade ${g}`)
const levelName=i=>L(`第 ${i} 关`,`Level ${i}`)
const islands=[['数之岛','Number'],['代数岛','Algebra'],['数据岛','Data'],['空间岛','Spatial Sense'],['理财岛','Financial Literacy']]
const steps=[['小故事','Story'],['动手探索','Explore'],['规律与例题','Discover'],['练一练','Practice']]
function selectCurriculum(g){
 levels=curricula[g].levels
 course=curricula[g].course
 return islands.map((isle,i)=>levels.map((l,n)=>l.island===i?n+1:0).filter(Boolean))
}
let groups=selectCurriculum(grade)
const key=n=>grade===6&&Number(n)===20?'t':String(n)
const challenge=id=>id.startsWith('c')
const levelOf=id=>id==='t'?20:challenge(id)?groups[+id[1]].at(-1):+id
const islandOf=id=>levels[levelOf(id)-1].island
const viewTitle=id=>challenge(id)?label(islands[islandOf(id)])+L('综合挑战',' challenge'):id==='t'?label(levels[19].topics[0]):label(levels[+id-1].title)
const validId=id=>typeof id==='string'&&(grade===6&&id==='t'||/^(?:[1-9]|1\d|2[012]|c[0-4])$/.test(id))
function fromHash(){
 const h=location.hash.replace(/^#grade-[678]\//,'#')
 if(grade===6&&h==='#trapezoid')return 't'
 if(grade===6&&h==='#level-20-area')return '20'
 const n=/^#level-(\d{1,2})$/.exec(h)?.[1]
 if(+n>=1&&+n<=22)return key(+n)
 const c=/^#challenge-([1-5])$/.exec(h)?.[1]
 return c?'c'+(+c-1):null
}
const gradeMap=()=>`#grade-${grade}`
function hashFor(id){
 const slug=challenge(id)?`challenge-${+id[1]+1}`:grade===6&&id==='20'?'level-20-area':`level-${levelOf(id)}`
 return grade===6?'#'+slug:gradeMap()+'/'+slug
}
const pickState=id=>Object.assign(book.records[id]??=defaults(),{en:book.en,audio:book.audio})
let current=fromHash()||(validId(book.last)?book.last:'1'),state=pickState(current)
let mode=fromHash()?'lesson':'map',modalKind='',activeIsland=islandOf(current),opened=-1,ac
const points=id=>book.records[id]?.stars||0
const starTotal=()=>Object.values(book.records).reduce((acc,x)=>acc+(x.stars||0),0)
const finished=n=>Boolean(book.records[key(n)]?.completed&&(grade!==6||n!==20||book.records['20']?.completed))
const numFinished=()=>levels.filter((_,i)=>finished(i+1)).length
const courseTitle=n=>label(levels[n-1].title)
const goBtn=(id,text,cls='')=>`<button class="${cls}" data-go="${id}">${text}</button>`
function savePreferences(){
 Object.assign(prefs,{grade,en:book.en,audio:book.audio})
 try{academyStorage.setItem(PREFS,JSON.stringify(prefs))}catch{saved=false}
}
function save(){
 book.en=state.en;book.audio=state.audio
 if(mode==='lesson')book.last=current
 try{academyStorage.setItem(storageKey(grade),JSON.stringify(book));saved=true}catch{saved=false}
 if(prefs.grade!==grade||prefs.en!==book.en||prefs.audio!==book.audio)savePreferences()
}
const mapCoords=[[19.2,39.6],[50,36.5],[80.6,39.6],[33.4,74.6],[66,74.6]]
const mobileCoords=[[26,28],[74,24],[74,50],[26,57],[66,79]]
const rangeText=i=>L(`第 ${groups[i][0]}–${groups[i].at(-1)} 关`,`Levels ${groups[i][0]}–${groups[i].at(-1)}`)
function follow(id){
 if(id==='t')return '20'
 const n=levelOf(id)
 if(n<22)return key(n+1)
 if(!challenge(id))return 'c4'
 const first=levels.findIndex((a,i)=>!finished(i+1))+1
 return grade===6&&first===20&&book.records.t?.completed?'20':key(first||1)
}
function recommendation(){
 if(state.step===4&&state.completed)return follow(current)
 return current
}
function map(){
 stopVoice()
 main.className='map-page'
 const focus=recommendation(),which=islandOf(focus),n=levelOf(focus)
 const followUp=n<22?key(n+1):challenge(focus)?'1':'c4'
 const labelNext=followUp==='c4'?L('综合挑战','Challenge'):n===22?L('回到第 1 关','Back to Level 1'):L(`下一关 · 第 ${n+1} 关`,`Next · Level ${n+1}`)
 const returning=book.records[focus]?.seen
 main.innerHTML=`<h1 class="sr-only">${L('探险地图','Math Islands')}</h1>
 <div class="sea"><div class="world">${route(false)}${route(true)}
 ${islands.map(([zh,en],i)=>{
  let [x,y]=mapCoords[i],[u,v]=mobileCoords[i]
  return `<button data-island="${i}" style="--x:${x}%;--y:${y}%;--u:${u}%;--v:${v}%" class="island isle${i}" aria-label="${label(islands[i])} · ${rangeText(i)}">
   <span class="isleArt"></span>${i===which?pin:''}
   <span class="isleLabel">${badge(i)}<span class="isleName"><b>${L(zh,en)}</b><small>${rangeText(i)}</small></span></span></button>`
 }).join('')}
 ${Array.from({length:16},(_,i)=>`<i class="glint" style="left:${[13,16,25,32,65,91,94,87,46,43,69,76,10,58,73,23][i]}%;top:${[43,17,24,45,16,33,62,70,25,81,67,78,69,50,38,61][i]}%;animation-delay:${-.47*i}s"></i>`).join('')}
 </div>
 ${compass}
 <div class="invite">
 <img src="art/maple.webp" alt="${L('小河狸小枫','Maple the beaver')}">
 <div class="bubble">
 <div class="mission"><span>${icon('flag',16)}${label(islands[which])} · ${challenge(focus)?L('综合挑战','Challenge'):levelName(n)}</span><b>${viewTitle(focus)}</b></div>
 ${goBtn(focus,icon('play',17)+(returning?L('继续学习','Continue'):L('开始探索','Explore')),'primary')}
 ${goBtn(followUp,`<small>${labelNext}</small><b>${challenge(followUp)?label(islands[which]):courseTitle(levelOf(followUp))}</b>`,'mapNext')}
 </div>
 </div></div>`
}
function render(){
 $('#live').textContent=''
 nav()
 if(mode==='map')map()
 else lesson()
}
function toTop(){window.scrollTo(0,0);main.focus({preventScroll:true})}
function go(id,push=true,destination=null){
 if(id!==null&&!validId(id))return
 if(panel.open)closePanel()
 cancelAnimationFrame(animation)
 if(id){
  current=id;state=pickState(id);mode='lesson'
  if(destination!=null&&current!=='t'&&!challenge(current)){
   state.lab=destination;state.step=1
  }
 }else mode='map'
 let url=id?hashFor(id):gradeMap()
 if(push&&!location.hash)history.replaceState({},'',location.pathname+location.search+gradeMap())
 if(push&&url!==location.hash)history.pushState({},'',location.pathname+location.search+url)
 activeIsland=islandOf(current)
 render();toTop()
}
function switchGrade(g,push=true){
 if(![6,7,8].includes(g)||g===grade)return
 const modal=push?modalKind:'',section=activeIsland
 if(panel.open)closePanel()
 save()
 if(push&&!location.hash)history.replaceState({},'',location.pathname+location.search+gradeMap())
 grade=g;groups=selectCurriculum(g)
 book=loadGrade(g)
 book.en=state.en;book.audio=state.audio
 current=validId(book.last)?book.last:'1'
 state=pickState(current);opened=-1
 savePreferences()
 if(!push)return
 go(null)
 if(modal){
  activeIsland=section
  showPanel(modal)
 }
 $('#live').textContent=gradeName(g)+' · '+L('已切换年级','Grade selected')
}
window.addEventListener('popstate',()=>{
 switchGrade(routeGrade(),false);go(fromHash(),false)
})
document.addEventListener('change',e=>{
 if(e.target.matches('.gradeChoice select'))switchGrade(Number(e.target.value))
})
function closePanel(){panel.close();modalKind='';nav()}
function showPanel(kind,focus=null){
 stopVoice()
 modalKind=kind
 panel.className=kind
 const title=kind==='catalog'?L('关卡目录','All levels'):L('我的进度','My progress')
 panel.innerHTML=`<div class="panel-top"><div><h2 id="panel-title">${title}</h2>
 <p>${L('安省数学 · 22 关，自由选学','Ontario Math · Choose any of 22 levels')}</p></div>
 <div class="tools">${gradeSelect()}<button data-action="lang" class="lang" aria-label="${L('Switch to English','切换为中文')}">${icon('globe',19)} ${L('English','中文')}</button>
 <button class="circle" data-action="close" aria-label="${L('关闭','Close')}">${icon('close')}</button></div></div>
 ${kind==='catalog'?catalog():progress()}`
 if(!panel.open)panel.showModal()
 nav()
 if(kind==='catalog'){
  const selected=panel.querySelector('[aria-pressed="true"]')
  if(selected)selected.scrollIntoView({block:'nearest',inline:'nearest'})
  if(focus)panel.querySelector(`[data-row="${focus}"]`)?.scrollIntoView({block:'nearest'})
 }
}
function catalog(){
 const first=groups[activeIsland][0],last=groups[activeIsland].at(-1)
 return `<div class="filters">${islands.map((a,i)=>`<button data-tab="${i}" aria-pressed="${i===activeIsland}">${badge(i)}<span>${label(a)}<small>${groups[i][0]}–${groups[i].at(-1)}</small></span></button>`).join('')}</div>
 <div class="levelList">${rows()}</div>
 <div class="panel-footer">${activeIsland?`<button data-tab="${activeIsland-1}">${L('上一岛','Previous island')} · ${label(islands[activeIsland-1])}</button>`:`<span>${rangeText(activeIsland)}</span>`}
 ${last<22?`<button data-tab="${activeIsland+1}" class="teal">${L('下一岛','Next island')} · ${label(islands[activeIsland+1])} ${groups[activeIsland+1][0]}–${groups[activeIsland+1].at(-1)}</button>`:`<button data-tab="0" class="teal">${L('回到数之岛','Back to Number')}</button>`}</div>`
}
function rows(){
 return groups[activeIsland].map(n=>{
  const {title,code,topics}=levels[n-1]
  const id=grade===6&&n===20&&book.records.t?.completed?'20':key(n)
  const isOpen=n===opened,done=finished(n)
  const active=levelOf(current)===n&&!challenge(current)
  const info=course[n]
  return `<div class="level ${isOpen?'open':''} ${active?'ready':''}" data-row="${n}">
  <div class="rowLine">
   <button data-go="${id}" class="rowStart" aria-label="${levelName(n)} · ${label(title)}">
    <span class="level-id">${n}</span><span class="levelName"><b>${label(title)}</b>${L(`<small>${title[1]}</small>`,'')}</span>
    <span class="code">${code}</span>
    <span class="rowPlay ${done?'done':''}">${icon(done?'check':'play',16)}${done?L('复习','Review'):book.records[id]?.seen?L('继续','Resume'):L('进入','Start')}</span>
   </button>
   <button class="moreTopics" data-details="${n}" aria-label="${L('知识点','Topics')} · ${n}" aria-expanded="${isOpen}">${icon(isOpen?'minus':'plus',18)}</button>
  </div>
  ${isOpen?`<div class="topics">
    ${grade===6&&n===20?goBtn('t',`${icon('scissors',17)} ${label(topics[0])} · E2.4`,'launch'):''}
    ${info.labs.map((l,j)=>`<button class="launch" data-go="${n}" data-dest="${j}">${icon('play',15)} <span>${label(l.title)}</span><small>${l.code}</small></button>`).join('')}
   </div>`:''}
  </div>`
 }).join('')+goBtn('c'+activeIsland,`${icon('cup',21)} ${L('全岛综合挑战','Island challenge')}<small>${L('5 题 · 可直接参加','5 questions · Open anytime')}</small>`,'challenge')
}
function progress(){
 const q=state.quiz, done=q?q.i+Number(q.solved):0
 return `<div class="progressIn">
 <div class="summaryStats"><span>${icon('flag',23)}${numFinished()} / 22 ${L('关','levels')}</span><span>${star}${starTotal()} ${L('颗星','stars')}</span><span>${icon('cup',24)}${groups.filter((_,i)=>book.records['c'+i]?.completed).length} / 5</span></div>
 <div class="meter"><b>${viewTitle(current)} · ${L('本轮','This round')}</b><strong>${done} / 5</strong></div><progress value="${done}" max="5"></progress>
 <p>${L('每题答对点亮一颗星，重练保留最高记录。','Each correct answer lights a star. Replays keep your best score.')}</p>
 <div class="progressRows">${groups.map((g,i)=>`<div><b>${label(islands[i])}</b><div>${g.map(n=>goBtn(key(n),`${n}${finished(n)?icon('check',12):''}`,finished(n)?'cleared':points(key(n))?'started':'')).join('')}${goBtn('c'+i,icon('cup',19),book.records['c'+i]?.completed?'cleared':'')}</div></div>`).join('')}</div>
 ${state.review.length?current==='t'?reviewList():reviewTopics():''}
 ${goBtn(recommendation(),`${icon('play',17)} ${L('去学习','Go to')} · ${viewTitle(recommendation())}`,'primary')}
 <small class="local">${icon('save',19)}${saved?L('已启用自动保存，保存状态见顶部','Auto-save is on. Check the status at the top.'):L('浏览器存储不可用，本次进度只能暂时保留','Storage unavailable. Progress lasts for this session.')}</small></div>`
}
panel.addEventListener('cancel',e=>{e.preventDefault();closePanel()})
panel.addEventListener('click',e=>{
 if(e.target===panel){
  let r=panel.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel()
 }
})
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b||b.disabled)return
 const {action:a,island,tab,details,go:id,dest}=b.dataset
 if(b.dataset.grade){sound();switchGrade(+b.dataset.grade);return}
 if(id!=null){sound();go(id,true,dest==null?null:+dest);return}
 if(island!=null||tab!=null||a==='catalog'){
  activeIsland=+(island??tab??islandOf(mode==='lesson'?current:recommendation()));opened=-1
  sound();showPanel('catalog',a==='catalog'?levelOf(mode==='lesson'?current:recommendation()):null);return
 }
 if(details!=null){
  opened=opened===+details?-1:+details
  $('.levelList').innerHTML=rows()
  const row=panel.querySelector(`[data-details="${details}"]`)
  row.focus({preventScroll:true});row.closest('.level').scrollIntoView({block:'nearest'});return
 }
 if(['lang','map','progress','close'].includes(a))sound()
 switch(a){
  case 'sound':state.audio=!state.audio;save();nav();sound();break
  case 'lang':state.en=!state.en;prefs.languageChosen=true;save();render();if(modalKind)showPanel(modalKind,opened);break
  case 'map':go(null);break
  case 'progress':showPanel('progress');break
  case 'close':closePanel();break
  default:if(mode==='lesson')current==='t'?lessonClick(b):courseClick(b)
 }
})
savePreferences()
render()
