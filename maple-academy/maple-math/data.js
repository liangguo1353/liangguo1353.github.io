;(function(){
'use strict'
const ink='#143451', teal='#008679', orange='#c56213', purple='#7046b4'
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const svg=(content,h=250)=>`<svg viewBox="0 0 500 ${h}" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;margin:auto" fill="${ink}" font-size="18" font-weight="650" text-anchor="middle">${content}</svg>`
const text=(x,y,s,c=ink,anchor='middle',size=18)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${c}">${s}</text>`
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const line=(x,y,x2,y2,c=ink,w=2)=>`<line x1="${x}" x2="${x2}" y1="${y}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`
const math=s=>`<div class="mathline">${s}</div>`
const note=s=>`<div class="labNote">${s}</div>`
const tiles=(a,color=()=>ink)=>`<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0">${a.map((n,i)=>`<span class="labTile" style="font-size:17px;color:${color(n,i)}">${n}</span>`).join('')}</div>`
const choose=a=>a[rand(0,a.length-1)]
const same=n=>[String(n),String(n)]
const sum=a=>a.reduce((s,v)=>s+v,0)
const average=a=>sum(a)/a.length
const range=a=>Math.max(...a)-Math.min(...a)
const ordered=a=>a.slice().sort((x,y)=>x-y)
const sortedMedian=a=>(a[Math.floor((a.length-1)/2)]+a[Math.floor(a.length/2)])/2
const strip=(n,k,c=teal)=>svg(seq(n,i=>rect(15+i*470/n,12,470/n-3,46,i<k?c:'#ddebf1',4)),72)
const ratioPic=(a,b,d)=>svg(text(145,40,a,teal)+text(250,40,'×')+text(355,40,b,purple)+line(103,51,187,51,teal)+line(313,51,397,51,purple)+text(145,78,d[0],teal)+text(355,78,d[1],purple),90)
const source=()=>note(L('来源 · 小枫班模拟调查','Source · Sample class survey'))
const transport=[['步行','Walk'],['骑车','Bike'],['校车','Bus']]
const modes=[1,2,0,1,1,2,0,2,0,1,0,2],crossings=[2,4,1,3,3,5,0,4,1,3,2,6]
const minutes=[8,15,5.5,9.5,10,16,7.5,13,3,12.5,8.5,18]
const sample=['调查人数','Students surveyed',4,12,8,1]
const chartAxes=(zero,max,n=4)=>seq(n+1,i=>line(50,197-i*35,460,197-i*35,i?'#c2dce5':ink,1.5)+text(40,203-i*35,zero+(max-zero)*i/n,ink,'end'))+line(50,57,50,197)
const days=[['周一','Mon'],['周二','Tue'],['周三','Wed'],['周四','Thu'],['周五','Fri']]
function timeSeries(vals,en){
 return svg(text(250,26,en?'Students cycling to school':'每天骑车上学的人数')+chartAxes(0,20)+
   `<polyline points="${vals.map((v,i)=>`${86+i*83},${197-v*7}`).join(' ')}" fill="none" stroke="${teal}" stroke-width="4"/>`+
   seq(5,i=>dot(86+i*83,197-vals[i]*7,6,teal)+text(86+i*83,182-vals[i]*7,vals[i],ink)+text(86+i*83,225,days[i][en?1:0])),240)
}
register(13,{
 story:['奥克维尔的同学怎样上学？小枫想知道骑车的人有多少、路上要花多久。你会怎样收集和展示这些数据？','How do students in Oakville get to school? Maple wants to know how many cycle and how long the trip takes. How could you collect and display the data?'],
 labs:[
  {title:['数一数，还是量一量？','Count it or measure it?'],code:'D1.1, D1.2',
   controls:[['调查项目','Survey question',[['上学方式','Travel mode'],['经过的路口数','Crossings'],['路上用时','Travel time']],1],sample],
   draw:(k,n)=>{
    let vals=[modes,crossings,minutes][k].slice(0,n)
    const titles=[L('怎样来学校？','How did you get here?'),L('经过几个路口？','How many crossings?'),L('花了几分钟？','How many minutes?')]
    return svg(text(250,25,titles[k])+seq(n,i=>{
      const x=13+(i%4)*120,y=41+Math.floor(i/4)*57
      return rect(x,y,110,49,['#f5edff','#e1f7f2','#fff1d9'][k],10)+text(x+55,y+31,k===0?label(transport[vals[i]]):vals[i]+(k===2?' min':''),[purple,teal,orange][k])
     }),219)+math([L('分类数据 · Qualitative','Qualitative data'),L('离散数据 · Discrete','Discrete data'),L('连续数据 · Continuous','Continuous data')][k])+source()
   },
   rule:['方式是类别（category），路口数是离散数据（discrete），时间是连续数据（continuous）。','Modes are categories, counts are discrete and measured times are continuous.'],
   example:['路口有 2 个或 3 个，不能有 2.5 个。路程用时却可以是 2.5 分钟。','You can pass 2 or 3 crossings, never 2.5. Your trip can take 2.5 minutes.']},
  {title:['把上学时间分组','Group travel times'],code:'D1.2, D1.3',
   controls:[sample,['每组分钟数','Minutes per group',[['5 分钟','5 min'],['10 分钟','10 min']],0]],
   draw:(n,k)=>{
    let a=minutes.slice(0,n),w=k?10:5,bins=Array(20/w).fill(0)
    a.forEach(v=>bins[Math.floor(v/w)]++)
    const bw=410/bins.length
    return svg(text(250,24,L('上学时间分布 · 人数','Travel time · Student count'))+chartAxes(0,12)+
     seq(bins.length,(i)=>rect(50+i*bw,197-140*bins[i]/12,bw,140*bins[i]/12,i%2?'#5bcaba':teal)+text(50+(i+.5)*bw,190-140*bins[i]/12,bins[i]))+
     seq(bins.length+1,i=>text(50+i*bw,219,i*w))+text(250,242,L('用时（分钟）','Time (min)')))+note(L('调查记录','Survey data')+' · '+ordered(a).join(' · '))+source()
   },
   rule:['用直方图（histogram）看分布，相邻柱子紧挨着，区间含左端、不含右端。','A histogram shows a distribution. Its bars touch. Here each interval includes the left endpoint only.'],
   example:['每组 5 分钟，9.5 分钟在第 2 组，10 分钟恰好进入第 3 组。','With 5-minute intervals, 9.5 is in group 2. Exactly 10 goes into group 3.']},
  {title:['折线会怎样变？','Watch the trend'],code:'D1.3',
   controls:[['周三骑车人数','Wednesday riders',2,18,11,1],['周五骑车人数','Friday riders',2,18,15,1]],
   draw:(a,b)=>timeSeries([7,9,a,12,b],L(false,true))+math(L('周五比周一','Friday vs Monday')+` · ${b} − 7 = ${b-7}`)+source(),
   rule:['折线图（broken-line graph）把按时间排列的数据点连起来，便于发现变化。','A broken-line graph connects points in time order so you can see changes.'],
   example:['周四 12 人，周五 15 人。线段上升，增加了 15 − 12 = 3 人。','With 12 riders on Thursday and 15 on Friday, the line rises by 15 − 12 = 3 riders.']},
  {title:['做一张出行信息图','Build an infographic'],code:'D1.4',controls:[sample],
   draw:n=>{
    const sizes=transport.map((_,i)=>modes.slice(0,n).filter(j=>i===j).length),cs=[teal,purple,orange]
    const rows=transport.map((t,i)=>`<tr><td>${label(t)}</td><td>${sizes[i]}</td></tr>`).join('')
    const title=L('上学方式','Getting to school')
    return svg(text(250,23,title)+seq(3,i=>text(115,63+i*43,label(transport[i]),cs[i],'end')+seq(sizes[i],j=>dot(148+33*j,56+i*43,12,cs[i])))+text(250,190,L('一个圆代表 1 人','One dot represents 1 student')),202)+
     `<table><thead><tr><th>${L('方式','Mode')}</th><th>${L('人数','Students')}</th></tr></thead><tbody>${rows}</tbody></table>`+math(L(`${n} 人中有 ${n-sizes[2]} 人步行或骑车。`,`${n-sizes[2]} of ${n} students walk or cycle.`))+source()
   },
   rule:['信息图（infographic）把有来源的图、表和一句有数据支持的发现放在一起。','An infographic combines a sourced graphic, a table and a finding supported by the data.'],
   example:['12 人中，步行 4 人，骑车 4 人。两种方式共 8 人，占 8/12。','Out of 12 students, 4 walk and 4 cycle. Together that is 8 out of 12.']}
 ],
 questions:[
  ()=>{
   const [z,e,i]=choose([['骑车人数','Number of cyclists',0],['经过的路口个数','Number of crossings',0],['从家到学校的距离','Distance from home to school',1],['骑车用时','Cycling time',1],['上学方式','Travel mode',2],['车身颜色','Bike colour',2]])
   const choices=[['离散数据','Discrete data'],['连续数据','Continuous data'],['分类数据','Qualitative data']]
   return {ask:[`“${z}”是哪类数据？`,`What kind of data is this? ${e}.`],choices,answer:i,lab:0,
    skill:['数据分类','Types of data'],pic:tiles(['1, 2, 3','1.65 km','A / B / C']),
    hint:['能数出来、能测量，还是只需说出类别？','Would you count it, measure it or name a category?'],
    steps:['先判断它是名称还是数值。<br>如果是数值，想一想它能否在两个数之间取任意值。','First decide if it is a name or a number.<br>For numbers, can it take any value between two readings?'],
    why:[`“${z}”是${choices[i][0]}。${['要数个数。','它可以精细测量。','只需给出名称。'][i]}`,`${e} gives ${choices[i][1].toLowerCase()}. ${['It is a count.','It is a measurement.','It is a label.'][i]}`]}
  },
  ()=>{
   const a=choose([5,10,15]),b=a+5,v=[a,b,a-1,a+.5,rand(a-2,b+1),rand(a-1,b),rand(a-3,b+3)],answer=v.filter(x=>x>=a&&x<b).length
   return {ask:[`上学用时至少 ${a} 分钟、不到 ${b} 分钟的有几人？`,`How many trips took at least ${a} minutes but less than ${b}?`],
    figure:tiles(v),answer,unit:['人','trips'],lab:1,skill:['分组的端点','Interval endpoints'],pic:svg(line(65,40,435,40,teal,5)+dot(65,40,10,teal)+dot(435,40,11,teal)+dot(435,40,7,'white')+text(65,77,a)+text(435,77,b),95),
    hint:['实心端点算进去，空心端点不算。','Count the filled endpoint but not the open one.'],
    steps:[`先划掉小于 ${a} 的数。<br>再划掉 ${b} 和更大的数，数一数剩下几个。`,`Remove values below ${a}.<br>Remove ${b} and all larger values. Count what remains.`],
    why:[`符合的是 ${ordered(v.filter(x=>x>=a&&x<b)).join('、')}，共 ${answer} 人。`,`The matching times are ${ordered(v.filter(x=>x>=a&&x<b)).join(', ')}. That gives ${answer} trips.`]}
  },
  ()=>{
   const [z,e,i]=choose([['每周骑车人数的变化','the weekly trend in cycling counts',0],['每天步行人数的变化','the daily trend in walking counts',0],['分成等宽区间的路程分布','the distribution of trip distances in equal intervals',1],['按等宽区间分组的用时分布','travel times grouped in equal intervals',1],['不同上学方式的人数比较','counts for different ways of getting to school',2]])
   return {ask:[`要看${z}，哪种图最合适？`,`Which graph best shows ${e}?`],choices:[['折线图','Broken-line graph'],['直方图','Histogram'],['分类条形图','Categorical bar graph']],answer:i,lab:i===1?1:i===0?2:3,skill:['选合适的图表','Choosing graphs'],
    pic:svg(`<path d="M22 84l43-55 38 32 34-49" stroke="${purple}" stroke-width="4" fill="none"/>`+seq(3,j=>rect(183+43*j,94-[20,75,44][j],43,[20,75,44][j],j===1?'#28b5aa':teal))+seq(3,j=>rect(359+j*47,94-[66,25,52][j],28,[66,25,52][j],orange)),109),
    hint:['横轴上是时间顺序、连续区间，还是类别？','Does the horizontal axis show time order, intervals or categories?'],
    steps:['想清楚你在比较什么。<br>趋势用连线，区间用相连的柱子，类别用分开的条。','Identify the comparison.<br>Connect trends, use touching bars for intervals and separate bars for categories.'],
    why:[['折线图能突出随时间的变化。','直方图用相邻柱子表示连续区间的人数。','条形图能清楚比较不同类别的人数。'][i],['A broken-line graph highlights change over time.','A histogram shows counts in adjacent intervals.','A bar graph compares counts in separate categories.'][i]]}
  },
  ()=>{
   const a=[rand(3,7),rand(8,12),rand(2,9),rand(10,15),rand(6,18)]
   const delta=a.slice(1).map((v,i)=>v-a[i]),answer=Math.max(...delta)
   return {ask:['相邻两天之间，骑车人数最多增加了几人？','What was the largest increase in riders from one day to the next?'],figure:[timeSeries(a,false),timeSeries(a,true)],answer,unit:['人','riders'],lab:2,skill:['从折线比较增幅','Comparing increases'],pic:tiles(delta.map((_,i)=>`${a[i+1]} − ${a[i]}`)),
    hint:['只看上升的线段，找出哪一段升得最多。','Compare the upward segments. Which rises the most?'],
    steps:['每天人数减去前一天人数。<br>去掉负数和零，在剩下的差中找最大值。','Subtract the previous count from each day’s count.<br>Compare the positive differences.'],
    why:[`相邻变化是 ${delta.join('、')} 人，最大增幅是 ${answer} 人。`,`The changes are ${delta.join(', ')}. The largest increase is ${answer} riders.`]}
  },
  ()=>{
   const a=rand(2,5),b=rand(2,5),d=rand(1,3),answer=(a+b)*d
   return {ask:[`信息图中，步行和骑车合计多少人？每个圆代表 ${d} 人。`,`How many walk or cycle altogether? Each dot represents ${d} student${d>1?'s':''}.`],figure:[0,1].map(i=>svg(seq(3,k=>text(116,30+39*k,transport[k][i],ink,'end')+seq([a,b,3][k],j=>dot(145+j*40,24+39*k,12,[teal,purple,orange][k]))),133)),
    answer,unit:['人','students'],lab:3,skill:['读信息图的图例','Reading the key'],pic:svg(dot(170,34,12,teal)+text(250,41,'=')+text(330,41,d),68),
    hint:['先看图例，再选出需要的两行。','Read the key first. Which two rows do you need?'],
    steps:[`步行有 ${a} 个圆，骑车有 ${b} 个。<br>先把圆数相加，再乘每个圆代表的人数。`,`There are ${a} walking dots and ${b} cycling dots.<br>Add the dot counts, then multiply by the number each dot represents.`],
    why:[`(${a} + ${b}) × ${d} = ${answer} 人。`,`(${a} + ${b}) × ${d} = ${answer} students.`]}
  }
 ]
})
function pairChart(a,b,start,en){
 const end=60, yp=v=>197-140*(v-start)/(end-start)
 return svg(text(250,25,en?'Tickets sold at the arena':'冰场售票数（张）')+chartAxes(start,end)+
  [a,b].map((v,i)=>rect(104+194*i,yp(v),95,197-yp(v),[teal,purple][i],3)+text(151+194*i,yp(v)-8,v)+text(151+194*i,222,i?(en?'Sunday':'周日'):(en?'Saturday':'周六'))).join(''),238)
}
function scoreDots(vals,av){
 const step=44
 return svg(seq(11,i=>text(30+i*step,192,i)+line(30+i*step,155,30+i*step,166)+seq(vals.filter(n=>i===n).length,j=>dot(30+i*step,138-29*j,12,teal)))+
 line(30,159,470,159)+(av?line(30+average(vals)*step,38,30+average(vals)*step,159,orange,4)+text(250,25,L('橙线表示平均数','Orange line = mean'),orange):'')+
 text(250,223,L('每场进球数 · 一点代表一场','Goals per game · One dot per game')),241)
}
const skills=[['极差','Range'],['众数','Mode'],['中位数','Median'],['平均数','Mean'],['误导性图表','Misleading graphs']]
const sortedHint=ns=>tiles(ordered(ns))
register(14,{
 story:['冰球赛季结束了，枫叶队和松树队都说自己发挥更稳定。小枫拿到两队的进球记录。谁的说法更有道理？','Ontario’s hockey season is over. The Maples and Pines both claim to be more consistent. Can you use their goal counts to settle the debate?'],
 labs:[
  {title:['进球有多稳定？','How consistent?'],code:'D1.5',
   controls:[['末场进球','Last game',0,10,8,1]],
   draw:n=>{
    const a=[2,3,3,4,n]
    return scoreDots(a,true)+math(L('极差','Range')+` = ${Math.max(...a)} − ${Math.min(...a)} = ${range(a)}`)+math(L('平均数','Mean')+` = (${a.join(' + ')}) ÷ 5 = ${average(a)}`)
   },rule:['极差（range）是最大值减最小值，平均数（mean）是总和除以个数。','The range is the maximum minus the minimum. The mean is the sum divided by the count.'],
   example:['2、3、3、4、8 的极差是 8 − 2 = 6，平均数是 20 ÷ 5 = 4。','For 2, 3, 3, 4, 8, the range is 8 − 2 = 6 and the mean is 20 ÷ 5 = 4.']},
  {title:['中间和最常见','Middle and most frequent'],code:'D1.5',
   controls:[['最后一场进球','Final score',0,9,6,1],['场次','Games',5,6,6,1]],
   draw:(v,n)=>{
    const a=ordered([1,3,3,5,...(n===6?[7]:[]),v]),freq=x=>a.filter(y=>x===y).length,m=Math.max(...a.map(freq)),modes=[...new Set(a.filter(x=>freq(x)===m))]
    const expr=n===6?`(${a[2]} + ${a[3]}) ÷ 2 = `:''
    return tiles(a,(x,i)=>i===2||i===3&&n===6?purple:ink)+note(L('紫色标出中间位置','Purple marks the middle'))+math(`${L('中位数','Median')} = ${expr}${sortedMedian(a)}`)+
     math(`${L('众数','Mode')} · ${modes.join(', ')}`)+note(L(`每个众数出现 ${m} 次。`,`Each mode occurs ${m} times.`))
   },rule:['排序后取中间值或中间两数的平均数，得到中位数（median），出现最频繁的值是众数（mode）。','The median is the middle ordered value or the mean of the middle two. Modes are the most frequent values.'],
   example:['1、3、3、5、6、7 中间是 3 和 5，中位数是 4，众数是 3。','For 1, 3, 3, 5, 6, 7, the median is (3 + 5) ÷ 2 = 4. The mode is 3.']},
  {title:['谁的比分更稳定？','Compare two teams'],code:'D1.5',
   controls:[['松树队最低进球数','Pines’ minimum goals',0,4,1,1]],
   draw:n=>{
    const a=[3,3,4,5,5],b=[n,4,4,4,8-n]
    return svg([a,b].map((r,k)=>text(90,63+82*k,L(['枫叶队','松树队'][k],['Maples','Pines'][k]),[teal,purple][k],'end')+
     line(115,57+82*k,455,57+82*k,'#cce2e9')+line(115+r[0]*42.5,57+82*k,115+r[4]*42.5,57+82*k,[teal,purple][k],8)+
     dot(115+r[0]*42.5,57+82*k,8,[teal,purple][k])+dot(115+r[4]*42.5,57+82*k,8,[teal,purple][k])+text(285,29+k*82,r.join(' · '))).join('')+seq(9,i=>text(115+i*42.5,181,i)),199)+math(L(`枫叶队极差 2，松树队极差 ${range(b)}`,`Ranges · Maples 2, Pines ${range(b)}`))+note(L('两队场均 4 球。线越短，极差越小。','Both average 4 goals. Shorter lines show smaller ranges.'))
   },rule:['两组数据的平均数（mean）相同，极差（range）仍可能不同。','Two sets with the same mean can have different ranges.'],
   example:['两队场均 4 球，枫叶队极差 2，松树队极差 6。枫叶队的进球数更集中。','Both average 4 goals. With a range of 2 instead of 6, the Maples have a tighter spread.']},
  {title:['柱子变高了，票数变了吗？','Is the graph fair?'],code:'D1.6',
   controls:[['纵轴起点','Axis starts at',[same(0),same(40),same(48)],2],['周日售票数','Sunday tickets',51,59,54,1]],
   draw:(i,n)=>pairChart(50,n,[0,40,48][i],L(false,true))+math(L('实际增加','Actual increase')+` · ${n} − 50 = ${n-50}`)+note(L('来源 · 模拟售票记录','Source · Sample ticket sales')),
   rule:['截短纵轴（truncated axis）会夸大柱高的差别，要核对刻度和真实数值。','A truncated axis can exaggerate differences in bar heights. Check the scale and actual values.'],
   example:['从 48 开始，54 的柱高是 50 的 3 倍，但售票只增加 4 张。','Starting at 48 makes the 54 bar look three times as tall as the 50 bar. Sales rose by just 4 tickets.']}
 ],
 questions:[
  ()=>{
   const a=[rand(2,5),rand(6,10),rand(0,2),rand(3,6)]
   const lo=Math.min(...a),hi=Math.max(...a)
   return {ask:['这四场进球数的极差是多少？','What is the range of goals in these four games?'],figure:tiles(a),answer:hi-lo,skill:skills[0],lab:0,pic:tiles(ordered(a),(x,i)=>i===0||i===3?orange:ink),
    hint:['看看排好序后最外面的两个数。','Look at both ends of the sorted list.'],steps:[`最大值是 ${hi}，最小值是 ${lo}。<br>用大数减小数。`,`The largest value is ${hi} and the smallest is ${lo}.<br>Subtract the smaller from the larger.`],
    why:[`极差是 ${hi} − ${lo} = ${hi-lo}。`,`Range = ${hi} − ${lo} = ${hi-lo}.`]}
  },
  ()=>{
   const n=rand(2,6),a=[n,n+2,n-2,n,n+1,n]
   return {ask:['这六场的进球数，众数是多少？','What is the mode of the six goal counts?'],figure:tiles(a),answer:n,skill:skills[1],lab:1,pic:sortedHint(a),
    hint:['找一找排在一起最长的一串相同数字。','Find the longest run of identical values.'],
    steps:['把相同的进球数归到同一组。<br>哪一个进球数出现了三次？','Group equal values together.<br>Which goal count appears three times?'],
    why:[`${n} 出现了 3 次，次数最多，所以众数是 ${n}。`,`${n} occurs 3 times, more than any other value. The mode is ${n}.`]}
  },
  ()=>{
   const n=rand(2,6),a=[n+1,n-1,n+2,n,n-2,n+3]
   return {ask:['这六场进球数的中位数是多少？','What is the median number of goals in six games?'],figure:tiles(a),answer:n+.5,skill:skills[2],lab:1,pic:tiles(ordered(a),(x,i)=>i===2||i===3?purple:ink),
    hint:['偶数个数据有两个中间位置。','An even number of values has two middle positions.'],
    steps:[`中间两个数是 ${n} 和 ${n+1}。<br>把它们相加再除以 2。`,`The middle values are ${n} and ${n+1}.<br>Add them, then divide by 2.`],
    why:[`中位数是 (${n} + ${n+1}) ÷ 2 = ${n+.5}。`,`Median = (${n} + ${n+1}) ÷ 2 = ${n+.5}.`]}
  },
  ()=>{
   const n=rand(4,7),m=rand(2,n-1),a=[n+1,n-2,n-1,n+2],b=[m-1,m,m+1]
   return {ask:['两队场次不同。A 队平均每场比 B 队多进几球？','The teams played different numbers of games. How many more goals per game did A average than B?'],figure:tiles(['A',...a])+tiles(['B',...b]),answer:n-m,skill:skills[3],lab:2,pic:tiles([`${sum(a)} ÷ 4`,`${sum(b)} ÷ 3`]),
    hint:['各自用总进球数除以自己的场次。','Divide each team’s total by its own game count.'],
    steps:[`A 队先算 ${sum(a)} ÷ 4。<br>B 队算 ${sum(b)} ÷ 3，再用 A 的平均数减 B 的平均数。`,`Calculate ${sum(a)} ÷ 4 for A.<br>Calculate ${sum(b)} ÷ 3 for B. Subtract B’s mean from A’s.`],
    why:[`${n} − ${m} = ${n-m} 球。`,`The difference in means is ${n} − ${m} = ${n-m} goals.`]}
  },
  ()=>{
   const b=rand(52,59),v=(b-50)*2
   return {ask:['有人说周日售票量至少翻倍了。实际比周六多百分之几？','Someone claims Sunday sales at least doubled. What was the actual percentage increase from Saturday?'],figure:[pairChart(50,b,48,false),pairChart(50,b,48,true)],answer:v,skill:skills[4],unit:same('%'),lab:3,pic:[pairChart(50,b,0,false),pairChart(50,b,0,true)],
    hint:['把纵轴恢复到 0，再比较真实票数。','Restore the zero baseline and compare ticket counts.'],
    steps:[`先算增加了几张票：${b} − 50。<br>用增加量除以 50，再乘 100。`,`Find the increase with ${b} − 50.<br>Divide that increase by 50, then multiply by 100.`],
    why:[`(${b} − 50) ÷ 50 × 100% = ${v}%，离翻倍还很远。`,`(${b} − 50) ÷ 50 × 100% = ${v}%. Sales did not double.`]}
  }
 ]
})
// Each result uses a fresh fair coin and an independent uniform four-sector spinner.
// Keep prefixes fixed while moving a slider or changing the display language.
let runs
function trials(){
 if(!runs)runs=Array.from({length:5},()=>Array.from({length:100},()=>[rand(0,1),rand(1,4)]))
 return runs
}
const span=(n,k=10)=>svg(seq(k+1,i=>line(40+420*i/k,51,40+420*i/k,72))+
 line(40,61,460,61,ink,4)+line(40,61,40+420*n/k,61,teal,6)+dot(40+420*n/k,61,10,orange)+text(40,100,'0')+text(250,100,'½')+text(460,100,'1'),114)
function paths(t,en,hide=false){
 return svg(text(250,27,en?'Coin and spinner outcomes':'硬币和转盘的所有结果')+
  seq(4,i=>text(158+i*87,65,i+1))+seq(2,j=>text(96,103+j*53,(en?['Heads','Tails']:['正面','反面'])[j],ink,'end')+seq(4,i=>{
    const win=i<t&&!j&&!hide
    return rect(117+i*87,76+j*53,81,44,win?'#b5efdf':'#e8eff7',9)+text(158+i*87,104+j*53,(en?['H','T']:['正','反'])[j]+' '+(i+1),win?teal:ink)
  })),181)
}
const coinGoal=['正面且转到的数不大于','Heads and a spin of at most']
const games=['试验轮次','Trial set',1,5,1,1]
const limit=['最大中奖号码','Highest winning number',1,4,2,1]
register(15,{
 story:['渥太华冬日嘉年华有个小游戏。抛一枚公平硬币，再转一次四等分转盘。要正面和小号码同时出现才中奖。你会猜中几次？','At an Ottawa winter carnival, flip a fair coin and spin a wheel with four equal numbered sectors. Heads and a low number win together. How often will you win?'],
 labs:[
  {title:['在概率线上找位置','On the probability line'],code:'D2.1',
   controls:[['10 张中有星星的卡片','Star cards out of 10',0,10,4,1]],
   draw:n=>strip(10,n)+span(n)+math(`${n}/10 = ${n/10} = ${10*n}%`)+note(L('随机抽到星星卡','Drawing one star card')+' · '+label(n===0?['不可能','Impossible']:n===10?['必然','Certain']:n===5?['机会各半','Even chance']:n>5?['很可能','Likely']:['不太可能','Unlikely'])),
   rule:['概率（probability）从 0 到 1，可以用分数、小数和百分数表示。','Probabilities from 0 to 1 can be written as fractions, decimals or percentages.'],
   example:['10 张卡片里有 4 张星星卡，等可能抽 1 张，抽中概率是 4/10 = 0.4 = 40%。','With 4 star cards among 10 equally likely cards, the chance of drawing a star is 4/10 = 0.4 = 40%.']},
  {title:['硬币和转盘同时达标','Coin and spinner together'],code:'D2.1, D2.2',
   controls:[limit,['玩几次','Plays',8,80,40,8]],
   draw:(t,n)=>paths(t,L(false,true))+note(L('转盘 1 到 4 等可能。','Sectors 1–4 are equally likely. ')+`${label(coinGoal)} ${t}`)+math(`1/2 × ${t}/4 = ${t}/8 = ${12.5*t}%`)+note(L(`玩 ${n} 次，预计中奖 ${n*t/8} 次，不保证正好如此。`,`In ${n} plays, expect about ${n*t/8} wins. The actual number may differ.`)),
   rule:['独立事件（independent events）互不影响，同时发生的理论概率是各自概率的乘积。','Independent events do not affect each other. Multiply their probabilities to find the theoretical chance of both.'],
   example:['硬币正面、四等分转盘转到 1 或 2 的概率是 1/2 × 2/4 = 1/4。','The chance of heads and spinning 1 or 2 on a fair four-sector wheel is 1/2 × 2/4 = 1/4.']},
  {title:['模拟 100 次试试','Run an experiment'],code:'D2.2',
   controls:[['试验次数','Trials',5,100,20,5],games,limit],
   draw:(n,g,t)=>{
    const a=trials()[g-1].slice(0,n),win=([face,num])=>face===0&&num<=t,k=a.filter(win).length
    const pct=100*k/n,v=Math.round(pct*10)/10
    return note(L(`正面且号码 ≤ ${t} 记为绿色圆点。切换轮次，换一组试验。`,`A green dot means heads and a spin ≤ ${t}. Change the trial set for a fresh sample.`))+
     svg(seq(100,i=>dot(22+24*(i%20),16+24*Math.floor(i/20),8,i>=n?'#edf3f6':win(a[i])?teal:'#b4c7db'))+
      [pct,12.5*t].map((value,i)=>text(112,161+40*i,L(i?'理论':'实验',i?'Theory':'Observed'),i?purple:teal,'end')+
        rect(125,142+40*i,272,21,'#e4eff5',5)+rect(125,142+40*i,value*2.72,21,i?purple:teal,5)+text(445,160+40*i,(i?12.5*t:v)+'%',i?purple:teal)).join(''),220)+
        math(`${k} / ${n} ${pct===v?'=':'≈'} ${v}%`)+note(L('浅灰色的空位还没试。','Pale spaces are trials left to run.'))
   },
   rule:['实验概率（experimental probability）是命中次数除以试验次数，多做试验一般会更接近理论概率。','Experimental probability is hits divided by trials. More trials usually bring it closer to theoretical probability.'],
   example:['理论概率 25%，试了 20 次中 6 次，实验概率是 6/20 = 30%，相差 5 个百分点。','With a 25% theoretical chance, 6 wins in 20 trials gives 30%, a difference of 5 percentage points.']}
 ],
 questions:[
  ()=>{
   const n=rand(1,9)
   return {ask:[`袋中 10 个球，${n} 个是绿色，等可能抽到任一球。抽中绿色的概率是多少百分比？`,`Of 10 equally likely balls, ${n} are green. What percentage chance is there of picking green?`],
    answer:n*10,unit:same('%'),lab:0,skill:['分数化成百分数','Fraction to percent'],pic:strip(10,n),hint:['10 格代表 100%，一格占多少？','Ten cells represent 100%. What is one cell worth?'],
    steps:[`用 ${n} 除以 10。<br>再把小数乘 100，写成百分比。`,`Divide ${n} by 10.<br>Multiply the decimal by 100 to express the result as a percent.`],
    why:[`${n}/10 = ${n/10} = ${n*10}%。`,`${n}/10 = ${n/10} = ${n*10}%.`]}
  },
  ()=>{
   const n=choose([2,3,4,6,7,8]),b=10-n,ans=n>b?0:1
   return {ask:[`两个游戏，A 中奖概率 ${n/10}，B 中奖概率 ${b}/10。哪个更容易中奖？`,`Game A has a win probability of ${n/10}. Game B has ${b}/10. Which is more likely to win?`],
    choices:[same('A'),same('B'),['一样','Equal']],answer:ans,lab:0,skill:['比较概率','Compare probabilities'],pic:span(n),
    hint:['橙点是 A，B 应该在哪边？','The orange marker shows A. Where would B go?'],
    steps:[`把 ${b}/10 写成小数。<br>在同一条概率线上，靠右的数更大。`,`Convert ${b}/10 to a decimal.<br>The larger probability lies farther right.`],
    why:[`A 是 ${n*10}%，B 是 ${b*10}%，所以选 ${ans?'B':'A'}。`,`A is ${n*10}%, B is ${b*10}%, so choose ${ans?'B':'A'}.`]}
  },
  ()=>{
   const t=rand(1,4)
   return {ask:[`公平硬币和标着 1 至 4 的四等分转盘各试一次，互相独立。正面且号码 ≤ ${t} 的概率是多少百分比？`,`Flip a fair coin and independently spin a fair wheel numbered 1 to 4. What percent chance is there of heads and a number ≤ ${t}?`],
    answer:12.5*t,unit:same('%'),lab:1,skill:['两个事件同时发生','Two independent events'],pic:[paths(t,false,true),paths(t,true,true)],
    hint:['只看正面这一行，哪些号码符合条件？','Look at the heads row. Which numbers qualify?'],
    steps:[`正面概率是 1/2，号码达标概率是 ${t}/4。<br>两者相乘，再转成百分比。`,`Heads has probability 1/2. The spin qualifies with probability ${t}/4.<br>Multiply the two, then convert to a percent.`],
    why:[`1/2 × ${t}/4 = ${t}/8 = ${12.5*t}%。`,`1/2 × ${t}/4 = ${t}/8 = ${12.5*t}%.`]}
  },
  ()=>{
   const n=rand(3,12)*8,k=rand(1,3)
   return {ask:[`每次抛公平硬币、独立转动标着 1 至 4 的四等分转盘。玩 ${n} 次，预计“反面且号码 ≤ ${k}”有几次？`,`Flip a fair coin and independently spin a fair wheel numbered 1 to 4 each play. In ${n} plays, how many tails with a number ≤ ${k} would you expect?`],
    answer:n*k/8,unit:['次','times'],lab:1,skill:['用概率做预测','Predict a count'],pic:ratioPic(1,k,[2,4]),
    hint:['先求单次同时达标的概率。','Find the chance of both conditions on one play.'],
    steps:[`单次概率是 1/2 × ${k}/4。<br>试验次数乘单次概率得到预计次数。`,`The chance per play is 1/2 × ${k}/4.<br>Multiply this chance by the number of plays.`],
    why:[`${n} × ${k}/8 = ${n*k/8} 次。`,`${n} × ${k}/8 = ${n*k/8} times.`]}
  },
  ()=>{
   const n=choose([1,2,4])*20,k=n/4+choose([-4,-3,-2,2,3,4]),diff=Math.abs(k-n/4)*100/n
   return {ask:[`同时抛两枚相互独立的公平硬币，试 ${n} 次，有 ${k} 次都是正面。实验概率与理论概率相差几个百分点？`,`Toss two independent fair coins together ${n} times. Both show heads ${k} times. How far apart are the observed and theoretical probabilities in percentage points?`],
    answer:diff,unit:['个百分点','points'],lab:2,skill:['理论与实验的差','Observed vs theoretical probability'],pic:tiles(['HH','HT','TH','TT'])+tiles([`${k} / ${n}`]),
    hint:['H 代表正面。四种等可能结果里，只有 HH 是双正面。','H means heads. Only HH among the four equally likely outcomes has two heads.'],
    steps:[`理论概率是 1/4。实验概率是 ${k}/${n}。<br>都换成百分数，再用大数减小数。`,`The theoretical chance is 1/4. The observed chance is ${k}/${n}.<br>Convert both to percents and subtract the smaller from the larger.`],
    why:[`理论是 25%，实验是 ${100*k/n}%，相差 ${diff} 个百分点。`,`Theory gives 25%. The observed rate is ${100*k/n}%, a difference of ${diff} percentage points.`]}
  }
 ]
})

})()
