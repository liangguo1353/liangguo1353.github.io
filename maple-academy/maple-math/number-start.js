'use strict';
;(function(){
const navy='#143451',green='#007c70',violet='#7147bb',orange='#b64e0a',blue='#1963a1';
const digits=n=>n.toLocaleString('en-CA'),fix=(n,p=3)=>Number(n.toFixed(p));
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const txt=(x,y,t,size=18,c=navy)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${c}">${t}</text>`;
const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const line=(x1,y1,x2,y2,c=navy,w=2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const svg=(body,h=240)=>`<svg viewBox="0 0 500 ${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const summary=(m,n='')=>`<div class="mathline">${m}</div>`+(n?`<div class="labNote">${n}</div>`:'');
const pair=s=>[String(s),String(s)];
const tiles=(...values)=>values.map(v=>`<span class="labTile">${v}</span>`).join(' ');
const pick=a=>a[rand(0,a.length-1)];
const op=(x,y)=>x===y?'=':x>y?'&gt;':'&lt;';
const q=(lab,skill,ask,answer,pic,hint,steps,why,more={})=>({lab,skill,ask,answer,pic,hint,steps,why,...more});
const choice=(...arr)=>({choices:arr.map(x=>Array.isArray(x)?x:pair(x))});
const strip=(count,filled,c=green)=>svg(rep(count,i=>rect(15+i*470/count,19,470/count-2,46,i<filled?c:'#dbe8f1',3)),85);
const markers=(lo,hi,points)=>svg(
 line(32,55,468,55)+rep(hi-lo+1,i=>{
  const x=32+i*436/(hi-lo);
  return line(x,49,x,61)+txt(x,85,i+lo,17)+(points.includes(lo+i)?dot(x,55,8,green)+txt(x,34,'?',20,green):'')
 }),100);
function english(n){
 if(n<20)return ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'][n];
 const end=k=>n%k?' '+english(n%k):'';
 if(n<100)return ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'][Math.floor(n/10)]+(n%10?'-'+english(n%10):'');
 if(n<1000)return english(Math.floor(n/100))+' hundred'+end(100);
 if(n<1000000)return english(Math.floor(n/1000))+' thousand'+end(1000);
 return 'one million';
}
function chinese(n){
 if(!n)return '零';
 const group=v=>String(v).split('').map((d,i,a)=>d==='0'?'零':'零一二三四五六七八九'[+d]+['','十','百','千'][a.length-i-1]).join('').replace(/零+/g,'零').replace(/零$/,'');
 let wan=Math.floor(n/10000),last=n%10000;
 return ((wan?group(wan)+'万':'')+(wan&&last&&last<1000?'零':'')+(last?group(last):'')).replace(/^一十/,'十')
}
const places=[['个','Ones'],['十','Tens'],['百','Hundreds'],['千','Thousands'],['万','Ten thousands'],['十万','Hundred thousands'],['百万','Millions']];
const order=items=>items.slice().sort((a,b)=>a[1]-b[1]).map(([v,n],i,a)=>(i?op(a[i-1][1],n):'')+v).join(' ');
const pine=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${rect(-4,-20,8,20,'#90613c',2)}<path d="M-20-11 L-10-32 H-16 L0-67 16-32 H10 L20-11Z" fill="#218571"/><path d="M0-67 L-12-39 -4-43 0-39 5-44 12-40Z" fill="#fff"/></g>`;
const tempX=n=>50+(n+10)*20,tempY=n=>125-n*9.5;
const orderTask=arr=>{
 let values=arr.map(a=>a[0]),correct=arr.slice().sort((a,b)=>a[1]-b[1]).map(a=>a[0]);
 let [u,v,w]=correct;
 let options=[[u,v,w],[v,u,w],[w,v,u],[u,w,v]];
 return {given:values.join(', '),correct:correct.join(' &lt; '),...choice(...options.map(o=>o.join(' &lt; ')))};
};
register(1,{
 story:['渥太华的冬日嘉年华开幕了！小枫在入口数游客，在冰道旁记录气温。你能帮他读懂六位数的人数和零下的温度吗？','Winterlude is here in Ottawa! Maple counts guests at the gate and checks the temperature by the ice. Can you read a six-digit count and a temperature below zero?'],
 labs:[
 {title:['游客计数器','Visitor counter'],code:'B1.1',controls:[['游客总数','Visitors',0,1000000,326408,1],['点亮数位','Highlight a place',places,4]],
 draw(n,k){
 const ds=String(n).padStart(7,'0'),value=+ds[6-k];
 let bars=rep(7,i=>{
  const p=6-i,x=10+i*69,spot=p===k,c=spot?violet:i===0?orange:i<4?green:blue;
  return rect(x,7,64,207,spot?'#ece1ff':i===0?'#fff4de':i<4?'#ddf7ee':'#e7f3ff',11)+
   txt(x+32,34,L(places[p][0],p===6?'1M':p>=3?10**(p-3)+'k':10**p),17,c)+
   line(x+32,48,x+32,157,'#acbbce',4)+
   rep(+ds[i],j=>rect(x+12,145-j*11.7,40,10,c,5))+
   txt(x+32,198,ds[i],30,ds[i]==='0'&&!spot?'#6b7d91':c);
 });
 return svg(bars,220)+summary(`${digits(n)} &nbsp;·&nbsp; ${value} × ${digits(10**k)} = ${digits(value*10**k)}`,L(chinese(n),english(n)));
 },rule:['同一个数字在不同数位（place value）上，每向左一位，表示的值就变成原来的 10 倍。','Each place to the left is worth ten times as much.'],example:['620,305 读作六十二万零三百零五。它由 600,000 + 20,000 + 300 + 5 组成。','620,305 is six hundred twenty thousand three hundred five. Its expanded form is 600,000 + 20,000 + 300 + 5.']},
 {title:['冰道温度计','The rink thermometer'],code:'B1.2',controls:[['气温 °C','Temperature °C',-10,10,-4,1],['数轴方向','Direction',[['横向','Horizontal'],['竖向','Vertical']],0]],
 draw(n,vertical){
 const landscape=rect(5,5,490,242,'#dcf3ff',20)+dot(405,49,26,'#ffcd5f')+`<path d="M5 124L90 52 168 128 260 77 350 131 433 92 495 151V227H5Z" fill="#94cce2"/><path d="M48 88 90 52 123 84 91 76 78 85 75 78Z" fill="#fff"/><path d="M5 140 Q120 110 240 144 T495 128 V227 Q495 247 475 247 H25 Q5 247 5 227Z" fill="#fff"/>`+pine(361,142,1.1)+pine(445,146,.85)+pine(56,144,.69);
 const sx=tempX(n),sy=tempY(n),c=n<0?blue:n>0?orange:green;
 let body=vertical?rect(148,8,118,236,'#fff',16)+line(185,tempY(-10),185,tempY(10),'#92b4ca',12)+line(185,tempY(-10),185,sy,c,10)+
  rep(21,i=>line(199,tempY(i-10),205+(i%2?0:7),tempY(i-10),'#5988a0')+(i%2?'':txt(235,tempY(i-10)+6,i-10,17)))+
  dot(185,sy,9,c)+rect(277,sy-18,95,36,'#fff',13)+txt(324,sy+7,n+' °C',22,c):
  line(50,176,450,176)+rep(21,i=>line(tempX(i-10),168,tempX(i-10),184)+(i%2?'':txt(tempX(i-10),211,i-10,17)))+
  line(sx,106,sx,176,c,3)+dot(sx,176,9,c)+rect(sx-43,72,86,36,'#fff',15)+txt(sx,98,n+' °C',23,c);
 return svg(landscape+body,252)+summary(`${n} ${op(n,0)} 0`,n===0?L('0 是整数，既不是正数也不是负数。','Zero is an integer. It is neither positive nor negative.'):L(`从 0 向${vertical?(n>0?'上':'下'):(n>0?'右':'左')}移动 ${Math.abs(n)} 格。`,`From zero, move ${Math.abs(n)} units ${vertical?(n>0?'up':'down'):(n>0?'right':'left')}.`));
 },rule:['在数轴（number line）上，整数（integer）从左往右或从下往上越来越大。','Integers increase as you move right on a horizontal number line or up on a vertical one.'],example:['−6 在 −2 的左边，所以 −6 &lt; −2。','−6 is to the left of −2, so −6 &lt; −2.']},
 {title:['同一把尺，三种数','Three numbers, one scale'],code:'B1.3',controls:[['整数','Integer',-1,2,1,1],['小数','Decimal',0,2,.6,.1],['分子（分母 4）','Numerator (over 4)',1,7,3,1]],
 draw(a,b,n){
 b=fix(b);
 const values=[[a,a],[b.toFixed(1),b],[`${n}/4`,n/4]];
 let rows=values.map(([v,x],i)=>{
  let y=48+i*68,c=[green,orange,violet][i],px=49+(x+1)*134;
  return line(49,y,451,y,'#a8c3d0',3)+rep(13,j=>line(49+j*33.5,y-5,49+j*33.5,y+5,j%4?'#a8c3d0':navy))+
   rect(px-29,y-36,58,25,['#d4f7ee','#ffebce','#f1e6ff'][i],10)+txt(px,y-17,v,18,c)+dot(px,y,8,c);
 }).join('');
 return svg(rows+rep(4,i=>txt(49+i*134,220,i-1)),230)+summary(order(values),`${n}/4 = ${n/4}`);
 },rule:['比较整数、小数和分数（fractions）时，把它们标在同一刻度上，越靠右的数越大。','Compare integers, decimals and fractions on one scale. Farther right means greater.'],example:['3/4 = 0.75，所以 −1 &lt; 0.6 &lt; 3/4。','Since 3/4 = 0.75, we have −1 &lt; 0.6 &lt; 3/4.']}
 ],
 questions:[
 ()=>{const n=rand(100,999)*1000+rand(1,99),a=Math.floor(n/1000);
 return q(0,['读写大数','Writing large numbers'],[`用数字写出「${chinese(n)}」，不用逗号。`,`Write ${english(n)} in digits, without commas.`],n,tiles(`${a} × 1,000`,'+',n%100),['从右边起，每三位分成一组。','Group the digits in threes from the right.'],[`先写 ${a} 个千。<br>右边的三位写 ${n%100}，空位补 0。`,`Start with ${a} thousands.<br>In the last three places write ${n%100}, adding a leading zero or zeros.`],[`${chinese(n)} 写作 ${digits(n)}。`,`${english(n)} is ${digits(n)}.`])},
 ()=>{const k=rand(2,5),d=rand(2,9),n=rand(1,9)*100000+rand(0,99999),v=n+(d-Math.floor(n/10**k)%10)*10**k;
 return q(0,['数位的值','Place value'],[`人数是 ${digits(v)}。${places[k][0]}位上的数字表示多少？`,`The count is ${digits(v)}. What is the value of the digit in the ${places[k][1].toLowerCase()} place?`],d*10**k,tiles(...String(v).split('').map((x,i)=>i===5-k?`<strong style="color:#7147bb">[${x}]</strong>`:x)),['找一找方括号里的数字。','Find the digit in brackets.'],[`这一位的数字是 ${d}。<br>把它乘以 ${digits(10**k)}。`,`The digit is ${d}.<br>Multiply it by ${digits(10**k)}.`],pair(`${d} × ${digits(10**k)} = ${digits(d*10**k)}`))},
 ()=>{const k=rand(2,8),vert=rand(0,1),direction=vert?['下','down']:['左','left'];
 return q(1,['负数的位置','Locating negative numbers'],[`从 0 向${direction[0]}走 ${k} 个单位，会到哪个数？`,`Move ${k} units ${direction[1]} from zero. Which number do you reach?`],0,markers(-8,2,[]),['零左边和零下方都是负数。','Left of zero and below zero are both negative.'],[`先找到 0，再向${direction[0]}数 ${k} 格。<br>看符号，再核对距离。`,`Find 0 and count ${k} marks ${direction[1]}.<br>Check the sign and distance.`],[`在负数一侧，离 0 有 ${k} 格，所以是 −${k}。`,`The point is ${k} units from 0 on the negative side, so it is −${k}.`],choice(-k,k,1-k))},
 ()=>{const a=rand(5,8),b=rand(1,4),d=rand(1,7),t=orderTask([[d,d],[-a,-a],[-b,-b]]);
 return q(1,['整数排序','Ordering integers'],[`气温为 ${t.given} °C。哪一组从低到高？`,`Temperatures are ${t.given} °C. Which order is coldest to warmest?`],0,markers(-8,7,[-a,-b,d]),['越冷的温度越靠左。','Colder temperatures lie farther left.'],['先放两个负数，离 0 远的排在前。<br>再找比 0 大的温度。','Start with the two negatives. The one farther from zero comes first.<br>Then find the positive temperature.'],pair(t.correct),{choices:t.choices})},
 ()=>{const n=pick([1,3,5,7]),a=rand(0,2),d=pick([.2,.4,.8,1.1,1.4,1.9]),t=orderTask([[d,d],[a,a],[`${n}/4`,n/4]]);
 return q(2,['混合排序','Mixed number order'],[`把 ${t.given} 从小到大排列。`,`Order ${t.given} from least to greatest.`],0,tiles(`${n}/4`, '=',`${n} ÷ 4`),['先把分数写成小数。','Write the fraction as a decimal.'],[`算 ${n} ÷ 4。<br>比较个位，再比较十分位和百分位。`,`Divide ${n} by 4.<br>Compare ones, then tenths and hundredths.`],pair(`${n}/4 = ${n/4} &nbsp; · &nbsp; ${t.correct}`),{choices:t.choices})}
 ]
});
const places2=[['个位','Ones'],['十分位','Tenths'],['百分位','Hundredths'],['千分位','Thousandths']];
const columns=(s,highlight=3,y=20)=>[s[0],...s.slice(2,5)].map((d,i)=>{
 const x=28+114*i;
 return rect(x,y,99,55,i===highlight?'#ffe5bb':'#dcf6ee',12)+txt(x+50,y+37,d,28,i===highlight?orange:green)+(i===0?dot(x+106,y+42,5,navy):'')
}).join('');
const recurring=[[1,3,'0.333…'],[2,3,'0.666…'],[1,6,'0.166…'],[5,6,'0.833…'],[7,9,'0.777…'],[2,9,'0.222…']];
const rounding=(num,den,p)=>Math.floor((2*num*10**p+den)/(2*den))/10**p;
const gcd=(a,b)=>b===0?a:gcd(b,a%b);
register(2,{
 story:['枫糖小屋里，每瓶糖浆都要贴容量标签。0.705 L 和 0.75 L 哪瓶更多？三个人平分一升，又要怎么写呢？','At a sugar shack, Maple labels syrup bottles. Which holds more, 0.705 L or 0.75 L? How would you label a litre shared equally among three friends?'],
 labs:[
 {title:['看清千分位','Compare thousandths'],code:'B1.4',controls:[['蓝瓶 mL','Blue bottle mL',1,1000,705,1],['橙瓶 mL','Orange bottle mL',1,1000,750,1]],
 draw(a,b){
 const values=[a,b].map(v=>(v/1000).toFixed(3)),k=[0,1,2,3].find(i=>values[0].replace('.','')[i]!==values[1].replace('.','')[i])??-1;
 const rows=values.map((s,i)=>columns(s,k,46+72*i)).join('');
 return svg(rep(4,i=>txt(78+114*i,31,label(places2[i]),17))+rows,185)+summary(`${values[0]} L ${op(a,b)} ${values[1]} L`,k<0?L('两瓶一样多。','The amounts match.'):L(`先看不同的第一位，是${places2[k][0]}。`,`The first difference is in the ${places2[k][1].toLowerCase()} place.`))
 },rule:['把小数点对齐，末尾补零到千分位（thousandths），从左边第一处不同的数字比较。','Line up the decimal points, add zeros to thousandths and compare the first different digits.'],example:['0.705 是七百零五个千分之一。0.75 = 0.750，所以 0.705 &lt; 0.75。','0.705 is seven hundred five thousandths. Since 0.75 = 0.750, we get 0.705 &lt; 0.75.']},
 {title:['哪边更近？','Which is closer?'],code:'B1.5',controls:[['容量 L','Amount in L',[...recurring.map(v=>pair(v[2])),...['0.425','0.995','0.501','1.235'].map(pair)],2],['四舍五入到','Round to',places2.slice(0,3),2]],
 draw(i,p){
 const [n,d,s]=recurring[i]||[[425,995,501,1235][i-6],1000,['0.425','0.995','0.501','1.235'][i-6]],t=10**p,z=n*t/d;
 const lo=Math.floor(z),x=60+(z-lo)*380;
 return svg(txt(250,32,s,26)+line(60,114,440,114)+rep(11,j=>line(60+j*38,106,60+j*38,122,j===5?orange:navy))+dot(x,114,9,violet)+
   txt(x,87,'▼',20,violet)+txt(60,153,(lo/t).toFixed(p),22)+txt(440,153,((lo+1)/t).toFixed(p),22)+txt(250,153,L('中点','Halfway'),18,orange),176)+
 summary(`${s} ≈ ${rounding(n,d,p).toFixed(p)}`,L(`看下一位的 ${s[p+2]}，决定是否进一。`,`Check the next digit, ${s[p+2]}, to decide whether to round up.`))
 },rule:['四舍五入（rounding）时看保留位右边一位，5 到 9 就进一，循环小数也一样。','To round, look one place to the right. Round up for 5 to 9, even in a repeating decimal.'],example:['0.166… 是循环小数（repeating decimal）。保留百分位，下一位是 6，所以约为 0.17。','0.166… repeats. To the nearest hundredth the next digit is 6, so round to 0.17.']},
 {title:['分瓶装糖浆','Fractions of a litre'],code:'B1.6',controls:[['每升分几份','Parts per litre',[2,4,5,8,10].map(pair),1],['取几份','Parts taken',1,10,3,1]],
 draw(i,n){
 const d=[2,4,5,8,10][i],rows=Math.ceil(n/d),g=gcd(n,d);
 return svg(rep(rows,j=>rep(d,k=>rect(33+434*k/d,10+j*41,434/d-3,35,j*d+k<n?'#e89734':'#e6edf2',5))),rows*41+12)+
 summary(`${n}/${d} L = ${n/d} L`,L(`每行 1 L。用 ${n} ÷ ${d} 求小数，反过来可写成 ${n/g}/${d/g} L。`,`Each row is 1 L. Divide ${n} by ${d}. In reverse, ${n/d} L is ${n/g}/${d/g} L.`))
 },rule:['分子除以分母得到小数（decimal），有限小数也能按数位写成分数再约分。','Divide the numerator by the denominator to get a decimal. Write a terminating decimal as a place-value fraction, then simplify.'],example:['0.375 = 375/1000 = 3/8，验算 3 ÷ 8 = 0.375。','0.375 = 375/1000 = 3/8. Check with 3 ÷ 8 = 0.375.']}
 ],
 questions:[
 ()=>{let n=rand(101,999);return q(0,['千分位','Thousandths'],[`把 ${n} 个千分之一写成小数。`,`Write ${n} thousandths as a decimal.`],n/1000,tiles(n,'÷',1000),['分母有几个零？','Count the zeros in the denominator.'],['先把数写成分数，分母为 1000。<br>小数点后留三位。','Use a denominator of 1000.<br>Reserve three places after the decimal point.'],pair(`${n}/1000 = ${(n/1000).toFixed(3)}`))},
 ()=>{let a=rand(2,8),b=rand(1,8),s=[`0.${a}${b}1`,`0.${a}${b}`,`0.${a}0${b}`],t=orderTask(s.map(x=>[x,+x]));
 return q(0,['小数比较','Comparing decimals'],[`从小到大排列 ${t.given}。`,`Order ${t.given} from least to greatest.`],0,tiles(...s.map(x=>(+x).toFixed(3))),['把每个数补到三位小数。','Pad each number to three decimal places.'],['个位和十分位都相同，先比较百分位。<br>再用千分位分出大小。','The ones and tenths match. Compare hundredths.<br>Use thousandths to break a tie.'],pair(t.correct),{choices:t.choices})},
 ()=>{let d=pick([4,5,8,10]),n=rand(1,d-1);return q(2,['分数变小数','Fraction to decimal'],[`瓶里有 ${n}/${d} L 糖浆。写成小数是多少升？`,`A bottle holds ${n}/${d} L. Write the amount in litres as a decimal.`],n/d,strip(d,n),['整条表示一升。','The whole bar is one litre.'],[`先用 1 ÷ ${d} 求一格。<br>再乘以 ${n}。`,`Divide 1 by ${d} for one part.<br>Multiply by ${n}.`],pair(`${n} ÷ ${d} = ${n/d}`),{unit:pair('L')})},
 ()=>{const a=rand(1,8),b=rand(0,9),n=100*a+10*b+5,s=(n/1000).toFixed(3);
 return q(1,['四舍五入','Rounding'],[`把 ${s} 四舍五入到百分位。`,`Round ${s} to the nearest hundredth.`],rounding(n,1000,2),svg(columns(s),92),['看橙色标出的千分位。','Check the orange thousandths digit.'],['先找小数点后第二位。<br>右边是 5，第二位要加 1，满十进位。','Locate the second digit after the decimal point.<br>The next is 5. Add one hundredth, carrying if needed.'],pair(`${s} ≈ ${rounding(n,1000,2).toFixed(2)}`))},
 ()=>{const [n,d,s]=pick(recurring),p=rand(1,2);
 return q(1,['循环小数','Repeating decimals'],[`把 ${s} 四舍五入到${places2[p][0]}。`,`Round ${s} to the nearest ${p===1?'tenth':'hundredth'}.`],rounding(n,d,p),svg(columns(s,p+1),92),['省略号表示最后一位还在不断重复。','The dots mean the last digit keeps repeating.'],[`看右边相邻的数字 ${s[p+2]}。<br>小于 5 就舍去，至少是 5 就进一。`,`Check the next digit, ${s[p+2]}.<br>Keep the place for 0 to 4 or increase it for 5 to 9.`],pair(`${s} ≈ ${rounding(n,d,p).toFixed(p)}`))}
 ]
});
const divisors=[2,3,4,5,6,8,9,10];
const tests=[
 ['个位是偶数','Even last digit'],['各位数字之和是 3 的倍数','Digit sum is a multiple of 3'],
 ['末两位组成的数是 4 的倍数','Last two digits make a multiple of 4'],['个位是 0 或 5','Ends in 0 or 5'],
 ['同时能被 2 和 3 整除','Divisible by both 2 and 3'],['末三位组成的数是 8 的倍数','Last three digits make a multiple of 8'],
 ['各位数字之和是 9 的倍数','Digit sum is a multiple of 9'],['个位是 0','Ends in 0']
];
const primeSets=[[2,2,3],[2,3,3],[2,3,5],[2,5,5],[3,3,5],[3,5,7],[2,3,7],[2,2,7]];
const factorTree=([a,b,c],hidden=false)=>svg(line(250,37,130,110)+line(250,37,330,110)+line(330,110,270,188)+line(330,110,400,188)+[[250,37,a*b*c],[130,110,a],[330,110,b*c],[270,188,b],[400,188,hidden?'?':c]].map(([x,y,t],i)=>dot(x,y,31,i===0||i===2?'#e9dfff':'#cef6e8')+txt(x,y+7,t,23)).join(''),225);
const sumDigits=n=>String(n).split('').reduce((s,v)=>s+Number(v),0);
register(3,{
 story:['多伦多的小冰球队要给队员发训练冰球。小枫能把黑色和蓝色冰球平均装袋，一颗不剩吗？','A Toronto hockey team needs practice pucks. Can Maple pack all the black and blue pucks into equal bags with none left over?'],
 labs:[
 {title:['两种算法装冰球','Two ways to pack'],code:'B2.1',controls:[['袋数','Bags',2,6,4,1],['每袋黑球','Black per bag',1,6,3,1],['每袋蓝球','Blue per bag',1,6,2,1]],
 draw(n,a,b){return svg(rep(n,i=>rect(26,12+38*i,448,34,'#ddf1f5',10)+rep(a+b,j=>dot(250+(j-(a+b-1)/2)*36,29+i*38,14,j<a?navy:blue)+line(244+(j-(a+b-1)/2)*36,24+i*38,251+(j-(a+b-1)/2)*36,24+i*38,'#bce3ee',3))),n*38+20)+summary(`${n} × (${a} + ${b}) = ${n} × ${a} + ${n} × ${b} = ${n*(a+b)}`,L('先按袋数，或先按颜色数，结果一样。','Count by bag or by colour. The total stays the same.'))},
 rule:['分配律（distributive property）让你把括号里的两部分分别相乘，再加起来。','The distributive property lets you multiply each part separately and then add the products.'],example:['5 × (8 + 2) = 40 + 10 = 50。交换顺序或改变乘法分组，乘积也不变。','5 × (8 + 2) = 40 + 10 = 50. Switching or regrouping factors also keeps the product the same.']},
 {title:['整除侦探','Divisibility detective'],code:'B2.2',controls:[['冰球总数','Pucks',1000,1299,1128,1],['袋数','Bags',divisors.map(pair),5]],
 draw(n,i){
 const d=divisors[i],r=n%d;
 return svg(txt(250,37,n,31)+txt(250,75,[3,6,9].includes(d)?`${String(n).split('').join(' + ')} = ${sumDigits(n)}`:String(n).slice(d===4?-2:d===8?-3:-1),24,violet)+rep(d,j=>rect(24+j*452/d,98,452/d-4,50,'#ddf4ec',6)+txt(22+(j+.5)*452/d,129,Math.floor(n/d),17,green))+rep(r,j=>dot(250+(j-(r-1)/2)*28,181,10,orange)),204)+summary(`${n} = ${d} × ${Math.floor(n/d)} + ${r}`,`${label(tests[i])} · ${r?L('还有剩余','Remainder'):L('刚好分完','Exact fit')}`)
 },rule:['整除（divisibility）表示余数为 0，可以看末尾数字或各位数字之和来判断。','Divisibility means there is no remainder. Check the ending digits or the digit sum.'],example:['1,128 的末三位是 128，128 ÷ 8 = 16，所以 1,128 能被 8 整除。','1,128 ends in 128. Since 128 ÷ 8 = 16, 1,128 is divisible by 8.']},
 {title:['因数树','Factor trees'],code:'B2.6',controls:[['冰球总数','Pucks',primeSets.map(([a,b,c])=>pair(a*b*c)),2]],
 draw(i){let [a,b,c]=primeSets[i];return factorTree([a,b,c])+summary(`${a*b*c} = ${a} × ${b} × ${c}`,L('绿色叶子都是质数。','The green leaves are all prime numbers.'))},
 rule:['把合数不断拆成因数，直到每个叶子都是质因数（prime factor）。','Split a composite number into factors until every leaf is prime.'],example:['30 = 2 × 15，15 = 3 × 5，所以 30 = 2 × 3 × 5。','30 = 2 × 15 and 15 = 3 × 5, so 30 = 2 × 3 × 5.']}
 ],
 questions:[
 ()=>{let a=rand(2,8),b=rand(2,7);
 return q(0,['分配律','Distributive property'],pair(`${a} × (10 + ${b}) = ${a} × 10 + ? × ${b}`),a,tiles(`${a} × 10`,'+',`□ × ${b}`),['括号外的因数要用两次。','Use the outside factor twice.'],['先看 10 乘了几。<br>另一项也要乘相同的数。','See what multiplies 10.<br>Use that same factor for the second term.'],pair(`${a} × (10 + ${b}) = ${a*10} + ${a*b} = ${a*(10+b)}`))},
 ()=>{const i=pick([0,2,3,5,7]),d=divisors[i],n=rand(100,199)*d;
 return q(1,['末位整除法','Ending-digit tests'],[`哪个数能被 ${d} 整除？`,`Which number is divisible by ${d}?`],0,tiles(...[n-1,n,n+1+d].map(v=>String(v).slice(d===4?-2:d===8?-3:-1))),['只看每个数末尾的关键数字。','Check only the key ending digits.'],[`${tests[i][0]}。<br>选一个没有余数的数。`,`${tests[i][1]}.<br>Look for zero remainder.`],pair(`${n} ÷ ${d} = ${n/d}`),choice(n,n-1,n+1+d))},
 ()=>{const d=pick([3,6,9]),n=d*rand(100,188),i=divisors.indexOf(d);
 return q(1,['数字和与整除','Digit sums'],[`哪个数可以平均分成 ${d} 组？`,`Which number splits evenly into ${d} groups?`],0,tiles(...[n+1,n,n-1].map(v=>String(v).split('').join('+'))),['看看各位数字的和。','Look at the sums of the digits.'],[`${tests[i][0]}。<br>逐个检查选项。`,`${tests[i][1]}.<br>Check each option.`],pair(`${n} ÷ ${d} = ${n/d}`),choice(n,n+1,n-1))},
 ()=>{let [a,b,c]=pick(primeSets),n=a*b*c;
 return q(2,['质因数分解','Prime factorization'],[`把 ${n} 分解成质因数。${n} = ${a} × ${b} × □，缺哪个数？`,`Find the missing prime factor. ${n} = ${a} × ${b} × □.`],c,factorTree([a,b,c],true),['从树顶往下看。','Follow the branches from the top.'],[`先用 ${n} ÷ ${a}。<br>再将商除以 ${b}。`,`Divide ${n} by ${a}.<br>Divide that result by ${b}.`],pair(`${n} = ${a} × ${b} × ${c}`))},
 ()=>{let n=rand(4,9),a=rand(4,8),b=rand(2,5),c=rand(6,13);
 return q(0,['多步应用题','Multi-step problems'],[`每袋 ${a} 颗黑冰球、${b} 颗蓝冰球，装了 ${n} 袋。拿走 ${c} 颗后还剩几颗？`,`Each bag has ${a} black and ${b} blue pucks. There are ${n} bags. How many remain after using ${c} pucks?`],n*(a+b)-c,tiles(`${n} × (${a} + ${b})`,`− ${c}`),['先找每袋的总数。','Start with the total in one bag.'],[`每袋 ${a+b} 颗，先乘袋数。<br>用总数减去 ${c}。`,`Multiply ${a+b} by the bag count.<br>Subtract ${c} from the total.`],pair(`${n} × ${a+b} − ${c} = ${n*(a+b)-c}`))}
 ]
});
const percentGrid=p=>svg(rep(100,i=>rect(157+19*(i%10),9+19*Math.floor(i/10),17,17,i<p?(p===15&&i>=10?'#df8b34':green):'#ddeaf3',3)),206);
const pct=(n,p)=>n*p/100;
function percentLab(list,title,rule,example){
 return {title,code:'B2.3',controls:[['总数','Total',20,400,180,20],['百分数','Percent',list.map(p=>pair(p+'%')),1]],
 draw(n,i){
 const p=list[i],eq={1:`${n} ÷ 100`,5:`${n} ÷ 10 ÷ 2`,10:`${n} ÷ 10`,15:`${n/10} + ${n/20}`,25:`${n} ÷ 4`,50:`${n} ÷ 2`}[p];
 return percentGrid(p)+summary(`${n} × ${p}% = ${eq} = ${pct(n,p)}`,L(`每格代表 ${n/100}。${p===15?'绿色是 10%，橙色是 5%。':''}`,`Each square represents ${n/100}. ${p===15?'Green is 10% and orange is 5%.':''}`))
 },rule,example}
}
const basicPercent=(p)=>{
 const n=rand(3,24)*10,way={1:`${n} ÷ 100`,5:`${n} ÷ 10 ÷ 2`,10:`${n} ÷ 10`,25:`${n} ÷ 4`,50:`${n} ÷ 2`}[p];
 return q([1,5,10].includes(p)?0:1,['百分数心算','Mental percentages'],[`${n} 的 ${p}% 是多少？`,`What is ${p}% of ${n}?`],pct(n,p),percentGrid(p),['整张方格代表总数。','All 100 squares represent the total.'],[`先想 ${p}% 是总数的几分之一。<br>试一试 ${way}。`,`What fraction of the whole is ${p}%?<br>Try ${way}.`],pair(`${way} = ${pct(n,p)}`))
};
register(4,{
 story:['金斯顿的学校义卖会上，小枫想把一部分收入捐给食物银行。不用计算器，怎样快速算出 15%？','At a school fundraiser in Kingston, Maple wants to donate part of the proceeds to a food bank. Can you find 15% without a calculator?'],
 labs:[
 percentLab([1,5,10],['百格板上的 1%、5%、10%','Find 1%, 5% and 10%'],['百分数（percent）表示每一百份中的份数，找 1% 除以 100，找 10% 除以 10，找 5% 就把 10% 平分。','Percent means per hundred. Divide by 100 for 1%, by 10 for 10%, and halve 10% for 5%.'],['80 的 1% 是 0.8，10% 是 8，5% 是 4。','For 80, 1% is 0.8, 10% is 8 and 5% is 4.']),
 percentLab([15,25,50],['巧算 15%、25%、50%','Find 15%, 25% and 50%'],['心算（mental math）时，15% 是 10% 加 5%，25% 是四分之一，50% 是一半。','For mental math, use 10% plus 5% for 15%, one quarter for 25% and one half for 50%.'],['200 的 15% 是 20 + 10 = 30，25% 是 50，50% 是 100。','For 200, 15% is 20 + 10 = 30, 25% is 50 and 50% is 100.'])
 ],
 questions:[
 ()=>basicPercent(pick([10,50])),()=>basicPercent(1),()=>basicPercent(5),()=>basicPercent(25),
 ()=>{let n=rand(4,23)*10;
 return q(1,['拆分 15%','Breaking down 15%'],[`义卖收入 ${n} 加元，捐出 15%。要捐多少加元？`,`The sale raised $${n}. How many dollars will a 15% donation be?`],pct(n,15),percentGrid(15),['试着把绿色和橙色两部分加起来。','Try adding the green part and the orange part.'],[`10% 是 ${n/10}，把它平分得到 5%。<br>把两部分相加。`,`10% is ${n/10}. Halve it to get 5%.<br>Add these two amounts.`],pair(`$${n/10} + $${n/20} = $${pct(n,15)}`),{unit:['加元','CAD']})}
 ]
});
})();
