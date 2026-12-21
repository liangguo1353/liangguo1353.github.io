;(() => {
 'use strict'
 const sea='#008679',grape='#7147bb',amber='#be5b0c',ink='#143451',light='#e1efef'
 const fixed=n=>String(+n.toFixed(3)), money=n=>`$${(n/100).toFixed(2)}`
 const same=s=>[s,s], pick=xs=>xs[rand(0,xs.length-1)]
 const row=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const svg=(h,s)=>`<svg viewBox="0 0 500 ${h}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`
 const line=(x,y,z,w,color=ink,weight=2)=>`<line x1="${x}" y1="${y}" x2="${z}" y2="${w}" stroke="${color}" stroke-width="${weight}"/>`
 const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
 const txt=(x,y,str,c=ink,size=21,align='middle')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${align}" font-size="${size}" font-weight="700">${str}</text>`
 const equation=str=>`<div class="mathline">${str}</div>`
 const note=str=>`<div class="labNote">${str}</div>`
 const grid=(x,y,w,h,n)=>row(n-1,i=>line(x+w*(i+1)/n,y,x+w*(i+1)/n,y+h,'#fff',2))
 const bar=(y,n,a,c=sea,x=40,w=420,h=32)=>rect(x,y,w,h,light)+rect(x,y,w*a/n,h,c)+grid(x,y,w,h,n)
 const gcd=(a,b)=>b?gcd(b,a%b):a
 const fraction=(a,b)=>{const k=gcd(a,b);return k===b?String(a/b):`${a/k}/${b/k}`}
 const parts=(y,a,b,c=sea,n=b)=>bar(y,n,a*n/b,c,130,335)+txt(70,y+24,`${a}/${b}`,c)
 const hintFrac=(a,b,c,d)=>svg(125,parts(17,a,b)+parts(76,c,d,grape))
 const linked=(a,b,c,d)=>svg(122,txt(132,43,a,sea)+txt(368,43,b,grape)+txt(132,100,c,sea)+txt(368,100,d,grape)+line(42,61,458,61,'#bedbe1')+line(250,8,250,114,'#bedbe1'))
 const place=(a,b,subtract,show)=>{
  const op=subtract?'−':'+'
  const num=(n,y,c)=>row(6,i=>txt(414-43*i,y,n.toFixed(2).padStart(6,' ')[5-i],c,29))
  return svg(show?228:161,rect(316,12,24,show?203:135,'#efe5fe')+txt(93,96,op,ink,30)+num(a,54,sea)+num(b,98,grape)+line(68,119,443,119)+(show?num(subtract?a-b:a+b,176,ink):''))
 }
 const addSub=['运算','Operation',[same('+'),same('−')],0]
 const bucket=(x,y,total,amount,c,w=111,h=95)=>rect(x,y,w,h,light)+rect(x,y+h*(1-amount/total),w,h*amount/total,c)+row(total-1,i=>line(x,y+h*(i+1)/total,x+w,y+h*(i+1)/total,'white',2))+
   `<path d="M${x} ${y}v${h}h${w}v-${h}" fill="none" stroke="${ink}" stroke-width="2.5"/>`
 const sharePic=(n,litres)=>svg(130,txt(250,31,`${litres} L`,ink,24)+bar(45,n,n,sea)+txt(40+210/n,112,'?',grape,23))
 register(5,{
  story:['在安省的枫糖小屋，小枫帮忙算收款，还要把一大桶糖浆分装到小瓶里。能装满几瓶？还会剩多少？','At an Ontario sugar shack, Maple adds up sales and fills bottles from a barrel of syrup. How many bottles can Maple fill? How much will be left?'],
  labs:[
   {title:['对齐小数点','Line up decimal points'],code:'B2.4',
    controls:[['第一笔','First amount',20,90,35,1],['第二笔','Second amount',1,19.75,8.75,.25],addSub],
    draw(a,b,sub){
     const op=sub?'−':'+',estimate=sub?a-Math.round(b):a+Math.round(b)
     return place(a,b,sub,true)+equation(`${a} ${op} ${b} = ${fixed(sub?a-b:a+b)}`)+note(L('先估一估','Estimate first')+` · ${a} ${op} ${Math.round(b)} = ${estimate}`)
    },
    rule:['先四舍五入估算（estimate），再对齐小数点（decimal point），从最右边逐位加减。','Estimate by rounding, then align decimal points and add or subtract from right to left.'],
    example:['收 35 元，找零 8.75 元。先估 35 − 9 = 26，实收 35.00 − 8.75 = 26.25 元。','Take $35 and give $8.75 in change. Estimate 35 − 9 = 26. The exact sale is $35.00 − $8.75 = $26.25.']},
   {title:['乘十分位小数','Multiply by tenths'],code:'B2.7',
    controls:[['瓶数','Bottles',100,500,125,1],['每瓶升数','Litres per bottle',.1,.9,.4,.1]],
    draw(n,k){
     const d=Math.round(10*k)
     return svg(220,bucket(45,20,10,d,sea,115,154)+txt(102,204,`${d}/10 L`,sea)+txt(328,75,`${n} × ${d} = ${n*d}`,grape,27)+txt(328,113,L('个十分之一升','tenths of a litre'),ink,18)+txt(328,159,`÷ 10 = ${n*d/10} L`,sea,25))+equation(`${n} × ${d/10} = ${n*d/10} L`)
    },
    rule:['乘几个十分之一（tenths），先乘这个整数，再除以 10。','To multiply by a number of tenths, multiply by the whole count of tenths, then divide by 10.'],
    example:['125 瓶，每瓶 0.4 L。125 × 4 = 500 个十分之一升，共 50 L。','For 125 bottles of 0.4 L each, 125 × 4 = 500 tenths of a litre, or 50 L.']},
   {title:['能装满几瓶？','How many full bottles?'],code:'B2.8',
    controls:[['糖浆总量（L）','Syrup (L)',100,350,125,1],['瓶容量（L）','Bottle size (L)',.2,.9,.6,.1]],
    draw(n,k){
     const d=Math.round(k*10),q=Math.floor(10*n/d),r=n*10%d
     return svg(208,txt(250,28,`${n} L = ${n*10} × 0.1 L`)+bucket(72,53,d,d,sea)+bucket(316,53,d,r,amber)+txt(127,185,L(`${q} 瓶装满`,`${q} full bottles`),sea,19)+txt(371,185,L(`剩 ${r/10} L`,`${r/10} L left`),amber,19)+txt(250,110,'+',ink,30))+equation(`${n} = ${q} × ${d/10} + ${r/10}`)+note(L('每格 0.1 L。橙色表示还不够一瓶的糖浆。','Each cell holds 0.1 L. Orange shows syrup left over.'))
    },
    rule:['把总量和瓶容量都换成十分之一升，再整除，余数（remainder）也以十分之一升计。','Measure both quantities in tenths of a litre, divide into full groups and read the remainder in tenths.'],
    example:['125 L 装入 0.6 L 瓶。1250 ÷ 6 = 208 余 2，可装 208 瓶，剩 0.2 L。','For 125 L in 0.6 L bottles, 1250 ÷ 6 gives 208 with 2 left over. Fill 208 bottles with 0.2 L to spare.']},
   {title:['把小数平均分','Share a decimal equally'],code:'B2.11',
    controls:[['总量（L）','Total (L)',[same('2.52'),same('5.04'),same('7.56')],0],['小组数','Teams',1,10,8,1]],
    draw(k,n){
     const ml=(k+1)*2520
     return svg(192,txt(250,32,`${ml/1000} L = ${ml} mL`)+bar(56,n,n,grape,30,440,55)+rect(30,56,440/n,55,sea)+line(30+220/n,112,30+220/n,139,sea)+txt(Math.max(100,30+220/n),166,`${ml/n} mL`,sea,21))+equation(`${ml/1000} ÷ ${n} = ${ml/n/1000} L`)+note(L('绿色是一组分到的量。','The green part is one team’s share.'))
    },
    rule:['把升换成毫升（millilitres）再平分，最后把每份毫升数除以 1000 还原成升。','Convert litres to millilitres, share equally, then divide each share by 1000 to return to litres.'],
    example:['2.52 L 平分给 8 组。2520 ÷ 8 = 315 mL，每组 0.315 L。','Share 2.52 L among 8 teams. Each gets 2520 ÷ 8 = 315 mL, or 0.315 L.']}
  ],
  questions:[
   ()=>{
    const a=rand(20,85),b=rand(2,18)+pick([.25,.5,.75]),sub=rand(0,1),op=sub?'−':'+',answer=sub?a-b:a+b
    return {lab:0,ask:[`算一算 ${a} ${op} ${b}。`,`Find ${a} ${op} ${b}.`],answer,pic:place(a,b,sub,false),skill:['小数点对齐','Decimal alignment'],
     hint:['紫色列是小数点的位置。先把整数补到百分位。','The purple column marks the decimal point. Write the whole number to hundredths.'],
     steps:[`① 写成 ${a}.00 ${op} ${b.toFixed(2)}。<br>② 从百分位开始，逐列${sub?'减':'加'}。`,`① Write ${a}.00 ${op} ${b.toFixed(2)}.<br>② ${sub?'Subtract':'Add'} from the hundredths column to the left.`],
     why:same(`${a}.00 ${op} ${b.toFixed(2)} = ${answer.toFixed(2)}`)}
   },
   ()=>{
    const n=rand(101,289),d=rand(2,9)
    return {lab:1,ask:[`${n} 瓶糖浆，每瓶 ${d/10} L。共多少升？`,`${n} bottles each hold ${d/10} L. How many litres altogether?`],answer:n*d/10,unit:same('L'),skill:['乘十分位小数','Multiplying by tenths'],
     pic:svg(120,rect(61,16,76,84,light)+bucket(61,16,10,d,sea,76,84)+txt(308,66,`${n} × ${d}/10`,ink,28)),
     hint:['一瓶里有几个十分之一升？','How many tenths of a litre are in one bottle?'],
     steps:[`① 先算 ${n} × ${d}。<br>② 把所得的十分之一升数除以 10。`,`① Multiply ${n} × ${d}.<br>② Divide the count of tenths by 10.`],why:same(`${n} × ${d/10} = ${n*d} ÷ 10 = ${n*d/10} L`)}
   },
   ()=>{
    const n=rand(3,10),ml=rand(102,746),litres=n*ml/1000
    return {lab:3,ask:[`把 ${litres} L 糖浆平均分给 ${n} 个小组。每组分到多少升？`,`Share ${litres} L of syrup equally among ${n} groups. How many litres per group?`],answer:ml/1000,unit:same('L'),skill:['小数除以整数','Dividing decimals by whole numbers'],
     pic:sharePic(n,litres),hint:['每格是一组。用毫升算，答案再换回升。','Each box is a group. Work in millilitres, then return to litres.'],
     steps:[`① 换成 ${n*ml} mL，除以 ${n}。<br>② 每组的毫升数再除以 1000。`,`① Divide ${n*ml} mL by ${n}.<br>② Divide each group’s millilitres by 1000.`],
     why:same(`${n*ml} mL ÷ ${n} = ${ml} mL = ${ml/1000} L`)}
   },
   ()=>{
    const d=rand(3,9),n=rand(34,67)*d,q=10*n/d
    return {lab:2,ask:[`${n} L 糖浆刚好装满若干个 ${d/10} L 的瓶子。要用几个瓶子？`,`${n} L of syrup exactly fills some ${d/10} L bottles. How many bottles?`],answer:q,skill:['除以十分位小数','Dividing by tenths'],
     pic:linked(`${n} L`,`${d/10} L`,`${n*10} × 0.1 L`,`${d} × 0.1 L`),hint:['让总量与瓶容量用同样的单位。','Use the same unit for the total and the bottle size.'],
     steps:[`① 两个数同时乘 10。<br>② 算出 ${n*10} 里面有几个 ${d}。`,`① Multiply both numbers by 10.<br>② Find how many groups of ${d} fit in ${10*n}.`],
     why:same(`${n} ÷ ${d/10} = ${n*10} ÷ ${d} = ${q}`)}
   },
   ()=>{
    const d=pick([3,6,7,8,9]);let n=rand(113,284);if((n*10)%d===0)n++
    const q=Math.floor(n*10/d),r=n*10%d
    return {lab:2,ask:[`用 ${d/10} L 的瓶子分装 ${n} L 糖浆。装满尽可能多的瓶子后，还剩多少升？`,`Pack ${n} L into ${d/10} L bottles. After filling as many as possible, how many litres remain?`],answer:r/10,unit:same('L'),skill:['把余数换回升','Converting remainders to litres'],
     pic:svg(126,bucket(54,14,d,d,sea,80,94)+bucket(365,14,d,0,amber,80,94)+txt(405,69,'?',amber)+txt(250,68,`${10*n} ÷ ${d}`,ink,24)),
     hint:['每格是 0.1 L。余下的量装不满右边的瓶子。','Each cell holds 0.1 L. The leftover amount cannot fill the last bottle.'],
     steps:[`① ${10*n} ÷ ${d} 只取整数商。<br>② 用 ${10*n} 减去商与 ${d} 的积。<br>③ 把余数除以 10，换回升。`,`① Take the whole part of ${10*n} ÷ ${d}.<br>② Subtract that many groups of ${d} from ${10*n}.<br>③ Divide the remainder by 10 for litres.`],
     why:[`${10*n} = ${q} × ${d} + ${r}，剩 ${r}/10 = ${r/10} L。`,`${10*n} = ${q} × ${d} + ${r}. That leaves ${r}/10 = ${r/10} L.`]}
   }
  ]
 })
 const proper=[[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5]]
 const pairs=[[5,8,2,8],[3,7,2,7],[1,2,1,3],[3,4,1,6],[2,3,1,4],[3,5,1,3]]
 const unitSelector=['每份','Portion size',proper.map(([a,b])=>same(`${a}/${b}`)),2]
 const groups=(n,a,b)=>svg(149,txt(250,27,`${n} L`,ink,20)+bar(40,n*b,n*b,sea,40,420,28)+row(n-1,i=>line(40+(i+1)*420/n,38,40+(i+1)*420/n,70,ink,3))+rect(40,88,420*a/(n*b),28,grape)+grid(40,88,420*a/(n*b),28,a)+txt(250,140,`${a}/${b} L`,grape,20))
 const repeats=(n,a,b)=>svg(120,row(n,i=>bar(20,b,a,sea,40+i*420/n,420/n-8,49))+txt(250,104,`${n} × ${a}/${b}`))
 function combineQuestion(a,b,c,d,minus,common){
  const N=common===undefined?b:common,op=minus?'−':'+',u=a*N/b,v=c*N/d,answer=minus?u-v:u+v
  const expr=`${a}/${b} ${op} ${c}/${d}`
  return {lab:0,ask:[`${expr} = □/${N}，空格填几？`,`Find the missing numerator in ${expr} = □/${N}.`],answer,pic:hintFrac(a,b,c,d),skill:common?['通分后加减','Common denominators']:['同分母加减','Like denominators'],
   hint:[`把两根等长的分数条都分成 ${N} 格。`,`Split both equal bars into ${N} equal parts each.`],
   steps:[`① 两条分别涂了 ${u} 格和 ${v} 格。<br>② 分母保留 ${N}，计算 ${u} ${op} ${v}。`,`① The bars show ${u} and ${v} shaded parts.<br>② Keep ${N} below the line and work out ${u} ${op} ${v}.`],
   why:same(`${expr} = (${u} ${op} ${v})/${N} = ${answer}/${N}`)}
 }
 register(6,{
  story:['安大略湖边的冬日野餐开始了。小枫要把果汁分给滑冰队，怎样算出能倒满多少杯？','At a winter picnic by Lake Ontario, Maple shares juice with the skating team. How many cups can Maple fill?'],
  labs:[
   {title:['分数条加减','Add and subtract fractions'],code:'B2.5',
    controls:[['两份果汁（L）','Two amounts (L)',pairs.map(([a,b,c,d])=>same(`${a}/${b} , ${c}/${d}`)),2],addSub,['分法','Partitions',[['原分母','Original'],['通分','Common']],0]],
    draw(k,sub,common){
     const [a,b,c,d]=pairs[k],m=b*d/gcd(b,d),u=a*m/b,v=c*m/d,z=sub?u-v:u+v,op=sub?'−':'+'
     return svg(234,parts(24,common?u:a,common?m:b)+parts(99,common?v:c,common?m:d,grape)+txt(69,87,op)+line(34,154,468,154,'#b5d4d8')+parts(178,z,m,amber))+
      equation(`${a}/${b} ${op} ${c}/${d} = (${u} ${op} ${v})/${m} = ${fraction(z,m)} L`)+note(L('换一种分法，涂色的长度变了吗？','Change the partitions. Do the shaded lengths change?'))
    },
    rule:['先通分（common denominator），让每小份一样大，再加减分子（numerators）。','Make equal-sized parts with a common denominator, then add or subtract the numerators.'],
    example:['同分母 5/8 − 2/8 = 3/8。异分母 1/2 + 1/3 = 3/6 + 2/6 = 5/6。','Like denominators give 5/8 − 2/8 = 3/8. For unlike denominators, 1/2 + 1/3 = 3/6 + 2/6 = 5/6.']},
   {title:['一共用了多少？','Repeated portions'],code:'B2.9',
    controls:[['杯数','Cups',1,6,3,1],unitSelector],
    draw(n,k){
     const [a,b]=proper[k]
     return repeats(n,a,b)+equation(`${n} × ${a}/${b} = ${n*a}/${b} = ${fraction(n*a,b)} L`)+note(L(`每杯有 ${a} 个 1/${b} L，共 ${n*a} 小份。`,`Each cup has ${a} parts of 1/${b} L. There are ${n*a} parts in all.`))
    },
    rule:['整数乘真分数（proper fraction），就是把相同的分数重复相加。','Multiply a whole number by a proper fraction by adding equal portions.'],
    example:['3 杯，每杯 2/3 L。2/3 + 2/3 + 2/3 = 6/3 = 2 L。','Three cups at 2/3 L each use 2/3 + 2/3 + 2/3 = 6/3 = 2 L.']},
   {title:['能倒几杯？','How many cups?'],code:'B2.10',
    controls:[['果汁（L）','Juice (L)',1,5,3,1],unitSelector],
    draw(n,k){
     const [a,b]=proper[k],m=n*b,q=Math.floor(m/a),r=m%a
     return svg(201,txt(250,29,`${n} L = ${m} × 1/${b} L`)+bar(45,m,m,sea,40,420,36)+row(n-1,i=>line(40+(i+1)*420/n,41,40+(i+1)*420/n,85,ink,3))+
      row(q,i=>rect(40+i*a*420/m,114,420*a/m,36,i%2?grape:sea))+rect(40+q*a*420/m,114,420*r/m,36,amber)+grid(40,114,420*q*a/m,36,q)+txt(250,187,L(`${q} 杯装满，剩 ${fraction(r,b)} L`,`${q} full cups, ${fraction(r,b)} L left`),ink,19))+
      equation(`${n} ÷ (${a}/${b}) = ${m} ÷ ${a} = ${fraction(m,a)}`)+note(L(`每 ${a} 小格倒满一杯，橙色表示余量。`,`One cup holds ${a} small part${a===1?'':'s'}. Orange shows any juice left over.`))
    },
    rule:['整数除以真分数，就是数出能分成多少组（groups），不满一组也可以用分数表示。','When dividing by a proper fraction, count how many groups fit, including parts of a group.'],
    example:['3 L，每杯 2/3 L。9 个 1/3 L 每 2 份一组，可倒 4 杯半。','At 2/3 L per cup, 3 L makes 9 thirds. Group them in pairs to get 4½ cups.']}
  ],
  questions:[
   ()=>{const b=rand(5,10),a=rand(2,b-2);return combineQuestion(a,b,rand(1,Math.min(a-1,b-a)),b,rand(0,1))},
   ()=>{const [a,b,c,d]=pick(pairs.slice(2));return combineQuestion(a,b,c,d,rand(0,1),b*d/gcd(b,d))},
   ()=>{
    const [a,b]=pick(proper),n=b*rand(1,2)
    return {lab:1,ask:[`${n} 杯果汁，每杯 ${a}/${b} L。共多少升？`,`Each of ${n} cups holds ${a}/${b} L of juice. How many litres in all?`],answer:n*a/b,unit:same('L'),skill:['整数乘真分数','Multiplying by proper fractions'],pic:repeats(n,a,b),
     hint:['每条是一杯。数出总共有多少个涂色的小格。','Each bar is one cup. Count all the shaded parts.'],
     steps:[`① 每杯 ${a} 小格，先算 ${n} × ${a}。<br>② 每 ${b} 小格是 1 L，再除以 ${b}。`,`① Count ${n} × ${a} shaded parts.<br>② Divide by ${b} because ${b} parts make one litre.`],why:same(`${n} × ${a}/${b} = ${n*a}/${b} = ${n*a/b} L`)}
   },
   ()=>{
    const [a,b]=pick(proper.slice(2).filter(x=>x[0]>1)),n=a*rand(1,3)
    return {lab:2,ask:[`${n} L 果汁，每杯 ${a}/${b} L，能装满几杯？`,`How many ${a}/${b} L cups can you fill from ${n} L of juice?`],answer:n*b/a,pic:groups(n,a,b),skill:['整数除以真分数','Dividing by proper fractions'],
     hint:['绿色是总量，紫色是一杯。绿色里有几组紫色？','Green is the total. How many purple portions fit inside it?'],
     steps:[`① ${n} L 分成 ${n*b} 个 1/${b} L。<br>② 每 ${a} 份装满一杯，用 ${n*b} 除以 ${a}。`,`① Split ${n} L into ${n*b} parts of 1/${b} L.<br>② Group ${n*b} parts in sets of ${a}.`],why:same(`${n} ÷ (${a}/${b}) = ${n*b} ÷ ${a} = ${n*b/a}`)}
   },
   ()=>{
    const b=pick([3,5,7]),n=rand(1,3)*2+1,q=Math.floor(n*b/2)
    return {lab:2,ask:[`${n} L 果汁装进每杯 2/${b} L 的杯子。只算完全装满的，有几杯？`,`Fill cups of 2/${b} L from ${n} L of juice. How many completely full cups can you make?`],answer:q,pic:groups(n,2,b),skill:['整杯与剩余量','Full groups and leftovers'],
     hint:['每两小格是一杯。最后不满两格的部分怎么算？','Every pair fills a cup. What happens to a single leftover part?'],
     steps:[`① 把 ${n*b} 个 1/${b} L 两两分组。<br>② 只数完整的组。`,`① Pair up ${n*b} parts of 1/${b} L each.<br>② Count only complete pairs.`],
     why:[`${n*b} ÷ 2 = ${q}.5，可以倒满 ${q} 杯，还剩 1/${b} L。`,`${n*b} ÷ 2 = ${q}.5, so ${q} cups are full with 1/${b} L left.`]}
   }
  ]
 })
 const mixPic=(a,b,k)=>svg(172,txt(250,26,`${a} : ${b}`,ink,23)+row(k,i=>{
  const h=104/k, y=42+h*i
  return rect(42,y,416*a/(a+b),h-4,amber)+rect(42+416*a/(a+b),y,416*b/(a+b),h-4,sea)+grid(42,y,416,h-4,a+b)
 }))
 const discount=(price,p)=>svg(124,txt(250,30,`100% = $${price}`)+bar(53,20,p/5,grape,40,420,36)+txt(250,116,`${p}%   +   ${100-p}%`,grape,19))
 register(7,{
  story:['在渥太华的农夫市集，小枫用苹果汁和气泡水调饮料。怎样保持相同的味道，还能挑到划算的苹果？','At an Ottawa farmers’ market, Maple mixes apple juice with sparkling water. How can Maple keep the flavour the same and find the best deal on apples?'],
  labs:[
   {title:['按比调饮料','Mix in a ratio'],code:'B2.12',
    controls:[['苹果汁（杯）','Juice (cups)',1,5,2,1],['水（杯）','Water (cups)',1,5,3,1],['调几份','Batches',1,5,2,1]],
    draw(a,b,k){
     return mixPic(a,b,k)+equation(`${a} : ${b} = ${a*k} : ${b*k}`)+note(L(`每行一份。橙色是苹果汁，共 ${a*k} 杯，绿色是水，共 ${b*k} 杯。`,`One row per batch. Orange shows ${a*k} cups of juice and green shows ${b*k} cups of water.`))
    },
    rule:['比（ratio）的两项同时乘相同的正数，调出的味道不变。','Multiply both terms of a ratio by the same positive number to keep the flavour the same.'],
    example:['果汁和水的比是 2 ∶ 3，做 4 份要 8 杯果汁和 12 杯水。','With juice and water in a 2 : 3 ratio, four batches take 8 cups of juice and 12 cups of water.']},
   {title:['比较每千克价格','Compare rates'],code:'B2.12',
    controls:[['袋重（kg）','Bag mass (kg)',[same('2'),same('4'),same('5')],1],['整袋价格（$）','Bag price ($)',5,20,10,1]],
    draw(k,p){
     const n=[2,4,5][k],c=p*100/n
     return svg(196,txt(250,31,`${n} kg · $${p}`)+bar(55,n,n,sea,40,420,63)+row(n,i=>txt(40+(i+.5)*420/n,94,'1 kg','white',18))+txt(250,166,L(`每千克 ${money(c)}`,`${money(c)} per kilogram`),grape))+
      equation(`$${p} ÷ ${n} = ${money(c)}/kg`)+note(L('同样的苹果，每千克价格越低越划算。','For the same apples, a lower price per kilogram is better value.'))
    },
    rule:['比率（rate）比较不同单位的量，换成每一单位的比率（unit rate）更容易比较。','To compare rates fairly, use the same units, such as dollars per kilogram.'],
    example:['2 kg 卖 $7，每千克 $3.50。4 kg 卖 $12，每千克 $3，更划算。','At $7 for 2 kg the rate is $3.50/kg. At $12 for 4 kg it is $3/kg, a better deal.']},
   {title:['打折后付多少？','Find the sale price'],code:'B2.12',
    controls:[['原价（$）','Original price ($)',5,80,24,1],['降价幅度（%）','Discount (%)',5,75,25,5]],
    draw(x,p){
     return discount(x,p)+equation(`$${x} − ${money(x*p)} = ${money(x*(100-p))}`)+note(L(`紫色是省下的 ${p}%，浅色是应付的 ${100-p}%。`,`Purple shows the ${p}% saved. The light part is the ${100-p}% you pay.`))
    },
    rule:['百分数（percent）表示每一百份中的份数，售价等于原价减去省下的钱。','A percent is a number of parts out of 100. Subtract the savings from the original price to get the sale price.'],
    example:['原价 $24，降价 25%，省下 $24 ÷ 4 = $6，实付 $18。','At 25% off $24, save $24 ÷ 4 = $6 and pay $18.']}
  ],
  questions:[
   ()=>{
    const a=rand(1,3),b=rand(4,6),k=rand(2,6)
    return {lab:0,ask:[`苹果汁和水的比是 ${a} ∶ ${b}。用了 ${a*k} 杯苹果汁，需要几杯水？`,`The juice-to-water ratio is ${a} : ${b}. How many cups of water go with ${a*k} cups of juice?`],answer:b*k,pic:mixPic(a,b,1),skill:['等值比','Equivalent ratios'],
     hint:['图里是一份，先用橙色的果汁杯数求份数。','This shows one batch. Use the orange cups to count batches.'],
     steps:[`① 算 ${a*k} ÷ ${a} 求份数。<br>② 用份数乘 ${b}。`,`① Divide ${a*k} by ${a} for batches.<br>② Multiply that count by ${b}.`],why:same(`${a*k} ÷ ${a} = ${k}, ${k} × ${b} = ${b*k}`)}
   },
   ()=>{
    const n=rand(2,6),c=rand(5,10)*50
    return {lab:1,ask:[`${n} kg 苹果卖 ${money(n*c)}。每千克多少加元？`,`${n} kg of apples cost ${money(n*c)}. How many dollars per kilogram?`],answer:c/100,unit:same('$/kg'),pic:linked(`${n} kg`,money(n*c),'1 kg','?'),skill:['每千克单价','Cost per kilogram'],
     hint:['把整袋的钱平均分给每千克。','Share the total price equally among the kilograms.'],
     steps:[`① 找到总价 ${money(n*c)}。<br>② 用总价除以 ${n}。`,`① Start with ${money(n*c)}.<br>② Divide that total by ${n}.`],why:same(`${money(n*c)} ÷ ${n} = ${money(c)}/kg`)}
   },
   ()=>{
    const a=rand(2,4),b=rand(5,7),x=rand(10,17)*25,y=x+pick([-50,-25,25,50])
    return {lab:1,ask:[`A 袋 ${a} kg 卖 ${money(a*x)}，B 袋 ${b} kg 卖 ${money(b*y)}。每千克相差多少加元？`,`Bag A is ${money(a*x)} for ${a} kg. Bag B is ${money(b*y)} for ${b} kg. How many dollars apart are their prices per kilogram?`],answer:Math.abs(x-y)/100,unit:same('$/kg'),pic:linked(`A · ${a} kg`,money(a*x),`B · ${b} kg`,money(b*y)),skill:['比较两个比率','Compare unit rates'],
     hint:['袋子重量不同，换成每千克的价格再比较。','The bags have different masses. Compare one kilogram of each.'],
     steps:[`① 分别算 ${money(a*x)} ÷ ${a} 和 ${money(b*y)} ÷ ${b}。<br>② 用大数减小数。`,`① Find ${money(a*x)} ÷ ${a} and ${money(b*y)} ÷ ${b}.<br>② Subtract the lower rate from the higher one.`],
     why:same(`A = ${money(x)}/kg, B = ${money(y)}/kg. ${money(Math.max(x,y))} − ${money(Math.min(x,y))} = ${money(Math.abs(x-y))}`)}
   },
   ()=>{
    const x=rand(9,55),p=pick([10,15,20,25,30,50])
    return {lab:2,ask:[`礼篮原价 $${x}，降价 ${p}%。不计税，实付多少加元？`,`A $${x} basket is ${p}% off. How many dollars do you pay before tax?`],answer:x*(100-p)/100,unit:same('CAD'),pic:discount(x,p),skill:['折后价格','Sale price'],
     hint:['紫色是省下的钱，题目问浅色部分。','Purple marks the savings. Find the light part.'],
     steps:[`① 用 100% 减去 ${p}%。<br>② 将剩下的百分数换成小数，乘 ${x}。`,`① Subtract ${p}% from 100%.<br>② Write that percent as a decimal and multiply by ${x}.`],
     why:same(`$${x} × ${100-p}% = ${money(x*(100-p))}`)}
   },
   ()=>{
    const [a,b]=pick([[1,3],[2,3],[3,2],[3,1],[4,1]]),k=rand(3,8),p=100*a/(a+b)
    return {lab:0,ask:[`饮料里有 ${a*k} 杯苹果汁和 ${b*k} 杯水。苹果汁占饮料的百分之几？`,`A drink has ${a*k} cups of juice and ${b*k} cups of water. What percent of the whole drink is juice?`],answer:p,unit:same('%'),pic:linked(`${a*k} + ${b*k}`,'100%',`${a*k}`,'? %'),skill:['部分与整体的百分比','Part as a percent of the whole'],
     hint:['全部饮料才是 100%，水只是其中一部分。','All the drink is 100%. Water is only part of it.'],
     steps:[`① 算出 ${a*k} + ${b*k} 的总杯数。<br>② 苹果汁杯数除以总杯数，再乘 100。`,`① Add ${a*k} + ${b*k} to get all the cups.<br>② Divide juice cups by total cups, then multiply by 100.`],why:same(`${a*k} ÷ ${(a+b)*k} = ${p/100} = ${p}%`)}
   }
  ]
 })
})();
