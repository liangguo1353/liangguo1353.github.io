;(() => {
'use strict'
const sea='#008679', ink='#143451', sun='#ad4b0a', plum='#7147bb', aqua='#d5f4ed',peach='#ffebcd',grey='#deebf2'
const same=s=>[String(s),String(s)]
const iter=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const many=(n,f)=>iter(n,f).join('')
const svg=(h,s)=>`<svg viewBox="0 0 500 ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}</svg>`
const txt=(x,y,t,c=ink,f=19,anchor='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${f}" text-anchor="${anchor}" font-weight="650">${t}</text>`
const rect=(x,y,w,h,c,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const line=(x,y,X,Y,c=ink,w=2)=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const math=s=>`<div class="mathline">${s}</div>`
const note=s=>`<div class="labNote">${s}</div>`
const round=x=>Number(x.toFixed(4))
const signed=n=>`${n<0?'−':'+'} ${Math.abs(n)}`
const wrap=n=>n<0?`(${n})`:String(n)
const term=(n,s='x')=>n===0?'0':n===1?s:n===-1?'−'+s:n+s
const tileRow=(...vals)=>svg(75,vals.map((v,i)=>{const w=480/vals.length;return rect(14+i*w,11,w-8,53,i%2?peach:aqua)+txt(10+w*(i+.5),44,v,i%2?sun:ink,Math.max(17,Math.min(22,1.52*(w-10)/String(v).length)))}).join(''))
const table=(...rows)=>`<table><tbody>${rows.map(r=>`<tr><th>${r[0]}</th>${r.slice(1).map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>`
const N=(zh,en,a,b,v,s=1)=>[zh,en,a,b,v,s]
const S=(zh,en,opts,init=0)=>[zh,en,opts.map(o=>Array.isArray(o)?o:same(o)),init]
const lab=(code,title,controls,draw,rule,example)=>({code,title,controls,draw,rule,example})
const q=(lab,skill,ask,answer,pic,hint,steps,why,extra={})=>({lab,skill,ask,answer,pic,hint,steps,why,...extra})
const add=(g,n,code,title,story,labs,questions)=>registerGrade(g,n,1,code,title,{story,labs,questions})
const pskills=[['重复单元','Repeating core'],['每步变化量','Rate of change'],['补上缺项','Find a missing term'],['比较两个规律','Compare linear patterns'],['反求项号','Solve for the index']]
function compareGraph(a,b,otherA,otherB,n){
 const points=iter(6,i=>[round(a*i+b),round(otherA*i+otherB)])
 const values=points.flat(),step=Math.max(.5,Math.ceil((Math.max(0,...values)-Math.min(0,...values))/5))
 const low=step*Math.floor(Math.min(0,...values)/step),hi=step*Math.ceil(Math.max(0,...values)/step)
 const y=v=>204-173*(v-low)/(hi-low),x=i=>60+i*80
 return svg(247,
 many(Math.round((hi-low)/step)+1,i=>line(56,y(low+i*step),470,y(low+i*step),grey)+txt(43,y(low+i*step)+6,low+i*step,ink,17,'end'))+
 line(59,y(0),476,y(0),'#7094a6')+line(59,26,59,206,'#7094a6')+
 many(6,i=>txt(x(i),232,i,ink,17))+line(x(n),23,x(n),206,'#e99a59',3)+
 many(2,j=>many(5,i=>line(x(i),y(points[i][j]),x(i+1),y(points[i+1][j]),j?plum:sea,3)))+
 many(6,i=>dot(x(i),y(points[i][0]),8,sea)+rect(x(i)-5,y(points[i][1])-5,10,10,plum,1))+
 txt(482,232,'n'))+
 table(['n',0,1,2,3,4,5],['<span style="color:#008679">● A</span>',...points.map(p=>p[0])],['<span style="color:#7147bb">■ B</span>',...points.map(p=>p[1])])+
 math(`n = ${n} · A = ${points[n][0]} · B = ${points[n][1]}`)
}
for(const g of [7,8]){
 const upper=g===8
 add(g,7,'C1.1–C1.4',upper?['有理数与线性变化','Linear patterns with rational numbers']:['初始值与变化率','Initial values and rates'],
 upper?['北安省两座气象站从不同温度开始记录。一个站每小时降温，另一个站以不同速率变化。何时两站读数一样？','Two northern Ontario weather stations start at different temperatures. One cools down each hour. When will both read the same?']:
 ['安大略湖边的两支净滩队已经捡了一些瓶子。接下来每个小时拾到的数量各自固定。哪队能追上另一队？','Two teams have collected bottles on a Lake Ontario beach. Each team now picks up a fixed number per hour. Can one catch the other?'],[
 lab('C1.1–C1.2',['画出数列','Draw a pattern'],[S('类型','Pattern',[['重复','Repeating'],['递增','Growing'],['递减','Shrinking']]),N('起点','Start',upper?-3:5,upper?3:10,upper?0:6,.5),N('步长大小','Step size',.25,1,.5,.25)],
 (k,b,a)=>{const values=iter(6,i=>round(b+a*(k===0?i%3:k===1?i:-i)))
 const lo=Math.min(...values,0),hi=Math.max(...values,0),y=v=>185-139*(v-lo)/(hi-lo)
 return svg(234,line(21,y(0),478,y(0),'#9db4c5')+many(6,i=>{
 const v=values[i],x=47+i*81
 return rect(x-20,Math.min(y(0),y(v)),40,Math.abs(y(v)-y(0)),i<3||k?sea:plum,3)+txt(x,y(v)+(v<0?24:-9),v,ink,17)
 }))+formulaForPattern(k,a,b)},
 ['重复规律（repeating pattern）会循环同一组数，线性规律（linear pattern）每步变化量固定。','A repeating pattern cycles through a core. A linear pattern changes by a fixed amount each step.'],
 upper?['从 1/2 开始每步减 3/4，依次是 0.5、−0.25、−1，y = 0.5 − 0.75n。','Start at 1/2 and subtract 3/4 per step. The terms are 0.5, −0.25, −1 and y = 0.5 − 0.75n.']:
 ['6、6.5、7 循环两次时，第 4 项是 6。若一直加 0.5，第 4 项则是 7.5。','If 6, 6.5, 7 repeats, term four is 6. If we keep adding 0.5, term four is 7.5.']),
 lab('C1.1–C1.3',['哪一组变化更快？','Compare two rates'],[N('A 初始值','A start',upper?-2:0,upper?8:10,upper?6:1),N('A 变化率','A rate',upper?-2:1,upper?2:5,upper?-1.5:3,upper?.5:1),N('时刻 n','Hour n',0,5,3)],
 (b,a,n)=>{let c=upper?-.5:1,d=upper?3:7
 return note(`A = ${b} ${signed(a)}n　 B = ${d} ${signed(c)}n`)+compareGraph(a,b,c,d,n)+note(L('比较 n = 0 的读数，再看相邻两项相差多少。','Compare the values at n = 0, then compare the change per step.'))},
 ['初始值（initial value）看第 0 步，变化率（rate of change）用后一项减前一项。','Read the initial value at step 0. Subtract a term from the next term to find the rate of change.'],
 upper?['A = 6 − 1.5n，B = 3 − 0.5n。A 起点高 3，每小时多降 1，3 小时后都为 1.5。','A = 6 − 1.5n and B = 3 − 0.5n. A starts 3 higher and drops 1 more per hour. Both read 1.5 after 3 hours.']:
 ['A = 1 + 3n，B = 7 + n。开始相差 6，每小时追近 2，3 小时后都是 10。','A = 1 + 3n and B = 7 + n. A closes a gap of 6 by 2 per hour. Both reach 10 after 3 hours.']),
 lab('C1.3–C1.4',upper?['分数和小数的步长','Fraction and decimal steps']:['整数的相反数','Opposite integers'],
 upper?[N('分子','Numerator',1,5,3),S('分母','Denominator',[2,4,5],1),N('第几步 n','Step n',0,5,3)]:[N('整数起点','Integer start',-6,0,-3),N('每次增加','Step size',1,3,1)],
 (a,b,n)=>{
 if(!upper){let seq=iter(6,i=>a+i*b);return table(['x',...seq],['−x',...seq.map(v=>-v)],[L('和','Sum'),...seq.map(()=>0)])+math(`x ${signed(b)}　·　−x − ${b}`)+note(L('上排增加，下排减少。每一列的和是多少？','The top grows as the bottom shrinks. What is the sum in each column?'))}
 const d=[2,4,5][b],seq=iter(6,i=>a*i)
 return table(['n',0,1,2,3,4,5],['y',...seq.map(v=>`${v}/${d}`)],['=',...seq.map(v=>v/d)])+math(`${n} × ${a}/${d} = ${n*a/d}`)
 },upper?['同一有理数（rational number）可以写成分数或小数，两列对应的变化率相同。','The same rational step can be represented by fractions or decimals without changing the rate.']:['整数（integers）的相反数相加为 0，一列增长时它的相反数列等速递减。','Opposite integers add to 0. If one sequence grows, its opposites shrink at the same rate.'],
 upper?['步长 3/4 等于 0.75。从 0 出发，走 4 步到 3。','A step of 3/4 equals 0.75. Four steps from 0 reach 3.']:['−3、−1、1 每步加 2，它们的相反数 3、1、−1 每步减 2。','−3, −1, 1 grows by 2. The opposite terms 3, 1, −1 decrease by 2.'])
 ],[
 ()=>{const a=upper?-rand(1,5)/2:rand(1,5),s=upper?.25:.5,n=rand(8,19),v=[a,a+s,a+2*s];return q(0,pskills[0],[`${v.join('、')} 这三项按顺序重复。第 ${n} 项是几？`,`The core ${v.join(', ')} repeats. What is term ${n}?`],v[(n-1)%3],tileRow(...v,...v),['每 3 项重复一次。','Count in groups of three.'],[`求 ${n} 除以 3 的余数。<br>余数 0 表示组末，其余表示组内位置。`,`Divide ${n} by 3.<br>A remainder of 0 means the last term. Otherwise use the remainder as the position.`],[`第 ${n} 项与第 ${(n-1)%3+1} 项相同，都是 ${v[(n-1)%3]}。`,`Term ${n} matches term ${(n-1)%3+1}, which is ${v[(n-1)%3]}.`])},
 ()=>{let a=rand(1,7)*(upper?-.25:.5),b=rand(3,10);return q(1,pskills[1],[`数列 ${b}、${b+a}、${b+2*a} 的固定变化率是多少？`,`What is the constant rate of change in ${b}, ${b+a}, ${b+2*a}?`],a,tileRow(b,'+ ?',b+a,'+ ?',b+2*a),['要保留变化的方向。','Keep the direction of the change.'],['用第二项减第一项。<br>再用第三项减第二项作核对。','Subtract term 1 from term 2.<br>Check with term 3 minus term 2.'],same(`${b+a} − ${b} = ${a}`))},
 ()=>{let a=upper?-rand(3,9)/4:-rand(1,5)/2,b=upper?rand(-3,2):rand(10,18);return q(0,pskills[2],['等量递减，空位应填几？','The pattern shrinks at a constant rate. Fill the gap.'],b+2*a,tileRow(b+a,'− ?','□','− ?',b+3*a),['中间隔了两步。','There are two steps across the gap.'],['用前一项减去空位后一项，再除以 2。<br>从空位前一项减去这个步长。','Subtract the term after the gap from the one before it and divide by 2.<br>Subtract this step size from the term before the gap.'],same(`${b+a} − ${-a} = ${b+2*a}`),{figure:tileRow(b,b+a,'□',b+3*a,b+4*a)})},
 ()=>{let a=upper?-rand(2,6)/2:rand(2,5),b=rand(1,6),delta=upper?-.5:1,c=a-delta,n=rand(2,6),d=b+delta*n;return q(1,pskills[3],[`A = ${b} ${signed(a)}n，B = ${d} ${signed(c)}n。第几步两者相等？`,`A = ${b} ${signed(a)}n and B = ${d} ${signed(c)}n. At which step are they equal?`],n,tileRow(`A₀ = ${b}`,`B₀ = ${d}`,`Δ = ?`),['从第 0 步看起点之间的距离。','Find the gap at step 0.'],['先求两个起点相差多少。<br>再除以每步缩小的距离。','Find the initial gap.<br>Divide by how much the gap closes each step.'],same(`${Math.abs(d-b)} ÷ ${Math.abs(a-c)} = ${n}. A = B = ${b+a*n}`))},
 ()=>{let n=rand(6,14),a=upper?-rand(1,7)/4:rand(3,9)/2,b=rand(2,8),v=b+a*n;return q(1,pskills[4],[`y = ${b} ${signed(a)}n。当 y = ${v}，n 等于多少？`,`If y = ${b} ${signed(a)}n and y = ${v}, find n.`],n,tileRow(`y = ${v}`,`− ${b}`,`÷ ${wrap(a)}`),['逆着运算顺序想。','Reverse the operations.'],[`从 ${v} 减去初始值 ${b}。<br>把差除以每步的变化量。`,`Subtract ${b} from ${v}.<br>Divide by the signed rate of change.`],same(`(${v} − ${b}) ÷ ${wrap(a)} = ${n}`))}
 ])
}
function formulaForPattern(k,a,b){return k?math(`y = ${b} ${signed(k===1?a:-a)}n`)+note(L('从 n = 0 开始。','Start at n = 0.')):note(L('前 3 项组成重复单元。','The first 3 terms form one core.'))}
function tileLine(n,v){
 const w=34,x0=250-Math.abs(n)*w/2
 return many(Math.abs(n),i=>rect(x0+w*i+1,4,w-3,v==='x'?44:29,n>0?sea:sun,4)+txt(x0+w*(i+.5),v==='x'?33:25,(n<0?'−':'')+v,'white',17))||(txt(250,31,'0'))
}
const tiles=(a,b)=>svg(184,
 [a,b,a+b].map((n,i)=>`<g transform="translate(0 ${i*61})">${tileLine(n,'x')}</g>`).join('')+
 txt(26,92,'+',plum,29)+line(18,116,482,116,'#7d97aa')+txt(26,154,'=',plum,27))
const monoSkills=[['一次单项式加法','Add linear monomials'],['一次单项式减法','Subtract linear monomials'],['化简代数式','Simplify an expression'],['代入求值','Evaluate by substitution'],['多项运算','Evaluate several terms']]
for(const g of [7,8]){
 const up=g===8
 const mono=lab('C2.1',['合并 x 图块','Combine x tiles'],[N('第一组系数','First coefficient',up?-5:5,6,5),S('运算','Operation',['+','−'],1),N('第二组系数','Second coefficient',up?-5:1,5,up?-2:3)],
 (a,op,b)=>{const m=op?-b:b;return tiles(a,m)+math(`${term(a)} ${op?'−':'+'} (${term(b)}) = ${term(a+m)}`)+note(L('绿块表示 x，橙块表示 −x。第二行已把减法改为加相反数。','Green means x, orange means −x. The second row shows the signed tiles to add.'))},
 ['同类单项式（like monomials）只合并系数，减去一项相当于加上它的相反数。','Combine coefficients of like monomials. Subtracting a term adds its opposite.'],
 up?['3x − (−2x) = 3x + 2x = 5x。','3x − (−2x) = 3x + 2x = 5x.']:['6x − 4x = 2x，拿走 4 块还剩 2 块。','6x − 4x = 2x. Remove four tiles from six. Two remain.'])
 const binomial=lab('C2.1',['二项式分栏相加','Add binomials by columns'],[N('第一组常数','First constant',-5,5,-3),N('第二组系数','Second coefficient',-5,5,-2),N('第二组常数','Second constant',-5,5,1)],
 (b,c,d)=>table(['',L('字母项','x terms'),L('常数','Constants')],['A','4x',b],['B',term(c),d],['A + B',term(4+c),b+d])+math(`(4x ${signed(b)}) + (${term(c)} ${signed(d)}) = ${4+c?term(4+c)+(b+d?' '+signed(b+d):''):b+d}`)+note(L('试着让字母项抵消。','Try to cancel the x terms.')),
 ['相加两个一次二项式（binomials），把 x 项放一组，常数放另一组。','Add linear binomials by grouping x terms and constants separately.'],same('(4x − 3) + (−2x + 1) = (4 − 2)x + (−3 + 1) = 2x − 2'))
 const val=lab('C2.2',up?['有理数代入','Substitute rational numbers']:['计算滑冰费用','Find the skating cost'],
 up?[N('x 的值','Value of x',-4,4,-1.5,.5),N('y 的值','Value of y',-4,4,1.25,.25),N('系数','Coefficient',1,4,3)]:
 [N('小时数','Hours',.5,4,1.5,.5),N('租鞋费','Skate rental',1,8,3.25,.25),N('每小时价格','Hourly rate',2,6,4.5,.5)],
 (x,y,k)=>{let a=round(x*k),b=up?-2*y:y,v=round(a+b)
 return note(up?`x = ${x}　y = ${y}`:L(`滑冰 ${x} 小时，租鞋 $${y.toFixed(2)}`,`Skate for ${x} h, pay $${y.toFixed(2)} for rental.`))+
 tileRow(`${k} × ${wrap(x)}`,up?`−2 × ${wrap(y)}`:`+ ${y}`)+tileRow(a,signed(b))+math(up?`${term(k)} − 2y = ${v}`:`${k}h + ${y} = $${v.toFixed(2)}`)},
 up?['代入有理数（rational number）时给负数加括号，先算乘除再加减。','Use parentheses for negative rational values. Multiply or divide before adding or subtracting.']:['代入（substitution）时，字母换成对应的小数，保留各项原来的运算。','For substitution, replace each variable with its value and keep each operation in place.'],
 up?['x = −1/2，y = 1.25 时，3x − 2y = −1.5 − 2.5 = −4。','At x = −1/2 and y = 1.25, 3x − 2y = −1.5 − 2.5 = −4.']:['每小时 $4.50，租鞋 $3.25，滑 1.5 小时要 4.5 × 1.5 + 3.25 = $10.00。','At $4.50 per hour plus $3.25 rental, 1.5 hours costs 4.5 × 1.5 + 3.25 = $10.00.'])
 const vlab=up?2:1
 add(g,8,'C2.1–C2.2',up?['二项式与有理数代入','Binomials and rational values']:['同类项与小数代入','Like terms and decimals'],
 up?['两支冰球队的净得分分别是 4x − 3 和 −2x + 1，其中 x 代表一次加分的分值。合起来还剩多少？','Two hockey teams have net scores 4x − 3 and −2x + 1, where x is a bonus value. What is their combined score?']:['小枫约同学去多伦多滑冰。把大家的滑冰时间合在一起，再加租鞋费，能算出总费用吗？','Maple is planning a skating trip in Toronto. Combine everyone’s skating time, then include the skate rentals to predict the cost.'],up?[mono,binomial,val]:[mono,val],[
 ...[0,1].map(op=>()=>{const a=up?-rand(1,7):rand(7,12),b=rand(1,6)*(up&&op?-1:1),v=op?a-b:a+b,s=op?'−':'+'
 return q(0,monoSkills[op],[`${term(a)} ${s} (${term(b)}) = □x。方框里填哪个数？`,`Fill in the coefficient in ${term(a)} ${s} (${term(b)}) = □x.`],v,tileRow(term(a),s,`(${term(b)})`),['同类项保留同一个 x。','The terms share a single variable x.'],['先提取两个带符号的系数。<br>按原来的运算合并系数。','Read both signed coefficients.<br>Combine them with the indicated operation.'],same(`(${a} ${s} ${wrap(b)})x = ${term(v)}`))}),
 ()=>{const a=rand(2,5),b=rand(1,5),c=rand(1,6),d=rand(2,7)
 if(up){const s=term(a+c);return q(1,monoSkills[2],[`化简 (${term(a)} − ${b}) + (${term(c)} − ${d})。`,`Simplify (${term(a)} − ${b}) + (${term(c)} − ${d}).`],0,tileRow(`${term(a)} + ${term(c)}`,`−${b} − ${d}`),['先按是否带 x 分组。','Group terms by whether they contain x.'],['相加两项的系数。<br>两个负常数相加，留意结果的符号。','Add the x coefficients.<br>Add the negative constants and check the sign.'],same(`${s} − ${b+d}`),{choices:[`${s} − ${b+d}`,`${s} + ${b+d}`,`${term(a-c)} − ${b+d}`].map(same)})}
 return q(0,monoSkills[2],[`${term(a)} + ${term(b)} + ${term(c+d)} − ${term(d)} 的 x 系数是多少？`,`Find the coefficient of x in ${term(a)} + ${term(b)} + ${term(c+d)} − ${term(d)}.`],a+b+c,tileRow(`${a} + ${b}`,`${c+d} − ${d}`),['把有相同字母的项放在一起。','Group terms with the same variable.'],['先算最后两项的系数差。<br>加上前两项的系数。','Subtract the last pair of coefficients.<br>Add the first two coefficients.'],same(`${a} + ${b} + ${c+d} − ${d} = ${a+b+c}`))},
 ()=>{let k=rand(2,5),x=rand(1,7)*(up?-.5:.25),b=rand(1,15)/4;return q(vlab,monoSkills[3],[`x = ${x}，求 ${term(k)} + ${b}。`,`Evaluate ${term(k)} + ${b} for x = ${x}.`],k*x+b,tileRow(`${k} × ${wrap(x)}`,`+ ${b}`),['字母前的数字是乘数。','The coefficient multiplies the variable.'],['先把 x 换成给出的值并相乘。<br>再加常数。','Substitute x and multiply.<br>Then add the constant.'],same(`${k} × ${wrap(x)} + ${b} = ${k*x+b}`))},
 ()=>{let a=rand(2,5),x=rand(1,7),b=rand(1,6),y=rand(1,9)/4
 if(up)return q(2,monoSkills[4],[`x = −${x}/2，y = −${y}。求 ${term(a)} − ${term(b,'y')}。`,`Find ${term(a)} − ${term(b,'y')} when x = −${x}/2 and y = −${y}.`],-a*x/2+b*y,tileRow(`${a} × (−${x}/2)`,`− ${b} × (−${y})`),['先分别算两个乘积。','Work out each product separately.'],['把分数换成小数，并保留负号。<br>从第一个乘积里减去第二个负数。','Convert the fraction to a signed decimal.<br>Subtract the second negative product from the first.'],same(`${-a*x/2} − (${-b*y}) = ${-a*x/2+b*y}`))
 let price=a+.5,h=x/2;return q(1,monoSkills[4],[`滑冰每小时 $${price.toFixed(2)}，另收一次租鞋费 $${y.toFixed(2)}。${h} 小时共多少加元？`,`Skating costs $${price.toFixed(2)} per hour plus $${y.toFixed(2)} once for skates. What is the total cost for ${h} h?`],price*h+y,tileRow(`$${price} × ${h}`,`+ $${y}`),['租鞋费只付一次。','Count the rental once.'],['先乘每小时费用和时长。<br>再加一次租鞋费。','Multiply the hourly rate by time.<br>Add one rental fee.'],same(`${price} × ${h} + ${y} = $${(price*h+y).toFixed(2)}`),{unit:['加元','CAD']})}
 ])
}
const rel=['≤','&lt;','≥','&gt;']
const matches=(a,j,b)=>[a<=b,a<b,a>=b,a>b][j]
const segment=(start,num,ok,focus)=>svg(110,line(27,50,473,50,'#839bad')+many(num,i=>{
 const x=28+444*i/(num-1),v=start+i
 return dot(x,50,9,ok(v)?sea:grey)+txt(x,90,v,ok(v)?sea:ink,18)+(v===focus?txt(x,30,'▼',sun,22):'')
}))
const eqSkills=[['代入验算','Verify a value'],['解多项方程','Solve a multi-term equation'],['小数方程','Solve a decimal equation'],['不等式边界','Inequality boundary'],['数轴解集','Graph solutions']]
for(const g of [7,8]){
 const up=g===8
 add(g,9,'C2.3–C2.4',up?['带符号的方程与不等式','Signed equations and inequalities']:['多项方程与不等式','Equations and inequalities'],
 up?['萨德伯里的雪雕展记录了一个模拟降温过程。每小时下降相同的度数，怎样判断温度刚好或已经低于某个值？','At a snow sculpture festival in Sudbury, a model shows a steady temperature drop. When does the temperature reach or fall below a chosen value?']:
 ['小枫在安省一所学校筹备义演，现场和提前售出的票都要统计。总数已知时如何反推套票数？若只有座位上限呢？','Maple is counting advance tickets and door sales for an Ontario school show. Can we recover the number of bundles from a total or a seating limit?'],[
 lab('C2.3',['检验等号两边','Test both sides'],[N('系数 a','Coefficient a',2,5,3),N('常数 b','Constant b',up?-5:1,5,up?-2:4,.5),N('代入 x','Test x',up?-5:0,6,up?-1:2,.5)],
 (a,b,x)=>{const k=up?-2.5:3.5,t=round((a+1)*k+b),left=round((a+1)*x+b)
 return math(`${term(a)} + x ${signed(b)} = ${t}`)+tileRow(`${a} × ${wrap(x)}`,signed(x),signed(b))+
 table([L('左边','Left'),L('检验','Test'),L('右边','Right')],[left,left===t?'=':left<t?'&lt;':'&gt;',t])+
 note(left===t?L('两边相等，验算成功。','Both sides match. Solution verified.'):L(`试着先算 (${t} − ${wrap(b)}) ÷ ${a+1}。`,`Try (${t} − ${wrap(b)}) ÷ ${a+1}.`))},
 ['求解方程（equation）先合并同类项，两边做相同的逆运算，再把解代回验算。','Combine like terms, apply inverse operations to both sides, then verify the solution by substitution.'],
 up?['3x + x − 2 = −12，得到 4x = −10，x = −2.5。验算 4 × (−2.5) − 2 = −12。','3x + x − 2 = −12 gives 4x = −10, so x = −2.5. Check with 4 × (−2.5) − 2 = −12.']:['3x + x + 4 = 18，得到 4x = 14，x = 3.5。验算 4 × 3.5 + 4 = 18。','3x + x + 4 = 18 gives 4x = 14, so x = 3.5. Check with 4 × 3.5 + 4 = 18.']),
 lab('C2.4',up?['负系数与反向','Dividing by a negative']:['座位够吗？','Enough seats?'],[N('边界值','Boundary',up?-4:2,up?4:10,up?-2:6),S('比较','Compare',rel),N('检验 x','Test x',up?-6:0,up?6:12,up?0:4)],
 (k,j,x)=>{const a=up?-3:4,b=up?-2:5,t=a*k+b,s=rel[j],check=v=>matches(a*v+b,j,t)
 return math(`${up?'−3x − 2':'3x + x + 5'} ${s} ${t}`)+segment(up?-6:0,13,check,x)+
 note(L('只画整数解。绿点符合，橙色三角标出检验值。','Only integer solutions are shown. Green dots work. Test the orange marker.'))+
 tileRow(`x = ${x}`,`${a*x+b} ${s} ${t}`,check(x)?'✓':'✕')+math(`x ${rel[up?(j+2)%4:j]} ${k}`)},
 up?['解不等式（inequality）时，两边同乘或同除以负数，比较符号的方向要翻转。','Reverse the inequality sign when both sides are multiplied or divided by a negative number.']:['不等式（inequality）先合并同类项，再求边界，并在数轴上检验边界两侧。','Combine like terms, find the boundary, and test values on both sides on the number line.'],
 up?['−3x − 2 ≤ 4 得 −3x ≤ 6，除以 −3 后 x ≥ −2。代入 −2 得 4 ≤ 4。','−3x − 2 ≤ 4 gives −3x ≤ 6. Divide by −3 to get x ≥ −2. Check −2 with 4 ≤ 4.']:['3x + x + 5 ≤ 29 得 x ≤ 6。代入 6 得 29 ≤ 29，代入 7 则超出。','3x + x + 5 ≤ 29 gives x ≤ 6. At 6 we get 29 ≤ 29, but 7 is too large.'])
 ],[
 ()=>{let k=rand(2,6),x=rand(1,6)*(up?-1:1),b=rand(1,8),t=(k+1)*x+b
 return q(0,eqSkills[0],[`哪个 x 能使 ${term(k)} + x + ${b} = ${t} 成立？`,`Which x makes ${term(k)} + x + ${b} = ${t} true?`],0,tileRow(`${term(k)} + x`,`+ ${b}`,`= ${t}`),['把每个候选值代到等式左边。','Test each candidate on the left.'],['先合并两个 x 项的系数。<br>代入并加上常数，和右边比较。','Combine the coefficients of x.<br>Substitute, add the constant, and compare with the right side.'],same(`x = ${x}. ${k+1} × ${wrap(x)} + ${b} = ${t}`),{choices:[x,x+1,x-1].map(same)})},
 ()=>{let a=rand(2,6),x=rand(2,9)*(up?-1:1),b=rand(1,6)*(up?-1:1),t=(a+2)*x+b
 return q(0,eqSkills[1],[`解 ${a}x + 2x ${signed(b)} = ${t}。x 是几？`,`Solve ${a}x + 2x ${signed(b)} = ${t} for x.`],x,tileRow(`${a}x + 2x`,signed(b),`= ${t}`),['同一个 x 出现了两次。','Look for the two like terms.'],[`合并后是 ${a+2}x。<br>两边减去 ${wrap(b)}，再除以 ${a+2}。`,`Combine the terms into ${a+2}x.<br>Subtract ${wrap(b)}, then divide by ${a+2}.`],same(`x = (${t} − ${wrap(b)}) ÷ ${a+2} = ${x}. ${a+2} × ${wrap(x)} ${signed(b)} = ${t}`))},
 ()=>{let a=rand(2,6)+.5,x=rand(1,9)+.5,b=rand(1,7)+.25,t=round(b+(up?-1:1)*a*x)
 return q(0,eqSkills[2],up?[`初始温度 ${b} °C，每小时降 ${a} °C。几小时后是 ${t} °C？`,`From ${b} °C, a model drops ${a} °C per hour. How many hours until ${t} °C?`]:[`一辆自行车租金 $${b}，另收每小时 $${a.toFixed(2)}，总计 $${t.toFixed(2)}。租了几小时？`,`Bike rental costs $${b} plus $${a.toFixed(2)} per hour. The total is $${t.toFixed(2)}. How many hours?`],x,tileRow(b,`${up?'−':'+'} ${a}x`,`= ${t}`),['先求初始值与最终值相差多少。','Find the gap between the start and end.'],[`求 ${Math.max(t,b)} − ${wrap(Math.min(t,b))}。<br>再除以每小时的变化量大小。`,`Find ${Math.max(t,b)} − ${wrap(Math.min(t,b))}.<br>Divide by the size of the change per hour.`],same(`${Math.abs(t-b)} ÷ ${a} = ${x}. ${b} ${up?'−':'+'} ${a} × ${x} = ${t}`),{unit:['小时','h']})},
 ()=>{let a=rand(2,6),b=rand(1,5),k=rand(1,5)*(up?-1:1),t=(up?-a:a+1)*k+b
 return q(1,eqSkills[3],up?[`满足 −${a}x + ${b} ≤ ${t} 的最小整数是几？`,`Find the least integer satisfying −${a}x + ${b} ≤ ${t}.`]:[`每组售出 ${a} 张成人票、1 张学生票，另有 ${b} 位老师，最多容纳 ${t} 人。最多能卖几组？`,`Each bundle has ${a} adult tickets and 1 student ticket. Allow ${b} extra seats for teachers. At capacity ${t}, how many bundles fit?`],k,tileRow(up?`−${a}x`:`${a}x + x`,`+ ${b}`,`≤ ${t}`),up?['留意系数的符号。','Look at the sign of the coefficient.']:['每组有两种票。','Include both ticket types.'],up?[`两边同时减 ${b}。<br>除以 −${a} 时翻转符号，检验是否包含边界。`,`Subtract ${b} on both sides.<br>Divide by −${a}, reversing the sign. Test equality.`]:[`先留出 ${b} 个座位。<br>其余除以每组 ${a+1} 张票。`,`Reserve ${b} seats first.<br>Divide the rest by ${a+1} tickets per group.`],same(`x ${up?'≥':'≤'} (${t} − ${b}) ÷ ${up?wrap(-a):a+1} = ${k}`))},
 ()=>{let k=up?rand(-4,4):rand(2,10),a=rand(2,5),b=rand(1,6),j=rand(0,3),t=(up?-a:a+1)*k+b,lo=up?-6:0,s=rel[j],dir=up?(j+2)%4:j
 let valid=iter(13,i=>i+lo).filter(v=>matches(v,dir,k))
 return q(1,eqSkills[4],[`整数 x 从 ${lo} 到 ${lo+12}，有几个值满足 ${up?`−${a}x`:`${a}x + x`} + ${b} ${s} ${t}？`,`For integers from ${lo} to ${lo+12}, how many satisfy ${up?`−${a}x`:`${a}x + x`} + ${b} ${s} ${t}?`],valid.length,segment(lo,13,()=>false),['可以在数轴上数整数点。','Count whole steps on the number line.'],[`两边减去 ${b}，再除以 ${up?-a:a+1}。<br>${up?'符号反向。':''}注意边界是否包含在内。`,`Subtract ${b}, then divide by ${up?-a:a+1}.<br>${up?'Reverse the inequality. ':''}Check whether to include the boundary.`],[`x ${rel[dir]} ${k}，从 ${valid[0]} 到 ${valid.at(-1)}，共 ${valid.length} 个。`,`x ${rel[dir]} ${k}. From ${valid[0]} to ${valid.at(-1)} there are ${valid.length} solutions.`])}
 ])
}
const block=(x,y,w,c,t)=>rect(x,y,w,38,c,8)+rect(x+17,y+33,27,10,c,4)+txt(x+12,y+25,t,'#fff',18,'start')
const drawBand=(n,b,m)=>{
 const step=Math.min(33,165/m)
 return svg(18+m*step,many(n,i=>many(m,j=>rect(252+(i-n/2)*step,10+j*step,step-4,step-4,(i+1)%b===0?sun:sea,4))))
}
const linesOfCode=(...entries)=>svg(entries.length*47+5,entries.map(([indent,t],i)=>block(15+indent*24,i*47+2,470-indent*24,[ink,plum,sea][indent],t)).join(''))
const codeSkills=[['计数循环','Counted loop'],['子程序','Subprograms'],['追踪条件','Trace conditions'],['修改循环','Adjust a loop'],['比较效率','Compare efficiency']]
add(7,10,'C3.1–C3.2',['循环与子程序','Loops and subprograms'],
 ['哈密尔顿的艺术节需要一条彩色腰带。小枫想让电脑重复画一列方块，每隔几列换色。你会怎样搭积木？','A Hamilton arts festival needs a woven sash design. Help Maple program repeated columns of squares that change colour at regular intervals.'],[
 lab('C3.1',['编一个画列程序','Build a column routine'],[N('列数 n','Columns n',3,12,9),N('每列方块 m','Tiles per column m',2,6,4),N('换色间隔 k','Accent interval k',2,5,3)],
 (n,m,b)=>linesOfCode([0,L(`定义 画列，重复画 ${m} 个同色格`,`Define column: draw ${m} tiles in one colour` )],[0,L(`列号 i 从 1 到 ${n}`,`For i from 1 to ${n}`)],[1,L(`若 ${b} 整除 i 用橙色，否则用绿`,`If i mod ${b} = 0 use orange, else green`)],[1,L('运行 画列','Run column')])+drawBand(n,b,m)+note(L(`自动运行 ${n} 次，共 ${n*m} 个格。`,`Auto-run ${n} calls, ${n*m} tiles in total.`)),
 ['子程序（subprogram）封装一组动作，计数循环（counted loop）控制调用次数。','A subprogram groups instructions. A counted loop controls how many times it runs.'],
 ['每列 4 格，画 9 列共 36 格。若每第 3 列换色，第 3、6、9 列共 12 格为橙色。','Nine columns of 4 tiles use 36 tiles. Highlight every third column and columns 3, 6 and 9 use 12 orange tiles.']),
 lab('C3.2',['减少判断次数','Reduce repeated checks'],[N('列数','Columns',3,12,8),N('每列方块','Tiles per column',2,6,4),S('换色判断','Colour test',[['每格判断','Check per tile'],['每列判断','Check per column']],0)],
 (n,m,fast)=>linesOfCode([0,L(`遍历 ${n} 列`,`For each of ${n} columns`)],fast?[1,L('按列号选颜色','Choose colour by column')]:[1,L(`重复 ${m} 次`,`Repeat ${m} times`)],fast?[1,L(`按所选颜色画 ${m} 格`,`Draw ${m} tiles using this colour`)]:[2,L('按列号选色，画 1 格','Choose by column, draw one tile')])+drawBand(n,3,m)+note(L('每第 3 列橙色，其余绿色。切换程序对比。','Every third column is orange. Switch programs to compare.'))+math(L(`判断 ${fast?n:n*m} 次`,`Colour checks · ${fast?n:n*m}`)),
 ['同一列颜色固定，移出内层循环（inner loop）再判断，保持图案且减少计算。','Colour is fixed within a column. Moving that check outside the inner loop preserves the pattern with fewer checks.'],
 ['8 列每列 4 格，每格判断做 32 次，每列判断只做 8 次。','With 8 columns of 4 tiles, checking each tile takes 32 tests. Checking each column takes 8.'])
 ],[
 ()=>{let n=rand(4,10),m=rand(2,5);return q(0,codeSkills[0],[`每次画 ${m} 格，重复 ${n} 次。共画几格？`,`Draw ${m} tiles per call. Repeat ${n} times. How many tiles are drawn?`],n*m,tileRow(`× ${n}`,`${m} □`),['所有列高度一样。','Every column has equal height.'],['先看一次画了几格。<br>再乘循环次数。','Count tiles in one call.<br>Multiply by the loop count.'],same(`${n} × ${m} = ${n*m}`))},
 ()=>{let n=rand(3,7),m=rand(2,5),d=rand(1,3);return q(0,codeSkills[1],[`画列程序原来每次画 ${m} 格。修改后每次多画 ${d} 格。调用 ${n} 次，现在总共几格？`,`The column routine drew ${m} tiles per call. Add ${d} more per call. How many tiles do ${n} calls now draw?`],(m+d)*n,tileRow(`(${m} + ${d})`,`× ${n}`),['每次调用都使用新程序。','Every call uses the new routine.'],['先求新的一列有几格。<br>再乘调用次数。','Find the new column height.<br>Multiply by the call count.'],same(`(${m} + ${d}) × ${n} = ${(m+d)*n}`))},
 ()=>{let n=rand(7,14),b=rand(2,5);return q(0,codeSkills[2],[`第 1 至 ${n} 列中，若 i 除以 ${b} 余 0 就画橙列。共有几列橙色？`,`For columns 1 to ${n}, use orange if i mod ${b} = 0. How many columns are orange?`],Math.floor(n/b),tileRow(b,'+ '+b,'…',`≤ ${n}`),['从第一个正倍数开始。','Begin with the first positive multiple.'],[`列出 ${b} 的正倍数。<br>只数不超过 ${n} 的那些。`,`List positive multiples of ${b}.<br>Only count those up to ${n}.`],[`列号 ${iter(Math.floor(n/b),i=>(i+1)*b).join('、')}，共 ${Math.floor(n/b)} 列。`,`Columns ${iter(Math.floor(n/b),i=>(i+1)*b).join(', ')} give ${Math.floor(n/b)} orange columns.`])},
 ()=>{let m=rand(2,6),n=rand(5,10),a=rand(1,5);return q(0,codeSkills[3],[`先画 ${a} 个装饰格，再多次调用每次画 ${m} 格的子程序。若共要 ${a+m*n} 格，应调用几次？`,`Draw ${a} border tiles first. Each call draws ${m} more. How many calls produce ${a+m*n} tiles altogether?`],n,tileRow(a,`+ ${m} × ?`,`= ${a+n*m}`),['装饰格只画一次。','The border is drawn once.'],['先从总数扣掉装饰格。<br>余下的除以每次的格数。','Subtract the border tiles.<br>Divide by the tiles per call.'],same(`(${a+n*m} − ${a}) ÷ ${m} = ${n}`))},
 ()=>{let n=rand(5,13),m=rand(3,7);return q(1,codeSkills[4],[`${n} 列每列 ${m} 格。把颜色判断从每格一次改为每列一次，一共少判断几次？`,`There are ${n} columns of ${m} tiles. How many colour checks are saved by checking once per column instead of once per tile?`],n*(m-1),tileRow(`${n} × ${m}`,`− ${n}`),['比较两个程序的判断次数。','Compare the number of tests in both programs.'],['旧程序按格数计，新的按列数计。<br>用旧次数减新次数。','The old count is the number of tiles. The new count is the number of columns.<br>Subtract the new count from the old.'],same(`${n} × ${m} − ${n} = ${n*(m-1)}`))}
 ])
const dataSkills=[['筛选数据','Filter data'],['计算平均值','Compute a mean'],['解释数据决策','Explain a decision'],['修改筛选规则','Adjust the filter'],['达标即停','Early stopping']]
const attendance=(vals,t,op=0,used=vals.length)=>svg(163,line(15,133-4.8*t,485,133-4.8*t,sun,2)+many(vals.length,i=>{const x=50+i*80,h=vals[i]*4.8,c=i>=used?'#aac0cc':matches(vals[i],op?3:2,t)?sea:plum;return rect(x-23,133-h,46,h,c,3)+rect(x-14,106-h,28,23,'#fff',5)+txt(x,124-h,vals[i],ink,17)+txt(x,156,i+1,ink,17)})+many(vals.length,i=>vals[i]>=t?line(27+i*80,133-4.8*t,73+i*80,133-4.8*t,sun,2):''))
function analyse(vals,t,k,quick,strict=false){
 let count=0,seen=0
 for(const v of vals){seen++;if(strict?v>t:v>=t)count++;if(quick&&count>=k)break}
 return {count,seen,decision:count>=k}
}
const visitors=[12,18,15,20,17,14]
add(8,10,'C3.1–C3.2',['数据编程与决策','Coding with data'],
 ['滑铁卢一所学校用六天的到访人数安排午间活动室。每天达到多少人才算繁忙？用代码判断是否需要多开一间。','A Waterloo school tracks six days of lunch club attendance. Define a busy day and use code to decide whether to open a second room.'],[
 lab('C3.1',['用数据决定是否加开','Test a decision rule'],[N('繁忙门槛','Busy threshold',10,21,16),N('至少几天','Days needed',1,6,3),N('第六天人数','Day 6 visitors',8,21,14)],
 (t,k,v)=>{let vals=visitors.slice();vals[5]=v;let r=analyse(vals,t,k,false)
 return linesOfCode([0,L('天数设为 0，依次读取 6 天人数','Set count to 0. Read all 6 days')],[1,L(`若人数 ≥ ${t}，天数加 1`,`If visitors ≥ ${t}, add 1 to count`)],[0,L(`天数 ≥ ${k} 就加开`,`Open if count ≥ ${k}`)])+attendance(vals,t)+math(L(`${r.count} 天达标 · ${r.decision?'加开':'暂不加开'}`,`${r.count} qualifying days · ${r.decision?'Open':'Keep one room'}`))},
 ['把决策规则（decision rule）分两步写，先筛选每天的数据，再检查达标天数。','Code the decision rule in two steps. Test each day, then check the number of qualifying days.'],
 ['门槛 16 人，要求至少 3 天。12、18、15、20、17、14 中有 3 天达标，按规则加开。','At least 16 visitors on 3 days are needed. For 12, 18, 15, 20, 17, 14, exactly 3 days qualify. Open another room.']),
 lab('C3.2',['改动代码，少读几条','Stop reading early'],[S('条件','Test',['≥','&gt;']),N('门槛','Threshold',11,21,15),S('读取方式','Scan mode',[['读完','All days'],['满 3 天即停','Stop at 3']],1)],
 (op,t,quick)=>{let r=analyse(visitors,t,3,quick,op)
 return linesOfCode([0,L('计数从 0 开始，依次读人数 x','Start at 0 and read each count x')],[1,L(`若 x ${op?'&gt;':'≥'} ${t}，计数加 1`,`If x ${op?'&gt;':'≥'} ${t}, increment the count`)],[1,quick?L('满 3 天就返回「加开」','Return “open” once 3 qualify'):L('继续，最后检查是否满 3 天','Continue. Test for 3 at the end')])+attendance(visitors,t,op,r.seen)+note(L('灰色是未读取的数据。只要判断是否加开，就能提前停止。','Grey bars are unread. Stop early if only the yes/no decision matters.'))+math(L(`读取 ${r.seen} 天 · ${r.decision?'加开':'暂不加开'}`,`Read ${r.seen} days · ${r.decision?'Open':'Keep one room'}`))},
 ['达到所需次数就停止（early stopping）可以省去后面的检查，但不能得到精确总数。','Stop as soon as the decision is certain. This saves checks but may skip some qualifying records.'],
 ['门槛 ≥ 15，读到第 4 天就已有 3 天达标。若改为 &gt; 15，则需要读到第 5 天。','With ≥ 15, three days qualify by day 4. Changing to &gt; 15 delays that decision until day 5.'])
 ],[
 ()=>{let t=rand(12,19),a=iter(6,()=>rand(10,20)),n=a.filter(x=>x>=t).length;return q(0,dataSkills[0],[`人数依次为 ${a.join('、')}。若人数 ≥ ${t} 就让计数加 1。计数从 0 开始，最终是多少？`,`For ${a.join(', ')}, start at 0 and add 1 for each value ≥ ${t}. What is the final count?`],n,attendance(a,t),['橙线表示门槛。','The orange line marks the threshold.'],['逐一比较每个数和门槛。<br>相等时也计入。','Compare each value to the threshold.<br>Include equal values.'],[`${a.join('、')} 中有 ${n} 个数不小于 ${t}。`,`${n} values meet or exceed ${t}.`])},
 ()=>{let m=rand(11,18),d=rand(2,5),a=[m-d,m+2,m+d,m-2];return q(0,dataSkills[1],[`程序把 ${a.join('、')} 累加后除以记录条数，输出多少？`,`Code adds ${a.join(', ')} and divides by the record count. What is the output?`],m,tileRow(...a),['先找数据条数。','Find the record count first.'],['把所有数据相加。<br>除以条数，零也要计数。','Sum all records.<br>Divide by the count, including any zeros.'],same(`(${a.join(' + ')}) ÷ 4 = ${m}`))},
 ()=>{let t=rand(13,19),k=rand(2,5),n=visitors.filter(v=>v>=t).length;return q(0,dataSkills[2],[`数据 ${visitors.join('、')}。至少 ${k} 天人数 ≥ ${t} 才加开。程序该报告什么？`,`Data ${visitors.join(', ')}. Open if at least ${k} days have ${t} or more visitors. What should the program report?`],n>=k?0:1,attendance(visitors,t),['分开看人数门槛和天数门槛。','Separate the visitor threshold from the day count.'],['先数达标天数。<br>再比较它是否达到规定天数。','Count qualifying days.<br>Then compare that count with the required number.'],[`${n} 天达标，${n>=k?'加开':'暂不加开'}。`,`${n} days qualify. ${n>=k?'Open another room.':'Keep one room.'}`],{choices:[['加开','Open another room'],['暂不加开','Keep one room'],['缺少数据','Insufficient data']]})},
 ()=>{let t=rand(12,18),k=rand(1,4),a=iter(6,i=>i<k?t:t+(i%2?2:-2));return q(1,dataSkills[3],[`人数 ${a.join('、')}。把筛选条件从 ≥ ${t} 改为 &gt; ${t}，达标天数减少几天？`,`Data ${a.join(', ')}. Change ≥ ${t} to &gt; ${t}. How many fewer days qualify?`],k,tileRow(`x ≥ ${t}`,`x &gt; ${t}`),['哪些数字会在两个比较中得到不同结果？','Which values pass only one test?'],['超过门槛的两次都算。<br>只数恰好等于门槛的记录。','Values above the threshold pass both tests.<br>Count only records equal to the threshold.'],[`${k} 天正好有 ${t} 人，减少 ${k} 天。`,`${k} days have exactly ${t} visitors. The count falls by ${k}.`])},
 ()=>{let t=rand(13,18),k=rand(3,6),a=iter(6,i=>i===0||i===k-2||i>=k-1?t+rand(0,2):t-rand(1,4));return q(1,dataSkills[4],[`依次读取 ${a.join('、')}，出现第 3 个 ≥ ${t} 的数就停止。比全部读完少查几条？`,`Scan ${a.join(', ')}. Stop on the third value ≥ ${t}. How many checks are saved compared with reading every value?`],6-k,tileRow(...a),['第 3 次达标当天仍需读取。','The third qualifying record must still be read.'],['从头扫描，在第 3 次符合条件时记下位置。<br>总条数减去这个位置。','Scan until the third match and note its position.<br>Subtract this from the total number of records.'],[ `读完第 ${k} 条即可停止，省 ${6-k} 次。`,`Stop after record ${k}. This saves ${6-k} checks.`])}
 ])
const modelSkills=[['设定模型输入','Choose model inputs'],['预测用量','Estimate demand'],['建立成本模型','Model costs'],['检验方案','Test the plan'],['根据新数据修正','Revise with new data']]
const buses=(num,cap,count)=>{
 const total=Math.max(num,cap*count),cols=cap,step=Math.min(27,428/cols),rows=Math.ceil(total/cap),left=250-step*cols/2
 return svg(42+rows*40,many(rows,i=>rect(left-5,5+i*40,cols*step+10,34,i<count?'#e3f2f4':'#ffebcd',9)+
 many(cols,j=>{let index=i*cap+j;return dot(left+(j+.5)*step,22+40*i,Math.min(9,step*.37),index<num?(i<count?sea:sun):'#b8cfd7')}))+
 txt(250,rows*40+27,L('绿色已安排，浅灰空位，橙色需另安排','Green seated · grey empty · orange waiting'),ink,17))
}
add(7,11,'C4',['冬游用车计划','A winter trip model'],
 ['金斯顿的学生准备乘校车去滑雪场。老师也要占座。怎样租尽量少的车，给每个人留座，又不超过预算？','A Kingston class is taking school buses to a ski hill. Teachers also need seats. How can we seat everyone using the fewest buses within budget?'],[
 lab('C4',['先估算座位需求','Estimate seat demand'],[N('学生数','Students',20,62,43),N('老师数','Teachers',2,7,4),N('每车乘客座位','Passenger seats per bus',12,24,16)],
 (s,t,c)=>{const n=s+t,k=Math.ceil(n/c)
 return note(L('假设每人一座，司机已另有座位。','Assume one seat per person. The driver has a separate seat.'))+buses(n,c,k)+math(`${s} + ${t} = ${n} · ${k} × ${c} = ${k*c}`)+note(L(`至少 ${k} 辆，空 ${k*c-n} 座。`,`At least ${k} buses. ${k*c-n} spare seats.`))},
 ['数学模型（mathematical model）要说明假设，用乘客数除以每车容量，有余数就多加一辆。','State the assumptions. Divide passenger count by capacity and add another bus for any remainder.'],
 ['43 名学生和 4 名老师需 47 座。每车 16 座，2 辆不够，3 辆空 1 座。','43 students and 4 teachers need 47 seats. Two buses of 16 fall short. Three leave one spare seat.']),
 lab('C4',['人数变了怎么办？','Test a changed headcount'],[N('实际乘客','Actual passengers',30,70,51),N('预订车辆','Buses booked',2,5,3),N('预算加元','Budget in dollars',400,1250,800,50)],
 (n,k,b)=>{let seats=k*16,spare=seats-n,room=b-225*k
 return note(L('每车 16 个乘客座位，包车价 $225。调整车数找出最便宜的可行方案。','16 passenger seats per bus at $225. Adjust the bus count to find the least expensive plan that works.'))+buses(n,16,k)+math(`${k} × $225 = $${k*225}`)+note(L(`${spare<0?'差':'空'} ${Math.abs(spare)} 座，${room<0?'超支':'余款'} $${Math.abs(room)}。`,`Seats ${spare<0?'short':'spare'} ${Math.abs(spare)}. ${room<0?'Over by':'Budget left'} $${Math.abs(room)}. `))+
 note(Math.ceil(n/16)*225>b?L('预算不足，试试调整预算。','No plan fits. Test a higher budget.'):spare>=0&&spare<16&&room>=0?L('这就是可行的最低费用！','This is the cheapest plan that works!'):L('试试另一种车数。','Try another bus count.'))},
 ['同时检验座位和预算这两个限制条件（constraints），再按实际情况修改计划。','Check both constraints, seats and budget, then revise the plan for actual attendance.'],
 ['实际来 51 人，3 辆共 48 座，缺 3 座。4 辆要 $900，若预算 $800 就还要筹 $100。','With 51 riders, three buses leave 3 people waiting. Four cost $900. With an $800 budget, find $100 more.'])
 ],[
 ()=>{let a=rand(12,24),b=rand(34,59);return q(0,modelSkills[0],[`已有 ${b} 名学生，每车 ${a} 个乘客座位。要确定需要几辆车，还得知道什么？`,`There are ${b} students and ${a} passenger seats per bus. Which missing input decides how many buses we need?`],0,tileRow(`${b} + ?`,`÷ ${a}`),['想想谁也要上车。','Who else needs a seat?'],['先列出所有乘客。<br>找出会改变总人数的数据。','List everyone travelling.<br>Which input changes the passenger count?'],['随行成人也占座，要把他们算入总乘客数。','Adults travelling with the group also need seats. Include them in the passenger count.'],{choices:[['随行成人人数','Adults joining the trip'],['车身颜色','Bus colour'],['出发月份','Departure month']]})},
 ()=>{let a=rand(13,22),n=rand(2,4),b=rand(1,a-1),t=rand(2,5),s=a*n+b-t;return q(0,modelSkills[1],[`${s} 名学生和 ${t} 名老师，每车 ${a} 个乘客座位。至少租几辆？`,`${s} students and ${t} teachers ride buses with ${a} passenger seats each. How many buses at minimum?`],n+1,tileRow(`(${s} + ${t})`,`÷ ${a}`),['每名乘客都要有座位。','Every passenger needs a seat.'],['把学生和老师人数相加。<br>除以容量，有余数再加 1 辆。','Add students and teachers.<br>Divide by capacity. Add a bus for any remainder.'],[`${s+t} 人用 ${n} 辆还差 ${b} 座，需 ${n+1} 辆。`,`${n} buses leave ${b} of ${s+t} riders waiting. Use ${n+1} buses.`])},
 ()=>{let k=rand(2,5),p=rand(17,25)*10,f=rand(3,12)*5;return q(1,modelSkills[2],[`每辆车 $${p}，整份订单另收 $${f}。租 ${k} 辆总费用是多少加元？`,`Each bus costs $${p}. A single booking fee is $${f}. Find the total in dollars for ${k} buses.`],p*k+f,tileRow(`${k} × $${p}`,`+ $${f}`),['区分每车费用和一次性费用。','Separate per-bus and one-time costs.'],['先乘每辆车的价格和车数。<br>最后只加一次订车费。','Multiply the bus count by the price.<br>Add the booking fee once.'],same(`${k} × $${p} + $${f} = $${k*p+f}`),{unit:['加元','CAD']})},
 ()=>{let k=rand(2,4),p=rand(16,25)*10,c=rand(12,20),n=k*c+rand(1,6),b=k*p+rand(1,8)*10;return q(1,modelSkills[3],[`有 ${n} 人，每车 ${c} 座，租车价每辆 $${p}，预算 $${b}。至少再筹多少加元？`,`For ${n} people, each bus seats ${c} and costs $${p}. The budget is $${b}. How many extra dollars are needed?`],(k+1)*p-b,tileRow(`${n} ÷ ${c}`,`× $${p}`,`− $${b}`),['先决定需要几辆整车。','Choose the number of full buses first.'],['人数除以座位数，向上取整。<br>总租金减去现有预算。','Divide headcount by capacity and round up.<br>Subtract the budget from total cost.'],same(`${k+1} × $${p} − $${b} = $${(k+1)*p-b}`),{unit:['加元','CAD']})},
 ()=>{let c=rand(13,19),k=rand(2,4),free=rand(2,6),n=c*k-free,more=rand(7,12);return q(1,modelSkills[4],[`原有 ${n} 人，订 ${k} 辆每车 ${c} 座。又来 ${more} 人，增订最少数量的同型车后还空几座？`,`For ${n} riders you booked ${k} buses of ${c} seats. Another ${more} riders join. After booking the fewest extra buses of that size, how many seats remain empty?`],free+c-more,tileRow(`${k} × ${c}`,`${n} + ${more}`),['先用上原本空着的座位。','Use the original spare seats too.'],['按实际总人数求最少车辆数。<br>总座位数减实际人数。','Find the minimum number of buses for the revised headcount.<br>Subtract actual riders from total capacity.'],same(`(${k+1} × ${c}) − (${n} + ${more}) = ${c+free-more}`))}
 ])
const sales=(n,p,c,r,sold)=>{
 const cost=c+r*n,income=sold*p,scale=345/Math.max(cost,income)
 return svg(152,txt(12,44,L('成本','Cost'),ink,18,'start')+rect(85,20,c*scale,33,plum,0)+rect(85+c*scale,20,n*r*scale,33,'#ba92f5',0)+txt(93+cost*scale,43,'$'+cost,ink,17,'start')+
 txt(12,100,L('收入','Sales'),ink,18,'start')+rect(85,76,income*scale,33,sea,0)+txt(93+income*scale,99,'$'+income,ink,17,'start')+
 txt(250,142,L('深紫为固定费用，浅紫为印制费用','Dark purple · setup    Light purple · printing'),ink,17))
}
add(8,11,'C4',['队服义卖模型','Model a shirt fundraiser'],
 ['密西沙加的学校要卖队服为图书馆筹款。印刷商收开版费和每件印制费。若有队服没卖掉，原来的计划还可行吗？','A Mississauga school sells team shirts for its library. The printer charges a setup fee and a cost per shirt. Will the plan work if some shirts go unsold?'],[
 lab('C4',['找收支平衡点','Find the break-even point'],[N('印制并售出','Printed and sold',1,160,20),N('售价加元','Price in dollars',9,20,13),N('开版费加元','Setup fee in dollars',40,160,100,10)],
 (n,p,f)=>note(L('假设全部售出，每件印制费 $8。试着找到第一次不亏钱的数量。','Assume every shirt sells and each costs $8 to print. Find the smallest quantity that avoids a loss.'))+
 sales(n,p,f,8,n)+math(`${n} × (${p} − 8) − ${f} = ${n*(p-8)-f} CAD`)+note(n*(p-8)<f?L('还没收回成本。','Costs are not covered yet.'):n*(p-8)===f?L('刚好收支平衡！','Exactly breaking even!'):L('有盈余可以捐给图书馆。','There is a surplus for the library.')),
 ['收支平衡点（break-even point）是收入等于总成本的位置，必须计入固定费用。','At the break-even point, sales revenue equals total cost, including the fixed fee.'],
 ['开版费 $100，每件成本 $8，卖 $13。每件贡献 $5，卖 100 ÷ 5 = 20 件收支平衡。','A $100 setup plus $8 per shirt at a $13 price leaves $5 per sale towards setup. Selling 100 ÷ 5 = 20 breaks even.']),
 lab('C4',['检验全部售出的假设','Test the sell-out assumption'],[N('印制件数','Print run',10,80,40),N('实际需求','Demand',10,80,32),N('售价加元','Sale price',10,18,13)],
 (n,d,p)=>{const m=Math.min(n,d),net=m*p-8*n-100
 return note(L('假设开版费 $100，每件印制费 $8。目标是至少筹 $50。试着调整印量。','Assume $100 setup and $8 per shirt. Aim to raise at least $50. Adjust the print run.'))+sales(n,p,100,8,m)+math(`${m} × ${p} − (${n} × 8 + 100) = ${net} CAD`)+note(L(`卖出 ${m} 件，剩 ${n-m} 件，未满足 ${d-m} 件需求。${net>=50?'达标！':'还差 $'+(50-net)+'。'}`,`Sold ${m}, unsold ${n-m}, unmet ${d-m}. ${net>=50?'Goal reached!':'Short by $'+(50-net)+'.'}`))},
 ['用实际需求检验预测（prediction），按较小的需求或库存算销量，但成本包括所有印好的队服。','Test the prediction with actual demand. Sales cannot exceed stock or demand, while costs cover all shirts printed.'],
 ['印 40 件只卖 32 件，收入 $416，成本 $420，亏 $4。若预售后只印 32 件，收入不变，成本 $356，盈余 $60。','Print 40 and sell 32 at $13. Sales are $416 and costs $420, a $4 loss. Printing only 32 pre-orders costs $356 and leaves $60.'])
 ],[
 ()=>{let f=rand(6,14)*10,r=rand(5,9),p=r+rand(2,6);return q(0,modelSkills[0],[`开版费 $${f}，每件成本 $${r}，售价 $${p}。哪一项费用与印量无关？`,`Setup costs $${f}. Printing costs $${r} per item, sold for $${p}. Which cost stays fixed when quantity changes?`],0,tileRow(`$${f}`,`${r} × n`,`${p} × n`),['想象印量变成两倍。','Imagine doubling the print run.'],['排除收入。<br>两项费用里哪项只收一次？','Exclude sales revenue.<br>Which cost is charged only once?'],[`开版费 $${f} 是固定费用。`,`The $${f} setup fee is fixed.`],{choices:[`$${f}`,`$${r} × n`,`$${p} × n`].map(same)})},
 ()=>{let n=rand(25,60),free=rand(2,14),r=rand(4,9),f=rand(5,15)*10;return q(1,modelSkills[2],[`印了 ${n} 件，剩 ${free} 件。每件印制费 $${r}，开版费 $${f}。总成本多少加元？`,`Print ${n} shirts. There are ${free} unsold. Each costs $${r} to print plus $${f} setup for the order. What is total cost?`],n*r+f,tileRow('n',`× $${r}`,`+ $${f}`),['没卖掉的队服也已印制。','Unsold shirts were printed too.'],['用印量乘单位成本。<br>加一次固定费用。','Multiply the print run by unit cost.<br>Add the fixed fee once.'],same(`${n} × $${r} + $${f} = $${n*r+f}`),{unit:['加元','CAD']})},
 ()=>{let r=rand(5,9),d=rand(3,7),n=rand(14,33),f=d*n;return q(0,['收支平衡','Break even'],[`每件售价 $${r+d}，印制费 $${r}，固定费用 $${f}。若全部卖出，印多少件刚好收支平衡？`,`A shirt sells for $${r+d} and costs $${r} to print. Fixed costs are $${f}. If all sell, how many shirts break even exactly?`],n,tileRow(`$${f}`,`÷ (${r+d} − ${r})`),['先求每件能抵多少固定费用。','How much can each sale contribute to fixed costs?'],['每件售价减去单位成本。<br>固定费用除以这个差。','Subtract unit cost from price.<br>Divide fixed costs by the difference.'],same(`${f} ÷ (${r+d} − ${r}) = ${n}`))},
 ()=>{let r=rand(5,8),p=r+rand(4,7),n=rand(21,49),k=rand(3,9),f=rand(6,12)*10,m=n-k;return q(1,modelSkills[3],[`开版费 $${f}，印 ${n} 件，每件成本 $${r}。每件售价 $${p}，剩 ${k} 件。净收益是多少加元？亏损写负数。`,`Setup $${f}. Print ${n} shirts at $${r} each, charge $${p}, and leave ${k} unsold. Find net proceeds in dollars. Enter a loss as negative.`],m*p-n*r-f,tileRow(`(${n} − ${k}) × ${p}`,`${n} × ${r} + ${f}`),['销量和印量不同。','Units sold and units printed differ.'],['用实际销量算收入。<br>减去全部印制成本和固定费用。','Calculate revenue from actual sales.<br>Subtract all printing costs and setup.'],same(`${m} × ${p} − (${n} × ${r} + ${f}) = ${m*p-n*r-f} CAD`),{unit:['加元','CAD']})},
 ()=>{let n=rand(28,44),r=rand(5,9),k=rand(3,9),p=r+rand(4,8),f=rand(6,12)*10,d=n-k;return q(1,modelSkills[4],[`原计划印 ${n} 件，实际只有 ${d} 个订单。每件印制费 $${r}，售价 $${p}，开版费 $${f}。改成按订单印制，净收益能多多少加元？`,`You planned ${n} shirts but have only ${d} orders. Printing is $${r} each, price $${p}, setup $${f}. If only those orders sell, how much more can you raise by printing to order?`],k*r,tileRow(`${n} − ${d}`,`× $${r}`),['两种计划的销量和开版费都相同。','Both plans have the same sales and setup fee.'],['比较印量，求少印了几件。<br>每少印一件，节省一件印制费。','Find the difference in print runs.<br>Each avoided shirt saves one unit of printing cost.'],same(`(${n} − ${d}) × $${r} = $${k*r}`),{unit:['加元','CAD']})}
 ])
})()
