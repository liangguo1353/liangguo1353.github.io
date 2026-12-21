'use strict';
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
function gradeSelect(){
 return `<label class="gradeChoice"><select aria-label="${L('切换年级','Switch grade')}">${[6,7,8].map(g=>`<option value="${g}" ${grade===g?'selected':''}>${gradeName(g)}</option>`).join('')}</select></label>`
}
function nav(){
 document.documentElement.lang=L('zh-Hans','en-CA')
 document.documentElement.dataset.grade=grade
 document.title=`${mode==='lesson'?viewTitle(current):L('数学探险岛','Math Islands')} · ${gradeName(grade)} · Maple Math`
 let audioLabel=state.audio?L('关闭音效','Mute sounds'):L('开启音效','Enable sounds')
 let navs=[['map','map',L('探险地图','Map')],['catalog','book',L('关卡目录','Levels')],['progress','cup',L('我的进度','Progress')]]
 $('#header').innerHTML=`<div class="nav-inner">
  <div class="identity"><button class="brand" data-action="map" aria-label="${L('数学探险岛 · 回到地图','Maple Math · Back to map')}">${logo}<strong>${L('数学探险岛','Maple Math')}</strong></button>
  <div class="gradeSwitch" role="group" aria-label="${L('切换年级','Switch grade')}">${[6,7,8].map(g=>`<button data-grade="${g}" aria-pressed="${g===grade}">${gradeName(g)}</button>`).join('')}</div>
  ${gradeSelect()}</div>
  <nav>${navs.map(([id,i,name])=>`<button data-action="${id}" class="${(modalKind||mode)===id?'active':''}">${icon(i,23)}<span>${name}</span></button>`).join('')}</nav>
  <div class="tools">
   <button class="starCount" data-action="progress" aria-label="${L('我的星星','Stars earned')} ${starTotal()}">${star}<b>${starTotal()}</b></button>
   <button class="circle" aria-pressed="${state.audio}" aria-label="${audioLabel}" title="${audioLabel}" data-action="sound">${icon(state.audio?'sound':'mute',23)}</button>
   <button data-action="lang" class="lang" aria-label="${L('Switch to English','切换为中文')}">${icon('globe',20)} ${L('English','中文')}</button>
  </div></div>`
}
function route(mobile){
 const d=mobile?'M29 17 Q45 5 61 14 M80 24 Q92 29 80 35 M66 47 Q52 44 40 48 M31 57 Q37 71 53 71':'M252 363 C305 352 298 219 418 286 M579 292 C662 246 675 380 751 355 M774 392 C722 507 568 363 512 469 S425 500 397 583 M410 696 Q487 795 587 696'
 return `<svg aria-hidden="true" class="routes ${mobile?'port':'wide'}" viewBox="0 0 ${mobile?'100 100':'1000 1000'}" preserveAspectRatio="none"><path d="${d}"/><path d="${d}"/></svg>`
}
