'use strict';
const $=s=>document.querySelector(s), main=$('#app'), panel=$('#panel')
const STORE='maple.math.on6.v2'
const defaults=()=>({seen:false,step:0,a:6,b:10,h:4,fold:0,experimented:false,quiz:null,stars:0,completed:false,review:[],lab:0,params:{},visited:[]})
const book={last:'1',en:false,audio:true,records:{}}
let saved=true
try{
 const raw=localStorage.getItem(STORE)
 if(raw)Object.assign(book,JSON.parse(raw))
 else{
  const old=JSON.parse(localStorage.getItem('maple.math.on6.v1')||'{}')
  book.audio=old.audio!==false;book.en=!!old.en
  if(old.seen){book.records.t={...defaults(),...old};book.last=old.completed?'21':'t'}
 }
}catch{saved=false}
const L=(zh,en)=>state.en?en:zh
const label=pair=>Array.isArray(pair)?L(...pair):pair??''
const levelName=i=>L(`第 ${i} 关`,`Level ${i}`)
const islands=[['数之岛','Number'],['代数岛','Algebra'],['数据岛','Data'],['空间岛','Spatial Sense'],['理财岛','Financial Literacy']]
const steps=[['小故事','Story'],['动手探索','Explore'],['规律与例题','Discover'],['练一练','Practice']]
const groups=islands.map((isle,i)=>levels.map((l,n)=>l.island===i?n+1:0).filter(Boolean))
const key=n=>Number(n)===20?'t':String(n)
const challenge=id=>id.startsWith('c')
const levelOf=id=>id==='t'?20:challenge(id)?groups[+id[1]].at(-1):+id
const islandOf=id=>levels[levelOf(id)-1].island
const viewTitle=id=>challenge(id)?label(islands[islandOf(id)])+L('综合挑战',' challenge'):id==='t'?label(levels[19].topics[0]):label(levels[+id-1].title)
const validId=id=>typeof id==='string'&&/^(?:[1-9]|1\d|2[012]|t|c[0-4])$/.test(id)
function fromHash(){
 const h=location.hash
 if(h==='#trapezoid')return 't'
 if(h==='#level-20-area')return '20'
 const n=/^#level-(\d{1,2})$/.exec(h)?.[1]
 if(+n>=1&&+n<=22)return key(+n)
 const c=/^#challenge-([1-5])$/.exec(h)?.[1]
 return c?'c'+(+c-1):null
}
const hashFor=id=>challenge(id)?`#challenge-${+id[1]+1}`:id==='20'?'#level-20-area':`#level-${levelOf(id)}`
const pickState=id=>Object.assign(book.records[id]??=defaults(),{en:book.en,audio:book.audio})
let current=fromHash()||(validId(book.last)?book.last:'1'),state=pickState(current)
let mode=fromHash()?'lesson':'map',modalKind='',activeIsland=islandOf(current),opened=-1,ac
const points=id=>book.records[id]?.stars||0
const starTotal=()=>Object.values(book.records).reduce((acc,x)=>acc+(x.stars||0),0)
const finished=n=>Boolean(book.records[key(n)]?.completed&&(n!==20||book.records['20']?.completed))
const numFinished=()=>levels.filter((_,i)=>finished(i+1)).length
const courseTitle=n=>label(levels[n-1].title)
const goBtn=(id,text,cls='')=>`<button class="${cls}" data-go="${id}">${text}</button>`
function save(){
 book.en=state.en;book.audio=state.audio
 if(mode==='lesson')book.last=current
 try{localStorage.setItem(STORE,JSON.stringify(book));saved=true}catch{saved=false}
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
 return first===20&&book.records.t?.completed?'20':key(first||1)
}
function recommendation(){
 if(state.step===4&&state.completed)return follow(current)
 return current
}
function map(){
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
 let url=id?hashFor(id):''
 if(push&&url!==location.hash)history.pushState({},'',location.pathname+location.search+url)
 activeIsland=islandOf(current)
 render();toTop()
}
window.addEventListener('popstate',()=>go(fromHash(),false))
function closePanel(){panel.close();modalKind='';nav()}
function showPanel(kind,focus=null){
 modalKind=kind
 panel.className=kind
 const title=kind==='catalog'?L('关卡目录','All levels'):L('我的进度','My progress')
 panel.innerHTML=`<div class="panel-top"><div><h2 id="panel-title">${title}</h2>
 <p>${L('安省六年级数学 · 22 关，自由选学','Ontario Grade 6 · Choose any of 22 levels')}</p></div>
 <div class="tools"><button data-action="lang" class="lang" aria-label="${L('Switch to English','切换为中文')}">${icon('globe',19)} ${L('English','中文')}</button>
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
  const id=n===20&&book.records.t?.completed?'20':key(n)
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
    ${n===20?goBtn('t',`${icon('scissors',17)} ${label(topics[0])} · E2.4`,'launch'):''}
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
 <small class="local">${icon('save',19)}${saved?L('进度自动保存在这台设备的当前浏览器中','Progress is saved in this browser on this device'):L('浏览器存储不可用，本次进度只能暂时保留','Storage unavailable. Progress lasts for this session.')}</small></div>`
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
  case 'lang':state.en=!state.en;save();render();if(modalKind)showPanel(modalKind,opened);break
  case 'map':go(null);break
  case 'progress':showPanel('progress');break
  case 'close':closePanel();break
  default:if(mode==='lesson')current==='t'?lessonClick(b):courseClick(b)
 }
})
render()
