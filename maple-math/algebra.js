;(() => {
'use strict'
const sea='#008679',sun='#b7520a',grape='#7147bb',ink='#143451',ice='#d9f3f1'
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const svg=(h,s)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 ${h}" aria-hidden="true">${s}</svg>`
const word=(x,y,t,c=ink,f=19,align='middle')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${align}" font-size="${f}" font-weight="650">${t}</text>`
const box=(x,y,w,h,c,r=7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const line=(x,y,u,v,c='#6e91a6',w=2)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}"/>`
const formula=s=>`<div class="mathline">${s}</div>`
const note=s=>`<div class="labNote">${s}</div>`
const same=t=>[String(t),String(t)]
const row=(...values)=>svg(70,values.map((v,i)=>{const w=480/values.length;return box(13+i*w,8,w-6,50,i%2?'#fff0d9':ice)+word(10+(i+.5)*w,41,v,i%2?sun:ink,21)}).join(''))
const num=n=>Number(n.toFixed(2))
const tenths=n=>(n/10).toFixed(1)
const sym=['●','▲','■']
const pattern=(n,period,offset=0,mark=false)=>svg(91,many(n,i=>{
 const w=476/n,x=12+w*(i+.5),k=(i+offset)%period,c=[sea,sun,grape][k]
 return (i%period===0&&mark?box(x-w/2,2,period*w-3,61,i%(period*2)===0?ice:'#f1eaff'): '')+
 (k===0?dot(x,32,14,c):k===1?`<path d="M${x} 16l16 30h-32Z" fill="${c}"/>`:box(x-13,19,26,26,c,3))+word(x,83,i+1,ink,17)
}))
const seqSkills=[['辨认重复单元','Find the repeating unit'],['找出每步的变化','Find the change at each step'],['用步长补缺项','Find a missing term'],['整数与十分位','Whole numbers and tenths'],['用线性规律预测','Predict with a linear rule']]
register(8,{
 story:['渥太华的冬季嘉年华要挂彩旗。小枫负责排列图案，还要算出第十排旗子的数量。你能帮忙找规律吗？','At a winter carnival in Ottawa, Maple is hanging flags. Find the design that repeats, then predict how many flags will go in row ten.'],
 labs:[
 {title:['同一组，还是变多变少？','Repeat, grow or shrink?'],code:'C1.1',controls:[['规律','Pattern',[['重复','Repeating'],['递增','Growing'],['递减','Shrinking']],0],['每组或每步','Group or step',2,3,3,1]],
 draw:(kind,k)=>{
 if(!kind)return pattern(12,k,0,true)+formula(`${sym.slice(0,k).join(' ')} × ${12/k}`)+note(L('看每块底色。你能说出第 13 面旗的形状吗？','Each shaded group is a repeat. Predict the shape of flag 13.'))
 const vals=Array.from({length:5},(_,i)=>2+(kind===1?i:4-i)*k)
 return svg(242,vals.map((v,i)=>word(44,36+46*i,i+1,grape)+many(v,j=>box(71+j*26,14+46*i,21,26,kind===1?sea:grape,4))+word(82+v*26,35+46*i,v)).join(''))+formula(`${vals.join(' , ')}  ·  ${kind===1?'+':'−'}${k}`)
 },rule:['重复规律（repeating pattern）循环同一组，递增或递减规律的数量则越来越多或越来越少。','A repeating pattern cycles through a core. Growing and shrinking patterns increase or decrease.'],example:['● ▲ ● ▲ 重复的是 ● ▲。12、9、6 每次少 3，下一项是 3。','● ▲ ● ▲ repeats ● ▲. The pattern 12, 9, 6 loses 3 each time, so 3 comes next.']},
 {title:['把旗子画成图','From flags to a graph'],code:'C1.2–C1.3',controls:[['每排新增','Added per row',1,5,3,1],['固定数量','Fixed number',0,5,2,1],['第几排','Row number',1,6,4,1]],
 draw:(a,b,n)=>{
 const top=Math.ceil((6*a+b)/5)*5, y=v=>203-160*v/top
 return svg(247,word(242,22,L('排号 n 与旗子数 y','Row n and flag count y'))+many(6,i=>{let v=i*top/5;return line(55,y(v),480,y(v),'#d9e6ee')+word(43,y(v)+6,v,ink,17,'end')})+line(55,42,55,204)+line(55,203,480,203)+many(6,i=>{let x=55+(i+1)*65,v=(i+1)*a+b;return line(x,202,x,y(v),n===i+1?'#f5ad6c':'#a9e1d9',5)+dot(x,y(v),8,n===i+1?sun:sea)+word(x,229,i+1)})+word(475,228,'n'))+
 `<table><tbody>${['n','y'].map((t,j)=>`<tr><th>${t}</th>${many(6,i=>`<td ${n===i+1?'style="color:#a7470b;background:#fff0d9;font-weight:800"':''}>${j?a*(i+1)+b:i+1}</td>`)}</tr>`).join('')}</tbody></table>`+
 formula(`y = ${a}n + ${b} ··· ${a} × ${n} + ${b} = ${a*n+b}`)
 },rule:['线性递增规律（linear growing pattern）每步加同样的量，图上的点排成一条直线。','A linear growing pattern adds the same amount each step. Its plotted points line up.'],example:['若 y = 3n + 2，前两排是 5 和 8 面，第十排有 3 × 10 + 2 = 32 面。','For y = 3n + 2, rows 1 and 2 have 5 and 8 flags. Row 10 has 3 × 10 + 2 = 32.']},
 {title:['把整条缎带换成小段','Trade wholes for tenths'],code:'C1.4',controls:[['换掉几米','Metres traded',0,3,1,1],['额外的十分之一米','Extra tenths of a metre',0,9,5,1]],
 draw:(t,v)=>svg(224,many(4,i=>word(59,40+i*51,i===3?`${v}/10 m`:'1 m')+many(i===3?v:10,j=>box(112+j*36,16+i*51,i<3-t?36:32,32,i<3-t?sea:grape,i<3-t?0:4))))+formula(`${3-t} m + ${10*t+v} × 0.1 m = ${tenths(30+v)} m`)+note(L('绿色是整米，紫色是 0.1 米的小段。','Green strips are whole metres. Purple pieces are tenths.')),
 rule:['用 10 个十分之一（tenths）换一个整体，长度不变。','Trading ten tenths for one whole does not change the length.'],example:['2.4 米 = 2 米 + 4 个 0.1 米 = 1 米 + 14 个 0.1 米。','2.4 m = 2 m + 4 tenths of a metre = 1 m + 14 tenths of a metre.']}
 ],
 questions:[
 ()=>{let o=rand(0,2),n=rand(10,18);return {lab:0,ask:[`这组三种形状依次重复。第 ${n} 面旗是什么形状？`,`These three shapes repeat in order. Which shape is flag ${n}?`],figure:pattern(6,3,o),choices:sym.map(same),answer:(n-1+o)%3,pic:pattern(6,3,o,true),hint:['把三面旗圈成一组。','Make a group of three flags.'],steps:[`把 ${n} 除以 3。<br>余数 1 选第一面，余数 2 选第二面，整除选第三面。`,`Divide ${n} by 3.<br>Remainder 1 means first, 2 means second, and 0 means third.`],why:[`第 ${n} 面和第 ${(n-1)%3+1} 面相同，都是 ${sym[(n-1+o)%3]}。`,`Flag ${n} matches flag ${(n-1)%3+1}, so it is ${sym[(n-1+o)%3]}.`],skill:seqSkills[0]}},
 ()=>{let k=rand(2,7),a=rand(4,12)+3*k;return {lab:0,ask:[`每排少同样多。${a}、${a-k}、${a-2*k} 之后是多少？`,`Each row loses the same number. What follows ${a}, ${a-k}, ${a-2*k}?`],answer:a-3*k,pic:row(a,'− ?',a-k,'− ?',a-k*2,'− ?','□'),hint:['比较相邻的两排。','Compare neighbouring rows.'],steps:[`算 ${a} − ${a-k}，找出每次少多少。<br>从 ${a-2*k} 再减一次。`,`Find ${a} − ${a-k} to get the step.<br>Subtract it from ${a-2*k}.`],why:same(`${a-2*k} − ${k} = ${a-3*k}`),skill:seqSkills[1]}},
 ()=>{let a=rand(3,14),k=rand(2,7);return {lab:1,ask:[`每步增加相同的数。补上空位。`,`The step is constant. Find the missing term.`],figure:row(a,a+k,'?',a+3*k,a+4*k),answer:a+2*k,pic:row(a+k,'+ ?', '□','+ ?',a+3*k),hint:['空位左右相隔两步。','The numbers beside the blank are two steps apart.'],steps:[`算 (${a+3*k} − ${a+k}) ÷ 2，得到一步的变化。<br>再加到 ${a+k} 上。`,`Find one step with (${a+3*k} − ${a+k}) ÷ 2.<br>Add that step to ${a+k}.`],why:same(`${a+k} + ${k} = ${a+2*k}`),skill:seqSkills[2]}},
 ()=>{let w=rand(3,8),t=rand(1,9),v=rand(1,w-1);return {lab:2,ask:[`一条 ${w}.${t} 米的缎带保留 ${v} 米整段，剩下的剪成 0.1 米的小段。共剪出几小段？`,`Keep ${v} m of a ${w}.${t} m ribbon intact. How many 0.1 m pieces can you cut from the rest?`],answer:(w-v)*10+t,pic:svg(96,word(250,28,'1 m')+many(10,i=>box(51+40*i,42,37,33,grape))),hint:['想想一米能换几段。','How many tenths make a metre?'],steps:[`先算剩下的整米数 ${w} − ${v}。<br>每米换 10 段，再加 ${t} 段。`,`Find the remaining whole metres, ${w} − ${v}.<br>Trade each for 10 pieces and add ${t}.`],why:same(`(${w} − ${v}) × 10 + ${t} = ${(w-v)*10+t}`),skill:seqSkills[3]}},
 ()=>{let a=rand(2,5),b=rand(1,6),n=rand(8,16);return {lab:1,ask:[`前 3 排分别有 ${a+b}、${a*2+b}、${a*3+b} 面旗。照这样等量增加，第 ${n} 排有几面？`,`Rows 1 to 3 have ${a+b}, ${a*2+b}, ${a*3+b} flags. At this constant rate, how many are in row ${n}?`],answer:a*n+b,pic:row(`1 · ${a+b}`,`2 · ${a*2+b}`,`3 · ${a*3+b}`,`${n} · ?`),hint:['从第一排出发，数到第几排才加第一次？','Starting at row 1, when do you add the first step?'],steps:[`每步多 ${a*2+b} − ${a+b} 面。<br>从第一排到第 ${n} 排走 ${n-1} 步，再加上第一排的旗数。`,`Each step adds ${a*2+b} − ${a+b} flags.<br>Take ${n-1} steps from row 1, then include the first row’s count.`],why:same(`${a+b} + ${n-1} × ${a} = ${a*n+b}`),skill:seqSkills[4]}}
 ]
})
const tiles=(n,m,hide=false)=>svg(106,many(n+m,i=>box(18+464*i/(n+m),16,464/(n+m)-4,51,i<n?sea:grape)+word(16+464*(i+.5)/(n+m),49,'x','white',22))+word(250,97,`${n}x + ${m}x = ${hide?'?':n+m}x`))
const parts=(k,add,total,x='x')=>svg(130,many(k,i=>box(16+380*i/k,8,380/k-4,51,sea)+word(14+380*(i+.5)/k,41,x,'white'))+box(396,8,87,51,'#ffd398')+word(439,41,add)+box(16,70,467,48,'#ede5fe')+word(250,101,total,grape))
const eqSkill=[['合并同类项','Combine like terms'],['代入求值','Substitute values'],['解方程并验算','Solve and verify']]
register(9,{
 story:['安省的冰球义卖会上，几盒球的数量都相同，还有几只散装球。用 x 表示每盒的数量，怎样倒推出 x？','At an Ontario hockey fundraiser, identical boxes of pucks sit beside some loose pucks. How can you find x, the number in each box?'],
 labs:[
 {title:['把相同的盒子放一起','Combine identical boxes'],code:'C2.1',controls:[['绿盒','Green boxes',1,6,3,1],['紫盒','Purple boxes',1,6,2,1]],
 draw:(a,b)=>tiles(a,b)+note(L('每盒都是 x 只球。改变颜色搭配，总数如何变化？','Each box holds x pucks. What changes when you adjust the groups?')),
 rule:['一次单项式（monomial of degree one）的字母相同时，系数相加，字母保留。','For like monomials of degree one, add the coefficients and keep the variable.'],example:['3x + 2x = 5x，表示 5 盒，每盒仍有 x 只球。','3x + 2x = 5x. There are five boxes, still with x pucks in each.']},
 {title:['把价格代进去','Substitute a price'],code:'C2.2',controls:[['每只加元','Dollars each',0.5,4,1.5,0.1],['数量','Pucks',1,6,3,1],['包装费','Packing fee',1,4,2,1]],
 draw:(x,n,b)=>svg(124,many(n,i=>{let px=(i+.5)*480/n+10;return dot(px,52,31,ink)+dot(px,46,31,sea)+word(px,53,'$'+x.toFixed(1),'white',18)})+word(250,115,L(`另付 $${b} 包装费`,`Add $${b} for packing`)))+formula(`${n}x + ${b} = ${n} × ${x.toFixed(1)} + ${b} = $${(n*x+b).toFixed(2)}`),
 rule:['代入（substitution）时，把字母换成给出的数，再按运算顺序计算。','Substitute the given value for the variable, then follow the order of operations.'],example:['当 x = 1.5 时，3x + 2 = 3 × 1.5 + 2 = 6.5。','When x = 1.5, 3x + 2 = 3 × 1.5 + 2 = 6.5.']},
 {title:['两边一起变','Keep both sides equal'],code:'C2.3',controls:[['盒数','Boxes',2,6,3,1],['散装球','Loose pucks',1,9,5,1],['试一试 x','Try x',1,10,4,1]],
 draw:(k,b,x)=>{const t=(3+(k+b+2)%7)*k+b,v=k*x+b;return parts(k,b,t)+formula(`${k}x + ${b} = ${t}`)+note(L(`代入 ${x} 验算，左边是 ${v}，右边是 ${t}。`,`Test ${x}. Left side ${v}, right side ${t}.`))+formula(v===t?L('相等，找到了！','Equal! Solved.'):v<t?L('左边小了，再加一点。','Left is smaller. Increase x.'):L('左边大了，减小 x。','Left is larger. Decrease x.'))},
 rule:['解方程（equation）时两边做相同的逆运算，最后把解代回去验算。','Undo each operation on both sides of the equation. Check the result by substitution.'],example:['3x + 5 = 23，两边减 5 再除以 3，x = 6。验算 3 × 6 + 5 = 23。','For 3x + 5 = 23, subtract 5, then divide by 3. Check x = 6 with 3 × 6 + 5 = 23.']}
 ],
 questions:[
 ()=>{const a=rand(2,5),b=rand(2,6);return {lab:0,ask:[`${a}x + ${b}x = □x。方框填几？`,`What fills the box in ${a}x + ${b}x = □x?`],answer:a+b,pic:tiles(a,b,true),hint:['每块图块都代表一个 x。','Each tile stands for one x.'],steps:['先数绿色的 x。<br>再把紫色的 x 加进来。','Count the green x tiles.<br>Add the purple ones.'],why:same(`${a}x + ${b}x = ${a+b}x`),skill:eqSkill[0]}},
 ...[false,true].map(decimal=>()=>{const n=rand(2,6),b=rand(2,8),x=decimal?rand(1,4)+rand(1,9)/10:rand(3,9),a=num(n*x+b);return {lab:1,ask:[`x = ${x}，${n}x + ${b} 等于多少？`,`If x = ${x}, find ${n}x + ${b}.`],answer:a,pic:row(`${n} × x`,`+ ${b}`,`x = ${x}`),hint:['数字和字母挨着表示相乘。','A number beside a variable means multiplication.'],steps:[`先算 ${n} × ${x}。<br>再加 ${b}。`,`First multiply ${n} × ${x}.<br>Then add ${b}.`],why:same(`${n} × ${x} + ${b} = ${a}`),skill:eqSkill[1]}}),
 ()=>{let k=rand(2,6),x=rand(3,11),b=rand(1,8),t=k*x+b;return {lab:2,ask:[`${k} 盒相同的冰球和 ${b} 只散装球共 ${t} 只。每盒几只？`,`${k} identical boxes and ${b} loose pucks make ${t} pucks. How many per box?`],answer:x,pic:parts(k,b,t),hint:['先去掉散装球。','Remove the loose pucks first.'],steps:[`盒中的球有 ${t} − ${b} 只。<br>平均分到 ${k} 盒。`,`The boxes contain ${t} − ${b} pucks.<br>Divide equally among ${k} boxes.`],why:same(`x = (${t} − ${b}) ÷ ${k} = ${x}. ${k} × ${x} + ${b} = ${t}`),skill:eqSkill[2]}},
 ()=>{let a=rand(2,5),b=rand(2,5),x=rand(3,10),c=rand(2,8),t=(a+b)*x;return {lab:2,ask:[`解方程 ${a}x + ${b}x = ${t-c} + ${c}。x 是多少？`,`Solve for x in ${a}x + ${b}x = ${t-c} + ${c}.`],answer:x,pic:tiles(a,b,true),hint:['先分别整理等号两边。','Simplify each side first.'],steps:[`左边有 ${a} + ${b} 个 x。<br>右边相加，再除以 x 的个数。`,`Count ${a} + ${b} copies of x on the left.<br>Add the right side, then divide by the number of copies.`],why:same(`x = ${t} ÷ ${a+b} = ${x}. ${a} × ${x} + ${b} × ${x} = ${t}`),skill:eqSkill[2]}}
 ]
})
const signs=['≤','&lt;','≥','&gt;']
const ops=[(a,b)=>a<=b,(a,b)=>a<b,(a,b)=>a>=b,(a,b)=>a>b]
const numberLine=(k,j,trial=-1,hi=12)=>svg(119,line(28,63,474,63)+many(hi+1,i=>{
 const x=28+446*i/hi,yes=ops[j](i,k)
 return line(x,55,x,71)+dot(x,63,9,yes?sea:'#cddfe4')+word(x,101,i,yes?sea:ink,17)+(i===trial?word(x,41,'▼',sun,22):'')
}))
const ineqControls=[['每张票','Price per ticket',2,7,4,1],['比较符号','Compare',signs.map(same),2]]
const domain=['x 是 0 到 12 的整数。','x is a whole number from 0 to 12.']
const ineqSkills=[['检查可行值','Check a possible value'],['找解的边界','Find the boundary'],['在数轴上读解集','Read whole-number solutions']]
register(10,{
 story:['多伦多一所学校举办义演，每张票收入相同，还有 5 加元赞助。要达到目标，至少要卖几张？','A school show in Toronto earns the same amount per ticket plus a $5 donation. What is the fewest tickets needed to reach its goal?'],
 labs:[
 {title:['从目标倒着算','Work backwards'],code:'C2.4',controls:[...ineqControls,['目标对应票数','Target ticket count',2,11,7,1]],
 draw:(a,j,k)=>{let t=a*k+5,s=signs[j];return formula(`${a}x + 5 ${s} ${t}`)+row('− 5',`${a}x ${s} ${t-5}`,'÷ '+a,`x ${s} ${k}`)+numberLine(k,j)+note(L(...domain)+L(' 绿色实点代表可行值。',' Green dots are possible values.'))},
 rule:['解两步不等式（inequality）时，先两边减去同一个数，再同除以正数，符号方向不变。','Subtract the same amount on both sides, then divide by the same positive number. The sign stays the same.'],example:['4x + 5 ≥ 33，先减 5 得 4x ≥ 28，再除以 4 得 x ≥ 7。','For 4x + 5 ≥ 33, subtract 5 to get 4x ≥ 28. Divide by 4 to get x ≥ 7.']},
 {title:['边界也算吗？','Does the boundary count?'],code:'C2.4',controls:[['比较符号','Compare',signs.map(same),3],['试一试 x','Try x',0,12,7,1]],
 draw:(j,x)=>formula(`4x + 5 ${signs[j]} 33`)+numberLine(7,j,x)+formula(`4 × ${x} + 5 = ${4*x+5} · ${ops[j](4*x+5,33)?L('符合','Works'):L('不符合','Does not work')}`)+note(L(...domain)+L(' 试试 7，再换符号。',' Test 7, then change the sign.')),
 rule:['在数轴（number line）上，≤ 和 ≥ 包括相等的点，&lt; 和 &gt; 不包括。','On a number line, ≤ and ≥ include equality. Strict inequalities exclude the boundary.'],example:['4x + 5 &gt; 33 时，7 正好等于边界，最小可行整数是 8。','For 4x + 5 &gt; 33, 7 gives equality, so the smallest possible whole number is 8.']}
 ],
 questions:[
 ()=>{let k=rand(3,9),j=rand(0,3),a=rand(2,6),x=k+rand(-1,1),t=k*a+5;return {lab:1,ask:[`把 x = ${x} 代入 ${a}x + 5 ${signs[j]} ${t}，成立吗？`,`Does x = ${x} satisfy ${a}x + 5 ${signs[j]} ${t}?`],choices:[['成立','Yes'],['不成立','No'],['无法确定','Cannot tell']],answer:ops[j](x,k)?0:1,pic:row(`${a} × ${x}`,'+ 5',signs[j],t),hint:['先算左边，再比较。','Compute the left side, then compare.'],steps:[`先乘 ${a} × ${x}，再加 5。<br>留意符号是否允许相等。`,`Multiply ${a} × ${x} and add 5.<br>Check whether equality is allowed.`],why:[`左边是 ${a*x+5}，${ops[j](x,k)?'符合':'不符合'}条件。`,`The left side is ${a*x+5}. The comparison is ${ops[j](x,k)?'true':'false'}.`],skill:ineqSkills[0]}},
 ...[0,2,1].map(j=>()=>{let a=rand(2,7),b=rand(2,9),k=rand(3,11),t=a*k+b,ans=k-(j===1?1:0);return {lab:0,ask:[`${domain[0]}满足 ${a}x + ${b} ${signs[j]} ${t} 的${j===2?'最小':'最大'}值是多少？`,`${domain[1]} Find the ${j===2?'smallest':'largest'} solution of ${a}x + ${b} ${signs[j]} ${t}.`],answer:ans,pic:row(`${a}x`,`+ ${b}`,signs[j],t),hint:['两边同时去掉固定的部分。','Remove the fixed amount from both sides.'],steps:[`先算 (${t} − ${b}) ÷ ${a}，找到相等的位置。<br>检查边界能不能选，再按符号找极值。`,`Find the equality point with (${t} − ${b}) ÷ ${a}.<br>Check whether the sign allows equality, then choose the extreme.`],why:[`x ${signs[j]} ${k}，所以答案是 ${ans}。`,`x ${signs[j]} ${k}, so the answer is ${ans}.`],skill:ineqSkills[1]}}),
 ()=>{let k=rand(3,8),a=rand(2,7),b=rand(2,9),t=a*k+b;return {lab:1,ask:[`义演最多卖 12 张票。每张 $${a}，另有 $${b} 赞助。总收入要超过 $${t}，有几种卖票张数？`,`There are 12 tickets at $${a} each plus a $${b} donation. How many different ticket counts give more than $${t}?`],answer:12-k,pic:numberLine(12,3),hint:['数一数可行的整数点。','Count the whole-number points that work.'],steps:[`先解 ${a}x + ${b} &gt; ${t}。<br>从刚超过边界的整数数到 12，包含 12。`,`Solve ${a}x + ${b} &gt; ${t}.<br>Count from the first whole number above the boundary through 12.`],why:[`x &gt; ${k}，从 ${k+1} 到 12 共 ${12-k} 种。`,`x &gt; ${k}. From ${k+1} to 12 there are ${12-k} choices.`],skill:ineqSkills[2]}}
 ]
})
const block=(x,y,w,c,t)=>box(x,y,w,39,c,8)+box(x+17,y+34,27,11,c,4)+word(x+13,y+26,t,'#fff',18,'start')
const trace=(n,k,b,strict)=>{let total=0,seq=[]
 for(let i=1;i<=n;i++){total+=(strict?i>k:i>=k)?b:1;seq.push(total)}
 return seq
}
const runPic=(n,k,b,strict)=>{
 const seq=trace(n,k,b,strict),op=strict?'&gt;':'≥'
 return svg(290,block(10,8,261,ink,L('得分设为 0','Set score to 0'))+
 block(10,54,261,grape,L(`i 从 1 数到 ${n}`,`For i from 1 to ${n}`))+box(10,80,19,192,grape)+box(10,266,261,13,grape)+
 block(34,101,237,sun,L(`如果 i ${op} ${k}`,`If i ${op} ${k}`))+box(34,139,14,117,sun)+
 block(54,145,199,sea,L(`得分加 ${b}`,`Add ${b} to score`))+block(34,190,237,sun,L('否则','Else'))+block(54,231,199,sea,L('得分加 1','Add 1 to score'))+
 word(322,27,'i')+word(379,27,L('本轮','Add'))+word(452,27,L('累计','Score'))+
 seq.map((s,i)=>{let add=s-(seq[i-1]||0);return box(296,35+31*i,195,29,add===1?'#eef4fb':ice,5)+word(322,56+31*i,i+1)+word(379,56+31*i,'+'+add,sea)+word(452,56+31*i,s)}).join(''))
}
const simpleCode=(n,b,total)=>svg(152,block(108,4,284,ink,`S = ${total}`)+block(108,52,284,grape,`× ${n}`)+block(134,98,257,sea,`S = S + ${b}`))
const scoreSkills=[['按顺序执行','Run instructions in order'],['跟踪循环','Trace a loop'],['判断条件','Test a condition'],['修改与调试','Modify and debug'],['减少重复运算','Reduce repeated operations']]
register(11,{
 story:['渥太华的冰球训练营需要一块记分牌。每轮都得分，达到指定轮次后还有加成。你能给记分牌编个程序吗？','An Ottawa hockey camp needs a scoreboard. Every round earns points, with extra points starting at a chosen round. Can you program it?'],
 labs:[
 {title:['搭一个计分循环','Build a scoring loop'],code:'C3.1',controls:[['轮数','Rounds',2,8,6,1],['从第几轮加成','Bonus starts',1,8,4,1],['加成轮得分','Points in bonus rounds',2,5,3,1]],
 draw:(n,k,b)=>runPic(n,k,b,false)+formula(L('自动运行 · 总得分 ','Auto-run · Final score ')+trace(n,k,b,false).at(-1)),
 rule:['循环（loop）每轮执行一次条件判断（if/else），只运行符合条件的分支。','A loop tests the if/else condition each round and runs only the matching branch.'],example:['i 从 1 到 4，若 i ≥ 3 得 2 分，否则得 1 分，共 1 + 1 + 2 + 2 = 6 分。','For i from 1 to 4, add 2 if i ≥ 3 and 1 otherwise. Total = 1 + 1 + 2 + 2 = 6.']},
 {title:['修改条件，比较结果','Change the condition'],code:'C3.2',controls:[['判断积木','Test block',[['i ≥ k','i ≥ k'],['i > k','i > k']],0],['临界轮 k','Threshold k',1,6,3,1]],
 draw:(strict,k)=>runPic(6,k,3,strict)+note(L(`看第 ${k} 轮，换一个符号试试。`,`Watch round ${k} when you switch the sign.`))+formula(`≥  ·  ${trace(6,k,3,0).at(-1)}    /    &gt;  ·  ${trace(6,k,3,1).at(-1)}`),
 rule:['调试（debugging）时，试试刚好达到条件边界的输入，核对程序走了哪条分支。','When debugging, test the boundary input to check which branch runs.'],example:['第 3 轮满足 i ≥ 3，却不满足 i &gt; 3。如果奖励从第 3 轮开始，就用 ≥。','Round 3 meets i ≥ 3 but fails i &gt; 3. Use ≥ when rewards start in round 3.']},
 {title:['让程序少算几次','Do less work'],code:'C3.2',controls:[['程序','Program',[['重复加','Repeated addition'],['直接乘','One multiplication']],0],['相同的轮数','Equal rounds',2,8,5,1],['每轮得分','Points per round',2,8,3,1]],
 draw:(fast,n,b)=> (fast?svg(110,block(85,24,330,sea,`S = ${n} × ${b}`)):simpleCode(n,b,0))+formula(`${fast?n+' × '+b:Array(n).fill(b).join(' + ')} = ${n*b}`)+note(fast?L('只需 1 次乘法。','Just 1 multiplication.'):L(`从 0 开始加 ${n} 次。`,`Starting at 0, add ${n} times.`)),
 rule:['每轮加同一个数，改用一次乘法能减少运算次数，提高效率（efficiency）。','When each round adds the same amount, one multiplication can replace repeated additions.'],example:['从 0 开始加 5 次 3，可以改成 5 × 3 = 15。','Starting at 0, add 3 five times or use 5 × 3 = 15.']}
 ],
 questions:[
 ()=>{let a=rand(1,8),b=rand(2,9);return {lab:0,ask:[`程序先把 S 设成 ${a}，再执行 S = S + ${b}。S 变成几？`,`Set S to ${a}, then run S = S + ${b}. What is S now?`],answer:a+b,pic:row(`S = ${a}`,`+ ${b}`,'S = ?'),hint:['记住最初的分数。','Keep the starting score in mind.'],steps:[`先读出原来的 S。<br>给它加 ${b}，再写回 S。`,`Read the old S.<br>Add ${b} and store the new S.`],why:same(`${a} + ${b} = ${a+b}`),skill:scoreSkills[0]}},
 ()=>{let a=rand(1,7),n=rand(3,8),b=rand(2,5);return {lab:0,ask:[`S 从 ${a} 开始。把加 ${b} 的积木运行 ${n} 次。最后 S 是多少？`,`S starts at ${a}. Run the add-${b} block ${n} times. Find the final score.`],figure:simpleCode(n,b,a),answer:a+n*b,pic:row(a,...Array(n).fill(`+${b}`)),hint:['初始值只用一次。','Use the starting value only once.'],steps:[`算 ${n} × ${b} 得到累计加分。<br>再加最初的 ${a}。`,`Find the points added with ${n} × ${b}.<br>Include the initial ${a}.`],why:same(`${a} + ${n} × ${b} = ${a+n*b}`),skill:scoreSkills[1]}},
 ()=>{let n=rand(4,7),k=rand(2,n-1),b=rand(2,4);return {lab:0,ask:[`S 从 0 开始。i 从 1 到 ${n}，若 i ≥ ${k} 则加 ${b}，否则加 1。最后 S 是多少？`,`Start at 0. For i from 1 to ${n}, add ${b} if i ≥ ${k}, else add 1. What is the final score?`],answer:(k-1)+(n-k+1)*b,pic:row(...Array.from({length:n},(_,i)=>i+1===k?`[${k}]`:i+1)),hint:['标出来的那轮也算加成。','The marked round gets the bonus too.'],steps:[`第 1 到 ${k-1} 轮各加 1。<br>从第 ${k} 轮起，每轮只加 ${b}，最后合计。`,`Add 1 for rounds 1 to ${k-1}.<br>From round ${k}, add only ${b} per round. Combine the totals.`],why:same(`${k-1} + ${n-k+1} × ${b} = ${k-1+(n-k+1)*b}`),skill:scoreSkills[2]}},
 ()=>{let k=rand(2,6),b=rand(3,7);return {lab:1,ask:[`第 1 到 8 轮，若 i &gt; ${k} 加 ${b}，否则加 1。把 &gt; 改为 ≥ 后，总分增加几分？`,`For rounds 1 to 8, add ${b} if i &gt; ${k} and 1 otherwise. How much does the total rise if &gt; becomes ≥?`],answer:b-1,pic:row(k-1,`[${k}]`,k+1),hint:['只找走了不同分支的那一轮。','Find the one round that switches branches.'],steps:[`检查 i = ${k} 时，旧程序加几分。<br>用新分数减旧分数。`,`Check what the old code added when i = ${k}.<br>Subtract that from the new points for the same round.`],why:[`只有第 ${k} 轮变化，增加 ${b} − 1 = ${b-1} 分。`,`Only round ${k} changes, for a gain of ${b} − 1 = ${b-1}.`],skill:scoreSkills[3]}},
 ()=>{let n=rand(4,8),b=rand(2,4),a=rand(1,3);return {lab:2,ask:[`S 从 ${a} 开始，连续 ${n} 轮各加 ${b}。哪一条指令能代替整个循环，保留同样的结果？`,`S starts at ${a}. Each of ${n} rounds adds ${b}. Which single instruction can replace the loop without changing the result?`],answer:0,choices:[`S = S + ${n} × ${b}`,`S = ${n} × ${b}`,`S = (S + ${b}) × ${n}`].map(same),pic:simpleCode(n,b,a),hint:['既要保留原始分数，又不能让它重复。','Keep the starting score, but only once.'],steps:['先用乘法求全部加分。<br>检查选项中哪条只加了一次原始分数。','Use multiplication for all the added points.<br>Find the option that includes the old S just once.'],why:same(`S = ${a} + ${n} × ${b} = ${a+n*b}`),skill:scoreSkills[4]}}
 ]
})
const apples=(need,bags,cap)=>{let count=bags*cap,scale=392/Math.max(need,count)
 return svg(162,word(250,24,L('橙色是需求，绿色是供应','Orange is demand. Green is supply.'))+box(17,44,need*scale,32,'#ffbe7e',2)+word(need*scale+30,68,need,sun,20,'start')+many(bags,i=>box(17+i*cap*scale,98,cap*scale,32,i%2?sea:'#4cbeb1',0))+word(count*scale+30,122,count,sea,20,'start'))}
const modelSkills=[['选择有用数据','Choose relevant data'],['用假设估算需求','Estimate demand'],['按整袋采购','Buy whole bags'],['检查预算','Check the budget'],['调整模型','Refine the model']]
register(12,{
 story:['安省一所小学要办运动会。小枫负责苹果摊，苹果按整袋卖。怎样让每人都有苹果，又尽量少剩？','It’s field day at an Ontario school. Maple buys apples in full bags. How can everyone get an apple with as few leftovers as possible?'],
 labs:[
 {title:['决定要解决的问题','Choose the goal'],code:'C4',controls:[['目标','Goal',[['人人有份，剩余最少','Feed everyone with least surplus'],['预算内买最多','Get the most within budget']],0],['参与人数','People',18,60,38,1],['预算加元','Budget in dollars',10,60,30,5]],
 draw:(goal,n,budget)=>{let bags=goal?Math.floor(budget/5):Math.ceil(n/8)
 return note(L('假设每人 1 个，每袋 8 个，售价 $5。','Assume one each. A bag of 8 costs $5.'))+apples(n,bags,8)+formula(L(`${bags} 袋 · $${bags*5}`,`${bags} bags · $${bags*5}`))+note((bags*5>budget?L('超出预算。','Over budget. '):L('预算够用。','Within budget. '))+(bags*8>=n?L(`剩 ${bags*8-n} 个。`,`${bags*8-n} left.`):L(`还缺 ${n-bags*8} 个。`,`Short by ${n-bags*8}.`)))},
 rule:['做数学建模（mathematical modelling）先确定目标和限制条件，检查能否兼顾。','In mathematical modelling, choose a goal and check that the plan meets the constraints.'],example:['38 人各 1 个。每袋 8 个，要 5 袋，花 $25，剩 2 个。若预算只有 $20，原方案行不通。','For 38 people, five bags of 8 cost $25 and leave 2 apples. A $20 budget cannot cover this plan.']},
 {title:['建立采购模型','Build a shopping model'],code:'C4',controls:[['预计人数','Expected people',12,64,38,1],['每人苹果数','Apples each',1,2,1,1],['每袋苹果数','Apples per bag',5,12,8,1]],
 draw:(n,r,c)=>{let need=n*r,bags=Math.ceil(need/c);return apples(need,bags,c)+formula(`${n} × ${r} = ${need}`)+note(L(`至少买 ${bags} 袋，${bags} × ${c} = ${bags*c}，剩 ${bags*c-need} 个。`,`Buy at least ${bags} bags. ${bags} × ${c} = ${bags*c}, leaving ${bags*c-need}.`))},
 rule:['写清假设（assumption），用人数乘每人份量求需求，再按整袋向上取整。','State assumptions. Multiply attendance by apples per person, then round the number of bags up.'],example:['27 人各 2 个，需要 54 个。每袋 10 个，5 袋不够，买 6 袋。','27 people need 2 each, or 54 apples. Five bags of 10 fall short, so buy six.']},
 {title:['用实际人数改进方案','Test and improve the plan'],code:'C4',controls:[['购买袋数','Bags to buy',3,9,5,1],['实际人数','Actual attendance',25,60,43,1],['预算加元','Budget in dollars',15,45,30,5]],
 draw:(bags,n,budget)=>{const d=bags*8-n,extra=budget-bags*5;return apples(n,bags,8)+formula(L(`每袋 8 个，$5 · 花费 $${bags*5}`,`8 per bag at $5 · Cost $${bags*5}`))+note((d<0?L(`差 ${-d} 个。`,`Short by ${-d}. `):L(`多 ${d} 个。`,`${d} left. `))+(extra<0?L(`超出预算 $${-extra}。`,`Over by $${-extra}. `):L(`预算剩 $${extra}。`,`Budget left $${extra}. `))+(d>=0&&extra>=0&&d<8?L('这是满足条件的最少袋数！','Fewest bags that work!'):Math.ceil(n/8)*5>budget?L('试试申请更多预算。','Try a larger budget.'):L('试着调整袋数。','Try another bag count.')))},
 rule:['用实际数据检验（test）预测，检查人数和预算，再调整方案。','Test predictions with actual attendance. Check supply and cost, then adjust the plan.'],example:['预计 38 人买了 5 袋。实际来 43 人，差 3 个。再买一袋需多花 $5。','Five bags cover the expected 38 people. If 43 arrive, we are short by 3. One extra bag costs $5.']}
 ],
 questions:[
 ()=>{let c=rand(6,10);return {lab:0,ask:[`每人 1 个苹果，每袋 ${c} 个。要算最少买几袋，还需要哪条信息？`,`Each person gets one apple. There are ${c} apples per bag. What else determines the fewest bags to buy?`],answer:0,choices:[['参加人数','Attendance'],['比赛时长','Event length'],['每袋价格','Price per bag']],pic:[row('？','× 1','需求'),row('?','× 1','Demand')],hint:['先想想总需求从哪里来。','Think about what determines demand.'],steps:['这次只问数量。<br>找一个能决定要分出多少份的数据。','Only the quantity matters here.<br>Which input tells you how many servings are needed?'],why:['参加人数决定总需求，再除以每袋数量并向上取整。','Attendance sets demand. Divide by the bag size and round up.'],skill:modelSkills[0]}},
 ()=>{let n=rand(16,36),g=rand(2,7);return {lab:1,ask:[`${n} 名学生和 ${g} 名老师每人拿 2 个苹果。共需要几个？`,`${n} students and ${g} teachers each get 2 apples. How many apples are needed?`],answer:(n+g)*2,pic:row(`(${n} + ${g})`,'× 2','?'),hint:['别忘了老师也参加。','Include the teachers too.'],steps:['先把两组人数相加。<br>每个人都要 2 个。','Add the two group sizes first.<br>Allow two for every person.'],why:same(`(${n} + ${g}) × 2 = ${(n+g)*2}`),skill:modelSkills[1]}},
 ()=>{let c=rand(6,10),k=rand(3,8),n=c*k+rand(1,c-1);return {lab:1,ask:[`需要 ${n} 个苹果，只卖整袋，每袋 ${c} 个。至少买几袋？`,`You need ${n} apples. Only full bags of ${c} are sold. What is the minimum number of bags?`],answer:k+1,pic:row(`${n} ÷ ${c}`,'?'),hint:['有余数就还差一些。','A remainder means you still need apples.'],steps:['先做整数除法。<br>若有剩余需求，就要多买一袋。','Divide and check the remainder.<br>If some demand remains, add a bag.'],why:[`${k} 袋只有 ${k*c} 个，要 ${k+1} 袋。`,`${k} bags give ${k*c} apples. You need ${k+1} bags.`],skill:modelSkills[2]}},
 ()=>{let price=rand(4,8),k=rand(3,8),budget=price*k+rand(1,price-1),cap=rand(6,10);return {lab:2,ask:[`每袋 ${cap} 个，$${price} 一袋。用 $${budget} 最多买到多少个苹果？`,`A bag of ${cap} costs $${price}. How many apples can you buy at most with $${budget}?`],answer:k*cap,pic:row(`$${budget} ÷ $${price}`,'?','× '+cap),hint:['先找买得起的整袋数。','Count only the bags you can afford.'],steps:[`算 ${budget} ÷ ${price}，只取整数部分。<br>再乘每袋的苹果数。`,`Take the whole part of ${budget} ÷ ${price}.<br>Multiply by the apples per bag.`],why:same(`${k} × $${price} = $${k*price}. ${k} × ${cap} = ${k*cap}`),skill:modelSkills[3]}},
 ()=>{let k=rand(3,6),extra=rand(2,4),n=k*8-rand(1,4),actual=8*(k+extra)-rand(1,7),price=rand(4,7);return {lab:2,ask:[`预计 ${n} 人，已买 ${k} 袋。实际来 ${actual} 人，每人 1 个。每袋 8 个，售价 $${price}。至少要再花多少加元？`,`For ${n} expected guests you bought ${k} bags. Now ${actual} people need one apple each. Bags of 8 cost $${price}. What is the minimum extra cost?`],unit:['加元','CAD'],answer:extra*price,pic:row(`${k} × 8`,`${actual} − ?`,`× $${price}`),hint:['先用上原来买的所有苹果。','Use all the apples already purchased.'],steps:[`先求差额 ${actual} − ${k} × 8。<br>除以 8 后向上取整，再乘每袋价格。`,`Find the shortage, ${actual} − ${k} × 8.<br>Divide by 8, round up, then multiply by the bag price.`],why:[`缺 ${actual-k*8} 个，补 ${extra} 袋要 $${extra*price}。`,`The shortage is ${actual-k*8} apples. ${extra} extra bags cost $${extra*price}.`],skill:modelSkills[4]}}
 ]
})
})()
