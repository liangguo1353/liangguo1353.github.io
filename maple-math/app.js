'use strict';
const $=s=>document.querySelector(s), main=$('#app'), panel=$('#panel')
const STORE='maple.math.on6.v1'
const defaults=()=>({en:false,audio:true,seen:false,step:0,a:6,b:10,h:4,fold:0,experimented:false,quiz:null,stars:0,completed:false,review:[]})
let state=defaults(),saved=true
try{Object.assign(state,JSON.parse(localStorage.getItem(STORE)||'{}'))}catch{saved=false}
function save(){
 try{localStorage.setItem(STORE,JSON.stringify(state));saved=true}catch{saved=false}
}
const L=(zh,en)=>state.en?en:zh
const label=pair=>L(...pair)
const levelName=i=>L(`第 ${i} 关`,`Level ${i}`)
const islands=[['数之岛','Number'],['代数岛','Algebra'],['数据岛','Data'],['空间岛','Spatial Sense'],['理财岛','Financial Literacy']]
const steps=[['小故事','Story'],['动手探索','Explore'],['规律与例题','Discover'],['练一练','Practice']]
const lessonTitle=levels[19].topics[0]
const actionLabel=()=>state.completed&&state.step===4?L('再学一次','Revisit'):state.seen?L('继续探索','Continue'):L('开始探索','Explore')
const mapCoords=[[19.2,39.6],[50,36.5],[80.6,39.6],[33.4,74.6],[66,74.6]]
const mobileCoords=[[26,28],[74,24],[74,50],[26,57],[66,79]]
let mode=location.hash==='#trapezoid'?'lesson':'map',modalKind='',activeIsland=3,opened=19,ac
function sound(kind='click'){
 if(!state.audio)return
 try{
  ac ||= new(window.AudioContext||window.webkitAudioContext)()
  if(ac.state==='suspended')ac.resume()
  const notes={click:[540],good:[523,659,784,1047],cut:[790,600],join:[440,659,880],hint:[392,440],finish:[523,659,784,1047,1319]}[kind]||[540]
  notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),start=ac.currentTime+i*.092
   o.frequency.value=f;o.type='sine';o.connect(g);g.connect(ac.destination)
   g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(.088,start+.012)
   g.gain.exponentialRampToValueAtTime(.0001,start+.23);o.start(start);o.stop(start+.24)
  })
 }catch{}
}
function celebrate(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 for(let j=0;j<35;j++){
  const p=document.createElement('i')
  p.style.cssText=`--dx:${Math.random()*100-50}vw;--dy:${-22-Math.random()*55}vh;--r:${Math.random()*680}deg;background:${['#ffb323','#ff6351','#06cab3','#a887fa','#4da9ff'][j%5]};animation-delay:${Math.random()*.21}s`
  $('#particles').append(p);setTimeout(()=>p.remove(),1900)
 }
}
function nav(){
 document.documentElement.lang=L('zh-Hans','en-CA')
 document.title=`${mode==='lesson'?label(lessonTitle):L('数学探险岛','Math Islands')} · Maple Math`
 let audioLabel=state.audio?L('关闭音效','Mute sounds'):L('开启音效','Enable sounds')
 let navs=[['map','map',L('探险地图','Map')],['catalog','book',L('关卡目录','Levels')],['progress','cup',L('我的进度','Progress')]]
 $('#header').innerHTML=`<div class="nav-inner">
  <button class="brand" data-action="map">${logo}<strong>${L('数学探险岛','Maple Math')}</strong><small>${L('六年级','Grade 6')}</small></button>
  <nav>${navs.map(([id,i,name])=>`<button data-action="${id}" class="${(modalKind||mode)===id?'active':''}">${icon(i,23)}<span>${name}</span></button>`).join('')}</nav>
  <div class="tools">
   <button class="starCount" data-action="progress" aria-label="${L('我的星星','Stars earned')} ${state.stars}">${star}<b>${state.stars}</b></button>
   <button class="circle" aria-pressed="${state.audio}" aria-label="${audioLabel}" title="${audioLabel}" data-action="sound">${icon(state.audio?'sound':'mute',23)}</button>
   <button data-action="lang" class="lang" aria-label="${L('Switch to English','切换为中文')}">${icon('globe',20)} ${L('English','中文')}</button>
  </div></div>`
}
function route(mobile){
 const d=mobile?'M29 17 Q45 5 61 14 M80 24 Q92 29 80 35 M66 47 Q52 44 40 48 M31 57 Q37 71 53 71':'M252 363 C305 352 298 219 418 286 M579 292 C662 246 675 380 751 355 M774 392 C722 507 568 363 512 469 S425 500 397 583 M410 696 Q487 795 587 696'
 return `<svg aria-hidden="true" class="routes ${mobile?'port':'wide'}" viewBox="0 0 ${mobile?'100 100':'1000 1000'}" preserveAspectRatio="none"><path d="${d}"/><path d="${d}"/></svg>`
}
function map(){
 main.className='map-page'
 main.innerHTML=`<h1 class="sr-only">${L('探险地图','Math Islands')}</h1><div class="sea"><div class="world">
  ${route(false)}${route(true)}
  ${islands.map(([zh,en],i)=>{
   let [x,y]=mapCoords[i],[u,v]=mobileCoords[i]
   return `<button data-island="${i}" style="--x:${x}%;--y:${y}%;--u:${u}%;--v:${v}%" class="island isle${i}" aria-label="${label(islands[i])} · ${L('查看关卡','View levels')}">
   <span class="isleArt"></span>
   ${i===3?pin:''}
   <span class="isleLabel">${badge(i)}<span class="isleName"><b>${L(zh,en)}</b><small>${L(en,`${levels.filter(a=>a.island===i).length} levels`)}</small></span></span></button>`
  }).join('')}
  ${Array.from({length:16},(_,i)=>`<i class="glint" style="left:${[13,16,25,32,65,91,94,87,46,43,69,76,10,58,73,23][i]}%;top:${[43,17,24,45,16,33,62,70,25,81,67,78,69,50,38,61][i]}%;animation-delay:${-.47*i}s"></i>`).join('')}
 </div>
 ${compass}
 <div class="invite">
  <img src="art/maple.webp" alt="${L('小河狸小枫','Maple the beaver')}">
  <div class="bubble"><div class="mission"><span>${icon('flag',16)}${levelName(20)} · ${label(lessonTitle)}</span><b>${state.completed&&state.step===4?L('你发现了梯形的秘密！','You solved it, explorer!'):L('跟小枫一起剪一剪，拼一拼！','Cut and rearrange with Maple!')}</b></div>
  <button class="primary" data-action="start">${icon('play',18)}${actionLabel()}</button></div>
 </div>
 </div>`
}
function render(){
 $('#live').textContent=''
 nav()
 if(mode==='map')map()
 else lesson()
}
function start(){
 if(panel.open)closePanel()
 if(state.completed&&state.step===4){Object.assign(state,{step:0,fold:0,a:6,b:10,h:4})}
 state.seen=true;save()
 if(mode!=='lesson')history.pushState({},'','#trapezoid')
 mode='lesson';render();toTop()
}
function toTop(){window.scrollTo(0,0);main.focus({preventScroll:true})}
function back(){
 if(panel.open)closePanel()
 if(mode==='lesson')history.pushState({},'',location.pathname+location.search)
 mode='map';render();toTop()
}
window.addEventListener('popstate',()=>{
 if(panel.open)closePanel()
 mode=location.hash==='#trapezoid'?'lesson':'map'; render();toTop()
})
function closePanel(){panel.close();modalKind='';nav()}
function showPanel(kind){
 modalKind=kind
 const title=kind==='catalog'?L('关卡目录','All levels'):L('我的进度','My progress')
 panel.innerHTML=`<div class="panel-top"><div><h2 id="panel-title">${title}</h2><p>${L('安大略省六年级数学','Ontario Grade 6 Mathematics')} · 2020</p></div>
 <div class="tools"><button data-action="lang" class="lang" aria-label="${L('Switch to English','切换为中文')}">${icon('globe',19)} ${L('English','中文')}</button>
 <button class="circle" data-action="close" aria-label="${L('关闭','Close')}">${icon('close')}</button></div></div>
 ${kind==='catalog'?catalog():progress()}`
 if(!panel.open)panel.showModal()
 nav()
 if(kind==='catalog'){
  revealRow()
  const selected=panel.querySelector('[aria-pressed="true"]')
  if(selected)selected.scrollIntoView({block:'nearest',inline:'nearest'})
 }
}
function revealRow(){
 const selected=$('.level.open')
 if(!selected)return
 const sc=$('.levelList')
 if(selected.offsetTop+selected.offsetHeight>sc.clientHeight)sc.scrollTop=Math.min(selected.offsetTop,selected.offsetTop+selected.offsetHeight-sc.clientHeight+10)
}
function catalog(){
 return `<div class="filters">${islands.map((a,i)=>`<button data-tab="${i}" aria-pressed="${i===activeIsland}">${badge(i)}${label(a)}</button>`).join('')}</div>
 <div class="levelList">${rows()}</div><div class="panel-footer">${L('5 座岛屿 · 22 关','5 islands · 22 levels')}<button class="teal" data-action="start">${icon('play',15)}${levelName(20)} · ${label(lessonTitle)}</button></div>`
}
function rows(){
 return levels.map(({island,title,code,topics},i)=>{
  if(island!==activeIsland)return ''
  const isOpen=i===opened
  return `<div class="level ${isOpen?'open':''} ${i===19?'ready':''}">
  <button data-level="${i}" aria-expanded="${isOpen}">
   <span class="level-id">${i+1}</span>
   <span class="levelName"><b>${label(title)}</b>${L(`<small>${title[1]}</small>`,'')}</span>
   <span class="code">${code}</span>
   ${icon(isOpen?'minus':'plus',18)}
  </button>
  ${isOpen?`<div class="topics">${topics.map((a,j)=>i===19&&j===0?`<button class="launch" data-action="start">${icon('play',17)} ${label(a)} ${L('· Area of a trapezoid','')} <small>E2.4</small></button>`:`<div>${label(a)}</div>`).join('')}
  <div class="soon">${icon('lock',15)}${i===19?L('其余小节待开放','More sections coming soon'):L('本关待开放','Coming soon')}</div></div>`:''}</div>`
 }).join('')+`<div class="challenge">${icon('cup',20)} ${L('全岛综合挑战与复习','Island challenge and review')}<small>${L('待开放','Coming soon')}</small></div>`
}
function progress(){
 const q=state.quiz, done=q?q.i+Number(q.solved):0,rev=state.review
 return `<div class="progressIn"><div class="starGrid">${Array.from({length:5},(_,i)=>`<span class="${i<state.stars?'':'dim'}">${star}</span>`).join('')}</div>
 <h3>${state.completed?L('梯形面积小节已完成！','Trapezoid lesson complete!'):L(`已收集 ${state.stars} 颗星星`,`${state.stars} stars earned`)}</h3>
 <p>${L('每道题答对就能点亮一颗星，重试不扣星。','Each correct answer lights a star. Keep your stars when you retry.')}</p>
 <div class="meter"><b>${levelName(20)} · ${label(lessonTitle)}</b><strong>${done} / 5</strong></div><progress value="${done}" max="5"></progress>
 <p>${L('本轮练习','This round')} · ${state.step===4?L('已完成','Complete'):state.seen?label(steps[state.step]):L('还没开始','Ready to start')}</p>
 ${rev.length?reviewList():''}
 <button class="primary" data-action="${mode==='lesson'&&state.step!==4?'close':'start'}">${icon('play',17)}${actionLabel()}</button>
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
 const {action:a,island,tab,level}=b.dataset
 if(island!=null||tab!=null){
  activeIsland=Number(island??tab);opened=activeIsland===3?19:-1
  sound();showPanel('catalog');return
 }
 if(level!=null){
  opened=opened===+level?-1:+level
  $('.levelList').innerHTML=rows()
  const row=panel.querySelector(`[data-level="${level}"]`)
  row.focus({preventScroll:true});row.parentElement.scrollIntoView({block:'nearest'});return
 }
 if(['sound','lang','map','catalog','progress','start','close'].includes(a)&&a!=='sound')sound()
 switch(a){
  case 'sound':state.audio=!state.audio;save();nav();sound();break
  case 'lang':state.en=!state.en;save();render();if(modalKind)showPanel(modalKind);break
  case 'map':back();break
  case 'start':start();break
  case 'catalog':showPanel('catalog');break
  case 'progress':showPanel('progress');break
  case 'close':closePanel();break
  default:if(mode==='lesson')lessonClick(b)
 }
})
save();render()
