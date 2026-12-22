;(() => {
'use strict'
const sea='#008679',ink='#143451',grape='#7147bb',gold='#c06017',light='#d9edef'
const same=v=>[String(v),String(v)],pick=a=>a[rand(0,a.length-1)]
const rows=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const box=(x,y,w,h,c=light,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const stroke=(x,y,a,b,c=ink,t=2)=>`<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c}" stroke-width="${t}"/>`
const txt=(x,y,label,c=ink,size=21,anchor='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="${anchor}" font-weight="700">${label}</text>`
const dot=(x,y,c,r=6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const svg=(h,str)=>`<svg viewBox="0 0 500 ${h}">${str}</svg>`
const formula=v=>`<div class="mathline">${v}</div>`, note=v=>`<div class="labNote">${v}</div>`
const hint=(a,b,c)=>svg(90,[a,b,c].map((v,i)=>box(10+i*165,16,150,56,['#dcf4f0','#f0e9ff','#ffedda'][i],12)+txt(85+165*i,51,v,[sea,grape,gold][i],String(v).length>9?17:21)).join(''))
const table=(a,b,c,d)=>svg(128,box(29,6,442,112,light,10)+stroke(250,6,250,118,'white',4)+stroke(29,62,471,62,'white',4)+txt(140,41,a,sea)+txt(360,41,b,grape)+txt(140,99,c,sea)+txt(360,99,d,grape))
const Q=(lab,skill,ask,answer,pic,hint,steps,why,extra={})=>({lab,skill,ask,answer,pic,hint,steps,why,...extra})
const menu=(z,e,options,i=0)=>[z,e,options.map(same),i]
const sign=x=>String(x).replace('-','−')
const group=n=>n<0?`(${sign(n)})`:String(n)
const sup=n=>Array.from(String(n),c=>c==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('')
const sci=(c,n)=>`${c} × 10${sup(n)}`
const decimal=(n,d=9)=>n.toFixed(d).replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'')
const abs=Math.abs
const gcd=(a,b)=>b?gcd(b,a%b):abs(a)
const frac=(a,b)=>{const k=gcd(a,b);return b===k?sign(a/b):`${sign(a/k)}/${b/k}`}
const cash=c=>`$${(c/100).toFixed(2)}`
const S=(a,b,c,d)=>[`① ${a}<br>② ${b}`,`① ${c}<br>② ${d}`]
const tickBar=(x,y,w,h,n,c='white',weight=2)=>rows(n-1,i=>stroke(x+(i+1)*w/n,y,x+(i+1)*w/n,y+h,c,weight))
function digitMove(n,p){
 const r=(str,y,col)=>{
  const pos=str.includes('.')?str.indexOf('.'):str.length
  return Array.from(str,(v,i)=>txt(240+(i-pos)*28,y,v,v==='.'?ink:col,25)).join('')+
    (pos===str.length?txt(240,y,'.','#86a5ad',25):'')
 }
 return svg(178,box(229,7,22,157,'#e4f6f3',10)+r(decimal(n),42,sea)+r(decimal(n*10**p),145,grape)+
  stroke(240,85,240-p*28,85,gold,4)+dot(240-p*28,85,gold,6)+txt(420,93,`${p<0?'÷':'×'} 10${sup(abs(p))}`,gold,23))
}
registerGrade(8,1,0,'B1.1, B2.3',['科学记数与十的幂','Scientific notation'],{
 story:['小枫在多伦多科学展给照片做标签。怎样用很少的数字，写出路程的长度和花粉的直径？','Maple is making labels for a Toronto science fair. Can a short expression describe a long journey and a tiny grain of pollen?'],
 labs:[
  {title:['长途旅行与花粉','A long trip and tiny pollen'],code:'B1.1',
   controls:[['系数','Coefficient',1,9.9,3.6,.1],['指数','Exponent',-8,8,-5,1],['比较对象的指数','Other exponent',-8,8,-4,1]],
   draw(c,e,k){
    c=+c.toFixed(1)
    const x=a=>250+24*a,val=c*10**e,v2=5*10**k
    const op=val===v2?'=':val>v2?'&gt;':'&lt;'
    return svg(208,txt(250,26,`${sci(c,e)} m = ${decimal(val)} m`,sea,20)+
     stroke(48,103,452,103)+rows(17,i=>stroke(x(i-8),95,x(i-8),111)+(i%2===0?txt(x(i-8),134,sign(i-8),ink,17):''))+
     stroke(x(e),59,x(e),103,sea,4)+dot(x(e),59,sea)+stroke(x(k),103,x(k),158,grape,4)+dot(x(k),158,grape)+
     txt(250,194,`${sci(5,k)} m = ${decimal(v2)} m`,grape,20))+
     formula(`${sci(c,e)} ${op} ${sci(5,k)}`)+note(L('刻度显示指数，每往右一格，10 的幂就变成 10 倍。','The ticks show exponents. Each step right multiplies the power of ten by 10.'))
   },
   rule:['正数的科学记数法（scientific notation）写成 a × 10ⁿ，1 ≤ a &lt; 10，先比指数，再比系数。','For positive numbers in scientific notation a × 10ⁿ, where 1 ≤ a &lt; 10, compare exponents first, then coefficients.'],
   example:['花粉直径 0.000036 m 写成 3.6 × 10⁻⁵ m，路程 3,600,000 m 写成 3.6 × 10⁶ m。','A pollen grain measuring 0.000036 m is 3.6 × 10⁻⁵ m across. A journey of 3,600,000 m covers 3.6 × 10⁶ m.']},
  {title:['数字的位值怎么变？','Shift place values'],code:'B2.3',
   controls:[menu('起始数','Start',[42,3.5,2.08,0.375,1.004],3),menu('运算','Operation',['×','÷']),['指数','Exponent',1,4,2,1]],
   draw(i,op,n){
    const v=[42,3.5,2.08,.375,1.004][i],p=op?-n:n
    return digitMove(v,p)+formula(`${v} ${op?'÷':'×'} ${10**n} = ${decimal(v*10**p)}`)+note(L(`小数点固定，数字向${op?'右':'左'}移 ${n} 位。`,`Keep the decimal point fixed. Move the digits ${n} place${n===1?'':'s'} ${op?'right':'left'}.`))
   },
   rule:['乘 10 的幂（power of ten）时，每乘一次 10，数字向高一位移动，除法反过来。','Each multiplication by 10 moves every digit one place left. Dividing by 10 reverses that move.'],
   example:['0.375 × 100 = 37.5，原来十分位上的 3 变成十位上的 3。','0.375 × 100 = 37.5. The 3 moves from tenths to tens.']}
 ],
 questions:[
  ()=>{const a=rand(11,89),e=rand(1,4);return Q(1,['心算乘十的幂','Multiply by powers of ten'],[`心算 ${a} × 10${sup(e)}。`,`Calculate ${a} × 10${sup(e)} mentally.`],a*10**e,hint(a,`× 10${sup(e)}`,'?'),['看指数，判断要乘几次 10。','The exponent counts the factors of 10.'],S(`把幂写成 ${10**e}。`,`让数字向左移 ${e} 位，空位补零。`,`Write the power as ${10**e}.`,`Move the digits ${e} places left and fill empty places with zeros.`),same(`${a} × ${10**e} = ${a*10**e}`))},
  ()=>{const n=rand(101,986)/1000,e=rand(1,3),v=decimal(n/10**e);return Q(1,['小数除以十的幂','Divide by powers of ten'],[`把 ${n} 除以 ${10**e}，写出小数。`,`Write ${n} ÷ ${10**e} as a decimal.`],+v,hint(n,`÷ 10${sup(e)}`,'0. …'),['除法使非零数位向右移动。','Division moves non-zero digits toward the right.'],S(`连续除以 10 共 ${e} 次。`,'在小数点和移动后的数字之间补零。',`Divide by 10 a total of ${e} times.`,'Use zeros in empty decimal places.'),same(`${n} ÷ ${10**e} = ${v}`))},
  ()=>{const n=rand(12,89)/10,e=rand(5,8),v=decimal(n*10**e,0);return Q(0,['找科学记数法的指数','Find an exponent'],[`${v} = ${n} × 10ⁿ。n 是多少？`,`${v} = ${n} × 10ⁿ. Find n.`],e,hint(n,'× 10ⁿ',v),['把小数点想象在大数最后一位的右边。','Imagine a decimal point after the last digit of the large number.'],S(`从 ${n} 开始，把小数点往右移。`,'数一数要移动几位才得到大数。',`Start at ${n} and move the decimal point right.`,'Count the moves needed to get the larger number.'),same(`${v} = ${sci(n,e)}`))},
  ()=>{const c=rand(21,89)/10,e=rand(4,7),v=decimal(c*10**(-e));return Q(0,['用负指数表示微小量','Use negative exponents'],[`花粉直径是 ${sci(c,-e)} m。用普通小数表示，是多少米？`,`A pollen grain is ${sci(c,-e)} m across. How many metres is that in decimal form?`],+v,hint(c,`÷ 10${sup(e)}`,'? m'),['负指数表示除以十的正整数次幂。','A negative exponent means division by a positive power of ten.'],S(`把式子写成 ${c} ÷ ${10**e}。`,'小数点往左移，不够的位用零补齐。',`Write ${c} ÷ ${10**e}.`,'Move the decimal point left, using zeros as needed.'),same(`${sci(c,-e)} = ${v}`),{unit:same('m')})},
  ()=>{const a=rand(2,4),e=pick([-6,-5,5,6]),b=pick([a,a*2,5]),A=sci(a,e),B=sci(b,e-1),[u,v]=rand(0,1)?[A,B]:[B,A];return Q(0,['比较不同数量级','Compare powers of ten'],[`两段长度是 ${u} m 和 ${v} m。较长的是较短的多少倍？`,`Two lengths measure ${u} m and ${v} m. How many times as long is the longer one?`],a*10/b,table(u,v,`? × 10${sup(e-1)}`,`? × 10${sup(e-1)}`),['让两边用同一个 10 的幂。','Rewrite both with the same power of ten.'],S(`把 ${A} 改写成 ${sci(a*10,e-1)}。`,'大系数除以小系数。',`Rewrite ${A} as ${sci(a*10,e-1)}.`,'Divide the larger coefficient by the smaller one.'),same(`(${A}) ÷ (${B}) = ${a*10} ÷ ${b} = ${a*10/b}`))}
 ]
})
const squares=n=>`${n}² = ${n*n}`
const squarePic=(n,h=144)=>svg(h,box(124,14,h-28,h-28,'#cef2ec')+txt(124+h/2-14,h/2+7,`${n} m²`,sea)+txt(313,h/2+6,'? m',grape))
const root=n=>Math.sqrt(n)
const near=n=>+root(n).toFixed(3)
const irrational=()=>{const n=rand(2,9);return n*n+rand(1,2*n)}
registerGrade(8,2,0,'B1.2, B1.3, B2.2',['实数与平方根','Real numbers and roots'],{
 story:['渥太华社区花园要铺一块正方形草坪。知道面积，能求出围栏的一边要多长吗？边长一定是有理数吗？','A community garden in Ottawa needs a square lawn. Can you find one side from the area? Will the length always be rational?'],
 labs:[
 {title:['看面积找边长','Square area and side'],code:'B1.3, B2.2',controls:[['面积（m²）','Area (m²)',1,225,50,1]],
  draw(a){
   const r=root(a),n=Math.floor(r),m=Math.ceil(r),s=185/m
   return svg(236,box(26,205-s*m,s*m,s*m,'#fbdcbc')+box(26,205-s*r,s*r,s*r,'#b090f2')+box(26,205-s*n,s*n,s*n,'#6ed5bb')+
    rows(n-1,i=>stroke(26,205-s*(i+1),26+n*s,205-s*(i+1),'white',1.4))+tickBar(26,205-s*n,s*n,s*n,n,'white',1.4)+txt(26+s*r/2,230,`√${a} m`,grape,18)+
    txt(349,68,squares(n),sea,23)+txt(349,119,`A = ${a} m²`,grape,23)+txt(349,170,n===m?`√${a} = ${n}`:squares(m),gold,23))+
    formula(n===m?`√${a} = ${n} m`:`${n} &lt; √${a} &lt; ${m} · √${a} ≈ ${near(a)} m`)+note(n===m?L('每一行的格数就是边长。','Count one row to find the side length.'):L('绿色加紫色是草坪。橙色补齐下一个平方数。','Green and purple form the lawn. Orange completes the next square.'))
  },rule:['对非负数取算术平方根（square root）可以用相邻平方数（square numbers）夹逼估算。','The non-negative square root of an area gives the side of a square. Estimate it between consecutive whole-number side lengths.'],
  example:['49 &lt; 50 &lt; 64，所以 √50 在 7 和 8 之间，约为 7.07。','49 &lt; 50 &lt; 64, so √50 lies between 7 and 8 and is about 7.07.']},
 {title:['有理数与无理数排队','Order real numbers'],code:'B1.2',
  controls:[menu('数轴上的一组数','Set of numbers',['√2, 1.5, 4/3','π, 3.2, 3','−√5, −2, −2.5','√8, √7, √6','1/2, 1/4, 0.75']),['方向','Order',[['从小到大','Ascending'],['从大到小','Descending']],0]],
  draw(k,rev){
   const data=[
    [['√2',root(2),1],['1.5',1.5],['4/3',4/3]],
    [['π',Math.PI,1],['3.2',3.2],['3',3]],
    [['−√5',-root(5),1],['−2',-2],['−2.5',-2.5]],
    [['√8',root(8),1],['√7',root(7),1],['√6',root(6),1]],
    [['1/2',.5],['1/4',.25],['0.75',.75]]
   ][k].sort((a,b)=>a[1]-b[1])
   const x=v=>62+(v-data[0][1])/(data[2][1]-data[0][1])*376
   const visual=svg(186,stroke(28,84,472,84)+data.map(([s,v,irr])=>dot(x(v),84,irr?grape:sea,8)+txt(x(v),55,s,irr?grape:sea,23)+txt(x(v),125,`${v===+v.toFixed(3)?'':'≈'}${sign(+v.toFixed(3))}`,ink,18)).join('')+txt(130,174,L('有理数','Rational'),sea,18)+txt(362,174,L('无理数','Irrational'),grape,18))
   return visual+formula((rev?data.reverse():data).map(t=>t[0]).join(rev?' &gt; ':' &lt; '))+note(L('数轴上，越靠右的数越大。','Larger values are farther right on the line.'))
  },
  rule:['实数（real number）中，能写成两个整数之比且分母非零的是有理数（rational），其余是无理数（irrational）。','A real number is rational if it is a ratio of integers with a nonzero denominator. Other real numbers are irrational.'],
  example:['4/3 = 1.333…，√2 ≈ 1.414，所以 4/3 &lt; √2 &lt; 1.5。','4/3 = 1.333… and √2 ≈ 1.414, so 4/3 &lt; √2 &lt; 1.5.']}
 ],
 questions:[
 ()=>{const n=rand(3,15);return Q(0,['平方数','Square numbers'],[`求 ${n}²。`,`Find ${n}².`],n*n,hint(n,'×',n),['想象正方形的行数和列数。','Picture equal rows and columns.'],S(`每行 ${n} 格。`,`把这个数乘 ${n}。`,`Each row has ${n} squares.`,`Multiply that count by ${n}.`),same(squares(n)))},
 ()=>{const n=rand(6,18),a=n*n;return Q(0,['算术平方根','Square roots'],[`正方形面积 ${a} m²。边长是多少米？`,`A square covers ${a} m². What is its side length in metres?`],n,squarePic(a),['哪个正数乘自己等于面积？','Which positive number times itself gives the area?'],S(`写出边长 × 边长 = ${a}。`,'从 5 起试算整数的平方，直到相等。',`Write side × side = ${a}.`,'Try squares of whole numbers starting at 5 until you get a match.'),same(`√${a} = ${n} m`),{unit:same('m')})},
 ()=>{const a=irrational(),n=rand(3,9);return Q(1,['辨别无理数','Identify irrationals'],['下面哪一个是无理数？','Which number is irrational?'],0,hint('a/b','0.25 = ¼','√16 = 4'),['想想哪些数可以准确写成分数。','Which numbers can you express exactly as fractions?'],S('整数和有限小数都是有理数。','检查每个根号里的整数是不是完全平方数。','Whole numbers and terminating decimals are rational.','Check whether the integers under the roots are perfect squares.'),[`因为 ${a} 不是完全平方数，√${a} 是无理数。`,`${a} is not a perfect square, so √${a} is irrational.`],{choices:[`√${a}`,`√${n*n}`,`${n}/7`,n+.25].map(same)})},
 ()=>{const n=rand(2,7),a=n*n+n,b=n+.25,c=n+.75,A=rand(0,1)?`√${a}`:`−√${a}`,m=A.startsWith('−')?-1:1,values=[sign(b*m),A,sign(c*m)];return Q(1,['实数排序','Ordering real numbers'],['从小到大排列，哪项正确？','Which list goes from least to greatest?'],0,hint(`${n}²`,a,`${n+1}²`),['先把根号中的数与相邻的平方数比较。','Compare the radicand with nearby perfect squares.'],S(`估算 √${a}，保留两位小数。`,'若是负数，绝对值越大，数越小。',`Estimate √${a} to two decimal places.`,'For negatives, a greater absolute value means a smaller number.'),same(`${A} ≈ ${sign(near(a)*m)}. ${(m===1?values:values.slice().reverse()).join(' &lt; ')}`),{choices:(m===1?[[0,1,2],[1,0,2],[0,2,1],[2,1,0]]:[[2,1,0],[1,2,0],[2,0,1],[0,1,2]]).map(o=>same(o.map(i=>values[i]).join(' , ')))})},
 ()=>{const n=rand(4,12),a=n*n+rand(2,2*n-1);return Q(0,['估算边长','Estimating side lengths'],[`草坪是正方形，面积 ${a} m²。边长四舍五入到十分位，是多少米？`,`A square lawn has area ${a} m². Find its side length in metres to the nearest tenth.`],+root(a).toFixed(1),squarePic(a),['先用相邻平方数确定边长所在的区间。','Use neighbouring squares to bracket the length.'],S(`${squares(n)}，${squares(n+1)}。`,`再用计算器求 √${a}，看百分位决定是否进位。`,`${squares(n)} and ${squares(n+1)}.`,`Find √${a} on a calculator and use the hundredths digit to round.`),same(`√${a} ≈ ${near(a)} ≈ ${root(a).toFixed(1)} m`),{unit:same('m')})}
 ]
})
function percentBlocks(count,den){
 return rows(3,i=>{
  const full=Math.max(0,Math.min(den,count-i*den)),x=24+i*156
  return box(x,20,140,140)+rows(Math.floor(full/10),j=>box(x,20+j*14,140,14,sea))+
   box(x,20+Math.floor(full/10)*14,(full%10)*14,14,grape)+
   tickBar(x,20,140,140,10)+rows(9,j=>stroke(x,20+(j+1)*14,x+140,20+(j+1)*14,'white',2))+
   txt(x+70,190,`${full}%`,ink,18)
 })
}
const ratioList=[.1,.2,.25,.5,.75,.8]
registerGrade(8,3,0,'B1.4',['百分数的两端','Small and large percents'],{
 story:['多伦多学校的图书募捐超过了目标，破损的书还不到总数的 1%。怎样用分数、小数和百分数说清这两个消息？','A Toronto book drive beats its goal. Less than 1% of the donated books are damaged. How do fractions, decimals and percents tell both stories?'],
 labs:[
  {title:['放大百分之一','Zoom in on 1%'],code:'B1.4',
   controls:[menu('占比（%）','Percent (%)',ratioList,3),['总本数','Total books',2000,10000,4000,2000]],
   draw(i,n){
    const p=ratioList[i],small=p*100
    return svg(209,txt(250,29,L('整条表示总数的 100%','The whole strip is 100%'),ink,19)+
     box(40,48,420,24)+box(40,48,4.2,24,'#efd6ff')+box(40,48,4.2*p,24,grape)+tickBar(40,48,420,24,100,'white',.65)+
     stroke(40,72,40,129,grape,1.5)+stroke(44.2,72,460,129,grape,1.5)+box(40,129,420,36,'#ecdffa')+box(40,129,4.2*small,36,grape)+tickBar(40,129,420,36,10)+
     txt(250,194,L(`下方整条是 1%，深色占总数的 ${p}%`,`Lower strip = 1%. Purple = ${p}% of all books.`),grape,18))+
     formula(`${p}% = ${decimal(p/100)} = ${frac(small,10000)}`)+note(L(`共 ${n} 本，其中 ${n*small/10000} 本破损。`,`${n*small/10000} of ${n} books are damaged.`))
   },
   rule:['小于 1% 的正百分数（percent）除以 100，就变成小于 0.01 的正小数。','Divide a percent below 1% by 100 to get a decimal below 0.01.'],
   example:['0.5% = 0.005 = 1/200。4000 本的 0.5% 是 20 本。','0.5% = 0.005 = 1/200. So 0.5% of 4000 books is 20 books.']},
  {title:['一整格还不够','More than a whole'],code:'B1.4',
   controls:[['达成率（%）','Percent of goal',100,300,125,5],['目标（本）','Book goal',100,1000,400,100]],
   draw(p,n){
    return svg(204,percentBlocks(p,100))+formula(`${p}% = ${p/100} = ${frac(p,100)}`)+note(L(`每方块是一个目标。共收到 ${n*p/100} 本，超出目标 ${n*(p-100)/100} 本。`,`Each square is one goal. A total of ${n*p/100} books is ${n*(p-100)/100} above the goal.`))
   },
   rule:['达到目标的 125%（percent of goal），表示比原目标多 25%（percent increase）。','Reaching 125% of a goal means going 25% beyond the original goal.'],
   example:['400 × 125% = 400 × 5/4 = 500，超过目标 100 本。','400 × 125% = 400 × 5/4 = 500, or 100 books above goal.']}
 ],
 questions:[
  ()=>{const p=pick([115,120,125,150,175,200,225]);return Q(1,['百分数写成小数','Percent to decimal'],[`把 ${p}% 写成小数。`,`Write ${p}% as a decimal.`],p/100,hint('100%','+ ',`${p-100}%`),['100% 刚好是 1。','100% equals one whole.'],S(`写成 ${p}/100。`,'分子除以分母。',`Write ${p}/100.`,'Divide the numerator by the denominator.'),same(`${p}% = ${p}/100 = ${p/100}`))},
  ()=>{const p=pick(ratioList),d=decimal(p/100);return Q(0,['小数写成百分数','Decimal to percent'],[`把 ${d} 写成百分数，百分号前填几？`,`Write ${d} as a percent. What number goes before %?`],p,table(1,'100%',d,'? %'),['想一想，1 个整体对应 100%。','Match one whole to 100%.'],S('把小数乘 100。','确认所得百分数小于 1%。','Multiply the decimal by 100.','Check that your percent is below 1%.'),same(`${d} × 100% = ${p}%`),{unit:same('%')})},
  ()=>{const d=pick([125,200,250,400,500]);return Q(0,['分数写成百分数','Fraction to percent'],[`每 ${d} 本书有 1 本破损，破损率是百分之几？`,`One in every ${d} books is damaged. What percent is damaged?`],100/d,table(d,'100%',1,'? %'),['把 1 本与总本数比。','Compare one book with the whole collection.'],S(`先算 1 ÷ ${d}。`,'再乘 100。',`Calculate 1 ÷ ${d}.`,'Then multiply by 100.'),same(`1/${d} = ${decimal(1/d)} = ${100/d}%`),{unit:same('%')})},
  ()=>{const n=rand(2,14)*400,p=pick([.25,.5,.75]);return Q(0,['求不足百分之一的部分','Find less than 1%'],[`借出的 ${n} 本书中，${p}% 逾期。逾期的有几本？`,`Of ${n} borrowed books, ${p}% are overdue. How many are overdue?`],n*p/100,table(n,'100%',n/100,'1%'),['先求 1%，再想想所求部分占 1% 的几分之几。','Find 1% first. What fraction of that group is needed?'],S(`1% 是 ${n/100} 本。`,`用 ${n/100} 乘 ${frac(p*4,4)}。`,`1% is ${n/100} books.`,`Multiply ${n/100} by ${frac(p*4,4)}.`),same(`${n} × ${p}% = ${n} × ${decimal(p/100)} = ${n*p/100}`))},
  ()=>{const n=rand(3,12)*100,p=pick([110,120,125,150,175]),x=n*p/100;return Q(1,['从超过 100% 的量反推整体','Find the original whole'],[`募得 ${x} 本，是目标的 ${p}%。原目标是几本？`,`${x} books represent ${p}% of a fundraising goal. What was the goal in books?`],n,table(x,`${p}%`,'?','100%'),['要找的目标对应 100%，应该小于实收本数。','The goal is 100%, less than the number collected.'],S(`把 ${p}% 写成 ${p/100}。`,`目标 × ${p/100} = ${x}，用除法反推目标。`,`Convert ${p}% to ${p/100}.`,`Goal × ${p/100} = ${x}. Undo the multiplication.`),same(`${x} ÷ ${p/100} = ${n}`))}
 ]
})
function axis(a,b,lo=-12,hi=12,show=true){
 const x=v=>40+420*(v-lo)/(hi-lo),step=Math.max(1,Math.ceil((hi-lo)/12))
 const dir=b>a?1:-1
 return svg(134,stroke(27,82,473,82)+rows(hi-lo+1,i=>{
  const v=i+lo
  return stroke(x(v),76,x(v),91)+(v%step===0?txt(x(v),116,sign(v),ink,17):'')
 })+dot(x(a),82,sea,7)+txt(x(a)-(show&&abs(b-a)<3?dir*14:0),27,sign(a),sea,20)+(show&&a!==b?
   stroke(x(a),51,x(b),51,grape,4)+`<path d="M${x(b)-9*dir} 43 L${x(b)} 51 L${x(b)-9*dir} 59" stroke="${grape}" stroke-width="4" fill="none"/>`+
    dot(x(b),82,grape)+txt(x(b)+(abs(b-a)<3?dir*14:0),28,sign(b),grape,20):''))
}
const nonZero=n=>pick([-1,1])*rand(2,n)
registerGrade(8,4,0,'B2.4, B2.7',['正负整数运算','Integer operations'],{
 story:['雷湾的冰球队记下每天的气温变化和每场比赛的得失分。气温下降是负变化，取消扣分该怎么算？','A Thunder Bay hockey team records daily temperature changes and points gained or lost. A drop is negative. What happens if a penalty is reversed?'],
 labs:[
  {title:['走向数轴的哪边？','Move along the number line'],code:'B2.4',
   controls:[['起点','Start',-6,6,-3,1],menu('运算','Operation',['+','−'],1),['第二个数','Second number',-6,6,-5,1]],
   draw(a,op,b){
    const delta=op?-b:b
    return axis(a,a+delta)+formula(`${sign(a)} ${op?'−':'+'} ${group(b)} = ${sign(a+delta)}`)+note(delta===0?L('加减零，停在原地。','Zero leaves the point in place.'):L(`从绿色点出发，向${delta<0?'左':'右'}走 ${abs(delta)} 格。`,`From green, move ${abs(delta)} unit${abs(delta)===1?'':'s'} ${delta<0?'left':'right'}.`))
   },rule:['加正数向右、加负数向左，减一个数等于加它的相反数（opposite）。','Positive additions move right and negative ones move left. Subtract by adding the opposite.'],
   example:['气温由 −7°C 升到 −2°C，变化为 −2 − (−7) = 5°C。','A change from −7°C to −2°C is −2 − (−7) = 5°C.']},
  {title:['从乘法看除法','Connect products and quotients'],code:'B2.7',
   controls:[['第一个因数','First factor',-5,5,-2,1],menu('第二个因数','Other factor',[-5,-4,-3,-2,-1,1,2,3,4,5],2)],
   draw(a,i){
    const b=[-5,-4,-3,-2,-1,1,2,3,4,5][i]
    return svg(230,rows(5,j=>{
     const n=a+j-2,v=n*b
     return (j===2?box(10,90,480,44,'#eee4ff',8):'')+txt(87,31+43*j,`${sign(n)} × ${group(b)} = ${sign(v)}`,j===2?grape:ink,18)+box(317+Math.min(v,0)*4.5,14+43*j,abs(v)*4.5,20,v<0?gold:sea)
    })+stroke(317,4,317,216))+
    formula(`${sign(a*b)} ÷ ${group(b)} = ${sign(a)}`)+note(L(`每往下一行，第一个因数加 1，积就加 ${sign(b)}。`,`Each row down adds 1 to the first factor and ${sign(b)} to the product.`))
   },rule:['两个非零整数（integers）相乘或相除，同号得正，异号得负。','For multiplication and division of non-zero integers, like signs give a positive result and unlike signs give a negative result.'],
   example:['(−4) × (−3) = 12，因此 12 ÷ (−3) = −4。','(−4) × (−3) = 12, so 12 ÷ (−3) = −4.']}
 ],
 questions:[
  ()=>{const a=-rand(2,9),b=rand(3,10);return Q(0,['负数加正数','Add a positive to a negative'],[`气温 ${sign(a)}°C，升高 ${b}°C 后是多少摄氏度？`,`Starting at ${sign(a)}°C, the temperature rises ${b}°C. What is it now?`],a+b,axis(a,0,-10,10,false),['升温时数轴上往右走。','A rise moves right.'],S(`从 ${sign(a)} 起步。`,`右移 ${b} 格，需要时跨过零。`,`Start at ${sign(a)}.`,`Move ${b} steps right, counting through zero if needed.`),same(`${sign(a)} + ${b} = ${sign(a+b)}°C`),{unit:same('°C')})},
  ()=>{const a=rand(-8,3),b=-rand(2,9);return Q(0,['减负数','Subtract negatives'],[`计算 ${sign(a)} − ${group(b)}。`,`Calculate ${sign(a)} − ${group(b)}.`],a-b,axis(a,0,-12,12,false),['要减去的数在零的左边。','The number being subtracted lies left of zero.'],S(`先找 ${sign(b)} 的相反数。`,`把它加到 ${sign(a)} 上。`,`Find the opposite of ${sign(b)}.`,`Add it to ${sign(a)}.`),same(`${sign(a)} − ${group(b)} = ${sign(a)} + ${-b} = ${sign(a-b)}`))},
  ()=>{const a=-rand(3,12),b=nonZero(9);return Q(1,['整数乘法','Integer products'],[`计算 ${group(a)} × ${group(b)}。`,`Calculate ${group(a)} × ${group(b)}.`],a*b,hint(sign(a),'×',sign(b)),['先观察两个数的符号。','Check the two signs first.'],S('同号得正，异号得负。',`再算 ${-a} × ${abs(b)}，加上正确符号。`,'Like signs give positive, unlike signs give negative.',`Multiply ${-a} by ${abs(b)} and apply the sign.`),same(`${group(a)} × ${group(b)} = ${sign(a*b)}`))},
  ()=>{const b=-rand(3,10),q=nonZero(12),a=b*q;return Q(1,['整数除法','Divide signed integers'],[`计算 ${sign(a)} ÷ ${group(b)}。`,`Find ${sign(a)} ÷ ${group(b)}.`],q,hint('?',`× ${group(b)}`,`= ${sign(a)}`),['用乘法想除法。','Think of the missing factor.'],S(`先算 ${abs(a)} ÷ ${abs(b)}。`,'用两个已知整数的符号确定商的正负。',`First divide ${abs(a)} by ${abs(b)}.`,'Use both signs to decide the sign of the quotient.'),same(`${sign(q)} × ${group(b)} = ${sign(a)}`))},
  ()=>{const a=rand(-18,-4),n=rand(3,7),b=rand(2,5);return Q(0,['撤销扣分','Reverse a deduction'],[`队伍当前 ${sign(a)} 分。裁判撤销了 ${n} 次扣分，每次扣 ${b} 分。更正后是多少分？`,`A team has ${sign(a)} points. The referee reverses ${n} penalties of ${b} points each. What is its new score?`],a+n*b,hint(sign(a),'−',`${n} × (−${b})`),['撤销扣分，分数应该增加。','Removing a penalty increases the score.'],S(`原来的总扣分记为 ${n} × (−${b})。`,'从现有分数中减去这个负数。',`The total penalty was ${n} × (−${b}).`,'Subtract that negative amount from the current score.'),same(`${sign(a)} − (−${n*b}) = ${sign(a+n*b)}`))}
 ]
})
const mixed=(a,b)=>a<=b||a%b===0?frac(a,b):`${Math.floor(a/b)} ${frac(a%b,b)}`
const fp=[[1,3],[2,3],[3,4],[5,4],[3,2],[2,1],[7,3]]
const fq=[[1,4],[1,2],[2,3],[3,4],[3,2],[2,1],[5,3]]
const fracMenu=(z,e,arr,i=0)=>menu(z,e,arr.map(([a,b])=>mixed(a,b)),i)
const stripe=(y,parts,value,c,maxParts=parts)=>{
 const w=350,slots=w/maxParts
 return box(120,y,w,35)+box(120,y,value*slots,35,c)+tickBar(120,y,w,35,maxParts,'white',1.6)+
 rows(Math.floor(maxParts/parts),j=>stroke(120+(j+1)*parts*slots,y-3,120+(j+1)*parts*slots,y+38,ink,2))+
 txt(61,y+24,`${value}/${parts}`,c,18)
}
function fractionPic(a,b,c,d){
 const units=Math.ceil(Math.max(a/b,c/d))
 return svg(120,stripe(12,b,a,sea,b*units)+stripe(72,d,c,grape,d*units))
}
function areaModel(a,b,c,d){
 const width=Math.ceil(a/b),height=Math.ceil(c/d),s=196/Math.max(width,height)
 const w=width*s,h=height*s,x=140-w/2,y=126-h/2
 return svg(257,box(x,y,w,h)+box(x,y,a*s/b,c*s/d,sea)+tickBar(x,y,w,h,width*b,'white',1.5)+
  rows(height*d-1,i=>stroke(x,y+(i+1)*s/d,x+w,y+(i+1)*s/d,'white',1.5))+
  rows(width+1,i=>stroke(x+i*s,y,x+i*s,y+h,ink,1.7))+rows(height+1,i=>stroke(x,y+i*s,x+w,y+i*s,ink,1.7))+
  txt(x+a*s/b/2,y-9,frac(a,b),grape,18)+txt(x-5,y+c*s/d/2+5,frac(c,d),grape,17,'end')+
  txt(363,68,L('每小格面积','Area per cell'),ink,19)+txt(363,103,`1/${b*d}`,grape,23)+txt(363,155,L('涂色格数','Shaded cells'),ink,19)+txt(363,191,`${a} × ${c}`,sea,24))
}
function divModel(a,b,c,d){
 const total=a*d,one=c*b,scale=420/Math.max(total,one),q=Math.floor(total/one),r=total%one
 return svg(214,txt(40,26,`${mixed(a,b)} = ${total}/${b*d}`,ink,20,'start')+
  box(40,43,total*scale,31,sea)+tickBar(40,43,total*scale,31,total,'white',1.4)+
  rows(q,i=>box(40+i*one*scale,95,one*scale,31,i%2?sea:grape))+
  box(40+q*one*scale,95,r*scale,31,gold)+tickBar(40,95,q*one*scale,31,Math.max(q,1))+
  box(40,153,one*scale,23,grape)+tickBar(40,153,one*scale,23,one,'white',1.4)+
  txt(40,204,`${mixed(c,d)} = ${one}/${b*d}`,ink,20,'start'))
}
const rationalAdd=minus=>{
 const b=pick([3,4,5]),d=pick([6,8,10].filter(k=>k!==b*2)),a=rand(1,b-1)+(minus?b:0),c=rand(1,d-1)
 const m=b*d/gcd(b,d),u=a*m/b,v=c*m/d,z=minus?u-v:u+v,f=`${mixed(a,b)} ${minus?'−':'+'} ${c}/${d}`
 return Q(0,minus?['带分数减法','Subtract with mixed numbers']:['分数相加','Add fractions'],[`${f} = □/${m}。空格里是多少？`,`${f} = □/${m}. Find the missing numerator.`],z,fractionPic(a,b,c,d),
  ['两条线的整份一样长。先把小格变成一样大。','Both bars use the same unit length. Make the small pieces equal.'],
  S(`把 ${mixed(a,b)} 改写成 ${u}/${m}。`,`把 ${c}/${d} 也改写成分母为 ${m} 的分数，再计算分子。`,`Rewrite ${mixed(a,b)} as ${u}/${m}.`,`Convert ${c}/${d} to a fraction with denominator ${m}, then combine the numerators.`),same(`${f} = (${u} ${minus?'−':'+'} ${v})/${m} = ${z}/${m}`))
}
registerGrade(8,5,0,'B2.5, B2.6',['分数与带分数','Fractions and mixed numbers'],{
 story:['在金斯顿的社区厨房，小枫按食谱做蓝莓松饼。两份面粉怎样合并？做半份要多少？剩下的原料能做几批？','In a Kingston community kitchen, Maple bakes blueberry muffins. How much flour is there in all? What about half a recipe, and how many batches will fit?'],
 labs:[
 {title:['先统一每小份','Find a common unit'],code:'B2.5',
  controls:[fracMenu('第一份','First amount',fp.slice(3),1),fracMenu('第二份','Second amount',fq.slice(0,4),2),menu('运算','Operation',['+','−'],1)],
  draw(i,j,k){
   const [a,b]=fp[3+i],[c,d]=fq[j],op=k?'−':'+',m=b*d/gcd(b,d),u=a*m/b,v=c*m/d,z=k?u-v:u+v,max=m*Math.ceil(Math.max(u,z)/m)
   return svg(222,stripe(10,m,u,sea,max)+stripe(82,m,v,grape,max)+txt(60,71,op)+stroke(25,143,477,143)+stripe(164,m,z,gold,max))+
    formula(`${mixed(a,b)} ${op} ${mixed(c,d)} = ${z}/${m} = ${mixed(z,m)}`)+note(L(`每小格是 1/${m}，黑线标出完整的一份。`,`Each small piece is 1/${m}. Dark lines mark whole units.`))
  },
  rule:['把带分数（mixed number）转成假分数，再用公分母（common denominator）加减。','Write mixed numbers as improper fractions, then add or subtract using a common denominator.'],
  example:['1 1/2 − 2/3 = 9/6 − 4/6 = 5/6。','1 1/2 − 2/3 = 9/6 − 4/6 = 5/6.']},
 {title:['用面积看分数相乘','Multiply with area'],code:'B2.6',
  controls:[fracMenu('宽','Width',fp,3),fracMenu('高','Height',fq,2)],
  draw(i,j){
   const [a,b]=fp[i],[c,d]=fq[j]
   return areaModel(a,b,c,d)+formula(`${mixed(a,b)} × ${mixed(c,d)} = ${a*c}/${b*d} = ${mixed(a*c,b*d)}`)+note(L('黑线围成单位正方形。改变两边，看看绿色面积。','Dark lines mark unit squares. Change each side to adjust the green area.'))
  },
  rule:['分数相乘（multiply fractions），分子乘分子，分母乘分母，再约分。','Multiply the numerators and multiply the denominators, then simplify.'],
  example:['取 1 1/4 杯的 2/3，用 5/4 × 2/3 = 10/12 = 5/6 杯。','Two thirds of 1 1/4 cups is 5/4 × 2/3 = 10/12 = 5/6 cup.']},
 {title:['多少份能装下？','How many portions fit?'],code:'B2.6',
  controls:[fracMenu('总量','Total',fp,4),fracMenu('每份','Serving',fq,2)],
  draw(i,j){
   const [a,b]=fp[i],[c,d]=fq[j]
   return divModel(a,b,c,d)+formula(`${mixed(a,b)} ÷ ${groupFraction(c,d)} = ${a}/${b} × ${d}/${c} = ${mixed(a*d,b*c)}`)+note(L('上条是总量，下条是一份，中间分好组。橙色表示不足一份。','Top is the total, bottom is one serving. The middle shows groups, with any partial group in orange.'))
  },
  rule:['除以非零分数等于乘它的倒数（reciprocal），带分数要先改写。','Divide by a nonzero fraction by multiplying by its reciprocal. Convert mixed numbers first.'],
  example:['1 1/2 ÷ (2/3) = 3/2 × 3/2 = 9/4，可以做 2 1/4 批。','1 1/2 ÷ (2/3) = 3/2 × 3/2 = 9/4, enough for 2 1/4 batches.']}
 ],
 questions:[
 ()=>rationalAdd(false),()=>rationalAdd(true),
 ()=>{
  const a=pick([1,2]),b=3,c=pick([1,3,5,7]),d=8
  return Q(1,['分数相乘','Fraction products'],[`取 ${c}/${d} 杯面粉的 ${a}/${b}，写成 □/24 杯。分子是多少？`,`Take ${a}/${b} of ${c}/${d} cup of flour. Write the amount as □/24 cup. Find the numerator.`],a*c,fractionPic(a,b,c,d),['“取其中几分之几”对应乘法。','Taking a fraction of a quantity calls for multiplication.'],S('分母相乘得 24。',`分子用 ${a} 乘 ${c}。`,'The denominator is 24.',`Multiply ${a} by ${c} for the numerator.`),same(`${a}/${b} × ${c}/${d} = ${a*c}/24`))
 },
 ()=>{
  const a=2*rand(1,4)+1,b=2,n=pick([2,4,5])
  return Q(2,['带分数除以整数','Divide a mixed number by a whole number'],[`${mixed(a,b)} L 牛奶平分给 ${n} 组。每组多少升？用小数作答。`,`Share ${mixed(a,b)} L of milk among ${n} groups. Give litres per group as a decimal.`],a/(b*n),svg(104,txt(250,33,`${mixed(a,b)} L`)+box(40,48,420,38,sea)+tickBar(40,48,420,38,n)),['把整数除数写成分母为 1 的分数。','Write the whole-number divisor over 1.'],S(`把带分数改成 ${a}/${b}。`,`乘 ${n} 的倒数，再写成小数。`,`Use ${a}/${b} for the mixed number.`,`Multiply by the reciprocal of ${n} and convert to a decimal.`),same(`${a}/${b} × 1/${n} = ${a/(b*n)} L`),{unit:same('L')})
 },
 ()=>{
  const n=pick([3,5,7,9]),a=3*n,b=4
  return Q(2,['用带分数作除数','Divide by a mixed number'],[`有 ${mixed(a,b)} 杯面粉。每批用 1 1/2 杯，能做几批？不足一批也要算，用小数作答。`,`With ${mixed(a,b)} cups of flour, how many batches of 1 1/2 cups can you make? Include a partial batch as a decimal.`],n/2,fractionPic(a,b,3,2),['把总量和每批的用量都换成四分之一杯。','Measure both quantities in quarters of a cup.'],S(`共有 ${a} 个四分之一杯。`,`一批要 6 个四分之一杯，求 ${a} ÷ 6。`,`There are ${a} quarter-cups in total.`,`Each batch takes 6 quarter-cups. Find ${a} ÷ 6.`),same(`${a}/4 × 2/3 = ${n}/2 = ${n/2}`))
 }
 ]
})
function groupFraction(c,d){return d===1?String(c):`(${mixed(c,d)})`}
const pricePic=(a,b,p,q)=>{
 const v=Math.max(p/a,q/b),width=k=>352*k/v
 return svg(176,['A','B'].map((s,i)=>{
  const u=i?q/b:p/a,y=40+i*80
  return txt(54,y+24,s,ink,24)+txt(80,y-9,`${cash(i?q:p)} ÷ ${i?b:a} = ${cash(Math.round(u))}/km`,ink,19,'start')+
    box(80,y,352,34)+box(80,y,width(u),34,i?grape:sea)
 }).join(''))
}
const ratioPic=(a,b)=>svg(125,txt(250,36,`${a} : ${b}`)+box(40,56,420*a/(a+b),44,sea)+box(40+420*a/(a+b),56,420*b/(a+b),44,grape)+tickBar(40,56,420,44,a+b))
const prices=[100,125,150,175,200,225,250,275,300]
registerGrade(8,6,0,'B2.1, B2.8',['比例与多步应用','Proportional reasoning'],{
 story:['小枫和朋友准备沿里多运河骑车。租车按距离收费，哪家更实惠？带上按比例调好的饮料，再算一算全队要花多少钱。','Maple and friends are riding along the Rideau Canal. Which rental company has the better price per kilometre? Mix drinks in the right ratio and work out the group cost.'],
 labs:[
 {title:['按比例调配','Scale a recipe'],code:'B2.8',
  controls:[['果汁份数','Juice parts',1,5,2,1],['水的份数','Water parts',1,6,3,1],['总量（mL）','Total (mL)',[same(600),same(900),same(1200),same(1500)],2]],
  draw(a,b,k){
   const n=600+300*k,m=a+b,J=frac(a*n,m),W=frac(b*n,m)
   return ratioPic(a,b)+formula(`${n} × ${a}/${m} = ${J} mL`)+note(L(`绿色是果汁 ${J} mL，紫色是水 ${W} mL。分数表示精确容量。`,`Green is ${J} mL of juice. Purple is ${W} mL of water. Fractional amounts are exact.`))
  },rule:['按比（ratio）分配总量，每种原料的份数除以总份数，再乘总量。','To split a whole in a ratio, multiply the whole by each share’s fraction of the total parts.'],
  example:['2 ∶ 3 共 5 份。1200 mL 饮料里，果汁有 1200 × 2/5 = 480 mL。','A 2 : 3 ratio has 5 parts. In 1200 mL of drink, juice accounts for 1200 × 2/5 = 480 mL.']},
 {title:['按相同距离比价','Compare equal distances'],code:'B2.8',
  controls:[menu('A 每 4 km 收费（$）','A price for 4 km ($)',prices.map(p=>p*4/100),3),menu('B 每 6 km 收费（$）','B price for 6 km ($)',prices.map(p=>p*6/100),2),['骑行（km）','Trip (km)',1,30,12,1]],
  draw(i,j,n){
   const a=prices[i],b=prices[j]
   return pricePic(4,6,4*a,6*b)+formula(`A · ${cash(a*n)}　 B · ${cash(b*n)}`)+note(L(`按公里收费，无起步费。骑 ${n} km，价差 ${cash(abs(a-b)*n)}。`,`No fixed fees. Over ${n} km, the difference is ${cash(abs(a-b)*n)}.`))
  },rule:['比较成比例的情况（proportional situations），可先求单位比率（unit rate），再乘相同的数量。','For two proportional prices, find the unit rates and multiply both by the same distance.'],
  example:['A 每 4 km 收 $7，B 每 6 km 收 $9。骑 12 km，A 收 $21，B 收 $18。','A charges $7 per 4 km and B charges $9 per 6 km. For 12 km the costs are $21 and $18.']},
 {title:['折扣和固定费用','Discount and fixed fee'],code:'B2.1',
  controls:[['人数','Riders',2,10,4,1],['每人租金（$）','Rent per rider ($)',5,25,15,1],['优惠（%）','Discount (%)',5,50,20,5]],
  draw(n,p,d){
   const all=n*p*100,saved=n*p*d,net=all-saved,fee=300,w=420/(all+fee)
   return svg(188,txt(250,32,`${n} × $${p} = ${cash(all)}`)+box(40,50,w*all,38,grape)+tickBar(40,50,w*all,38,n)+
    box(40,113,w*net,38,sea)+box(40+w*net,113,w*fee,38,gold)+txt(250,181,`${cash(net)} + $3.00`,ink,19))+
    formula(`${n} × $${p} × ${100-d}% + $3 = ${cash(net+fee)}`)+note(L('绿色是折后租金，橙色是整队一次性费用。固定费用不打折。','Green is rent after discount. The orange $3 group fee is charged once with no discount.'))
  },rule:['用分配律（distributive property）把原价减折扣改写为原价乘应付比例，再加固定费用。','Use the distributive property to multiply by the percent payable, then add the fixed fee.'],
  example:['4 人各 $15，省 20%，另收 $3。60 − 60 × 0.2 + 3 = 60 × 0.8 + 3 = $51。','Four rentals at $15, 20% off and a $3 fee give 60 − 60 × 0.2 + 3 = 60 × 0.8 + 3 = $51.']}
 ],
 questions:[
  ()=>{const n=rand(2,6),p=pick(prices),k=rand(7,16);return Q(1,['比例中的未知量','Missing proportional value'],[`按固定单价收费，骑 ${n} km 付 ${cash(n*p)}。骑 ${k} km 要付多少加元？`,`At a constant rate, ${n} km costs ${cash(n*p)}. How many dollars for ${k} km?`],k*p/100,table(`${n} km`,cash(n*p),`${k} km`,'?'),['先确定骑一千米的费用。','Find the cost per kilometre first.'],S(`把 ${cash(n*p)} 除以 ${n}。`,`再乘 ${k}。`,`Divide ${cash(n*p)} by ${n}.`,`Multiply that rate by ${k}.`),same(`${cash(p)}/km × ${k} km = ${cash(p*k)}`),{unit:same('CAD')})},
  ()=>{const a=rand(1,3),b=rand(4,7),k=rand(6,25)*10,n=k*(a+b);return Q(0,['按比分配','Divide in a ratio'],[`果汁与水的比是 ${a} ∶ ${b}，总量 ${n} mL。水有多少毫升？`,`Juice and water are in a ${a} : ${b} ratio. How many millilitres of water are in ${n} mL of drink?`],k*b,ratioPic(a,b),['紫色是水，先数总共有多少等份。','Purple is water. Count all the equal parts.'],S(`总量除以 ${a+b}。`,`用每份的量乘 ${b}。`,`Divide the total by ${a+b}.`,`Multiply the size of one part by ${b}.`),same(`${n} × ${b}/${a+b} = ${k*b} mL`),{unit:same('mL')})},
  ()=>{const p=pick(prices),q=pick(prices.filter(v=>v!==p)),k=rand(8,32);return Q(1,['比较两种方案','Compare rates'],[`A 每 4 km 收 ${cash(p*4)}，B 每 6 km 收 ${cash(q*6)}。按里程计费，骑 ${k} km，选便宜的能省多少加元？`,`A charges ${cash(p*4)} per 4 km and B charges ${cash(q*6)} per 6 km. At those rates, how many dollars can you save over ${k} km?`],abs(p-q)*k/100,table('A · 4 km',cash(p*4),'B · 6 km',cash(q*6)),['把两种价格换成每千米的价格。','Compare both prices per kilometre.'],S('A 的费用除以 4，B 的费用除以 6。',`取每千米价差，乘 ${k}。`,'Divide A’s price by 4 and B’s by 6.',`Multiply the difference in unit rates by ${k}.`),same(`(${cash(Math.max(p,q))} − ${cash(Math.min(p,q))}) × ${k} = ${cash(abs(p-q)*k)}`),{unit:same('CAD')})},
  ()=>{const a=rand(4,11),b=rand(3,7),fee=rand(3,8),d=pick([10,15,20,25]),p=a*b*(100-d);return Q(2,['多步计算','Order of operations'],[`${a} 人每人租金 $${b}，租金优惠 ${d}%，全队再付 $${fee} 手续费。共付多少加元？`,`${a} riders each rent for $${b}. Apply ${d}% off the rent and add a single $${fee} group fee. How many dollars in total?`],p/100+fee,hint(`${a} × $${b}`,`× ${100-d}%`,`+ $${fee}`),['只有租金参与折扣。','The discount applies only to rent.'],S(`先算 ${a*b} × ${100-d}%。`,`最后加固定费用 ${fee}。`,`Calculate ${a*b} × ${100-d}% first.`,`Add the flat fee of ${fee} at the end.`),same(`$${a*b} × ${100-d}% + $${fee} = ${cash(p+fee*100)}`),{unit:same('CAD')})},
  ()=>{const n=rand(3,8),b=pick([8,10,12,14,15,18]),fee=rand(2,9),d=pick([10,20,25]),t=n*b*(100-d)+fee*100
   return Q(2,['逆推每人原价','Reverse a multi-step price'],[`${n} 人的租金优惠 ${d}% 后，加上全队 $${fee} 的固定费用，共付 ${cash(t)}。每人折前租金是多少加元？`,`${n} riders receive ${d}% off their rentals. Including a single $${fee} group fee, they pay ${cash(t)}. What was the original rental price per rider in dollars?`],b,hint(`${cash(t)} − $${fee}`,`÷ ${100-d}%`,`÷ ${n}`),['从最后一步往回算，先扣除固定费用。','Work backwards and remove the flat fee first.'],S(`用 ${cash(t)} 减去 $${fee}，再除以 ${(100-d)/100}。`,`把恢复的租金总额平分给 ${n} 人。`,`Subtract $${fee} from ${cash(t)}, then divide by ${(100-d)/100}.`,`Share the original rent among ${n} riders.`),same(`(${cash(t)} − $${fee}) ÷ ${(100-d)/100} ÷ ${n} = $${b}`),{unit:same('CAD')})}
 ]
})
})();
