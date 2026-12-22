'use strict';
;(function(){
const ink='#143451',sea='#007f73',plum='#7147bb',fire='#b74b10',blue='#155f99',ice='#d6e7ef';
const fmt=n=>n.toLocaleString('en-CA',{maximumFractionDigits:6}),f=n=>Number(n.toFixed(8)),pair=x=>[String(x),String(x)],pick=a=>a[rand(0,a.length-1)];
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const text=(x,y,v,c=ink,s=19,align='middle')=>`<text x="${x}" y="${y}" text-anchor="${align}" font-size="${s}" font-weight="700" fill="${c}">${v}</text>`;
const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const line=(x,y,u,v,c=ink,w=2)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const svg=(h,body)=>`<svg viewBox="0 0 500 ${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const math=(m,n='')=>`<div class="mathline">${m}</div>`+(n?`<div class="labNote">${n}</div>`:'');
const tiles=(...items)=>items.map(x=>`<span class="labTile">${x}</span>`).join(' ');
const choices=(...arr)=>({choices:arr.map(v=>Array.isArray(v)?v:pair(v))});
const question=(lab,skill,ask,answer,pic,hint,steps,why,extra={})=>({lab,skill,ask,answer,pic,hint,steps,why,...extra});
const registerNumber=(n,code,title,story,labs,questions)=>registerGrade(7,n,0,code,title,{story,labs,questions});
const cmp=(a,b)=>a===b?'=':a>b?'&gt;':'&lt;';
const exp=(a,p)=>`${a}<sup>${p}</sup>`,power10=p=>exp(10,p);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b;
const frac=(n,d)=>{const g=gcd(n,d);return d===g?String(n/g):`${n/g}/${d/g}`};
const digitSum=n=>String(n).split('').flatMap((d,i,a)=>d!=='0'?[d+' × '+power10(a.length-i-1)]:[]).join(' + ')||'0';
const blocks=(n,m,w,h,x,y,colour=sea)=>rep(m,r=>rep(n,c=>box(x+c*w/n,y+r*h/m,w/n-1.3,h/m-1.3,typeof colour==='function'?colour(c,r):colour,1.6)));
const powerRows=(a,p,mask=false)=>svg(56+p*41,rep(p+1,k=>{
 const count=a**k,y=9+41*k,rows=Math.ceil(count/32),cols=Math.ceil(count/rows),step=Math.min(10,31/rows);
 return box(5,y,489,38,k===p?'#ede6ff':'#e6f5fa',8)+
 text(49,y+26,`${a}${'⁰¹²³⁴'[k]}`,k===p?plum:ink,21)+
 (mask&&k===p?text(251,y+27,'?',plum,23):
  rep(count,j=>dot(103+(j%cols)*9.3,y+19+(Math.floor(j/cols)-(rows-1)/2)*step,Math.min(step*.42,3.7),k===p?plum:sea)))+
 text(453,y+26,mask&&k===p?'?':count,k===p?plum:ink,20)
}));
const powerTask=(context=false)=>{
 let a=rand(2,4),p=rand(2,4),times=Array(p).fill(a).join(' × ');
 return question(1,['重复相乘','Repeated multiplication'],context?
 [`1 株水草每轮变成 ${a} 株，连续 ${p} 轮后有几株？`,`One water plant becomes ${a} plants each round. How many plants are there after ${p} rounds?`]:
 pair(`${exp(a,p)} = ?`),a**p,powerRows(a,p,true),
 ['每一行都是上一行的同一个倍数。','Each row grows by the same factor.'],
 [`从 1 开始，每轮乘 ${a}。<br>共算 ${p} 轮，最后一行是多少？`,`Start at 1 and multiply by ${a} each round.<br>Count ${p} rounds. What is the last row?`],
 pair(`${exp(a,p)} = ${times} = ${a**p}`));
};
registerNumber(1,'B1.1, B2.7',['十亿与乘方','Billions and powers'],
 ['在安大略湖边，小枫用相机记录水草生长。照片占了几亿字节，水草每一轮还会成倍增加。怎样写这些大数才清楚？','By Lake Ontario, Maple photographs water plants. The photos take up hundreds of millions of bytes, and the plants multiply each round. How can we write those big numbers clearly?'],
 [
 {title:['相机里的十亿字节','A billion bytes'],code:'B1.1',controls:[['照片字节数','Photo bytes',0,1000000000,604020300,1],['容量（百万字节）','Capacity in millions',100,1000,750,50]],
 draw(n,m){
  let limit=m*1000000;
  return svg(230,rep(10,i=>{
   const x=10+48*i,k=9-i,c=[plum,blue,sea,fire][Math.floor((k)/3)];
   return box(x,6,45,67,'#edf3f7',7)+text(x+22,33,'10'+'⁰¹²³⁴⁵⁶⁷⁸⁹'[k],c,18)+text(x+22,64,String(n).padStart(10,'0')[i],c,25)
  })+
  rep(2,i=>{let y=89+i*69,v=i?limit:n,c=i?plum:sea;
   return text(13,y+16,L(i?'存储卡容量':'照片占用',i?'Capacity':'Photos'),c,18,'start')+text(487,y+16,fmt(v),c,19,'end')+
    box(12,y+25,476,24,ice,6)+box(12,y+25,v/1e9*476,24,c,2)
   }))+math(`${fmt(n)} ${cmp(n,limit)} ${fmt(limit)}`,`${L('展开式','Expanded form')}<br>${digitSum(n)}`);
 },rule:['用 10 的幂（powers of ten）表示数位，比较大数时从最高位开始。','Use powers of ten for place values and compare whole numbers from the highest place.'],
 example:['604,020,300 = 6 × 10⁸ + 4 × 10⁶ + 2 × 10⁴ + 3 × 10²，小于 750,000,000。','604,020,300 = 6 × 10⁸ + 4 × 10⁶ + 2 × 10⁴ + 3 × 10², less than 750,000,000.']},
 {title:['每轮长几倍？','Growing in rounds'],code:'B2.7',controls:[['每轮倍数','Growth factor',2,4,3,1],['轮数','Rounds',1,4,3,1]],
 draw(a,p){return powerRows(a,p)+math(`${exp(a,p)} = ${Array(p).fill(a).join(' × ')}${p===1?'':` = ${a**p}`}`,L('第 0 轮从一株开始。每个圆点代表一株水草。','Start at round 0 with one plant. Each dot is a plant.'))},
 rule:['底数（base）是重复相乘的数，指数（exponent）表示有几个这样的因数。','The base is the repeated factor. The exponent tells how many times the base appears as a factor.'],
 example:['4 × 4 × 4 = 4³ = 64。这里有 3 个因数 4。','4 × 4 × 4 = 4³ = 64. There are three factors of four.']}
 ],[
 ()=>{let n=rand(2,9),k=rand(5,8);
 return question(0,['位值','Place value'],pair(`${n} × ${power10(k)} = ?`),n*10**k,tiles(n,`× 10 × … × 10`),['想想指数告诉你有几个 10。','How many tens does the exponent tell you to multiply?'],[`先写数字 ${n}。<br>向右补 ${k} 个 0。`,`Write ${n}.<br>Append ${k} zeros.`],pair(`${n} × ${power10(k)} = ${fmt(n*10**k)}`))},
 ()=>{let n=rand(25,98)*1e7,d=10**rand(3,6),a=n+d,b=n-d,c=n+d/10;
 return question(0,['大数比较','Comparing large numbers'],['哪一张照片占用的字节最多？','Which photo uses the most bytes?'],0,tiles(...[b,a,c].map(x=>fmt(x))),['先比较最左边的一组。','Compare the group on the left first.'],['从高位开始，相同的数字跳过。<br>第一处差异决定大小。','Start on the left. Skip matching digits.<br>The first differing digits decide the order.'],pair(`${fmt(b)} &lt; ${fmt(c)} &lt; ${fmt(a)}`),choices(fmt(a),fmt(b),fmt(c)))},
 ()=>{let a=rand(1,9),b=rand(1,9),c=rand(1,9),n=a*1e8+b*1e5+c*10;
 return question(0,['幂的展开式','Expanded notation'],pair(`${digitSum(n)} = ?`),n,tiles(`${a} × 100,000,000`,`${b} × 100,000`,`${c} × 10`),['按数位摆放三个非零数字。','Place each digit using its power of ten.'],['先把三个乘积对齐个位。<br>从右到左相加，空位填 0。','Line up the three products by the ones place.<br>Add from right to left. Use zeros in empty places.'],pair(`${digitSum(n)} = ${fmt(n)}`))},
 ()=>{let a=rand(3,8),p=pick([2,3,4,5].filter(k=>k!==a&&a**k!==k**a)),s=Array(p).fill(a).join(' × ');
 return question(1,['指数写法','Exponential notation'],[`把 ${s} 写成幂。`,`Write ${s} in exponential notation.`],0,tiles(...Array(p).fill(a)),['数一数相同的因数。','Count the identical factors.'],['重复的数字做底数。<br>因数的个数做指数。','Use the repeated number as base.<br>Use the count of factors as exponent.'],pair(`${s} = ${exp(a,p)}`),choices(exp(a,p),exp(p,a),exp(a,p+1)))},
 ()=>powerTask(true)
 ]);
const factorRows=(n,common)=>rep(n,i=>n%(i+1)?'':`<span class="labTile" style="margin:2px;${common%(i+1)?'':'background:#d5f7ed;color:#006650;font-weight:800'}">${i+1}</span>`);
const squareGrid=n=>svg(216,blocks(n,n,200,200,150,8,(c,r)=>c===n-1||r===n-1?plum:sea));
const factorQuestion=three=>{
 const a=rand(3,7),b=rand(8,12),c=pick([2,3,4,5,6,7,13].filter(i=>i!==a&&lcm(a,b)%i!==0));
 const vals=three?[a,b,c]:[a,b],m=vals.reduce(lcm);
 return question(2,['最小公倍数','Lowest common multiple'],[`几盏灯同时闪了一下，之后分别每 ${vals.join('、')} 秒闪一次。再过几秒会第一次同时闪？`,`Lights flash together, then flash every ${vals.join(', ')} seconds respectively. After how many seconds will they next flash together?`],m,
 vals.map(x=>tiles(x,'×','□')).join('<br>'),['每盏灯下一次相遇的时刻必须是各间隔的正倍数。','Look for a positive multiple of every interval.'],[`从 ${Math.max(...vals)} 的倍数开始列。<br>选出第一个能被所有间隔整除的数。`,`List multiples of ${Math.max(...vals)}.<br>Find the first one divisible by all the intervals.`],
 pair(`LCM(${vals.join(', ')}) = ${m} s`),{unit:pair('s')});
};
registerNumber(2,'B1.2, B2.6',['平方与公因数','Squares and factors'],
 ['滑铁卢的灯光节要铺正方形灯阵、分装彩灯，还想让几组灯同时闪亮。小枫该怎样安排？','A festival in Waterloo needs a square of lights, equal packs of bulbs and a flash in unison. How can Maple plan it?'],
 [
 {title:['正方形灯阵','A square of lights'],code:'B1.2',controls:[['每边灯数','Lights per side',1,12,7,1]],
 draw(n){return squareGrid(n)+math(`${n}² = ${n*n} &nbsp; · &nbsp; √${n*n} = ${n}`,L(`紫色的两条边共增加 ${2*n-1} 盏灯。`,`The two purple edges add ${2*n-1} lights.`))},
 rule:['完全平方数（perfect square）能排成正方形，每边的个数是它的非负平方根（square root）。','A perfect square makes a square array. Its non-negative square root counts one side.'],
 example:['81 盏灯排成 9 行，每行 9 盏，所以 √81 = 9。','Arrange 81 lights in 9 rows of 9. So √81 = 9.']},
 {title:['最多分几袋？','Equal packs'],code:'B2.6',controls:[['红灯','Red lights',1,144,36,1],['蓝灯','Blue lights',1,144,48,1]],
 draw(a,b){let g=gcd(a,b);return [a,b].map(n=>`<p><b>${n}</b> &nbsp; ${factorRows(n,g)}</p>`).join('')+math(`GCF(${a}, ${b}) = ${g}`,L(`绿色是公因数。每袋 ${a/g} 红、${b/g} 蓝。`,`Green marks common factors. Each pack gets ${a/g} red and ${b/g} blue.`))},
 rule:['最大公因数（greatest common factor）是能整除所有给定数的最大正整数。','The greatest common factor is the largest whole number that divides each number evenly.'],
 example:['36 和 48 的最大公因数是 12，分 12 袋，每袋 3 红、4 蓝。','The GCF of 36 and 48 is 12. Make 12 packs of 3 red and 4 blue lights.']},
 {title:['下一次一起闪','Flash together'],code:'B2.6',controls:[['灯 A 间隔 s','A interval in s',2,6,3,1],['灯 B 间隔 s','B interval in s',2,6,4,1],['灯 C 间隔 s','C interval in s',2,6,6,1]],
 draw(a,b,c){let m=lcm(lcm(a,b),c);
 return svg(197,[a,b,c].map((v,i)=>{let y=35+54*i;return text(21,y+6,'ABC'[i])+line(49,y,455,y,ice,5)+rep(m/v+1,j=>dot(49+406*j*v/m,y,5,j*v===m?fire:[sea,blue,plum][i]))}).join('')+text(49,187,0)+text(455,187,`${m} s`,fire))+math(`LCM(${a}, ${b}) = ${lcm(a,b)} · LCM(${a}, ${b}, ${c}) = ${m}`)},
 rule:['最小公倍数（lowest common multiple）是几个数共有的最小正倍数。','The lowest common multiple is the smallest positive multiple shared by all the numbers.'],
 example:['4 和 6 的最小公倍数为 12。再加上 5，就要找 12 和 5 的最小公倍数 60。','The LCM of 4 and 6 is 12. Include 5 by finding the LCM of 12 and 5, which is 60.']}
 ],[
 ()=>{let n=rand(3,11);return question(0,['完全平方数','Perfect squares'],['哪个数是完全平方数？','Which number is a perfect square?'],0,tiles('□ × □'),['两个因数必须相同。','Both factors must match.'],['尝试连续整数的平方。<br>看看哪一个结果和选项一致。','Square consecutive whole numbers.<br>Find a result that matches a choice.'],pair(`${n} × ${n} = ${n*n}`),choices(n*n,n*n-1,n*n+2))},
 ()=>{let n=rand(5,12);return question(0,['平方根','Square roots'],[`${n*n} 盏灯摆成实心正方形，一边有几盏？`,`A filled square uses ${n*n} lights. How many along one side?`],n,squareGrid(n),['数一行和一列。','Count one row and one column.'],['行数和列数相同。<br>哪个数乘自己等于总灯数？','The row and column counts match.<br>What number times itself gives the total?'],pair(`√${n*n} = ${n}`))},
 ()=>{let a=rand(4,18),x=a*5,y=a*7;return question(1,['最大公因数','Greatest common factor'],[`${x} 盏红灯和 ${y} 盏蓝灯，每袋的颜色和数量都一样，不剩灯。最多分几袋？`,`Pack ${x} red and ${y} blue lights in identical bags, with none left. What is the most bags possible?`],a,tiles(`${x} ÷ □`,`${y} ÷ □`),['袋数要同时整除两种灯的数量。','The bag count must divide both quantities evenly.'],['分别列出两个数的因数。<br>找出两列中最大的共同数字。','List the factors of both counts.<br>Pick the largest number in both lists.'],pair(`GCF(${x}, ${y}) = ${a}`))},
 ()=>factorQuestion(false),()=>factorQuestion(true)
 ]);
const scale=(x0,x1,lo,hi)=>n=>x0+(n-lo)*(x1-x0)/(hi-lo);
const axis=(y,lo,hi,step=1)=>{let x=scale(36,464,lo,hi);
 return line(36,y,464,y)+rep(Math.round((hi-lo)/step)+1,i=>{let n=f(lo+i*step);return line(x(n),y-5,x(n),y+5)+text(x(n),y+28,n,ink,17)})};
const signed=n=>n<0?`(${n})`:String(n);
const orderValues=arr=>arr.slice().sort((a,b)=>a[1]-b[1]).map(([str,value],i,s)=>(i?' '+cmp(s[i-1][1],value)+' ':'')+str).join('');
const fractions=[[-7,8],[-3,4],[-2,5],[-1,8],[1,4],[1,2],[5,8],[7,8]];
const midpointView=(a,b,shown=true)=>{
 let m=f((a+b)/2);
 return svg(135,line(55,68,445,68,ice,9)+[a,m,b].map((n,i)=>dot(55+i*195,68,10,[sea,plum,blue][i])+text(55+i*195,i===1?35:109,i===1&&!shown?'?':n,[sea,plum,blue][i])).join(''))
};
const jump=(a,b,c,hide=false)=>{
 let x=scale(36,464,-10,10),end=a+(c?-b:b),r=x(end),l=x(a),s= Math.sign(end-a);
 return svg(160,axis(102,-10,10,2)+dot(l,102,8,sea)+text(l,43,a,sea,24)+(s?line(l,70,r,70,plum,4)+line(r,70,r-s*9,61,plum,4)+line(r,70,r-s*9,79,plum,4):'')+dot(r,102,6,plum)+text(r,Math.abs(r-l)<55?21:43,hide?'?':end,plum,24))
};
const integerTask=c=>{
 const a=rand(-5,5),b=c?-rand(1,5):pick([-5,-4,-3,4,5]),ans=a+(c?-b:b),equation=`${a} ${c?'−':'+'} ${signed(b)}`;
 return question(2,['整数加减','Integer operations'],pair(`${equation} = ?`),ans,jump(a,b,c,true),
 ['从绿色点出发，沿紫色箭头移动。','Start at the green point and follow the purple arrow.'],
 c?[`减去负数相当于加上它的相反数。<br>从 ${a} 向右走 ${-b} 格。`,`Subtracting a negative is adding its opposite.<br>Start at ${a} and move ${-b} units right.`]:
 [`先找到 ${a}。<br>加正数向右，加负数向左，移动 ${Math.abs(b)} 格。`,`Locate ${a}.<br>Move ${Math.abs(b)} units right for a positive addend or left for a negative one.`],pair(`${equation} = ${ans}`))
};
registerNumber(3,'B1.3, B1.5, B2.4',['有理数与整数运算','Rational numbers'],
 ['湖边的气象站记录了零下和零上的气温。小枫还想在两次读数之间插一个刻度，怎样把分数和小数放在同一条数轴上？','A lakeside weather station reports temperatures above and below zero. Maple wants a tick between two readings. How can fractions and decimals share one number line?'],
 [
 {title:['谁在左边？','Which is farther left?'],code:'B1.3',controls:[['分数','Fraction',fractions.map(([a,b])=>pair(`${a}/${b}`)),1],['气温 °C','Temperature °C',-1,1,-.625,.001]],
 draw(i,b){let [n,d]=fractions[i],a=n/d,x=scale(36,464,-1,1),values=[[`${n}/${d}`,a],[b.toFixed(3),b],['0',0]];
 return svg(220,values.map(([s,num],j)=>{let y=47+j*64,c=[sea,plum,fire][j];return line(36,y,464,y,ice,4)+line(250,y-7,250,y+7)+dot(x(num),y,8,c)+text(Math.min(453,Math.max(47,x(num))),y-16,s,c)}).join('')+text(36,209,'−1')+text(250,209,'0')+text(464,209,'1'))+math(orderValues(values),`${n}/${d} = ${a}`)},
 rule:['有理数（rational number）能写成两个整数之比，分母不能为零，比较时可先化成小数。','A rational number is a ratio of integers with a non-zero denominator. Compare the numbers as decimals.'],
 example:['−3/4 = −0.750。数轴上 −0.750 更靠左，所以 −3/4 &lt; −0.625。','−3/4 = −0.750. Since −0.750 lies farther left, −3/4 &lt; −0.625.']},
 {title:['两数之间再放一个','Find a number between'],code:'B1.5',controls:[['起点','Start',-1,1,-.4,.01],['间隔','Gap',.01,1,.25,.01]],
 draw(a,d){let b=f(a+d),m=f((a+b)/2);return midpointView(a,b)+math(`(${a} + ${signed(b)}) ÷ 2 = ${m}`,`${m} = ${frac(Math.round(m*1000),1000)}`)},
 rule:['两个不同的数相加再除以 2，得到的中点（midpoint）一定在两数之间。','Add two distinct numbers and divide by 2. The midpoint lies strictly between them.'],
 example:['−0.4 和 −0.15 的中点是 −0.275，也就是 −11/40。','The midpoint of −0.4 and −0.15 is −0.275, or −11/40.']},
 {title:['带符号的跳跃','Signed jumps'],code:'B2.4',controls:[['起点','Start',-5,5,-4,1],['运算','Operation',[['加','Add'],['减','Subtract']],1],['第二个整数','Second integer',-5,5,-3,1]],
 draw(a,c,b){let shift=c?-b:b;return jump(a,b,c)+math(`${a} ${c?'−':'+'} ${signed(b)} = ${a+shift}`,shift===0?L('位置不变。','Stay in place.'):L(`从 ${a} 向${shift>0?'右':'左'}移动 ${Math.abs(shift)} 格。`,`From ${a}, move ${Math.abs(shift)} units ${shift>0?'right':'left'}.`))},
 rule:['减去一个整数（integer），等于加上它的相反数（opposite）。','Subtracting an integer means adding its opposite.'],
 example:['−4 − (−3) = −4 + 3 = −1。向右走 3 格。','−4 − (−3) = −4 + 3 = −1. Move 3 units right.']}
 ],[
 ()=>{let d=pick([4,8]),a=pick([1,3]);return question(0,['负分数','Negative fractions'],[`把 −${a}/${d} 写成小数。`,`Write −${a}/${d} as a decimal.`],-a/d,tiles('−',`${a} ÷ ${d}`),['先处理大小，再看符号。','Work out the magnitude, then the sign.'],[`算 ${a} ÷ ${d}。<br>分数为负，小数也要为负。`,`Divide ${a} by ${d}.<br>Keep the negative sign.`],pair(`−${a}/${d} = ${-a/d}`))},
 ()=>integerTask(false),
 ()=>{let k=pick([1,3,5,7]),a=-k/8,b=f(a+.013),c=f(a-.021),s=`−${k}/8`;
 return question(0,['有理数排序','Order rational numbers'],[`把 ${b}、${s}、${c} 从小到大排列。`,`Order ${b}, ${s} and ${c} from least to greatest.`],0,tiles('−',`${k} ÷ 8`),['负数离 0 越远，数值越小。','A negative number farther from zero is smaller.'],['先把分数化成小数。<br>补到三位小数，比较到 0 的距离。','Convert the fraction to a decimal.<br>Write all three to thousandths and compare distances from 0.'],pair(`${s} = ${a} · ${c} &lt; ${s} &lt; ${b}`),choices(`${c} &lt; ${s} &lt; ${b}`,`${b} &lt; ${s} &lt; ${c}`,`${c} &lt; ${b} &lt; ${s}`))},
 ()=>integerTask(true),
 ()=>{let n=rand(-8,4),a=n/10,b=(n+1)/10,m=(2*n+1)/20;
 return question(1,['分数中点','Fraction midpoint'],[`${a} 和 ${b} 的中点是哪一个分数？`,`Which fraction is halfway between ${a} and ${b}?`],0,midpointView(a,b,false),['可以把两个数都写成分母为 20 的分数。','Write both endpoints in twentieths.'],[`把 ${n}/10 和 ${n+1}/10 的分子分母都乘 2。<br>找出在两个新分子正中间的整数。`,`Multiply the numerator and denominator of ${n}/10 and ${n+1}/10 by 2.<br>Find the integer halfway between the new numerators.`],pair(`(${a} + ${signed(b)}) ÷ 2 = ${m} = ${frac(2*n+1,20)}`),choices(frac(2*n+1,20),frac(2*n-1,20),frac(2*n+3,20)))}
 ]);
const fractionLine=(a,d,y,c=sea)=>{let x=scale(46,454,0,d);return box(46,y,408,30,ice)+box(46,y,408*a/d,30,c)+rep(d-1,i=>line(x(i+1),y-1,x(i+1),y+31,'#fff',1.6))};
const fractionPair=(a,b,c,d)=>svg(119,fractionLine(a,b,18)+fractionLine(c,d,69,plum));
const recipes=[[1,2,1,3],[3,4,1,2],[2,3,1,4],[5,6,1,3],[3,5,1,2],[3,4,2,3]];
const fractionSum=(i,subtract)=>{
 let [a,b,c,d]=recipes[i],m=lcm(b,d),u=a*m/b,v=c*m/d,z=u+(subtract?-v:v);
 return {a,b,c,d,m,u,v,z,expr:`${a}/${b} ${subtract?'−':'+'} ${c}/${d}`,sum:frac(z,m)}
};
const areaGrid=(a,b,c,d)=>svg(220,blocks(b,d,320,190,90,15,(x,y)=>x<a&&y<c?plum:x<a?'#8ce2cf':y<c?'#ffd298':'#e5ecf2'));
const sumQuestion=s=>{
 let {a,b,c,d,m,u,v,z,expr,sum}=fractionSum(rand(0,recipes.length-1),s);
 return question(1,['分数加减','Add or subtract fractions'],pair(`${expr} = ?`),0,fractionPair(a,b,c,d),['两条带子要分成同样大的小格。','Make the pieces the same size on both bars.'],[`选公分母 ${m}，把两个分数通分。<br>分母不变，分子${s?'相减':'相加'}。`,`Use ${m} as the common denominator.<br>${s?'Subtract':'Add'} the numerators and keep that denominator.`],pair(`${expr} = ${z}/${m}${sum===`${z}/${m}`?'':` = ${sum}`}`),choices(sum,frac(z+1,m),frac(z+2,m)))
};
registerNumber(4,'B1.4, B2.5, B2.8',['分数四则运算','Fraction operations'],
 ['农贸市场的果汁摊按升调配苹果汁和莓果汁。小枫要合并两壶、取出一部分，再按杯分装。每一步该用哪种运算？','At a farmers’ market, Maple blends apple and berry juice. How would you combine two jugs, take part of the blend, then measure it out in cups?'],
 [
 {title:['变短的写法','Equivalent fractions'],code:'B1.4',controls:[['取几份','Parts taken',1,6,4,1],['总份数','Equal parts',6,18,12,1]],
 draw(n,d){let g=gcd(n,d);return fractionPair(n,d,n/g,d/g)+math(`${n}/${d} = ${frac(n,d)}`,L(`分子和分母都除以 ${g}，两条色带一样长。`,`Divide both parts of the fraction by ${g}. The coloured lengths still match.`))},
 rule:['分子和分母同除以最大公因数，就得到最简分数（simplest form）。','Divide numerator and denominator by their greatest common factor to write a fraction in simplest form.'],
 example:['12/18 = (12 ÷ 6)/(18 ÷ 6) = 2/3。','12/18 = (12 ÷ 6)/(18 ÷ 6) = 2/3.']},
 {title:['让每一格一样大','Use equal pieces'],code:'B2.5',controls:[['两壶的量','Two amounts',recipes.map(([a,b,c,d])=>pair(`${a}/${b} L · ${c}/${d} L`)),2],['运算','Operation',[['合并','Combine'],['求差','Find the difference']],0]],
 draw(i,s){let {u,v,m,expr,sum}=fractionSum(i,s);return fractionPair(u,m,v,m)+math(`${expr} = ${u}/${m} ${s?'−':'+'} ${v}/${m} = ${sum}`)},
 rule:['用公分母（common denominator）让每份一样大，再加减分子。','Use a common denominator to make equal-sized parts, then add or subtract the numerators.'],
 example:pair('2/3 − 1/4 = 8/12 − 3/12 = 5/12')},
 {title:['一部分的几分之几','A fraction of a fraction'],code:'B2.8',controls:[['取几分之几','Fraction taken',recipes.map(([a,b,c,d])=>pair(`${a}/${b} × ${c}/${d}`)),5]],
 draw(i){let [a,b,c,d]=recipes[i];return areaGrid(a,b,c,d)+math(`${a}/${b} × ${c}/${d} = ${a*c}/${b*d} ${gcd(a*c,b*d)===1?'':' = '+frac(a*c,b*d)}`,L(`紫色重叠部分有 ${a*c} 格，整块有 ${b*d} 格。`,`The overlap covers ${a*c} purple cells out of ${b*d}.`))},
 rule:['分数相乘（multiply fractions），分子乘分子，分母乘分母。','To multiply fractions, multiply the numerators and multiply the denominators.'],
 example:pair('3/4 × 2/3 = 6/12 = 1/2')},
 {title:['能倒几杯？','How many cups?'],code:'B2.8',controls:[['果汁和杯量','Juice and cup size',recipes.map(([a,b,c,d])=>pair(`${a}/${b} L ÷ ${c}/${d} L`)),3]],
 draw(i){let {a,b,c,d,u,v,m}=fractionSum(i,0);
 return svg(144,fractionLine(u,m,18)+rep(Math.floor(u/v),k=>box(46+k*v*408/m,65,v*408/m-2,35,plum,3))+
  (u%v?box(46+Math.floor(u/v)*v*408/m,65,(u%v)*408/m-2,35,'#e99a44',3):'')+
  text(250,133,L('每块紫色代表一整杯','Each purple block is one full cup'),plum,18))+
 math(`${a}/${b} ÷ ${c}/${d} = ${a}/${b} × ${d}/${c} = ${frac(u,v)}`,L('橙色表示不足一杯的部分。','Orange marks any partial cup.'))},
 rule:['分数除法（division）可以先通分比较份数，也可以乘除数的倒数（reciprocal）。','Divide fractions by counting common units or by multiplying by the reciprocal of the divisor.'],
 example:pair('5/6 ÷ 1/3 = 5/6 × 3/1 = 5/2')}
 ],[
 ()=>{let n=rand(2,5),d=n+1,k=rand(2,5);return question(0,['约分','Simplify a fraction'],[`把 ${n*k}/${d*k} 化成最简分数。`,`Write ${n*k}/${d*k} in simplest form.`],0,fractionPair(n*k,d*k,n*k,d*k),['找出分子和分母共有的因数。','Find a factor shared by both numbers.'],[`试试公因数 ${k}。<br>把分子、分母都除以它。`,`Try the common factor ${k}.<br>Divide both numerator and denominator by it.`],pair(`${n*k}/${d*k} = ${n}/${d}`),choices(`${n}/${d}`,`${n}/${d*k}`,`${n*k}/${d}`))},
 ()=>sumQuestion(false),()=>sumQuestion(true),
 ()=>{let [a,b,c,d]=pick(recipes);return question(2,['分数相乘','Multiply fractions'],[`取 ${a}/${b} L 果汁的 ${c}/${d}，取了多少升？`,`How many litres is ${c}/${d} of ${a}/${b} L?`],0,areaGrid(a,b,c,d),['注意紫色重叠部分占整块的比例。','Compare the purple overlap with the whole grid.'],[`总格数是 ${b} × ${d}。<br>重叠格数是 ${a} × ${c}。写出分数。`,`The grid has ${b} × ${d} cells.<br>There are ${a} × ${c} overlapping cells. Write the fraction.`],pair(`${a}/${b} × ${c}/${d} = ${frac(a*c,b*d)} L`),choices(frac(a*c,b*d),frac(a*c+1,b*d),frac(a*c+2,b*d)))},
 ()=>{let [a,b,c,d]=pick(recipes);return question(3,['分数相除','Divide fractions'],[`${a}/${b} L 果汁，每杯 ${c}/${d} L。一共有多少杯？可以有不足一杯的部分。`,`There are ${a}/${b} L of juice. Each cup holds ${c}/${d} L. How many cups is that, including partial cups?`],0,fractionPair(a,b,c,d),['上面是总量，下面是一杯的量。','The top bar shows the total and the bottom bar one cup.'],[`写成 ${a}/${b} ÷ ${c}/${d}。<br>把除法换成乘以 ${d}/${c}。`,`Write ${a}/${b} ÷ ${c}/${d}.<br>Multiply by ${d}/${c} instead.`],pair(`${a}/${b} ÷ ${c}/${d} = ${frac(a*d,b*c)}`),choices(frac(a*d,b*c),frac(a*c,b*d),frac(a*d+1,b*c)))}
 ]);
const rounds=[['个位','Ones'],['十分位','Tenths'],['百分位','Hundredths']];
const rounded=(n,k)=>Math.floor((n+10**(3-k)/2)/10**(3-k))/10**k;
const common=[1,5,10,12.5,20,25,40,50,60,75,80,87.5,90,100],pctList=[1,5,10,25,50,100];
const percentBar=(p,down=false)=>svg(142,box(32,17,436,32,ice,6)+box(32,17,218,32,sea,4)+
 box(32,79,436,32,ice,6)+box(32,79,218*(down?1-p/100:1),32,sea,4)+
 box(32+218*(down?1-p/100:1),79,218*p/100,32,down?'#ffcf9a':plum,2)+
 rep(3,i=>text(32+i*218,137,`${i*100}%`,ink,17)));
const divisionBoards=(a,b)=>svg(144,box(42,16,416,43,'#d6f2eb',7)+text(250,44,`${a} × ${b} = □`,sea,23)+box(42,83,416,43,'#ebe2ff',7)+text(250,111,`□ ÷ ${b} = ${a}`,plum,23));
const pctStrategy=p=>({1:'÷ 100',5:'÷ 10 ÷ 2',10:'÷ 10',25:'÷ 4',50:'÷ 2',100:'× 1'})[p];
const pctQuestion=down=>{
 let n=rand(5,40)*10,p=pick(pctList),delta=n*p/100,z=f(down?n-delta:n+delta);
 return question(2,['百分数增减','Percent change'],[`${n} 加元${down?'降价':'涨价'} ${p}%，新价格是多少加元？`,`A $${n} price ${down?'decreases':'increases'} by ${p}%. What is the new price in dollars?`],z,percentBar(p,down),
 [down?'橙色是要减掉的部分。':'紫色是要增加的部分。',down?'Take away the orange part.':'Add the purple part.'],
 [`先算变化量 ${n} ${pctStrategy(p)}。<br>再用原价${down?'减去':'加上'}变化量。`,`Find the change with ${n} ${pctStrategy(p)}.<br>${down?'Subtract it from':'Add it to'} the original price.`],pair(`$${n} ${down?'−':'+'} $${delta} = $${z}`),{unit:pair('CAD')});
};
registerNumber(5,'B1.6, B1.7, B2.2, B2.3, B2.9',['小数与百分数','Decimals and percents'],
 ['多伦多的农贸市场里，苹果按千克计价。小枫要把秤上的小数换成价格，再算出优惠后的花费。','At a Toronto farmers’ market, apples are priced by the kilogram. Maple reads the scale, calculates the price and applies a discount.'],
 [
 {title:['给秤上的数取近似值','Round the mass'],code:'B1.6',controls:[['质量 kg','Mass in kg',.001,3,1.365,.001],['保留到','Round to',rounds,2]],
 draw(v,k){let n=Math.round(v*1000),d=10**(3-k),a=Math.floor(n/d)*d,b=a+d,x=62+(n-a)/d*376;
 return svg(160,text(250,34,v.toFixed(3)+' kg',ink,25)+line(62,92,438,92,blue,4)+
 rep(11,i=>line(62+i*37.6,82,62+i*37.6,102,i===5?fire:ink,i===5?4:2))+dot(x,92,9,plum)+
 text(62,136,(a/1000).toFixed(k),ink,22)+text(438,136,(b/1000).toFixed(k),ink,22)+text(250,136,((a+b)/2000).toFixed(k+1),fire))+
 math(`${v.toFixed(3)} kg ≈ ${rounded(n,k).toFixed(k)} kg`,L('橙色刻度是中点。','The orange mark shows the midpoint.'))},
 rule:['四舍五入（rounding）时看下一位，0 到 4 舍去，5 到 9 进一。','When rounding, check the next digit. Round down for 0 to 4 and up for 5 to 9.'],example:['1.365 kg 保留到百分位约为 1.37 kg，保留到十分位约为 1.4 kg。','1.365 kg rounds to 1.37 kg to the nearest hundredth, or 1.4 kg to the nearest tenth.']},
 {title:['一个量，三种写法','One amount, three forms'],code:'B1.7, B2.2',controls:[['百分数','Percent',common.map(p=>pair(p+'%')),5]],
 draw(i){let p=common[i],n=p*10;
 return svg(200,rep(100,j=>{
 let x=160+j%10*18,y=10+18*Math.floor(j/10);
 return box(x,y,17,17,ice,2)+box(x,y,17*Math.max(0,Math.min(1,p-j)),17,sea)
 }))+math(`${frac(n,1000)} = ${p/100} = ${p}%`,L('一整格是 1%，半格是 0.5%。','A full cell is 1%. Half a cell is 0.5%.'))},
 rule:['百分数（percent）表示每一百份中的份数，用分子除以分母得到小数，再乘 100 写上 %。','Divide the numerator by the denominator to get a decimal. Multiply by 100 and add the percent sign.'],example:pair('1/8 = 0.125 = 12.5% · 3/4 = 0.75 = 75%')},
 {title:['打折还是涨价？','Decrease or increase?'],code:'B2.3',controls:[['原价 CAD','Price in CAD',10,200,80,10],['变化比例','Percent change',pctList.map(p=>pair(p+'%')),3],['变化方向','Direction',[['降价','Decrease'],['涨价','Increase']],0]],
 draw(n,i,up){let p=pctList[i],d=n*p/100;return percentBar(p,!up)+math(`$${n} ${up?'+':'−'} $${d} = $${n+(up?d:-d)}`,
 `${p}% · ${n} ${pctStrategy(p)} = ${d}<br>`+L(up?'紫色是增加的部分。':'减掉橙色部分，留下绿色部分。',up?'Purple marks the increase.':'Remove the orange part. Keep the green part.'))},
 rule:['先心算变化量（amount of change），再把它加到原数上或从原数中减去。','Calculate the amount of change mentally, then add it to or subtract it from the original.'],
 example:['80 的 5% 是 80 ÷ 10 ÷ 2 = 4。增加 5% 得 84，减少 5% 得 76。','5% of 80 is 80 ÷ 10 ÷ 2 = 4. Increase to 84 or decrease to 76.']},
 {title:['果摊的秤','Market scale'],code:'B2.9',controls:[['质量 kg','Mass in kg',.1,3,1.5,.1],['每千克 CAD','CAD per kg',.5,5,2.4,.1]],
 draw(a,b){let cost=f(a*b);return svg(163,
  text(250,30,`${a} kg × $${b.toFixed(2)}/kg`,ink,23)+box(23,57,454,39,ice,7)+box(23,57,454*a/3,39,sea,6)+
  rep(4,i=>text(23+i*454/3,123,i,ink,17))+text(250,154,'kg',blue))+
 math(`${a} × ${b} = ${cost} · ${cost} ÷ ${b} = ${a}`,L(`总价 $${cost.toFixed(2)}。用总价除以单价，还原千克数。`,`Total $${cost.toFixed(2)}. Divide by the unit price to recover the mass.`))},
 rule:['小数乘法（decimal multiplication）按总小数位数定位，除法则把被除数和除数同时扩大相同倍数。','Count the total decimal places for multiplication. For division, scale both numbers by the same power of ten to make the divisor whole.'],
 example:pair('1.5 × 2.4 = 3.60 · 3.6 ÷ 2.4 = 36 ÷ 24 = 1.5')}
 ],[
 ()=>{let p=pick(common.slice(0,-1));return question(1,['常见百分数','Common percents'],[`${frac(p*10,1000)} 等于百分之几？`,`What percentage equals ${frac(p*10,1000)}?`],p,tiles('a ÷ b','× 100','%'),['想一想整个方格板等于百分之几。','Think about the percent represented by a whole grid.'],['把分子除以分母。<br>将结果乘 100。','Divide the numerator by the denominator.<br>Multiply the decimal by 100.'],pair(`${frac(p*10,1000)} = ${p/100} = ${p}%`),{unit:pair('%')})},
 ()=>{let n=rand(111,999)*10+rand(1,9),v=n/1000,k=rand(0,2);return question(0,['四舍五入','Rounding'],[`把 ${v} kg 四舍五入到${rounds[k][0]}。`,`Round ${v} kg to the nearest ${['whole kilogram','tenth of a kilogram','hundredth of a kilogram'][k]}.`],rounded(n,k),tiles(...String(n).split('').map((d,i)=>i===k+1?`[${d}]`:d)),['检查方括号里的数字。','Look at the digit in brackets.'],['找到保留位右边第一位。<br>比较这个数字和 5，决定是否进一。','Find the digit after the target place.<br>Compare it with 5 to decide whether to round up.'],pair(`${v} kg ≈ ${rounded(n,k).toFixed(k)} kg`),{unit:pair('kg')})},
 ()=>{let a=pick([11,12,13,14,15,16,17,18,19,21,22,23,24,25,26,27,28,29])/10,b=pick([13,14,15,16,21,25,26,32,35,36,43,45,48])/10,z=f(a*b),divide=rand(0,1);
 return question(3,['小数乘除','Decimal arithmetic'],divide?[`苹果每千克 $${b.toFixed(2)}，花了 $${z.toFixed(2)}，买了几千克？`,`Apples cost $${b.toFixed(2)}/kg. You pay $${z.toFixed(2)}. How many kilograms did you buy?`]:[`苹果每千克 $${b.toFixed(2)}，买 ${a} kg 要多少加元？`,`Apples cost $${b.toFixed(2)}/kg. How many dollars for ${a} kg?`],divide?a:z,
 divide?tiles(z,'÷',b):divisionBoards(a,b),divide?['求能买多少个单位。','Find how many units the total buys.']:['用单价乘质量。','Multiply the price per kilogram by the mass.'],divide?[`将总价与单价同时扩大 10 倍。<br>用 ${f(z*10)} 除以 ${Math.round(b*10)}。`,`Scale both prices by 10.<br>Divide ${f(z*10)} by ${Math.round(b*10)}.`]:[`先算 ${Math.round(a*10)} × ${Math.round(b*10)}。<br>两数都放大 10 倍，最后除以 100。`,`Multiply ${Math.round(a*10)} × ${Math.round(b*10)}.<br>Both factors grew tenfold, so divide by 100.`],pair(`${a} × ${b} = ${z} · ${z} ÷ ${b} = ${a}`),{unit:pair(divide?'kg':'CAD')})},
 ()=>pctQuestion(false),()=>pctQuestion(true)
 ]);
const rateChart=(rate,fee,count)=>{const x=k=>42+51*k,y=n=>187-145*n/(8*rate+fee);
 return svg(233,line(42,21,42,187)+line(42,187,470,187)+
 rep(9,i=>text(x(i),211,i,ink,17))+
 [0,4,8].map(k=>text(34,y(k*rate+fee)+6,k*rate+fee,ink,17,'end')).join('')+
 line(x(0),y(fee),x(8),y(8*rate+fee),sea,4)+
 rep(9,i=>dot(x(i),y(i*rate+fee),i===count?9:4,i===count?fire:sea))+
 text(249,24,`$${fee} + $${rate} × ${count} = $${fee+rate*count}`,sea,21)
 )};
const proportional=()=>{const rate=rand(2,8),fee=rand(1,7),n=rand(2,6);
 let details=[`${n} h · $${n*rate}`,`${n*2} h · $${2*n*rate}`],
 wrong1=[`${n} h · $${n*rate+fee}`,`${n*2} h · $${2*n*rate+fee}`],wrong2=[`${n} h · $${n*rate}`,`${n*2} h · $${2*n*rate+fee}`];
 return question(0,['判断正比例','Recognize proportions'],['哪组租车价格符合正比例关系？','Which rental prices are consistent with a proportional relationship?'],0,tiles(`${n} h`,'× 2',`${2*n} h`),['时长翻倍，费用应该怎样变化？','When time doubles, what happens to the cost?'],['逐组比较两次租金。<br>找出第二次租金正好是第一次两倍的那组。','Compare the two costs in each choice.<br>Look for a second price exactly twice the first.'],pair(`$${rate*n} × 2 = $${2*n*rate}`),choices(details.join('<br>'),wrong1.join('<br>'),wrong2.join('<br>')))};
registerNumber(6,'B2.1, B2.10',['比例与多步应用','Proportional reasoning'],
 ['渥太华河边的单车店有按小时计费的方案，也有另收固定费用的方案。骑得越久，总价一定按同样倍数增加吗？','A bike shop by the Ottawa River rents by the hour. Some plans also charge a flat fee. If you double the time, does the cost always double?'],
 [
 {title:['租车价格图','Bike rental graph'],code:'B2.10',controls:[['每小时 CAD','CAD per hour',2,8,5,1],['固定费用 CAD','Flat fee in CAD',0,10,4,1],['租用小时','Hours',1,8,3,1]],
 draw(r,b,n){return rateChart(r,b,n)+math(L(b?'不成正比例':'成正比例',b?'Not proportional':'Proportional'),L(`横轴是小时，纵轴是加元。${b?'固定费用使图线不经过原点。':'每小时价格不变，图线经过原点。'}`,`Hours run across, dollars up. ${b?'The fee moves the line away from the origin.':'The rate is constant and the line goes through the origin.'}`))},
 rule:['正比例（proportional relationship）中，比值保持不变，图像是经过原点的直线。','In a proportional relationship the ratio stays constant and the graph is a straight line through the origin.'],
 example:['每小时 $5，2 小时 $10、4 小时 $20。若每次加收 $4，就变为 $14 和 $24，不再成正比例。','At $5 per hour, 2 h costs $10 and 4 h costs $20. Add a $4 fee and the prices become $14 and $24, no longer proportional.']},
 {title:['按比例装水','Mix a sports drink'],code:'B2.10',controls:[['果汁份数','Juice parts',1,4,2,1],['水的份数','Water parts',1,6,3,1],['每份 mL','mL per part',25,150,100,25]],
 draw(a,b,m){return svg(151,text(250,34,`${a*m} mL + ${b*m} mL`,ink,24)+rep(a+b,i=>box(25+i*450/(a+b),57,450/(a+b)-2,51,i<a?'#e59437':'#3b98c8',5))+
  text(250,139,L('果汁（橙色）与水（蓝色）','Juice (orange) and water (blue)'),ink,18))+math(`${a} : ${b} = ${a*m} : ${b*m}`,L(`共 ${(a+b)*m} mL。`,`Total ${(a+b)*m} mL.`))},
 rule:['保持比（ratio）不变，就要把两种量同时乘以或除以同一个正数。','To preserve a ratio, multiply or divide both quantities by the same positive number.'],
 example:['果汁和水的比为 2∶3。要调 750 mL，每份 750 ÷ 5 = 150 mL，果汁要 300 mL。','With a 2:3 juice-to-water ratio, each part of a 750 mL drink is 750 ÷ 5 = 150 mL. Use 300 mL of juice.']},
 {title:['先打折还是先加费？','Discount before fees'],code:'B2.1',controls:[['租用小时','Hours',1,8,4,1],['优惠','Discount',[10,25,50].map(p=>pair(p+'%')),1],['另付固定费用 CAD','Extra fee in CAD',0,8,3,1]],
 draw(n,i,fee){const p=[10,25,50][i],base=n*6.5,keep=f(base*(1-p/100)),total=f(keep+fee);
 return svg(159,text(250,30,`$6.50 × ${n} = $${base.toFixed(2)}`,ink,21)+box(38,49,424,34,'#ffcf9a',4)+box(38,49,424*(1-p/100),34,sea,4)+
 text(250,116,`${100-p}% = ${frac(100-p,100)}`,sea,21)+text(250,145,L('绿色是折后租金，不包括固定费用。','Green is discounted rent before fees.'),sea,17))+
 math(`$${keep} + $${fee} ≈ $${(Math.round((total+1e-8)*100)/100).toFixed(2)}`,L('只给时租打折。最后算到分。','Discount only the hourly charge. Round the final total to cents.'))},
 rule:['按运算顺序（order of operations），先算括号，再乘除，最后加减，同一级从左往右算。','Use brackets first, then multiplication and division, then addition and subtraction. Work left to right within each group.'],
 example:['4 小时每小时 $6.50，时租减 25%，另加 $3。4 × 6.50 × 3/4 + 3 = 22.50 加元。','At $6.50 per hour for 4 hours, take 25% off the rental and add $3. The cost is 4 × 6.50 × 3/4 + 3 = $22.50.']}
 ],[
 proportional,
 ()=>{let n=rand(3,6),r=rand(2,8),k=rand(7,12);return question(0,['单位费率','Unit rate'],[`租车 ${n} 小时花 $${r*n}，总价与时长成正比例。${k} 小时多少加元？`,`A ${n}-hour rental costs $${r*n}. The price is proportional to time. How many dollars for ${k} hours?`],r*k,tiles(`$${r*n} ÷ ${n}`,'×',k),['先算 1 小时。','Find the price of one hour.'],['用总价除以已知小时数。<br>把小时单价乘以新的时长。','Divide the cost by the known hours.<br>Multiply the hourly rate by the new time.'],pair(`${n*r} ÷ ${n} × ${k} = ${k*r}`),{unit:pair('CAD')})},
 ()=>{let a=rand(1,3),b=rand(4,7),m=25*rand(3,8),total=(a+b)*m;
 return question(1,['按比例分配','Divide in a ratio'],[`果汁与水的比是 ${a}∶${b}，共 ${total} mL。用了多少果汁？`,`Juice and water are mixed in a ${a}:${b} ratio. How many millilitres of juice are in ${total} mL?`],a*m,svg(87,rep(a+b,i=>box(23+i*454/(a+b),18,454/(a+b)-2,49,i<a?'#e59437':'#3b98c8',4))),['所有方块一样大，橙色部分是果汁。','All blocks are equal. Orange represents juice.'],[`总量除以 ${a+b} 求每份容量。<br>乘以果汁的份数 ${a}。`,`Divide the total by ${a+b} for one part.<br>Multiply by ${a} juice parts.`],pair(`${total} ÷ ${a+b} × ${a} = ${a*m} mL`),{unit:pair('mL')})},
 ()=>{let n=rand(2,7),b=rand(2,8),p=rand(3,8)+.5,total=n*p+b;
 return question(2,['逆向求租用时间','Undo operations'],[`一次租车付 $${total.toFixed(2)}，其中固定费用 $${b}，每小时 $${p.toFixed(2)}。租了几小时？`,`A rental costs $${total.toFixed(2)}, including a $${b} fee plus $${p.toFixed(2)} per hour. How many hours?`],n,tiles(`${p} × □`,'+',b,'=',total),['先扣除固定费用。','Remove the fixed fee first.'],[`先算 ${total} − ${b}。<br>再除以 ${p}。`,`First subtract ${b} from ${total}.<br>Then divide by ${p}.`],pair(`(${total} − ${b}) ÷ ${p} = ${n} h`),{unit:pair('h')})},
 ()=>{let t=rand(1,4)*2,p=rand(3,9)+.5,fee=rand(2,7),total=t*p*.75+fee;
 return question(2,['多步折扣','Multi-step discount'],[`每小时 $${p.toFixed(2)}，租 ${t} 小时，时租部分优惠 25%，最后加 $${fee} 固定费。共付多少加元？`,`Rent for ${t} hours at $${p.toFixed(2)}/h. Take 25% off the hourly charges and then add a $${fee} fee. How many dollars in all?`],total,tiles(`${t} × ${p}`,'× 3/4',`+ ${fee}`),['时租按原价的四分之三收取。','Pay three quarters of the hourly charges.'],[`先算 ${t} × ${p}，再乘 3/4。<br>最后加固定费 ${fee}。`,`Multiply ${t} × ${p} and take 3/4 of it.<br>Add the fee of ${fee} last.`],pair(`${t} × ${p} × 3/4 + ${fee} = $${total.toFixed(2)}`),{unit:pair('CAD')})}
 ]);
})();
