'use strict';
let course=Object.create(null)
const curricula={
 6:{levels,course},
 7:{levels:[],course:Object.create(null)},
 8:{levels:[],course:Object.create(null)}
}
function register(n,data){course[n]=data}
function registerGrade(g,n,island,code,title,data){
 const target=curricula[g]
 if(target.course[n])throw new Error(`Duplicate grade ${g} lesson ${n}`)
 target.levels[n-1]={island,code,title,topics:data.labs.map(l=>l.title)}
 target.course[n]=data
}
function journey(){
 const n=levelOf(current),i=islandOf(current),c=challenge(current),last=n===22
 const prior=c?n:n-1
 let previous=prior?goBtn(key(prior),`<small>${L('上一关','Previous')} · ${levelName(prior)}</small><b>${courseTitle(prior)}</b>`,'jumpPrev'):`<button class="jumpPrev" data-action="map"><small>${L('回到地图','Back to map')}</small><b>${L('自由选关','Pick a level')}</b></button>`
 const upcoming=last?(c?'1':'c4'):key(n+1)
 const after=goBtn(upcoming,`<small>${!last?L('下一关','Next')+' · '+levelName(n+1):c?L('从头探索','Restart route'):L('最后一站','Final stop')}</small><b>${challenge(upcoming)?L('理财岛综合挑战','Money challenge'):courseTitle(levelOf(upcoming))}</b>`,'jumpNext')
 return `<div class="journey">${previous}<div class="miniTrack">${groups[i].map(j=>goBtn(key(j),`<span class="sr-only">${levelName(j)} · ${courseTitle(j)}</span><span aria-hidden="true">${j}</span>`,j===n&&!c?'now':finished(j)?'cleared':'')).join('')}
 ${goBtn('c'+i,`<span class="sr-only">${label(islands[i])} · ${L('综合挑战','Challenge')}</span>${icon('cup',20)}`,c?'now':'cupBtn')}</div>${after}</div>`
}
function nextActions(){
 const i=islandOf(current),n=levelOf(current),last=n===groups[i].at(-1)
 const challengeBtn=last&&!challenge(current)?goBtn('c'+i,icon('cup',18)+label(islands[i])+L('综合挑战',' challenge'),'soft'):''
 const extra=current==='t'?goBtn('20',L('继续第 20 关 · 其他面积','More in Level 20 · Area'),'soft'):''
 const next=n===22?(challenge(current)?goBtn('1',L('回到第 1 关','Back to Level 1'),'teal'):''):goBtn(key(n+1),`${L('下一关','Next')} · ${n+1} ${courseTitle(n+1)}`,'teal')
 return `<div class="nextActions">${extra}${challengeBtn}${next}</div>`
}
function parts(){
 if(grade!==6||levelOf(current)!==20||challenge(current))return ''
 return `<div class="parts">${goBtn('t',L('梯形剪拼','Trapezoid'),'t'===current?'selected':'')}${goBtn('20',L('其他面积与展开图','Other areas and nets'),'20'===current?'selected':'')}</div>`
}
function startRound(seed=Math.floor(Math.random()*4294967296)){
 if(current==='t')return newQuiz()
 let n=seed
 // Seed for repeatable classroom exercises only.
 roundRandom=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}
 try{return {...createRound(),seed}}finally{roundRandom=Math.random}
}
function createRound(){
 const mixed=challenge(current),group=groups[islandOf(current)]
 let ids=mixed?shuffle(group):Array(5).fill(+current)
 const problems=Array.from({length:5},(_,i)=>{
  const n=ids[i%ids.length]
  const item=course[n].questions[i]()
  item.origin=n;item.lab=item.lab??0
  if(item.choices)item.order=shuffle(item.choices.map((_,j)=>j))
  return item
 })
 return {problems,i:0,hints:0,solved:false,draft:'',mistakes:0}
}
function shuffle(xs){
 const out=xs.slice()
 for(let j=out.length-1;j>0;j--){const i=rand(0,j);[out[i],out[j]]=[out[j],out[i]]}
 return out
}
function lesson(){
 $('#live').textContent=''
 cancelAnimationFrame(animation)
 const mixed=challenge(current)
 if(mixed&&state.step!==4)state.step=3
 const k=state.step,i=islandOf(current),n=levelOf(current),t=current==='t'
 state.seen=true
 if(!state.visited.includes(k))state.visited.push(k)
 if(state.resumeRound){
  const {seed,...answers}=state.resumeRound
  state.quiz={...startRound(seed),...answers}
  delete state.resumeRound
  delete state.importedReview
 }
 if(k===3&&!state.quiz){
  if(state.importedReview){state.review=[];delete state.importedReview}
  state.quiz=startRound()
 }
 if(!mixed&&!t&&state.lab>=course[n].labs.length)state.lab=0
 const code=mixed?'':t?'E2.4':k===1||k===2?course[n].labs[state.lab].code:levels[n-1].code
 const caption=mixed?L('综合挑战','Challenge'):levelName(n)
 const title=mixed?viewTitle(current):t?label(levels[19].topics[0]):courseTitle(n)
 const titleEn=mixed?'':t?'Area of a trapezoid':levels[n-1].title[1]
 const lessonBody=t?[story,lab,example,practice,finishLesson]:[intro,explore,rulePage,roundPage,summary]
 main.className='lesson-page'
 main.innerHTML=`<div class="classroom">
 ${journey()}
 <div class="lesson-top">
 <div class="headBlock">
 <button class="crumb" data-island="${i}">${badge(i)} ${label(islands[i])} <i>·</i> ${caption} ${code?`<span>${code}</span>`:''}</button>
 <h1>${title} ${state.en||mixed?'':`<small>${titleEn}</small>`}</h1>
 </div>
 ${mixed?`<button class="soft" data-island="${i}">${icon('book',18)}${L('回顾本岛','Review island')}</button>`:`<div class="steps">${steps.map((s,j)=>`<button data-step="${j}" class="${k===j?'now':state.visited.includes(j)?'past':''}" ${k===j?'aria-current="step"':''}><span>${k!==j&&state.visited.includes(j)?icon('check',18):j+1}</span>${label(s)}</button>`).join('')}</div>`}</div>
 ${parts()}
 ${!mixed&&!t&&[1,2].includes(k)?labTabs():''}
 <section class="card ${['story','experiment','example','practice','results'][k]} ${t?'trapezoid':'general'}">${lessonBody[k]()}</section>
 ${k===4?'':`<div class="underPaths">${n===groups[i].at(-1)&&!mixed?goBtn('c'+i,icon('cup',18)+L('试试本岛综合挑战','Try the island challenge'),'challengeGo'):''}${n<22?goBtn(key(n+1),`${L('下一关','Next')} · ${n+1} ${courseTitle(n+1)}`,'underNext'):''}</div>`}
 </div>`
 const selected=main.querySelector('.labTabs [aria-pressed="true"]')
 if(selected){
  const strip=selected.parentElement
  if(strip.scrollWidth>strip.clientWidth){
   const offset=selected.getBoundingClientRect().left-strip.getBoundingClientRect().left
   strip.scrollLeft+=offset-(strip.clientWidth-selected.offsetWidth)/2
  }
 }
 if(t&&k===1)updateDiagram()
 if(k===3)t?bindQuiz():bindRound()
 if(!t&&k===1)refreshLab()
 mountVoice()
 save()
}
function changeStep(k){
 if(k===3&&state.quiz?.i===4&&state.quiz.solved&&state.completed&&state.step!==3){state.quiz=startRound();state.review=[]}
 state.step=k;lesson();toTop()
}
function intro(){
 const obj=course[current],idx=islandOf(current)
 return `<div class="illustration isleScene scene${idx}" aria-hidden="true"><div></div><img src="art/maple.webp" alt=""></div>
 <div class="storyText">
 <h2>${label(obj.labs[0].title)}</h2>
 <p>${label(obj.story)}</p>
 <div class="lessonLinks">${obj.labs.map((l,j)=>`<button data-lab="${j}"><span>${j+1}</span>${label(l.title)}</button>`).join('')}</div>
 ${stepBtn(1,L('动手探索','Explore'),'primary','play')}
 </div>`
}
function labTabs(){
 return `<div class="labTabs">${course[current].labs.map((l,j)=>`<button data-lab="${j}" aria-pressed="${j===state.lab}">${j+1} · ${label(l.title)}</button>`).join('')}</div>`
}
const initialValues=obj=>obj.controls.map(c=>Array.isArray(c[2])?c[3]??0:c[4])
function control(c,j,vals){
 const [zh,en,min,max,init,step=1]=c
 const name=L(zh,en),val=vals[j]
 const title=`<span>${name} ${L(`<small>${en}</small>`,'')}</span>`
 if(Array.isArray(min))return `<label class="choose">${title}<select data-knob="${j}" aria-label="${name}">${min.map((o,i)=>`<option value="${i}" ${val===i?'selected':''}>${label(o)}</option>`).join('')}</select></label>`
 return `<div class="control rangeBlock ${['a','b','h'][j%3]}"><label for="param${j}">${title}</label><output id="val${j}">${val}</output>
 <div class="rangeLine"><button class="adjust" aria-label="${L('减少 ','Decrease ')+name}" data-adjust="${j}" data-inc="-1">${icon('minus',17)}</button>
 <input id="param${j}" aria-label="${name}" type="range" data-knob="${j}" min="${min}" max="${max}" value="${val}" step="${step}">
 <button class="adjust" data-adjust="${j}" data-inc="1" aria-label="${L('增加 ','Increase ')+name}">${icon('plus',17)}</button></div></div>`
}
function explore(){
 const obj=course[current].labs[state.lab],vals=state.params[state.lab]??=initialValues(obj)
 return `<div class="modelArea"><div class="modelHead"><h2>${label(obj.title)}</h2><button class="reset" data-action="reset-lab">${icon('repeat',17)}${L('重置','Reset')}</button></div>
 <div class="gridPaper"><div class="labViz" id="labView"></div></div></div>
 <div class="labSide"><h3>${L('动手试一试','Try a change')}</h3>
 ${obj.controls.map((c,j)=>control(c,j,vals)).join('')}
 <div class="actions">${stepBtn(2,L('看规律和例题','See the rule'),'primary','bulb')}</div></div>`
}
function refreshLab(){
 const obj=course[current].labs[state.lab],vals=state.params[state.lab]??=initialValues(obj)
 obj.controls.forEach((c,j)=>{
  const input=$(`[data-knob="${j}"]`)
  if(!input)return
  const v=vals[j]
  input.value=v
  if(!Array.isArray(c[2])){
   $(`#val${j}`).textContent=v.toLocaleString('en-CA',{maximumFractionDigits:6})
   input.style.setProperty('--fill',`${(v-c[2])*100/(c[3]-c[2])}%`)
   for(const b of input.parentElement.querySelectorAll('button'))b.disabled=b.dataset.inc==='1'?v>=c[3]:v<=c[2]
  }
 })
 $('#labView').innerHTML=obj.draw(...vals)
 save()
}
function rulePage(){
 const obj=course[current].labs[state.lab],next=course[current].labs[state.lab+1]
 return `<div class="modelArea">
 <h2>${label(obj.title)}</h2><div class="gridPaper"><div class="labViz">${obj.draw(...(state.params[state.lab]??initialValues(obj)))}</div></div>
 ${stepBtn(1,L('再试一试','Explore again'),'soft','repeat')}</div>
 <div class="solution">
 <h2>${L('记住这一句','Here’s the rule')}</h2><div class="formula">${label(obj.rule)}</div>
 <div class="worked"><b>${L('例题','Example')}</b><p>${label(obj.example)}</p></div>
 <div class="actions">${next?`<button data-lab="${state.lab+1}" class="primary">${L('下一小节','Next topic')} · ${label(next.title)}</button>`:''}
 ${stepBtn(3,L('练一练','Practise'),next?'soft':'primary','pencil')}</div></div>`
}
function roundPage(){
 const {problems,i,solved,hints}=state.quiz,p=problems[i]
 const prompt=label(p.ask)
 const source=challenge(current)?`${levelName(p.origin)} · ${courseTitle(p.origin)}`:label(p.skill)
 const fig=label(p.figure)
 return `<div class="modelArea problem">
 <div class="modelHead"><h2>${L(`第 ${i+1} / 5 题`,`Question ${i+1} of 5`)}</h2>
 <div class="questionStars">${problems.map((_,n)=>`<span class="${n<i+Number(solved)?'lit':''}">${star}</span>`).join('')}</div></div>
 <div class="prompt"><div class="questionType">${source}</div><h2>${prompt}</h2>
 ${fig?`<div class="labViz promptFig">${fig}</div>`:''}
 ${hints&&!solved?`<div class="labViz hintPic">${label(p.pic)}</div>`:''}</div>
 </div><div class="quizSide">
 ${solved?`<div class="success" role="status">${star} ${L('做对了！','You got it!')}<div>${label(p.why)}</div></div><button data-action="next" class="primary">${i===4?L('查看小结','See results'):L('下一题','Next question')}</button>`:
 `${p.choices?`<div class="answers">${p.order.map((j,pos)=>`<button data-choice="${j}"><span>${'ABCD'[pos]}</span><div>${label(p.choices[j])}</div></button>`).join('')}</div>`:
 `<label class="answerTitle" for="answer">${L('你的答案','Your answer')}</label><div class="answerRow"><div><input id="answer" type="text" inputmode="decimal" autocomplete="off" maxlength="32" placeholder="${L('填数字','Number')}"><span>${label(p.unit)}</span></div>
 <button class="teal" data-action="verify">${icon('check',19)}${L('检查','Check')}</button></div>
 ${Number(p.answer)<0||/负|整数|坐标|数轴|integer|coordinate|negativ/i.test(source+prompt)?`<button class="negative" data-action="sign">± ${L('切换正负','Change sign')}</button>`:''}`}
 <div id="validation" role="status"></div>
 ${hints?`<div class="help" role="status"><b>${icon('bulb',20)} ${hints===1?L('看图再试试','Try this picture'):L('一起分步想','Step by step')}</b>${label(hints===1?p.hint:p.steps)}</div>`:''}
 ${hints<2?`<button class="hint" data-action="hint">${icon('bulb',20)}${hints?L('看看步骤','See the steps'):L('给我图形提示','Show a visual hint')}</button>`:`<button class="hint" data-go="${p.origin}" data-dest="${p.lab}">${icon('book',18)} ${L('回顾这个知识点','Review this topic')}</button>`}`}
 </div>`
}
function bindRound(){
 const el=$('#answer')
 if(!el)return
 el.value=state.quiz.draft
 el.oninput=()=>{state.quiz.draft=el.value;$('#validation').textContent='';save()}
 el.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();gradeRound()}}
}
function parseNumeric(raw){
 const t=raw.normalize('NFKC').replace(/[−–]/g,'-').trim().replace(/。/g,'.')
 if(!/^[-+]?(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?|\.\d+)$/.test(t))return null
 return Number(t.replace(/,/g,''))
}
function gradeRound(choice){
 const q=state.quiz,p=q.problems[q.i]
 if(q.solved)return
 const value=p.choices?choice:parseNumeric($('#answer').value)
 if(value===null){
  $('#validation').textContent=L('请填数字，小数用点隔开。','Enter a number using a decimal point.')
  $('#answer').focus();return
 }
 const tolerance=Math.min(1e-9,Math.abs(p.answer)*1e-10)
 if(!Number.isFinite(value)||!Number.isFinite(p.answer)||Math.abs(value-p.answer)>tolerance){
  q.mistakes++;q.draft='';giveHint(true);return
 }
 q.solved=true;state.stars=Math.max(state.stars,q.i+1)
 if(q.i===4)state.completed=true
 save();nav();lesson();sound('good');celebrate()
 $('#live').textContent=L('答对了！','That’s right!')
}
function reviewTopics(){
 const rows=[]
 const add=(id)=>{
  const rec=book.records[id]
  if(!rec?.quiz && rec?.importedReview){
   for(const {origin,lab,skill} of rec.importedReview){
    const name=label(skill)
    if(!rows.some(r=>r.name===name))rows.push({origin,lab,name})
   }
  }
  if(!rec?.quiz)return
  rec.review.forEach(index=>{
   const p=rec.quiz.problems[index]
   if(!p)return
   const origin=id==='t'?'t':p.origin,lab=p.lab??0
   let name=id==='t'?label(skills[index]):label(p.skill)
   if(!rows.some(r=>r.name===name))rows.push({origin,lab,name})
  })
 }
 add(current)
 if(challenge(current))for(const n of groups[islandOf(current)]){add(String(n));if(grade===6&&n===20)add('t')}
 return rows.length?`<div class="review"><b>${L('可以再练的知识点','What to revisit')}</b><div class="reviewLinks">${rows.map(r=>`<button data-go="${r.origin}" data-dest="${r.lab}">${icon('book',16)}${r.name}</button>`).join('')}</div></div>`:''
}
function summary(){
 const review=reviewTopics()
 return `<div class="finishBody"><img src="art/maple.webp" alt="${L('小枫','Maple')}"><div>
 <div class="starGrid">${star.repeat(5)}</div>
 <h2>${viewTitle(current)} · ${L('完成！','Complete!')}</h2>
 ${review||`<p>${L('5 道题都独立答对了！挑一道讲给小枫听吧。','All five on your own! Pick one and explain it to Maple.')}</p>`}
 ${nextActions()}
 <div class="actions"><button class="soft" data-action="map">${icon('map',19)}${L('回到地图','Map')}</button>
 <button class="soft" data-action="new">${icon('repeat',19)}${L('再练 5 题','5 more questions')}</button></div></div></div>`
}
function courseClick(b){
 const {step,lab,action,adjust,inc,choice}=b.dataset
 if(step!=null){sound();changeStep(+step);return}
 if(lab!=null){state.lab=+lab;sound();changeStep(1);return}
 if(adjust!=null){
  const el=$(`#param${adjust}`)
  inc==='1'?el.stepUp():el.stepDown()
  state.params[state.lab][+adjust]=Number(el.value);refreshLab();return
 }
 if(choice!=null){gradeRound(+choice);return}
 switch(action){
  case 'reset-lab':state.params[state.lab]=initialValues(course[current].labs[state.lab]);refreshLab();sound();break
  case 'sign':{
   const el=$('#answer')
   el.value=el.value.startsWith('-')?el.value.slice(1):'-'+el.value
   el.oninput();el.focus();break
  }
  case 'verify':gradeRound();break
  case 'hint':giveHint();break
  case 'next':nextQuestion();break
  case 'new':state.quiz=startRound();state.review=[];changeStep(3);sound();break
 }
}
document.addEventListener('input',e=>{
 const k=e.target.dataset.knob
 if(k==null)return
 state.params[state.lab][+k]=Number(e.target.value)
 refreshLab()
})
