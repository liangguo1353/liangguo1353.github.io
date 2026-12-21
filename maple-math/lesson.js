'use strict';
const stepBtn=(n,txt,css='primary',i='')=>`<button class="${css}" data-step="${n}">${i?icon(i,20):''}${txt}</button>`
const buddy=(msg)=>`<div class="buddy"><img src="art/maple.webp" alt="${L('小枫','Maple')}"><div>${msg}</div></div>`
function lesson(){
 $('#live').textContent='' 
 cancelAnimationFrame(animation)
 const k=state.step
 state.seen=true
 if(k===3&&!state.quiz)state.quiz=newQuiz()
 save()
 main.className='lesson-page'
 main.innerHTML=`<div class="classroom">
 <div class="lesson-top">
  <div><button data-island="3" class="crumb">${badge(3)} ${label(islands[3])} <i>·</i> ${levelName(20)} <span>E2.4</span></button>
  <h1>${label(lessonTitle)}${L('<small>Area of a trapezoid</small>','')}</h1></div>
  <div class="steps">${steps.map((step,i)=>`<button data-step="${i}" class="${k===i?'now':i<k?'past':''}" ${k===i?'aria-current="step"':''}><span>${i<k?icon('check',18):i+1}</span>${label(step)}</button>`).join('')}</div>
 </div>
 <section class="card ${['story','experiment','example','practice','results'][k]}">
 ${[story,lab,example,practice,finishLesson][k]()}</section>
 </div>`
 if(k===1)updateDiagram()
 if(k===3)bindQuiz()
}
function story(){
 return `<div class="illustration"><img src="art/festival.webp" alt="${L('小枫在安省枫糖节的摊位上举起一块梯形布。','Maple holds a trapezoid banner at an Ontario maple syrup festival.')}"></div>
 <div class="storyText">
 <h2>${L('枫糖节的小旗','A flag for the maple festival')}</h2>
 <p>${L('安大略的枫糖节就要开始了！小枫给摊位做了一面梯形小旗。','It’s maple syrup season in Ontario! Maple made a trapezoid flag for the festival stand.')}</p>
 <p>${L('旗子的上底（top base）是 <b>6 cm</b>，下底（bottom base）是 <b>10 cm</b>，高（height）是 <b>4 cm</b>。','The top base is <b>6 cm</b>, the bottom base is <b>10 cm</b>, and the height is <b>4 cm</b>.')}</p>
 <div class="callout">${icon('bulb',25)}${L('这面小旗用了多少平方厘米的布？','How many square centimetres of fabric did Maple use?')}</div>
 ${stepBtn(1,L('动手剪拼','Try it yourself'),'primary','scissors')}
 </div>`
}
const measures={a:[3,8,'上底','Top base'],b:[9,14,'下底','Bottom base'],h:[3,8,'高','Height']}
function sliders(){
 return Object.entries(measures).map(([key,[min,max,z,e]])=>`<label class="control ${key}">
 <span>${L(z+` <small>${e}</small>`,e)}</span><output id="out-${key}">${state[key]} cm</output>
 <input aria-label="${L(z,e)}" type="range" data-dim="${key}" min="${min}" max="${max}" value="${state[key]}" step="1">
 </label>`).join('')
}
function lab(){
 return `<div class="modelArea">
 <div class="modelHead"><h2 id="modelTitle"></h2><button class="reset" data-action="reset">${icon('repeat',18)}${L('重置','Reset')}</button></div>
 <div class="gridPaper"><div id="model"></div></div>
 <div class="equation" id="expression" aria-live="polite"></div>
 </div>
 <div class="labSide">
 <h3>${L('拖动滑块，改变小旗','Change the flag')}</h3>
 ${sliders()}
 <div id="instruction"></div>
 <div class="actions" id="foldActions"></div>
 </div>`
}
function updateDiagram(){
 const {a,b,h,fold:k}=state
 const A=area(state)
 $('#modelTitle').textContent=label([['沿半高剪开','Cut halfway up'],['上半片转半圈','Turn the top half 180°'],['拼成平行四边形','A parallelogram!']][k])
 $('#model').innerHTML=frame(state,{turn:k===2?1:0,separate:k===1?1:0})
 for(const key of Object.keys(measures)){
  let el=$(`[data-dim="${key}"]`)
  el.value=state[key]
  el.style.setProperty('--fill',`${100*(state[key]-el.min)/(el.max-el.min)}%`)
  el.setAttribute('aria-valuetext',state[key]+' cm')
  $(`#out-${key}`).textContent=`${state[key]} cm`
 }
 $('#expression').innerHTML=[
  `${L('剪线离底边','Cut height')} <b>${h} ÷ 2 = ${h/2} cm</b>`,
  `${L('两片的高','Heights')} <b>${h/2} + ${h/2} = ${h} cm</b>`,
  `${L('面积','Area')} <b>(${a} + ${b}) × ${h/2} = ${A} cm²</b>`
 ][k]
 $('#instruction').innerHTML=buddy(label([
  ['两条底互相平行（parallel）。沿虚线剪开，两片能拼成什么？','The bases are parallel. Cut on the dashed line. What shape can the pieces make?'],
  ['让橙色这片绕红点转 180°。猜猜两条底会拼到哪里？','Turn the orange piece 180° around the red dot. Where will the bases meet?'],
  [`拼成平行四边形（parallelogram），底 ${b+a} cm，高 ${h/2} cm，面积不变！`,`The new base is ${b+a} cm and the height is ${h/2} cm. Both pieces are here, so the area stays the same!`]
 ][k]))
 $('#foldActions').innerHTML=k===2?`<button data-action="again" class="soft">${icon('repeat',18)}${L('再拼一次','Try again')}</button>${stepBtn(2,L('看规律','See the rule'))}`:
 `<button class="primary" data-action="transform">${icon(k?'repeat':'scissors',22)}${k?L('旋转 180° 拼好','Rotate 180°'):L('沿虚线剪开','Cut on the line')}</button>`
}
function example(){
 let flag={a:6,b:10,h:4}
 return `<div class="modelArea"><h2>${L('小旗用了多少布？','How much fabric?')}</h2>
 <div class="proof">
 <div>${frame(flag)}<b>${L('梯形','Trapezoid')}</b></div><span class="equals">=</span>
 <div>${frame(flag,{turn:1})}<b>${L('平行四边形','Parallelogram')}</b></div>
 </div><p class="proof-caption">${L('剪拼前后，两块布的总面积不变。','The two pieces cover the same area before and after the turn.')}</p></div>
 <div class="solution">
 <h2>${L('记住这一句','Here’s the rule')}</h2>
 <div class="formula">${L('梯形面积 =（上底 + 下底）× 高 ÷ 2','Area = (top base + bottom base) × height ÷ 2')}</div>
 <ol class="solSteps">
 <li>${L('把两条底拼在一起','Join the bases')}<b>10 + 6 = 16 cm</b></li>
 <li>${L('剪开后，高只剩原来的一半','Halve the height')}<b>4 ÷ 2 = 2 cm</b></li>
 <li>${L('底乘高就是面积（area）','Multiply base by height')}<b>16 × 2 = 32 cm²</b></li></ol>
 <div class="actions">${stepBtn(1,L('再试一试','Explore again'),'soft')}${stepBtn(3,L('练一练','Practise'),'primary','pencil')}</div></div>`
}
function changeStep(k){
 if(k===3&&state.quiz?.i===4&&state.quiz.solved&&state.completed&&state.step!==3){state.quiz=newQuiz();state.review=[]}
 state.step=k;lesson();toTop()
}
document.addEventListener('input',e=>{
 const key=e.target.dataset.dim
 if(key&&Object.hasOwn(measures,key)){
  cancelAnimationFrame(animation);state[key]=e.target.valueAsNumber;save();updateDiagram()
 }
 if(e.target.id==='answer'&&state.quiz&&!state.quiz.solved){
  state.quiz.draft=e.target.value.replace(/[^0-9.,，。０-９ ．]/g,'').slice(0,14)
  if($('#validation'))$('#validation').textContent=''
  save()
 }
})
function lessonClick(b){
 if(b.dataset.step!=null){sound();changeStep(+b.dataset.step);return}
 switch(b.dataset.action){
  case 'transform':{
   const from=state.fold
   if(from>=2)return
   cancelAnimationFrame(animation)
   state.fold++;if(state.fold===2)state.experimented=true
   sound(from?'join':'cut');save();updateDiagram();animateShape(from,state.fold)
   break
  }
  case 'again':
  case 'reset':
   cancelAnimationFrame(animation)
   state.fold=0
   if(b.dataset.action==='reset')Object.assign(state,{a:6,b:10,h:4})
   save();sound();updateDiagram();break
  case 'verify':checkAnswer();break
  case 'hint':giveHint();break
  case 'next':nextQuestion();break
  case 'new':state.quiz=newQuiz();state.review=[];changeStep(3);sound();break
 }
}
