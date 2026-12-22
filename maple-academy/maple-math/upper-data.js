;(function(){
'use strict'
// Locally scoped drawing helpers shared by the two Data islands.
const ink='#143451', teal='#008679', amber='#bf5814', violet='#7046b4', grey='#c5d7e4'
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const svg=(content,h=230)=>`<svg viewBox="0 0 500 ${h}" xmlns="http://www.w3.org/2000/svg" fill="${ink}" font-weight="650" text-anchor="middle">${content}</svg>`
const tx=(x,y,s,c=ink,anchor='middle',size=18)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${c}">${s}</text>`
const bar=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`
const pt=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const ln=(x,y,x2,y2,c=ink,w=2)=>`<line x1="${x}" x2="${x2}" y1="${y}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`
const eq=s=>`<div class="mathline">${s}</div>`
const note=s=>`<div class="labNote">${s}</div>`
const tiles=(...a)=>a.map(v=>`<span class="labTile">${v}</span>`).join(' ')
const tab=rows=>`<table>${rows.map((row,i)=>`<tr>${row.map((t,j)=>i&&j?`<td>${t}</td>`:`<th>${t}</th>`).join('')}</tr>`).join('')}</table>`
const both=f=>[f(0),f(1)]
const pick=a=>a[rand(0,a.length-1)]
const same=n=>[String(n),String(n)]
const sum=a=>a.reduce((s,v)=>s+v,0)
const order=a=>a.slice().sort((x,y)=>x-y)
const skills={categorize:['数据类型','Types of data'],sample:['比较样本','Compare samples'],share:['算占比','Percentages'],pie:['圆形图','Circle graphs'],angle:['圆心角','Sector angles'],median:['中位数','Median'],mean:['平均数','Mean'],compare:['图表证据','Graph evidence'],indep:['独立与相依','Event dependence'],exp:['实验概率','Experimental probability'],theory:['理论概率','Theoretical probability'],pairs:['配对数据','Paired data'],scatter:['散点图','Scatter plots'],scale:['坐标刻度','Axis scales'],direction:['相关方向','Direction'],outlier:['离群点','Outliers'],predict:['基于证据的估计','Estimating from data'],venn:['维恩图','Venn diagrams'],tree:['树状图','Tree diagrams']}
const source=()=>note(L('来源 · 模拟校园调查','Source · Sample school survey'))
const basic=(lab,id,ask,answer,unit,pic,hint,steps,why,extra={})=>({lab,skill:skills[id],ask,answer,unit,pic,hint,steps,why,...extra})
const strip=(n,m)=>svg(seq(n,i=>bar(15+i*470/n,7,470/n-2,44,i<m?teal:'#d2e5ee',3)),58)
const yesNo=[['保留','Keep'],['移除','Remove']]
const pct=same('%'),deg=same('°'),people=['人','students']
const colours=[teal,violet,'#e8a028','#5fb9cc']
function pie(cx,cy,r,amounts){
 const total=sum(amounts)
 let at=-Math.PI/2
 const p=t=>`${cx+r*Math.cos(t)} ${cy+r*Math.sin(t)}`
 return amounts.map((v,i)=>{
  if(v===total)return pt(cx,cy,r,colours[i])
  if(!v)return ''
  const prev=at
  at+=2*Math.PI*v/total
  return `<path d="M ${cx} ${cy} L ${p(prev)} A ${r} ${r} 0 ${v>total/2?1:0} 1 ${p(at)} Z" fill="${colours[i]}" stroke="white" stroke-width="1.5"/>`
 }).join('')
}
function surveyChart(a,b,en){
 const c=20-a-b
 const names=en?['Soup','Wrap','Salad']:['热汤','卷饼','沙拉']
 return svg(tx(250,25,en?'First lunch choice · 20 students':'最想吃的午餐 · 20 人')+pie(125,127,87,[a,b,c])+
  [a,b,c].map((v,i)=>pt(259,78+i*47,9,colours[i])+tx(281,84+i*47,names[i],ink,'start')+tx(465,84+i*47,`${v*5}%`,ink,'end')).join(''),225)
}
const menu=[['热汤','Soup'],['卷饼','Wrap'],['沙拉','Salad']]
const surveyType=[['午餐首选','First choice'],['每周购买天数','Days per week'],['餐后剩余克数','Leftover mass (g)']]
const records=[[0,1,2,0,1,0,0,2,1,0],[2,3,1,0,5,2,3,1,4,0],[24.3,15.6,2.7,0,21.5,8.5,14.6,31.2,10.4,9.1]]
registerGrade(7,12,2,'D1.1–D1.4',['百分数与圆形图','Percents and circle graphs'],{
 story:['多伦多一所学校的食堂要换菜单。小枫想知道大家想吃什么、每周买几次、又剩下多少食物。你能把调查结果做成一张信息图吗？','A Toronto school is changing its menu. What do students want, how often do they buy lunch and how much food is left over? Turn the survey into an infographic.'],
 labs:[
  {title:['设计午餐调查','Collect lunch data'],code:'D1.2',controls:[['调查内容','Question',surveyType,0],['收集人数','Responses',5,10,8,1]],
   draw:(k,n)=>{
    const a=records[k].slice(0,n),test=[v=>v===0,v=>v>=3,v=>v>=10][k],hits=a.filter(test).length
    const tag=label([['选热汤','Chose soup'],['每周至少 3 天','At least 3 days'],['剩下至少 10 g','At least 10 g']][k])
    const val=100*hits/n,show=Math.round(val*10)/10
    return note(label(surveyType[k]))+svg(seq(n,i=>{
     let x=10+i%5*97,y=7+Math.floor(i/5)*54
     return bar(x,y,91,45,test(a[i])?'#b8f0de':'#e7edf5',10)+tx(x+45,y+29,k===0?label(menu[a[i]]):a[i])
    }),115)+eq(`${tag} · ${hits}/${n} ${val===show?'=':'≈'} ${show}%`)+note(label([['分类数据 · qualitative','Qualitative data'],['离散数值 · discrete','Discrete numerical data'],['连续测量 · continuous','Continuous measurements']][k]))+source()
   },
   rule:['把同一问题问给每位同学，记录类别（qualitative）、次数（discrete）或测量值（continuous）。','Ask each student the same question. Record categories, discrete counts or continuous measurements as appropriate.'],
   example:['10 份答卷中，4 人每周买午餐至少 3 天，占 4 ÷ 10 × 100% = 40%。','Of 10 respondents, 4 buy lunch at least 3 days a week. Their share is 4 ÷ 10 × 100% = 40%.']},
  {title:['两所学校怎样比？','Compare two schools'],code:'D1.1',
   controls:[['A 校选热汤人数','Soup votes at A',0,500,200,25],['B 校选热汤人数','Soup votes at B',0,1000,300,50]],
   draw:(a,b)=>svg(tx(250,26,L('各校选择热汤的比例','Share choosing soup'))+
    [a/5,b/10].map((p,i)=>tx(33,74+i*68,i?'B':'A')+bar(60,50+i*68,370,35,'#e5ebf2',6)+bar(60,50+i*68,3.7*p,35,i?violet:teal,6)+tx(465,74+i*68,p+'%')).join('')+
    seq(5,i=>tx(60+i*92.5,187,`${i*25}%`)),204)+eq(`A · ${a}/500　 B · ${b}/1000`)+source(),
   rule:['百分数（percentage）把不同大小的总体或样本都换成每 100 人中有多少人。','A percentage shows how many out of 100, letting you compare populations or samples of different sizes.'],
   example:['A 校 200/500 = 40%，B 校 300/1000 = 30%。B 校票数多，A 校的比例更高。','A has 200/500 = 40%. B has 300/1000 = 30%. B has more votes but A has a larger share.']},
  {title:['制作菜单信息图','Design a lunch infographic'],code:'D1.3, D1.4',
   controls:[['选热汤人数','Soup votes',2,11,8,1],['选卷饼人数','Wrap votes',2,8,7,1]],
   draw:(a,b)=>{
    let v=[a,b,20-a-b],most=menu.filter((_,i)=>v[i]===Math.max(...v)).map(label).join(' / ')
    return surveyChart(a,b,L(false,true))+tab([[L('首选','Choice'),...menu.map(label)],[L('人数','Count'),...v],[L('圆心角','Angle'),...v.map(x=>x*18+'°')]])+note(L('得票最多','Most votes')+' · '+most)+source()
   },rule:['圆形图（circle graph）展示整体中的份额，扇形的圆心角等于占比乘 360°。','Use a circle graph to show parts of a whole. A sector angle is its share multiplied by 360°.'],
   example:['20 人里有 8 人选汤，扇形占 40%，圆心角是 0.4 × 360° = 144°。','8 of 20 chose soup. Its 40% sector has an angle of 0.4 × 360° = 144°.']}
 ],
 questions:[
  ()=>{
   const k=rand(0,2)
   return basic(0,'categorize',[`“${surveyType[k][0]}”属于哪种调查数据？`,`Which data type describes this response? ${surveyType[k][1]}.`],k,same(""),tiles('Soup','3','6.4 g'),
    ['想想答卷上要写名称、整数个数还是测量值。','Would you write a label, a whole count or a measurement?'],
    ['先看能否用数值回答。<br>再判断是在数个数还是用仪器测量。','Check whether the answer is numerical.<br>Then distinguish counting from measuring.'],
    [['食物名称是类别，所以是分类数据。','购买天数是离散计数。','质量是连续测量值，可以更精细。'][k],['A food name is a category.','Days are whole counts, so the data are discrete.','Mass can be measured more precisely, so it is continuous.'][k]],
    {choices:[['分类数据','Qualitative'],['离散数值','Discrete numerical'],['连续数值','Continuous numerical']]})
  },
  ()=>{
   const n=pick([20,25,50]),k=rand(3,n-2)
   return basic(1,'share',[`调查了 ${n} 人，其中 ${k} 人带午饭。带午饭的占百分之几？`,`Of ${n} students, ${k} pack lunch. What percentage pack lunch?`],100*k/n,pct,strip(n,k),['整条表示所有答卷。','The whole strip represents all responses.'],
    [`写出 ${k}/${n}。<br>把分母变成 100，分子也乘相同的数。`,`Write ${k}/${n}.<br>Scale the denominator to 100 and the numerator by the same factor.`],same(`${k} ÷ ${n} × 100% = ${100*k/n}%`))
  },
  ()=>{
   const [z,e,i]=pick([['看三种套餐占总体的份额','show how three lunch choices split the whole',0],['看一周内每日销量的变化趋势','show a trend in sales over a week',1],['用分开的柱子比较每种饮料的销量','compare counts for drinks using separate bars',2]])
   return basic(2,'pie',[`想${z}，哪种图最合适？`,`Which graph would best ${e}?`],i,same(""),svg(pie(80,62,48,[3,2,1])+`<polyline points="175,106 220,41 263,69 311,20" fill="none" stroke="${teal}" stroke-width="5"/>`+seq(3,j=>bar(344+48*j,107-[60,80,41][j],27,[60,80,41][j],violet)),121),
    ['你最想说明份额、趋势，还是类别间的数量？','Is the goal a share, a trend or counts by category?'],
    ['整体可分成扇形。<br>按时间看连线，按类别可比较分开的条。','A whole can be split into sectors.<br>Connect values over time or compare separate bars for categories.'],
    [['圆形图用扇形显示各份额。','折线图连接按时间排列的点。','条形图用分开的条比较类别。'][i],['A circle graph shows shares as sectors.','A line graph connects values in time order.','A bar graph compares categories with separate bars.'][i]],
    {choices:[['圆形图','Circle graph'],['折线图','Line graph'],['条形图','Bar graph']]})
  },
  ()=>{
   const k=rand(2,11),b=rand(2,8),a=20-k-b
   return basic(2,'angle',['图中沙拉扇形的圆心角是多少度？','What is the angle of the salad sector?'],18*a,deg,tiles('100% ↔ 360°',`${5*a}% ↔ ?`),
    ['整个圆代表 100%。','The whole circle represents 100%.'],
    [`沙拉占 ${a*5}%。<br>写成小数后乘 360°。`,`Salad accounts for ${a*5}%.<br>Express it as a decimal and multiply by 360°.`],same(`${a*5}% × 360° = ${18*a}°`),{figure:both(en=>surveyChart(k,b,en))})
  },
  ()=>{
   const x=rand(6,9),y=rand(10,x*2-1)
   return basic(1,'sample',[`A 校 ${25*x}/500 人、B 校 ${25*y}/1000 人喜欢热汤。A 校比例高几个百分点？`,`At A, ${25*x} of 500 prefer soup. At B, ${25*y} of 1,000 do. By how many percentage points is A higher?`],x*5-y*2.5,['个百分点','points'],tiles(`A · ${25*x}/500`,`B · ${25*y}/1000`),
    ['先给每所学校算出一个百分数。','Find a percentage for each school.'],
    ['按各校人数计算每 100 人中的票数。<br>用 A 校的百分数减 B 校的百分数。','For each school, divide votes by respondents and multiply by 100.<br>Subtract the B percentage from the A percentage.'],
    [`${x*5}% − ${y*2.5}% = ${x*5-y*2.5} 个百分点。`,`${x*5}% − ${y*2.5}% gives ${x*5-y*2.5} percentage points.`])
  }
 ]
})
function twoCircles(a,b,p,q,en){
 return svg(tx(250,22,en?'Green = students in book club':'绿色表示参加读书会的同学')+
  pie(130,115,74,[p,100-p])+pie(370,115,74,[q,100-q])+
  tx(130,214,`A · ${p}% × ${a}`)+tx(370,214,`B · ${q}% × ${b}`),229)
}
function booking(values){
 const sorted=order(values),n=sorted.length,avg=sum(values)/n
 const median=(sorted[Math.floor(n/2)]+sorted[Math.floor((n-1)/2)])/2
 const mult=v=>sorted.filter(z=>z===v).length
 const mode=sorted.filter((v,i)=>sorted.indexOf(v)===i&&mult(v)===Math.max(...sorted.map(mult)))
 return svg(tx(250,24,L('借书册数 · 一个点代表一人','Books borrowed · One dot per student'))+
  ln(34,138,466,138)+seq(13,i=>tx(34+36*i,163,i)+seq(mult(i),j=>pt(34+36*i,123-j*27,11,teal)))+ln(34+avg*36,43,34+avg*36,139,amber,3),173)+
  eq(L('橙线 · 平均数','Orange line · Mean')+` = ${sum(values)} ÷ ${n} = ${avg}`)+note(L(`中位数 ${median}，众数 ${mode.join('、')}`,`Median ${median} · Mode ${mode.join(', ')}`))
}
function axisBars(a,b,start,en){
 const y=v=>171-(v-start)*116/(100-start)
 return svg(tx(250,23,en?'Library visits by school':'到访图书馆的人次')+seq(5,i=>ln(59,171-29*i,471,171-29*i,grey,1.2)+tx(46,177-29*i,start+i*(100-start)/4,ink,'end'))+
  [a,b].map((v,i)=>bar(104+205*i,y(v),111,171-y(v),i?teal:violet)+tx(159+205*i,y(v)-8,v)+tx(159+205*i,199,i?'B':'A')).join(''),211)
}
registerGrade(7,13,2,'D1.5–D1.6',['平均数与图表陷阱','Averages and graph traps'],{
 story:['渥太华图书馆要把新书送到两所学校。读书会占比高的学校一定有更多读者吗？先看看谁参加了调查。','An Ottawa library is sending books to two schools. Does the school with a larger club percentage have more readers? Check who was surveyed.'],
 labs:[
  {title:['加入或移除一条记录','Add or remove a value'],code:'D1.5',
   controls:[['第 5 人的记录','Fifth record',yesNo,0],['第 5 人借书量','Fifth student’s books',0,12,12,1]],
   draw:(k,v)=>booking([2,3,3,4,...(k?[]:[v])])+note(k?L('移除后，记录集中在 2 至 4 册。','After removal, counts run from 2 to 4.'):v>4?L('右侧向高值延伸。试试移除这条记录。','The distribution extends to the right. Try removing this point.'):v<2?L('低值让分布向左延伸。','The lower value extends the distribution to the left.'):L('记录仍集中在 2 至 4 册。','Values still cluster from 2 to 4.')),
   rule:['加入或移除极端值（extreme value）会改变分布，平均数（mean）往往比中位数更容易受影响。','Adding or removing an extreme value changes the distribution and often shifts the mean more than the median.'],
   example:['2、3、3、4 的平均数是 3。加入 12 后，平均数变成 24 ÷ 5 = 4.8，中位数仍为 3。','The mean of 2, 3, 3, 4 is 3. Adding 12 gives a mean of 24 ÷ 5 = 4.8. The median stays at 3.']},
  {title:['大扇形就代表更多人吗？','Bigger slice, more people?'],code:'D1.6',
   controls:[['A 校总人数','School A size',50,250,100,50],['B 校总人数','School B size',100,500,300,50]],
   draw:(a,b)=>twoCircles(a,b,60,30,L(false,true))+eq(L('读书会人数','Members')+` · A ${a*.6}　 B ${b*.3}`)+note(a*2===b?L('两校人数一样多。','The clubs have equal membership.'):L(`${a*2>b?'A':'B'} 校需要更多书。`,`School ${a*2>b?'A':'B'} needs more books.`))+source(),
   rule:['不同圆形图（circle graphs）的整体可能不同，比较人数要算出各自的实际数量。','Circle graphs can use different totals. Multiply each share by its own total to compare counts.'],
   example:['100 人的 60% 是 60 人，300 人的 30% 是 90 人。每人发一本书，B 校要多 30 本。','60% of 100 is 60. 30% of 300 is 90. For one book per member, B needs 30 more.']},
  {title:['找出夸大的柱高','Spot the misleading scale'],code:'D1.6',
   controls:[['纵轴起点','Axis baseline',[same(0),same(60),same(76)],2],['B 校人次','Visits from B',81,98,88,1]],
   draw:(k,b)=>axisBars(80,b,[0,60,76][k],L(false,true))+eq(L('实际增加','Actual increase')+` · ${b} − 80 = ${b-80}`)+note(L('来源 · 模拟图书馆记录','Source · Sample library records')),
   rule:['柱形图的纵轴（vertical axis）从零以上开始时，柱高之比可能夸大实际差异。','When a bar graph starts above zero, the ratio of the bar heights can exaggerate the difference.'],
   example:['起点 76 时，80 和 88 对应的柱高是 4 和 12。人数只多了 10%，并没有变成 3 倍。','Starting at 76 gives heights of 4 and 12 for 80 and 88. The count grew by just 10%.']}
 ],
 questions:[
  ()=>{
   const a=rand(2,7),x=rand(1,5),s=pick([1,-1])
   return basic(0,'mean',[`原来平均每人借 ${a} 本。新加入一人借了 ${s>0?a+x:a-1} 本，平均数怎样变？`,`The mean is ${a} books. A new student borrowed ${s>0?a+x:a-1}. How does the mean change?`],s>0?0:1,same(""),tiles(a,'?',s>0?a+x:a-1),
    ['把新值和原来的平均数比较。','Compare the new value with the old mean.'],
    ['先想象原来的书平均分。<br>新同学带来的书比每人原有的多还是少？','Imagine everyone had the old mean.<br>Did the new student bring more or less than that?'],
    [s>0?'新值大于原平均数，平均数上升。':'新值小于原平均数，平均数下降。',s>0?'The added value is higher, pulling the mean up.':'The added value is lower, pulling the mean down.'],
    {choices:[['上升','Increases'],['下降','Decreases'],['不变','Unchanged']]})
  },
  ()=>{
   const a=rand(2,8),x=rand(a+2,a+6)
   return basic(0,'median',[`借书记录中移除最大值 ${x} 后，中位数是多少？`,`Remove the highest count, ${x}. What is the median now?`],a+.5,['本','books'],tiles(a-1,a,a+1,a+1),
    ['还剩 4 个数。请看中间两个位置。','Four values remain. Look at the two middle positions.'],
    ['把剩下的数从小到大排好。<br>把第 2 和第 3 个数相加再除以 2。','Sort the remaining values.<br>Add the second and third values and divide by 2.'],
    same(`(${a} + ${a+1}) ÷ 2 = ${a+.5}`),{figure:tiles(a+1,x,a-1,a+1,a)})
  },
  ()=>{
   const a=rand(3,8),x=rand(2,6)
   return basic(0,'mean',[`4 人平均读了 ${a} 本书。第 5 人读了 ${a+x} 本。新平均数是多少？`,`Four students read an average of ${a} books. A fifth read ${a+x}. What is the new mean?`],a+x/5,['本','books'],tiles(`${a} × 4`,`+ ${a+x}`),
    ['平均数乘人数，还原原来的总数。','Recover the original total by multiplying the mean by the count.'],
    [`原来有 ${a*4} 本，再加上 ${a+x} 本。<br>现在一共 5 人，别忘了换除数。`,`Start with ${a*4} and add ${a+x}.<br>There are now 5 students. Change the divisor.`],
    same(`(${a*4} + ${a+x}) ÷ 5 = ${a+x/5}`))
  },
  ()=>{
   const a=100,b=rand(3,6)*100,k=pick([25,30,40]),v=b*k/100-60
   return basic(1,'compare',[`A 校有 ${a} 人，B 校有 ${b} 人。B 校读书会比 A 校多几人？`,`School A has ${a} students and B has ${b}. How many more book club members are at B?`],v,people,tiles(`A · 60% × ${a}`,`B · ${k}% × ${b}`),
    ['两个圆一样大，但各自代表的总人数不同。','The circles have the same size, but the totals differ.'],
    [`A 校读书会有 60 人。<br>算出 B 校的 ${k}% 是多少人，再减去 60。`,`A has 60 members.<br>Calculate ${k}% of B’s students, then subtract 60.`],
    same(`${b*k/100} − 60 = ${v}`),{figure:both(en=>twoCircles(a,b,60,k,en))})
  },
  ()=>{
   const a=80,b=pick([82,84,86,88,90,92,94,96]),v=(b-80)*1.25
   return basic(2,'compare',['柱子看起来差很多。B 校到访人次实际比 A 校多百分之几？','The bars look very different. By what percent do visits from B exceed visits from A?'],v,pct,both(en=>axisBars(a,b,0,en)),
    ['把纵轴还原到零，观察真实数据。','See the same values with a zero baseline.'],
    [`先算实际增加的人次 ${b} − 80。<br>用差除以 A 的 80，再乘 100。`,`Calculate the increase, ${b} − 80.<br>Divide by the original 80 and multiply by 100.`],
    same(`(${b} − 80) ÷ 80 × 100% = ${v}%`),{figure:both(en=>axisBars(a,b,76,en))})
  }
 ]
})
function scatter(rows,labels,dx,dy,count,mark=-1){
 const [title,xlab,ylab]=labels,w=378,h=171,X=x=>77+w*x/(dx*count),Y=y=>218-h*y/(dy*count)
 return svg(tx(250,22,title,ink,'middle',19)+seq(count+1,i=>ln(77,Y(i*dy),455,Y(i*dy),grey,1)+ln(X(i*dx),47,X(i*dx),218,grey,1)+tx(X(i*dx),240,Number((i*dx).toFixed(2)))+tx(66,Y(i*dy)+6,Number((i*dy).toFixed(2)),ink,'end'))+
  ln(77,47,77,218)+ln(77,218,455,218)+tx(266,264,xlab)+`<g transform="translate(20,133) rotate(-90)">${tx(0,0,ylab)}</g>`+
  rows.map(([x,y],i)=>pt(X(x),Y(y),i===mark?9:6.5,i===mark?amber:teal)).join(''),273)
}
const timeNames=[['冰块融化记录','融化时间（分）','融水量 (mL)'],['Ice melt observations','Time (min)','Meltwater (mL)']]
const pairTable=(a,en)=>tab([[en?'Time (min)':'时间（分）',...a.map(([t])=>t)],[en?'Water (mL)':'融水 (mL)',...a.map(([,v])=>v)]])
const records8=[[2.5,3],[5,6.5],[7.5,9],[10,14],[12.5,16.5],[15,19]]
registerGrade(8,12,2,'D1.1–D1.4',['双变量与散点图','Paired data and scatter plots'],{
 story:['安省冬季科学展上，小枫在室温下放好一块冰。每隔几分钟收集融水，时间和水量怎样一起变化？','At an Ontario winter science fair, Maple leaves an ice block at room temperature. How do time and the volume of meltwater change together?'],
 labs:[
  {title:['给数据找到搭档','Pair the measurements'],code:'D1.1, D1.2',
   controls:[['研究问题','Question',[['测到了哪些水量？','What volumes were recorded?'],['水量怎样随时间变化？','How does volume change over time?']],1],['测量次数','Readings',3,6,5,1]],
   draw:(i,n)=>{
    const vals=records8.slice(0,n),[t,v]=vals.at(-1)
    return (i?pairTable(vals,L(false,true)):tiles(...vals.map(a=>`${a[1]} mL`)))+eq(i?`(${t} min, ${v} mL)`:L(`最大记录 · ${v} mL`,`Maximum · ${v} mL`))+note(i?L('同列里是同一次测量的两个值。','Each column holds two values from one observation.'):L('只有水量，找不到对应的时刻。','Volume alone does not tell us the time.'))
   },
   rule:['描述一项特征用单变量（one variable），研究两项特征的关系要为同一次观察记录配对数据（paired data）。','Use one variable to describe a feature. To investigate a relationship, pair both measurements from each observation.'],
   example:['秒表读到 5 分钟时量杯里有 6.5 mL。把时间和水量放在同一列，得到 (5, 6.5)。','At 5 minutes, the cup holds 6.5 mL. Record the pair (5, 6.5) in one column.']},
  {title:['把测量结果做成图','Plot a science infographic'],code:'D1.3, D1.4',
   controls:[['最后测量时间（分）','Last time (min)',13,18,15,.5],['最后融水量 (mL)','Last volume (mL)',17,23,19,.5]],
   draw:(x,y)=>{
    const vals=[...records8.slice(0,5),[x,y]]
    return scatter(vals,timeNames[L(0,1)],3,4,6,5)+pairTable(vals,L(false,true))+note(L(`已有 ${x} 分钟，水量升至 ${y} mL。来源 · 模拟科学展记录`,`After ${x} minutes, volume reached ${y} mL. Source · Mock science fair log`))
   },
   rule:['散点图（scatter plot）让每对连续测量值成为一个点，适合观察两变量的关系。','A scatter plot shows each pair of continuous measurements as one point, revealing how the two variables relate.'],
   example:['7.5 分钟、9 mL 画成 (7.5, 9)。若只比较不同班级的平均水量，用条形图更清楚。','Plot 7.5 min and 9 mL at (7.5, 9). For mean volumes by class, use a bar graph instead.']}
 ],
 questions:[
  ()=>{
   const [z,e,i]=pick([['每杯水的体积','the amount of water in each cup',0],['班上同学的身高分布','the distribution of students’ heights',0],['跑步距离与用时的关系','the link between distance and travel time',1],['冰块质量和融化时间的关系','how ice mass relates to melting time',1]])
   return basic(0,'pairs',[`只研究${z}，需要几个测量变量？`,`To study ${e}, how many measured variables are needed?`],i,same(""),tiles('x','(x, y)'),
    ['先想象每次观察要填哪些测量值。','Imagine filling in one observation. Which measurements belong together?'],
    ['先列出需要测量的特征。<br>如果要比较两项特征的关系，每次观察就需要配对。','List the features being measured.<br>If you are testing a relationship, pair the measurements.'],
    [i?'要比较两项特征，需要两个变量。':'只需一个变量记录这一项特征。',i?'A relationship needs two paired variables.':'Only one feature is being measured.'],{choices:[['一个','One'],['两个','Two'],['三个','Three']]})
  },
  ()=>{
   const x=rand(1,4),a=records8.slice(0,5)
   return basic(0,'pairs',[`第 ${a[x][0]} 分钟时，融水量是多少毫升？`,`How much meltwater was measured at ${a[x][0]} minutes?`],a[x][1],same('mL'),tiles(`(${a[x][0]}, ?)`),
    ['一个时间和一个水量组成一对。','One time and its matching volume form a pair.'],
    ['先在时间行找到目标时刻。<br>沿着同一列向下读数。','Find the target time in the top row.<br>Read down the same column.'],
    same(`(${a[x][0]} min, ${a[x][1]} mL)`),{figure:both(en=>pairTable(a,en))})
  },
  ()=>{
   const [z,e,i]=pick([['观察鸟的翼长和体重之间的关系','explore the relationship between wing length and mass in birds',0],['比较五家店各自售出的冰刀双数','compare skate sales across five stores',1],['观察每个湖的水温和水深之间的关系','investigate the relationship between depth and temperature in lakes',0],['展示不同出行方式在总人数中的份额','show the share of each travel mode in a school',2]])
   return basic(1,'scatter',[`想${z}，最合适用哪种图？`,`Which graph best helps you ${e}?`],i,same(""),svg(seq(5,j=>pt(31+24*j,80-[4,21,11,32,48][j],6,teal))+seq(3,j=>bar(187+j*41,90-[25,66,41][j],27,[25,66,41][j],violet))+pie(411,60,48,[3,5,2]),119),
    ['看目标是找两个数值之间的关系、比较类别还是看占比。','Are you comparing paired values, categories or shares?'],
    ['配对关系用点表示。<br>类别数量用条比较，整体份额用扇形比较。','Paired values can be shown by points.<br>Bars compare categories. Sectors compare shares.'],
    [['每只鸟或每个湖都有两个配对测量值，用散点图。','不同店的销量是按类别比较，用条形图。','各部分合为一个整体，用圆形图。'][i],['A scatter plot shows paired measurements.','A bar graph compares sales across stores.','A circle graph shows parts of a whole.'][i]],
    {choices:[['散点图','Scatter plot'],['条形图','Bar graph'],['圆形图','Circle graph']]})
  },
  ()=>{
   const m=rand(1,4),a=Array.from({length:5},(_,i)=>[3*(i+1),4*i+rand(1,4)])
   return basic(1,'scale',[`在 ${a[m][0]} 分钟时，散点图记录了多少毫升的水？`,`Read the scatter plot at ${a[m][0]} minutes. What was the volume in mL?`],a[m][1],same('mL'),tiles('x · 3 min','y · 4 mL'),
    ['横轴每格 3 分钟，纵轴每格 4 mL。','Each x interval is 3 min. Each y interval is 4 mL.'],
    ['从指定时间竖直向上找点。<br>沿水平方向读出水量，半格是 2 mL。','Trace upward from the given time.<br>Read across to the volume scale. Half a division is 2 mL.'],
    same(`(${a[m][0]} min, ${a[m][1]} mL)`),{figure:both(en=>scatter(a,timeNames[en],3,4,6,m))})
  },
  ()=>{
   const a=rand(5,9),b=rand(12,17),c=rand(18,25)
   return basic(1,'pairs',[`根据表格，从第 5 分钟到第 15 分钟，平均每分钟增加几毫升？`,`From minute 5 to minute 15, what is the average increase per minute?`],(c-a)/10,same('mL/min'),tiles(`(${a} mL, ${c} mL)`,'15 − 5'),
    ['分别找出水量的变化和经过的时间。','Find how much volume changed and how much time elapsed.'],
    [`水量增加了 ${c} − ${a} mL。<br>除以经过的 10 分钟。`,`Volume increased by ${c} − ${a} mL.<br>Divide by the 10 elapsed minutes.`],
    same(`(${c} − ${a}) ÷ 10 = ${(c-a)/10} mL/min`),{figure:both(en=>pairTable([[5,a],[10,b],[15,c]],en))})
  }
 ]
})
const patterns=[
 ['强正相关','Strong positive'],['弱正相关','Weak positive'],['无明显相关','No clear association'],['弱负相关','Weak negative'],['强负相关','Strong negative']]
const weatherLabels=[['气温与热饮销量','气温 (°C)','杯数'],['Temperature and hot drinks','Temperature (°C)','Cups sold']]
const training=[['练习时间与成绩','练习（小时）','得分'],['Training time and score','Practice (hours)','Score']]
function points(k){
 const w=[3,7,2,6,1,9,4,8,5],u=[2,8,3,7,1,7,3,8,2]
 return w.map((v,i)=>[i+1,[i+1,v,u[i],10-v,9-i][k]])
}
function trend(a,en,i=-1){return scatter(a,training[en],2,2,5,i)}
const climate=[[1,9],[2,8],[3,7],[4,6],[5,5],[6,6],[7,7],[8,8],[9,9]]
registerGrade(8,13,2,'D1.5–D1.6',['相关性与离群点','Trends and outliers'],{
 story:['校园滑冰队说练得越久，比赛得分就一定越高。小枫找来几组训练数据。这些点能证明“一定”两个字吗？','A school skating team claims that more practice always means a higher score. Maple checks several datasets. Can the points prove “always”?'],
 labs:[
  {title:['看方向和强弱','Direction and strength'],code:'D1.5',
   controls:[['数据组','Pattern',patterns,0],['额外记录','Additional point',[['不加入','Leave out'],['加入 (9, 1.5)','Add (9, 1.5)'],['加入 (1, 9.5)','Add (1, 9.5)']],0]],
   draw:(k,j)=>{
    const a=points(k)
    if(j)a.push(j===1?[9,1.5]:[1,9.5])
    return trend(a,L(0,1),j?9:-1)+eq(L('原来 9 个点','Original 9 points')+' · '+label(patterns[k]))+
     note(j?L('橙点离大多数点的趋势远吗？先核对记录，再比较加点前后。','Does the orange point fit the pattern? Verify it, then compare both views.'):L('来源 · 模拟训练记录。点越贴近一条斜线，线性关系越强。','Source · Mock training records. Points closer to a sloping line show a stronger linear link.'))
   },
   rule:['看散点图的上升或下降趋势判断正负相关（positive / negative），再看点有多集中，并检查离群点（outlier）。','An upward or downward trend suggests a positive or negative relationship. Assess its strength and look for outliers.'],
   example:['前 9 个点沿直线上升，呈强正相关。加入 (9, 1.5) 后它明显偏离，整体趋势变弱。','Nine points rise in a straight line, showing a strong positive relationship. Adding (9, 1.5) introduces an outlier and weakens the pattern.']},
  {title:['被截掉的数据','What was left out?'],code:'D1.6',
   controls:[['气温上限（°C）','Maximum °C shown',4,9,5,1]],
   draw:n=>scatter(climate.slice(0,n),weatherLabels[L(0,1)],2,2,5)+eq(L(`只展示 ${n}/9 条记录`,`Showing ${n} of 9 readings`))+
   note(L(n<6?'只看这些点，好像越暖买得越少。把上限拉到 9。':'后半段销量回升。不能凭前半段就决定减少备货。',n<6?'Sales seem to fall as it warms. Raise the limit to 9.':'Sales turn upward again. Do not cut stock using the first half alone.'))+note(L('来源 · 模拟冰场小卖部记录','Source · Mock rink sales log')),
   rule:['选择性展示（selective reporting）可能误导，先检查遗漏的点，再判断数据能否支持结论。','Selective reporting can mislead. Check for missing points before judging a claim.'],
   example:['只看 1 至 5°C，销量从 9 降到 5 杯。看到 9°C 时又卖出 9 杯，就不能断言气温越高销量越低。','Sales fall from 9 to 5 cups between 1 and 5°C. At 9°C they return to 9, contradicting a claim of constant decline.']}
 ],
 questions:[
  ()=>{
   const k=pick([0,4]),a=points(k).slice(0,rand(6,9))
   return basic(0,'direction',['图中得分与练习时长的关系是什么？','How are practice hours and scores related?'],k?1:0,same(""),tiles('x = 1',`y = ${a[0][1]}`,'…',`x = ${a.length}`,`y = ${a.at(-1)[1]}`),
    ['从左向右看点的走向。','Follow the points from left to right.'],
    ['随着横轴数值增加，纵轴数值怎样变？<br>整体上升为正，下降为负。','As x increases, what happens to y?<br>Upward is positive. Downward is negative.'],
    [k?'从左向右下降，呈负相关。':'从左向右上升，呈正相关。',k?'The trend goes down, so it is negative.':'The trend goes up, so it is positive.'],
    {figure:both(e=>trend(a,e)),choices:[['正相关','Positive'],['负相关','Negative'],['没有明显关系','No clear link']]})
  },
  ()=>{
   const k=pick([0,4,1,3])
   return basic(0,'direction',['哪个词准确描述图中的线性关系？','Which description best fits the linear relationship?'],[0,1,3,4].indexOf(k),same(""),tiles('↗ / ↘','• • •'),
    ['方向和强弱要分开看。','Consider direction and strength separately.'],
    ['先判断整体是上升还是下降。<br>再看点是紧贴斜线还是散得很开。','Check the overall direction.<br>Then decide whether the points hug a line or spread widely.'],
    [patterns[k][0]+'。'+([0,4].includes(k)?'点都在一条直线上。':'点分散得很开。'),patterns[k][1]+'. '+([0,4].includes(k)?'All the points line up.':'The points are widely scattered.')],
    {figure:both(e=>trend(points(k),e)),choices:[0,1,3,4].map(i=>patterns[i])})
  },
  ()=>{
   const x=rand(7,9),y=rand(1,2),a=[...points(0),[x,y]]
   return basic(0,'outlier',['一个点明显偏离其他点的趋势。它的横坐标是多少？','One point lies far from the trend. What is its x-coordinate?'],x,['小时','h'],tiles('(1, 1)','(4, 4)','(8, 8)'),
    ['试着沿着大部分点画一条直线。','Imagine a line through most points.'],
    ['大部分点的两个坐标相等。<br>找到偏得最远的点，向下读练习时间。','Most points have matching coordinates.<br>Find the exception and read its practice time below.'],
    [`离群点是 (${x}, ${y})，横坐标是 ${x}。`,`The outlier is (${x}, ${y}), so x = ${x}.`],{figure:both(e=>trend(a,e))})
  },
  ()=>{
   const r=rand(2,5),a=climate.map(([x,y])=>[x,x>5?(x===9?r+5:Math.round((x-5)*r/4)+5):y])
   return basic(1,'compare',['只看前 5 个点会以为销量一直下降。从 5°C 到 9°C，销量实际增加了多少杯？','The first five points suggest a decline. How many more cups sold at 9°C than at 5°C?'],a[8][1]-a[4][1],['杯','cups'],tiles('x = 5','x = 9'),
    ['只比较题目中的两个温度。','Compare only the two requested temperatures.'],
    ['沿纵轴读出两个温度对应的销量。<br>用后一个销量减前一个。','Read the sales at both temperatures.<br>Subtract the earlier sales count from the later one.'],
    same(`${a[8][1]} − ${a[4][1]} = ${a[8][1]-a[4][1]}`),{figure:both(e=>scatter(a,weatherLabels[e],2,2,5))})
  },
  ()=>{
   const k=pick([0,4]),n=rand(7,9),dir=k?['越低','lower']:['越高','higher']
   return basic(1,'compare',[`这 ${n} 条记录中，练习越久得分${dir[0]}。可得出哪项结论？`,`In these ${n} records, more practice is associated with ${dir[1]} scores. What can we conclude?`],0,same(""),tiles(`n = ${n}`,'x ↔ y'),
    ['图上能看出比赛难度或训练前的水平吗？','Can you see event difficulty or prior skill in the graph?'],
    ['观察到的只是这批人的数据。<br>想想是否排除了其他影响成绩的因素。','The observations describe only this group.<br>Have other influences on scores been ruled out?'],
    ['这些点能说明相关性，不能单独证明因果关系。','The points show an association but do not establish cause.'],
    {figure:both(e=>trend(points(k).slice(0,n),e)),choices:[['样本显示相关，原因需要再调查','A link appears in the sample. Check other factors.'],['所有运动员都一定如此','This must hold for every athlete.'],['练习时长是唯一原因','Practice time is the only cause.']]})
  }
 ]
})
// Both grades use the same six-ticket game. Index 0 means a green star ticket.
const drawMode=['抽完后','After each draw',[['放回再混匀','Replace and mix'],['不放回','Keep it out']],0]
const ticketPicture=(n,g)=>svg(seq(n,i=>bar(31+i*74,10,60,42,i<g?teal:violet,9)+tx(61+74*i,39,i<g?'★':'●','white')),63)
const gameSource=['6 张票里有 3 张星星票，每次等可能抽 1 张。','Six tickets, three stars. Each remaining ticket is equally likely.']
function tree(depth,dep){
 const gap=depth===3?135:190
 let diagram='',labels=''
 function branch(i,wins,idx,y){
  let x=35+i*gap,j=2**(depth-i-1)
  if(i===depth)return
  for(let bit=0;bit<=1;bit++){
   let u=idx*2+bit,y2=16+(u+.5)*j*31
   let num=dep?3-(bit?i-wins:wins):3,den=dep?6-i:6,color=bit?violet:teal
   diagram+=ln(x,y,x+gap,y2,color,1.8)
   labels+=bar(x+gap-50,y2-12,98,25,bit?'#ede7ff':'#d2f4ea',8)+tx(x+gap,y2+6,`${bit?'●':'★'} ${num}/${den}`,color)
   branch(i+1,wins+(bit?0:1),u,y2)
  }
 }
 branch(0,0,0,16+2**depth*15.5)
 return svg(diagram+labels+pt(35,16+2**depth*15.5,6,ink),32+2**depth*31)
}
const theory=(n,d)=>n===2?(d?20:25):(d?5:12.5)
const routeLab=n=>({
 title:n===2?['第二次的机会','Second draw']:['三次抽票的树状图','Three-draw tree'],code:n===2?'D2.1':'D2.1, D2.2',
 controls:[drawMode],
 draw:d=>note(label(gameSource))+tree(n,d)+eq(`P(${'★'.repeat(n)}) = ${Array.from({length:n},(_,i)=>d?`${3-i}/${6-i}`:'3/6').join(' × ')} = ${theory(n,d)}%`)+note(d?L('不放回 · 沿最上方路径数剩下的星星和票。','Without replacement · Trace the top path. Count the remaining stars and tickets.'):L('放回 · 每层的机会都相同。','With replacement · The odds stay the same at each level.')),
 rule:n===2?['放回后再随机抽，事件独立（independent）。不放回会改变下一次机会，事件相依（dependent）。','Replacing and remixing makes these draws independent. Keeping a ticket out changes the next probability, so the draws are dependent.']:['树状图（tree diagram）每层表示一次抽取，同一路径上的概率相乘。','Each level of a tree diagram represents one draw. Multiply probabilities along a path.'],
 example:n===2?['先抽到星星，不放回时下次抽到星星的概率为 2/5。放回后再抽，仍为 3/6。','After drawing a star, the next star probability is 2/5 without replacement or 3/6 with replacement.']:['不放回连续抽到三张星星的概率是 3/6 × 2/5 × 1/4 = 1/20。','Without replacement, the chance of three stars is 3/6 × 2/5 × 1/4 = 1/20.']
})
const banks={}
function experiment(n,d,set){
 const key=[n,d,set].join('-')
 if(!banks[key])banks[key]=Array.from({length:200},()=>{
  let stars=3,count=6,hits=0
  for(let i=0;i<n;i++){
   let hit=rand(1,count)<=stars
   if(hit)hits++
   if(d){if(hit)stars--;count--}
  }
  return hits===n
 })
 return banks[key]
}
function experimentLab(n){
 return {
  title:['模拟放回和不放回','Simulate both rules'],code:'D2.2',
  controls:[['试验总轮数','Rounds',20,200,80,20],['换一组结果','Trial set',1,5,1,1]],
  draw:(r,set)=>{
   const obs=[0,1].map(d=>experiment(n,d,set).slice(0,r).filter(Boolean).length)
   const title=L(`每轮从 3 张 ★、3 张 ● 开始。连续 ${n} 张 ★ 才算赢。`,`Start each round with 3 ★ and 3 ●. Win with ${n} stars in a row.`)
   return note(title)+svg([0,1].map(d=>{
    let t=theory(n,d),v=100*obs[d]/r,y=31+104*d
    return tx(250,y,label(drawMode[2][d])+` · ${obs[d]}/${r}`)+
     [t,v].map((p,i)=>tx(115,y+29+33*i,i?L('实验','Observed'):L('理论','Theory'),ink,'end')+bar(124,y+13+33*i,285,18,'#e2eaf2',4)+bar(124,y+13+33*i,2.85*p,18,i?teal:violet,4)+tx(453,y+29+33*i,`${Math.round(p*100)/100}%`)).join('')
   }).join(''),219)+note(L('满条代表 100%，结果最多保留两位小数。','A full bar means 100%. Values are rounded to at most two decimals.'))
  },
  rule:['实验概率（experimental probability）是赢的轮数除以总轮数，一轮内是否放回会改变理论概率。','Experimental probability is wins divided by rounds. Replacement within a round affects the theoretical probability.'],
  example:n===2?['放回抽两次，理论上有 25% 的机会都中。20 轮赢 6 轮，实验概率是 6/20 = 30%。','With replacement, the theoretical chance of two stars is 25%. Six wins in 20 rounds gives an observed 30%.']:['不放回抽三次，理论概率为 5%。100 轮赢 7 轮，实验概率为 7%，相差 2 个百分点。','Three stars without replacement have a 5% probability. Winning 7 of 100 rounds gives 7%, a gap of 2 percentage points.']
 }
}
const observedQ=(n,lab)=>{
 const d=rand(0,1),r=pick([40,80,200]),delta=pick([-2,-1,1,2]),v=theory(n,d),k=r*v/100+delta
 const gap=100*Math.abs(delta)/r
 const mode=d?['不放回','without replacement']:['每次放回混匀','with replacement and mixing']
 return basic(lab,'exp',[`每轮从 3 张 ★、3 张 ● 中${mode[0]}抽 ${n} 次。${r} 轮有 ${k} 轮全是 ★。实验概率与理论概率相差几个百分点？`,`Draw ${n} times ${mode[1]} from 3 ★ and 3 ●. Reset each round. In ${r} rounds, ${k} were all ★. How many percentage points separate the observed and theoretical rates?`],
  Number(gap.toFixed(2)),['个百分点','points'],tiles(`${k}/${r}`,Array.from({length:n},(_,i)=>d?`${3-i}/${6-i}`:'3/6').join(' × ')),
  ['一个数来自实际记录，另一个数来自抽取规则。','One rate comes from the results and one from the rules.'],
  [`实验概率为 ${k}/${r}，全中理论概率为 ${v}%。<br>都换成百分数，用大数减小数。`,`The observed chance is ${k}/${r}. The theoretical chance is ${v}%.<br>Express both as percents and subtract the smaller one.`],
  [`实验 ${k*100/r}%，理论 ${v}%，相差 ${gap} 个百分点。`,`Observed ${k*100/r}%, theoretical ${v}%. The gap is ${gap} percentage points.`])
}
registerGrade(7,14,2,'D2.1–D2.2',['独立与相依事件','Independent and dependent events'],{
 story:['冬日义卖会上，袋里有 3 张星星票和 3 张圆点票。抽两次都拿到星星才有奖。第一张放不放回去，机会一样吗？','At the school winter fair, a bag has three star tickets and three dot tickets. Two stars win a prize. Does replacing the first ticket matter?'],
 labs:[routeLab(2),experimentLab(2)],
 questions:[
  ()=>{
   const d=rand(0,1),a=rand(2,6),b=rand(3,7)
   return basic(0,'indep',[`袋中有 ${a} 张 ★ 和 ${b} 张 ●。随机抽一张，${d?'不放回':'放回并混匀'}再抽一张。两次抽到星星的事件是什么关系？`,`A bag has ${a} ★ and ${b} ●. Draw randomly twice ${d?'without replacement':'with replacement and mixing'}. How are the two star events related?`],d,same(""),tiles(`${a}/${a+b}`,'★','?'),
    ['假设第一张是星星，再看袋里剩下的票。','Suppose the first draw is a star. What is left?'],
    ['比较第一次与第二次抽到星星的概率。<br>如果第一次的结果能改变第二次的概率，两件事就相依。','Compare the two star probabilities.<br>If the first outcome changes the second probability, the events are dependent.'],
    [d?`第一张是星星后，机会变成 ${a-1}/${a+b-1}，两次相依。`:`每次机会都为 ${a}/${a+b}，两次独立。`,d?`After a star the chance changes to ${a-1}/${a+b-1}. The events are dependent.`:`The chance stays ${a}/${a+b}. The events are independent.`],
    {choices:[['独立','Independent'],['相依','Dependent'],['无法判断','Cannot tell']]})
  },
  ()=>{
   const a=rand(2,5),first=rand(0,1),r=a-first
   return basic(0,'indep',[`6 张票中有 ${a} 张 ★。第一张抽到 ${first?'★':'●'}，不放回。第二张是 ★ 的概率是百分之几？`,`There are ${a} ★ among 6 tickets. You draw ${first?'★':'●'} first and keep it out. What is the percent chance of a star on the second draw?`],r*20,pct,ticketPicture(6,a),
    ['先从图中拿走第一张票，再看剩下的星星。','Remove the first ticket from the picture. Count the remaining stars.'],
    [`总数从 6 变为 5。<br>星星数是 ${a} − ${first}，用它除以 5 再转成百分数。`,`There are 5 tickets left.<br>There are ${a} − ${first} stars left. Divide by 5 and convert to percent.`],
    same(`${r}/5 = ${r*20}%`))
  },
  ()=>{
   const a=rand(1,4)
   return basic(0,'theory',[`袋里 5 张票中有 ${a} 张 ★。随机抽两次，每次都放回混匀。两次都是 ★ 的概率是百分之几？`,`A bag has ${a} stars in 5 tickets. Replace and mix after each random draw. What is the percent chance of two stars?`],4*a*a,pct,ticketPicture(5,a),
    ['第一张回到袋里，所以第二次的机会与第一次相同。','The first ticket goes back. The second draw has the same chance.'],
    [`每次机会是 ${a}/5。<br>把两个分数相乘，再转为百分数。`,`Each chance is ${a}/5.<br>Multiply the two fractions and convert to percent.`],
    same(`${a}/5 × ${a}/5 = ${a*a}/25 = ${4*a*a}%`))
  },
  ()=>{
   const a=rand(2,4)
   return basic(0,'theory',[`袋里 5 张票中有 ${a} 张 ★，随机抽两次不放回。两次都是 ★ 的概率是百分之几？`,`Of 5 tickets, ${a} show stars. Draw twice without replacement. What is the percent chance of two stars?`],5*a*(a-1),pct,tiles(`${a}/5`,'×','?/4'),
    ['第一张拿到星星后，星星数和总票数都少 1。','After one star, both the star count and total fall by 1.'],
    [`第一次概率 ${a}/5。<br>沿星星这一路乘上第二次的 ${a-1}/4，再写成百分数。`,`The first chance is ${a}/5.<br>Multiply by ${a-1}/4 on that path and convert to percent.`],
    same(`${a}/5 × ${a-1}/4 = ${5*a*(a-1)}%`))
  },
  ()=>observedQ(2,1)
 ]
})
function venn(n,a,b,k,en,blank=false){
 return svg(bar(8,5,484,211,'#e7f1f8',13)+`<circle cx="188" cy="112" r="88" fill="#6de2c6" fill-opacity=".55" stroke="${teal}" stroke-width="2"/><circle cx="312" cy="112" r="88" fill="#c3a2ff" fill-opacity=".5" stroke="${violet}" stroke-width="2"/>`+
  tx(156,85,en?'Ski':'滑雪')+tx(346,85,en?'Skate':'滑冰')+
  tx(154,132,blank?'?':a-k,teal)+tx(250,119,k)+tx(347,132,blank?'?':b-k,violet)+tx(52,196,blank?'?':n-a-b+k)+tx(444,32,`n = ${n}`),221)
}
registerGrade(8,14,2,'D2.1–D2.2',['维恩图与多步概率','Venn diagrams and multi-step chance'],{
 story:['学校冬季活动日，有人既选滑冰又选滑雪。怎样避免重复计数？小枫还把抽奖改成连抽三张，猜猜规则怎样影响胜率。','Some students chose both skating and skiing on winter activity day. How can we avoid double-counting? Maple also wants to test a three-draw prize game.'],
 labs:[
  {title:['重叠区只数一次','Count the overlap once'],code:'D2.1',
   controls:[['两项都参加的人数','Both activities',2,14,6,1],['随机选一人的条件','Event',[['至少一项','At least one'],['两项都选','Both'],['只选滑雪','Ski only'],['两项都没选','Neither']],0]],
   draw:(k,j)=>{
    const count=[34-k,k,18-k,6+k][j]
    return note(L('40 人中，18 人滑雪，16 人滑冰。','Of 40 students, 18 ski and 16 skate.'))+venn(40,18,16,k,L(false,true))+eq(`P = ${count}/40 = ${2.5*count}%`)+note(L('区域内的数字表示人数，图形大小只作示意。','Read the counts. Region sizes are schematic.'))
   },
   rule:['用维恩图（Venn diagram）求至少一项时，把两组人数相加，再减一次重叠人数。','In a Venn diagram, add both group totals and subtract the overlap once to count at least one.'],
   example:['18 人滑雪，16 人滑冰，6 人都参加。至少一项有 18 + 16 − 6 = 28 人，概率为 28/40 = 70%。','18 ski, 16 skate and 6 do both. At least one activity includes 18 + 16 − 6 = 28 students, giving 28/40 = 70%.']},
  routeLab(3),experimentLab(3)
 ],
 questions:[
  ()=>{
   const k=rand(2,14)
   return basic(0,'venn',[`18 人滑雪，16 人滑冰，其中 ${k} 人两项都参加。只滑雪的有几人？`,`18 ski and 16 skate, including ${k} who do both. How many only ski?`],18-k,people,both(e=>venn(40,18,16,k,e,true)),
    ['滑雪这组已经包含中间那一块。','The skiing group already includes the overlap.'],
    ['先找出滑雪组的总人数。<br>去掉同时滑冰的人。','Start with the full ski count.<br>Remove those who also skate.'],
    same(`18 − ${k} = ${18-k}`))
  },
  ()=>{
   const k=rand(2,14)
   return basic(0,'venn',[`40 人中，18 人滑雪，16 人滑冰，${k} 人都参加。随机选一人，两项都没选的概率是百分之几？`,`Of 40, 18 ski, 16 skate and ${k} do both. What is the percent chance a randomly chosen student does neither?`],2.5*(6+k),pct,both(e=>venn(40,18,16,k,e,true)),
    ['方框里两个圆之外的人，才是两项都没选的。','Look outside both circles but inside the rectangle.'],
    [`至少一项有 18 + 16 − ${k} 人。<br>从 40 中减去这个人数，再除以 40 换成百分数。`,`Count at least one with 18 + 16 − ${k}.<br>Subtract that count from 40. Divide by 40 and convert to percent.`],
    same(`(40 − ${34-k}) ÷ 40 × 100% = ${(6+k)*2.5}%`))
  },
  ()=>{
   const g=rand(1,4)
   return basic(1,'tree',[`5 张票中有 ${g} 张 ★，每次抽后放回混匀。随机抽 3 次都是 ★ 的概率是百分之几？`,`Of 5 tickets, ${g} are stars. Replace and mix after every draw. What is the percent chance of three stars in three draws?`],g**3*100/125,pct,tiles(...Array(3).fill(`${g}/5`)),
    ['沿着树状图里全是星星的路径走。','Trace the all-star path down the tree.'],
    ['每次机会相同。<br>把三个概率相乘，再转成百分数。','Every draw has the same chance.<br>Multiply three probabilities and convert to a percent.'],
    same(`(${g}/5)³ = ${g**3}/125 = ${g**3*100/125}%`))
  },
  ()=>{
   const g=rand(3,5)
   return basic(1,'theory',[`6 张票中有 ${g} 张 ★，随机抽 3 次，不放回。三张都是 ★ 的概率是百分之几？`,`There are ${g} stars in 6 tickets. Draw three without replacement. What is the percent chance all three are stars?`],
    g*(g-1)*(g-2)*100/120,pct,tiles(`${g}/6`,'?/5','?/4'),
    ['想象每次都抽中星星，跟踪还剩多少张。','Imagine drawing a star each time. Track how many remain.'],
    [`分子依次为 ${g}、${g-1}、${g-2}。<br>分母依次为 6、5、4。乘三个分数，再转为百分数。`,`The numerators are ${g}, ${g-1}, ${g-2}.<br>The denominators are 6, 5, 4. Multiply and convert to percent.`],
    same(`${g}/6 × ${g-1}/5 × ${g-2}/4 = ${g*(g-1)*(g-2)*100/120}%`))
  },
  ()=>observedQ(3,2)
 ]
})

})()
