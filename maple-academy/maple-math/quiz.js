'use strict';
const skills=[
 ['找出两条平行的底，拼出新底','Identify and join the parallel bases'],
 ['沿半高剪开，求拼图的高','Halve the height after cutting'],
 ['用新底乘新高求面积','Multiply the new base and height'],
 ['计算带半个平方单位的面积','Find areas with half square units'],
 ['从面积和两条底反推原高','Find the height from the area and bases']
]
// Saved rounds contain an exercise seed, never generated HTML.
let roundRandom = Math.random
const rand=(lo,hi)=>lo+Math.floor(roundRandom()*(hi-lo+1))
function newQuiz(){
 const problems=[
  {a:rand(3,6),b:rand(7,10),h:rand(3,6),u:'cm'},
  {a:rand(4,7),b:rand(8,12),h:2*rand(2,5),u:'cm'},
  {a:rand(4,8),b:rand(9,14),h:2*rand(2,4),u:'cm'},
  {a:rand(2,4)*2,b:rand(5,7)*2+1,h:rand(2,4)*2-1,u:'m'},
  {a:rand(3,7),b:rand(8,13),h:2*rand(2,5),u:'m'}
 ]
 return {problems,i:0,hints:0,solved:false,draft:'',mistakes:0}
}
function expected(i,p){return [p.a+p.b,p.h/2,area(p),area(p),p.h][i]}
function unit(i,p){return p.u+([2,3].includes(i)?'²':'')}
function question(i,p){
 let {a,b,h}=p
 return label([
  [`把梯形沿半高剪开，拼成平行四边形。新底长多少厘米？`,`Cut the trapezoid halfway up and rearrange it into a parallelogram. How long is the new base?`],
  [`这块布高 ${h} cm。沿半高剪开并拼好后，平行四边形的高是多少？`,`The fabric is ${h} cm tall. After cutting halfway up and rearranging, how tall is the parallelogram?`],
  ['小枫又做了一面小旗。这次用了多少平方厘米的布？','Maple makes another flag. How many square centimetres of fabric does it take?'],
  ['社区冰场旁有一块梯形花圃。它的面积是多少平方米？','A trapezoid flower bed sits next to the community rink. What is its area in square metres?'],
  [`学校的梯形菜园面积是 ${area(p)} m²。两条底之间的垂直距离是多少米？`,`The school garden covers ${area(p)} m². What is the perpendicular distance between its parallel bases?`]
 ][i])
}
function hintText(i,p,n){
 const {a,b,h}=p
 const pictures=[
  ['看看下方的蓝线和橙线。哪两段接在了一起？','Follow the blue and orange segments along the bottom. Which lengths joined?'],
  ['看这两块布。每一块的高占原高的几分之几？','Look at the two pieces. What fraction of the height does each piece have?'],
  ['试试把它当作平行四边形。底边和紫色的高分别是多少？','Look at the rearranged flag. Can you find its base and purple height?'],
  ['看拼好的新图形。紫色的高有半米，别把这半米漏掉。','Watch the purple height. It includes half a metre. Keep that half in your calculation.'],
  ['紫色虚线表示高。另两条彩色线是底，先想想拼好后的底有多长。','The purple line is the height. Use the two coloured bases to work out the new base first.']
 ]
 const steps=[
  [[`上底是 ${a} cm，下底是 ${b} cm。`,`The bases measure ${a} cm and ${b} cm.`],[`拼好的底由这两段组成。算一算 ${b} + ${a}。`,`Join them end to end. Calculate ${b} + ${a}.`]],
  [[`原高是 ${h} cm，剪线正好在中间。`,`The original height is ${h} cm. The cut is halfway up.`],[`两片拼在旁边，取一片的高。算一算 ${h} ÷ 2。`,`The pieces sit side by side. Find one height with ${h} ÷ 2.`]],
  [[`新底长 ${b} + ${a} = ${b+a} cm。`,`New base = ${b} + ${a} = ${b+a} cm.`],[`新高是 ${h} ÷ 2 = ${h/2} cm。`,`New height = ${h} ÷ 2 = ${h/2} cm.`],[`试着算 ${b+a} × ${h/2}。`,`Try multiplying ${b+a} × ${h/2}.`]],
  [[`先加两底，得到 ${b+a} m。`,`Add the bases to get ${b+a} m.`],[`先乘原高 ${h}，得到 ${h*(b+a)}。`,`Multiply by the full height ${h} to get ${h*(b+a)}.`],[`最后把乘积除以 2，保留小数。`,`Halve the product. Keep the decimal part.`]],
  [[`两底相加，新底是 ${a+b} m。`,`The joined base measures ${a+b} m.`],[`用 ${area(p)} ÷ ${a+b} 算出拼好后的高。`,`Divide ${area(p)} by ${a+b} to find the new height.`],['新高只有原高的一半。再乘 2，就能还原原高。','The new height is half the original. Multiply it by 2 to get back to the original height.']]
 ]
 if(n===1)return label(pictures[i])
 return `<ol>${steps[i].map(pair=>`<li>${label(pair)}</li>`).join('')}</ol>`
}
function solutionMath(i,p){
 const {a,b,h}=p
 return [`${b} + ${a}`,`${h} ÷ 2`,`(${b} + ${a}) × ${h} ÷ 2`,`(${b} + ${a}) × ${h} ÷ 2`,`${area(p)} ÷ (${b} + ${a}) × 2`][i]+` = ${expected(i,p)} ${unit(i,p)}`
}
function practice(){
 const {i,problems,hints,solved}=state.quiz,p=problems[i]
 const turn=(hints||solved)&&[0,2,3].includes(i)?1:0
 const focus=hints?[0,4].includes(i)?'base':'height':''
 const encouragement=label([
  ['接得正好！','Perfect fit!'],['你找对了新高！','You found the new height!'],['小旗做好了！','Flag complete!'],['半平方米也算上了！','You kept that half square metre!'],['你会倒着推理了！','Great work thinking backwards!']
 ][i])
 const picture=frame(p,{u:p.u,turn,focus,separate:i===1&&hints?1:0,hideHalf:i===1&&!solved,hiddenHeight:i===4&&!solved,hideSum:!solved&&i===0})
 return `<div class="modelArea">
  <div class="modelHead"><h2>${L(`第 ${i+1} / 5 题`,`Question ${i+1} of 5`)}</h2>
  <div class="questionStars" aria-label="${L('本轮星星','Stars this round')} ${i+Number(solved)}">${problems.map((_,n)=>`<span class="${n<i+Number(solved)?'lit':''}">${star}</span>`).join('')}</div></div>
  <div class="gridPaper">${picture}</div>
  <div class="figCaption">${i===1&&hints?L('沿半高剪开','Cut halfway up'):turn?L('剪拼后 · 平行四边形','Rearranged · Parallelogram'):L('剪拼前 · 梯形','Original · Trapezoid')}${i===4?` · ${L('面积','Area')} ${area(p)} m²`:''}</div>
 </div>
 <div class="quizSide">
  <h2>${question(i,p)}</h2>
  ${solved?`<div class="success" role="status">${star} ${encouragement}<div>${solutionMath(i,p)}</div></div>
  <button data-action="next" class="primary">${i<4?L('下一题','Next question'):L('查看小结','See results')}</button>`:
  `<div class="answerRow"><div><input id="answer" type="text" autocomplete="off" autocapitalize="off" inputmode="decimal" maxlength="14" aria-label="${L('输入答案','Enter answer')}" placeholder="${L('填数字','Number')}"><span>${unit(i,p)}</span></div>
   <button class="teal" data-action="verify">${icon('check',20)}${L('检查','Check')}</button></div>
   <div id="validation" role="status"></div>
   ${hints?`<div class="help" role="status"><b>${icon('bulb',20)} ${hints===1?L('看图再试试','Try this picture'):L('一起分步想','One step at a time')}</b>${hintText(i,p,hints)}</div>`:''}
   ${hints<2?`<button class="hint" data-action="hint">${icon('bulb',20)}${hints?L('看看步骤','See the steps'):L('给我图形提示','Show a visual hint')}</button>`:stepBtn(1,L('回去试试剪拼','Revisit the model'),'hint','scissors')}`}
 </div>`
}
function bindQuiz(){
 let el=$("#answer")
 if(el){
  el.value=state.quiz.draft
  el.addEventListener('keydown',e=>{
   if(e.key==='Enter'&&!e.isComposing){e.preventDefault();checkAnswer()}
  })
 }
}
function numberInput(v){
 let s=v.normalize('NFKC').trim().replace(/[。]/g,'.')
 if(!/^(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)$/.test(s))return null
 return Number(s)
}
function checkAnswer(){
 const q=state.quiz
 if(q.solved||!$('#answer'))return
 const v=numberInput($('#answer').value)
 if(v===null){
  $('#validation').textContent=L('请只写数字，小数用点隔开。','Use digits and a decimal point only.')
  $('#answer').focus();return
 }
 if(v!==expected(q.i,q.problems[q.i])){
  q.mistakes++;q.draft='';giveHint(true);return
 }
 q.solved=true;state.stars=Math.max(state.stars,q.i+1)
 if(q.i===4)state.completed=true
 save();nav();lesson();sound('good');celebrate()
 $('#live').textContent=L('答对了！','That’s right!')
}
function giveHint(wrong=false){
 let q=state.quiz
 if(!state.review.includes(q.i))state.review.push(q.i)
 q.hints=Math.min(q.hints+1,2)
 save();lesson();sound('hint')
 if(wrong){
  $('#validation').textContent=q.mistakes>2?L('别急，每次只算一步。','Take your time. Work on one step at a time.'):L('很好的尝试！看看提示再来。','Good try! Use the hint and try again.')
  if(matchMedia('(pointer: fine)').matches)$('#answer')?.focus({preventScroll:true})
 }
}
function nextQuestion(){
 if(!state.quiz.solved)return
 if(state.quiz.i<4){
  Object.assign(state.quiz,{i:state.quiz.i+1,solved:false,hints:0,draft:'',mistakes:0});sound();changeStep(3)
 }else{changeStep(4);sound('finish');celebrate()}
}
function reviewList(){
 return `<div class="review"><b>${L('本轮可以再练的知识点','What to revisit this round')}</b><ul>${state.review.map(i=>`<li>${label(skills[i])}</li>`).join('')}</ul></div>`
}
function finishLesson(){
 return `<div class="finishBody"><img src="art/maple.webp" alt="${L('小枫','Maple')}"><div>
 <div class="starGrid">${star.repeat(5)}</div>
 <h2>${L('梯形面积，学会啦！','Trapezoid lesson complete!')}</h2>
 <p>${L('5 道题都答对了。你能给小枫讲讲，为什么只要除一次 2 吗？','All 5 correct! Can you tell Maple why you only divide by 2 once?')}</p>
 ${state.review.length?reviewList():`<div class="review">${L('这一轮都独立做对了！下次试着画个不同的梯形，再把它剪拼成平行四边形。','You got every question on your own! Try drawing a different trapezoid and rearranging it into a parallelogram.')}</div>`}
 ${nextActions()}<div class="actions"><button data-action="map" class="soft">${icon('map',20)}${L('回到地图','Map')}</button><button class="primary" data-action="new">${icon('repeat',20)}${L('再练 5 题','5 new questions')}</button></div>
 </div></div>`
}
