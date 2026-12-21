;(function(){
'use strict'
const ink='#143451',teal='#00786d',plum='#703fba',rust='#b34e0f'
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const pick=xs=>xs[rand(0,xs.length-1)]
const r=x=>+x.toFixed(5)
const pair=s=>[String(s),String(s)]
const svg=(b,h=250,w=500)=>`<svg viewBox="0 0 ${w} ${h}" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`
const txt=(x,y,s,c=ink,f=18)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${f}" font-weight="700" text-anchor="middle">${s}</text>`
const line=(x,y,u,v,c=ink,d=2)=>`<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${d}"/>`
const poly=(pts,bg,c=teal)=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${bg}" stroke="${c}" stroke-width="2"/>`
const rect=(x,y,w,h,bg,c=teal)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}" stroke="${c}" stroke-width="2"/>`
const dot=(x,y,c=teal)=>`<circle cx="${x}" cy="${y}" r="4.8" fill="${c}"/>`
const note=(eq,caption='')=>`<div class="mathline">${eq}</div>${caption?`<div class="labNote">${caption}</div>`:''}`
const tile=s=>`<span class="labTile">${s}</span>`
const q=(lab,skill,ask,answer,unit,pic,hint,steps,why)=>({lab,skill,ask,answer,unit:pair(unit),pic,hint,steps,why:typeof why==='string'?pair(why):why})
const add=(n,code,title,story,labs,questions)=>registerGrade(8,n,3,code,title,{story,labs,questions})
const lab=(code,title,controls,draw,rule,example)=>({code,title,controls,draw,rule,example})
const rad=angle=>angle*Math.PI/180
function fan(n){
 const interior=180-360/n,count=Math.floor(360/interior),gap=r(360-count*interior)
 // Walk the same polygon edge by edge, then rotate around the shared corner.
 const size=100*Math.sin(Math.PI/n)
 let x=0,y=0
 const pts=Array.from({length:n},(_,i)=>{
  const p=[x,y];x+=size*Math.cos(2*Math.PI*i/n);y+=size*Math.sin(2*Math.PI*i/n);return p
 })
 const pieces=times(count,i=>`<g transform="rotate(${interior*i})">${poly(pts,['#97e8d7','#ffe19b','#b8d9ff'][i%3])}</g>`)
 return svg(`<g transform="translate(134 116)">${pieces}${dot(0,0,ink)}</g>`+
 txt(375,85,`${count} × ${interior}°`,ink,24)+txt(375,126,`= ${r(360-gap)}°`,teal,25)+
 txt(375,172,gap?L(`空隙 ${gap}°`,`Gap ${gap}°`):L('正好铺满','Fits exactly'),gap?rust:teal,21),230)
}
const scales=['1 ∶ 25','1 ∶ 50','1 ∶ 100','1 ∶ 200']
function plans(w,d,i){
 const den=[25,50,100,200][i],k=14,h=3
 const view=(cx,a,b,name,col)=>rect(cx-a*k/2,141-b*k,a*k,b*k,col)+txt(cx,171,name)+txt(cx,201,`${a} × ${b} cm`,teal)
 return svg(view(82,w,d,L('俯视','Top'),'#b1eee3')+view(250,w,h,L('正视','Front'),'#ffe2b5')+view(418,d,h,L('侧视','Side'),'#e0ceff'),218)+
 note(`${w*den/100} m × ${d*den/100} m × ${h*den/100} m`,L(`实际占地 ${w*d*den**2/10000} m²。试着把三张图拼成一个长方体。`,`Actual footprint ${w*d*den**2/10000} m². Use the three views to build a box.`))
}
add(15,'E1.1–E1.3',['铺砖与比例模型','Tiling and scale models'],
 ['多伦多的社区中心想搭一个迷你展馆。小枫要先选能铺满地面的砖，再根据三视图做模型。','A Toronto community centre needs a miniature pavilion. Maple needs tiles that fit together and three views to build a model.'],[
 lab('E1.1',['旋转拼砖','Rotate the tiles'],[['正多边形','Regular tile',[[ '正三角形','Triangle'],['正方形','Square'],['正五边形','Pentagon'],['正六边形','Hexagon'],['正八边形','Octagon']],2]],
 i=>{const n=[3,4,5,6,8][i];return fan(n)+note(L(`每次绕同一顶点旋转 ${180-360/n}°。`,`Rotate each tile ${180-360/n}° about the same vertex.`))},
 ['密铺（tessellation）时，顶点周围恰好是 360°，图案可以平移、旋转或翻转。','In a tessellation, angles around each vertex fill 360°. Tiles can slide, turn or flip.'],
 ['正六边形的内角是 120°，3 块正好拼成 360°，再平移铺开。','Three 120° hexagon corners make 360°. Translate the pattern to cover the floor.']),
 lab('E1.2, E1.3',['三视图与比例尺','Views and scale'],[['模型宽度','Model width',2,9,6],['模型深度','Model depth',2,8,4],['比例尺','Scale',scales,1]],plans,
 ['按比例尺（scale）1 ∶ k 还原模型，长度乘 k，面积乘 k²。','At a scale of 1 to k, multiply lengths by k and areas by k² to get actual sizes.'],
 ['1 ∶ 50 时，6 cm × 4 cm 的俯视图对应 3 m × 2 m；换成 1 ∶ 100，要画 3 cm × 2 cm。','At 1 to 50, a 6 cm by 4 cm plan means 3 m by 2 m. At 1 to 100, redraw it as 3 cm by 2 cm.'])
 ],[
 ()=>{const a=pick([60,90,120]);return q(0,['密铺','Tiling'],[`每块砖在交点处的角是 ${a}°。几块能围满一圈？`,`Each tile makes a ${a}° angle at the vertex. How many fill a full turn?`],360/a,'',svg(`<circle cx="250" cy="60" r="48" stroke="${teal}" fill="#d0f7ef" stroke-width="3"/>`+txt(250,66,'360°'),120),['看看一整圈有多少度。','Think about a full turn.'],['用整圈的度数除以一块砖的角度。','Divide the full turn by one angle.'],`360° ÷ ${a}° = ${360/a}`)},
 ()=>{const n=pick([4,5,7,8]),a=rand(2,4);return q(1,['侧视图','Side view'],[`长方体俯视图的深度是 ${n} cm，正视图的高度是 ${a} cm。侧视图面积是多少？`,`A box is ${n} cm deep in the top view and ${a} cm tall in the front view. What is the side view area?`],n*a,'cm²',svg(rect(250-11*n,65-a*11,22*n,22*a,'#e4d8fc')+txt(250,72,`${n} × ${a}`),136),['从侧面看到深度和高度。','The side shows depth and height.'],['找出这两条边，再把它们相乘。','Identify the two side lengths and multiply them.'],`${n} × ${a} = ${n*a} cm²`)},
 ()=>{const s=pick([50,100,200]),a=rand(2,9);return q(1,['实际长度','Actual length'],[`图上 ${a} cm，比例尺 1 ∶ ${s}。实际是多少米？`,`A plan shows ${a} cm at a scale of 1 to ${s}. How many metres is that?`],a*s/100,'m',tile(`1 cm → ${s} cm`),['先统一用厘米。','Stay in centimetres at first.'],['图上长度乘比例尺的后项，再除以 100。','Multiply by the scale factor, then divide by 100.'],`${a} × ${s} ÷ 100 = ${a*s/100} m`)},
 ()=>{const a=rand(2,7),s=pick([25,50,100]),m=pick([2,4]);return q(1,['更换比例尺','Redrawing'],[`1 ∶ ${s} 的图上长 ${a*m} cm，改成 1 ∶ ${s*m}，图上长多少厘米？`,`A length is ${a*m} cm on a 1 to ${s} plan. Redraw at 1 to ${s*m}. How long is it now?`],a,'cm',tile(`${a*m} cm → ? cm`),['两张图代表相同的实际长度。','The real length stays the same.'],['还原实际长度，再除以新的比例因子。','Recover the real length, then divide by the new scale factor.'],`${a*m} × ${s} ÷ ${s*m} = ${a} cm`)},
 ()=>{const a=rand(3,9),b=rand(2,7),k=pick([50,100,200]);return q(1,['面积与比例','Area and scale'],[`矩形地面图为 ${a} cm × ${b} cm，比例尺 1 ∶ ${k}。实际面积是多少平方米？`,`A rectangular floor plan measures ${a} cm by ${b} cm at a scale of 1 to ${k}. What is the actual area in square metres?`],a*b*k*k/10000,'m²',tile(`(${a} × ${k}) × (${b} × ${k})`),['长和宽都要放大。','Scale both dimensions.'],['把实际长、宽分别换成米，再相乘。','Convert each actual length to metres before multiplying.'],`${a*k/100} m × ${b*k/100} m = ${a*b*k*k/10000} m²`)}
 ])


const T=(a,b,i)=>[[a+2,b-1],[-a,b],[-b,a],[2*a,2*b],[2*(-b),2*a]][i]
const xy=pt=>`(${pt.join(', ')})`
const moves=[['右移 2，下移 1','2 right, 1 down'],['沿 y 轴翻转','Reflect in y-axis'],['绕原点逆时针转 90°','90° CCW about O'],['从原点放大 2 倍','Dilate by 2 from O'],['绕原点逆转 90° 再放大 2 倍','90° CCW then double about O']]
function graph(x,y,i){
 const s=19,to=([a,b])=>[250+s*a,154-s*b],p=[[x,y],[x+1,y],[x,y+1]],u=p.map(v=>T(...v,i))
 return svg(times(15,j=>line(117,21+s*j,383,21+s*j,'#cfdee9',1)+line(117+s*j,21,117+s*j,287,'#cfdee9',1))+
 line(105,154,395,154)+line(250,11,250,295)+txt(410,159,'x')+txt(267,17,'y')+txt(238,172,'0')+
 [-6,-4,-2,2,4,6].map(n=>txt(250+s*n,173,n,ink,14)+txt(235,159-s*n,n,ink,14)).join('')+
 poly(p.map(to),'#75d3c8a0')+poly(u.map(to),'#bd9bff99',plum)+dot(...to(p[0]))+dot(...to(u[0]),plum)+
 txt(58,88,'A',teal,22)+txt(58,116,xy(p[0]),teal)+txt(443,88,'A′',plum,22)+txt(443,116,xy(u[0]),plum),306)+note(['(x + 2, y − 1)','(−x, y)','(−y, x)','(2x, 2y)','(−2y, 2x)'][i])
}
const moveQuiz=(i,axis,name,f,tip,how,exp)=>()=>{
 const x=pick([-4,-3,-2,-1,1,2,3,4]),y=pick([-4,-3,-2,-1,1,2,3,4].filter(v=>Math.abs(v)!==Math.abs(x)))
 const xy0=xy([x,y]),v=f(x,y)
 return q(0,name,[`点 A${xy0} ${exp[0]}。新点的 ${axis} 坐标是多少？`,`Point A${xy0} ${exp[1]}. What is its new ${axis}-coordinate?`],v[axis==='x'?0:1],'',tile(xy0+' → '+['(x + 2, y − 1)','(−x, y)','(−y, x)','(2x, 2y)','(−2y, 2x)'][i]),tip,how,`${xy0} → ${xy(v)}`)
}
add(16,'E1.4',['坐标变换接力','Coordinate transformations'],
 ['渥太华的冰舞队要在冰场上画三角形。小枫把冰场中心标成原点，试着预测转身和放大后的新队形。','An Ottawa skating team starts in a triangle. Put the origin at centre ice and predict where a turn or a dilation takes the team.'],[
 lab('E1.4',['预测新坐标','Predict the image'],[['起点 x','Starting x',-3,2,2],['起点 y','Starting y',-3,2,1],['变换','Transformation',moves,2]],graph,
 ['坐标变换（transformation）要对每个顶点用同一条规则，组合变换则按顺序一步步做。','Use the same transformation for every vertex. Apply combined transformations in order.'],
 ['(2, 1) 绕原点逆时针转 90° 到 (−1, 2)，再从原点放大 2 倍到 (−2, 4)。','Turn (2, 1) 90° counterclockwise about the origin to get (−1, 2), then double from the origin to reach (−2, 4).'])
 ],[
 moveQuiz(0,'y',['平移','Translation'],(a,b)=>T(a,b,0),['上、下移动改变 y。','Vertical moves change y.'],['找原来的 y，下移就减 1。','Use the old y and subtract one for the move down.'],['向右移 2、向下移 1','moves 2 right and 1 down']),
 moveQuiz(1,'x',['翻转','Reflection'],(a,b)=>T(a,b,1),['y 轴是一面竖直的镜子。','Use the y-axis as a vertical mirror.'],['到 y 轴的距离不变，左右互换，x 变号。','Keep the distance to the y-axis but swap sides. Reverse the sign of x.'],['沿 y 轴翻转','is reflected across the y-axis']),
 moveQuiz(3,'y',['放大','Dilation'],(a,b)=>T(a,b,3),['从原点量起。','Measure from the origin.'],['两个坐标都乘比例因子，取第二个数。','Multiply both coordinates by the scale factor and use the second number.'],['以原点为中心放大到 2 倍','is dilated by a factor of 2 about the origin']),
 moveQuiz(2,'x',['旋转','Rotation'],(a,b)=>T(a,b,2),['想象正上方的点转到左边。','A point above the origin turns to the left.'],['先交换两个坐标，再把第一个数变号。','Swap the coordinates, then change the sign of the first.'],['绕原点逆时针转 90°','turns 90° counterclockwise about the origin']),
 moveQuiz(4,'x',['组合变换','Combining transformations'],(a,b)=>T(a,b,4),['先转，再放大。','Turn first, then enlarge.'],['转动后新 x 等于原来 y 的相反数。再把这个数乘 2。','After the turn, x is the opposite of the original y. Double that number.'],['绕原点逆时针转 90°，再以原点为中心放大到 2 倍','turns 90° counterclockwise about the origin, then doubles in size from the origin'])
 ])
const powers=[-12,-9,-6,-3,0,3,6,9,12],symbols=['pm','nm','μm','mm','m','km','Mm','Gm','Tm']
const sup=v=>String(v).split('').map(x=>x==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[x]).join('')
const names=[['皮米','picometres'],['纳米','nanometres'],['微米','micrometres'],['毫米','millimetres'],['米','metres'],['千米','kilometres'],['兆米','megametres'],['吉米','gigametres'],['太米','terametres']]
const ladder=(i,j)=>svg(line(26,58,474,58,ink)+times(9,k=>{
 const x=30+k*55,c=k===i?teal:k===j?plum:ink
 return txt(x,30,symbols[k],c,18)+dot(x,58,c)+txt(x,89,'10'+sup(powers[k]),c,16)
})+(i===j?'':line(30+i*55,58,30+j*55,58,plum,4)),105)
function convert(a,i,j){
 const e=powers[i]-powers[j],num=a*10**e
 const result=e>8||e< -4?`${a} × 10${sup(e)}`:num.toLocaleString('en-CA',{maximumFractionDigits:6})
 return ladder(i,j)+note(`${a} ${symbols[i]} = ${result} ${symbols[j]}`,L(`指数差为 ${powers[i]} − (${powers[j]}) = ${e}。每一格相差 1,000 倍。`,`Exponent difference ${powers[i]} − (${powers[j]}) = ${e}. Each step is a factor of 1,000.`))
}
const pq=(i,j,kind=0)=>()=>{
 const a=rand(2,9),from=symbols[i],to=symbols[j],e=powers[i]-powers[j]
 const stmt=`${a} ${from} = ${kind?`${a} × 10<sup>?</sup>`:'?'} ${to}`
 return q(0,kind?['指数差','Exponent difference']:['换算长度','Convert lengths'],[stmt+(kind?'，问号处的指数是多少？':'，问号是多少？'),stmt+(kind?'. Find the missing exponent.':'. Find the missing value.')],kind?e:r(a*10**e),kind?'':to,ladder(i,j),['先在图上找到两个单位。','Locate both units on the scale.'],['起始单位的指数减去目标单位的指数。用 10 的这个次方作换算因子。','Subtract the target exponent from the starting exponent. Use that power of ten as the conversion factor.'],`${a} ${from} = ${a} × 10${sup(e)} ${to}`+(kind?'':` = ${r(a*10**e)} ${to}`))
}
add(17,'E2.1',['从皮米到太米','Pico to tera'],
 ['在安省科学馆的想象展厅里，小枫用一把特殊的尺子量微粒和行星间的距离。这把尺子每走一格就放大 1,000 倍。','Imagine an Ontario science exhibit with a ruler for particles and planets. Every step on the ruler changes the scale by a factor of 1,000.'],[
 lab('E2.1',['单位的指数阶梯','Metric powers of ten'],[['数量','Amount',1,9,3],['原单位','From',names.map((n,i)=>n.map(t=>t+' · '+symbols[i])),2],['换成','To',names.map((n,i)=>n.map(t=>t+' · '+symbols[i])),1]],convert,
 ['公制前缀（metric prefix）代表 10 的幂，换算用原指数减去目标指数。','Metric prefixes stand for powers of ten. Subtract the new exponent from the original one to convert.'],
 ['1 μm = 10⁻⁶ m，1 nm = 10⁻⁹ m，所以 2 μm = 2 × 10³ nm = 2,000 nm。','1 μm = 10⁻⁶ m and 1 nm = 10⁻⁹ m. So 2 μm = 2 × 10³ nm = 2,000 nm.'])
 ],[pq(6,5),pq(1,0),pq(1,2),pq(8,6),pq(2,7,1)])


function parallel(a,dim=false){
 const dx=55/Math.tan(rad(a)),x=250+dx,u=250-dx
 const wedge=(cx,cy,deg,c,s)=>`<path d="M${cx} ${cy}l38 0a38 38 0 0 0 ${38*Math.cos(rad(deg))-38} ${-38*Math.sin(rad(deg))}Z" fill="${c}"/>`+txt(cx+62*Math.cos(rad(deg/2)),cy-62*Math.sin(rad(deg/2)),s)
 return svg(wedge(x,76,a,'#a3f1d6',a+'°')+wedge(u,186,a,'#b3eee7',dim?'?':a+'°')+
 line(25,76,475,76)+line(25,186,475,186)+line(250+112/Math.tan(rad(a)),19,250-112/Math.tan(rad(a)),243,plum,3)+
 txt(70,64,'ℓ₁')+txt(70,174,'ℓ₂')+txt(430,142,'ℓ₁ ∥ ℓ₂',teal),258)
}
function polygon(n){
 const pts=Array.from({length:n},(_,i)=>[140+105*Math.cos(rad(i*360/n-90)),123+105*Math.sin(rad(i*360/n-90))])
 return svg(poly(pts,'#d1f5ef')+times(n-3,j=>line(...pts[0],...pts[j+2],plum))+
 txt(370,96,`${n} − 2 = ${n-2}`,plum,22)+txt(370,140,`${n-2} × 180°`,ink,22)+txt(370,181,`= ${(n-2)*180}°`,teal,25))
}
function triangle(a,b,c='?',missing=false){
 const k=Math.min(260/a,166/b),w=k*a,h=k*b,x=235-w/2,y=125+h/2
 return svg(poly([[x,y],[x+w,y],[x,y-h]],'#cff5ee')+line(x,y-h,x+w,y,plum,3)+
 `<path d="M${x+13} ${y}v-13h-13" stroke="${teal}" stroke-width="2" fill="none"/>`+
 txt(235,y+28,a)+txt(x-24,131,missing?'?':b)+txt(271,112,c,plum,21),246)
}
const triple=()=>pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20]])
add(18,'E2.2, E2.4',['角与勾股定理','Angles and Pythagoras'],
 ['尼亚加拉河边的两条步道平行。小枫正在画一座斜跨步道的小桥，既要算转角，也要算桥长。','Two parallel paths run near the Niagara River. Maple is designing a diagonal footbridge. Find its angles and length.'],[
 lab('E2.2',['平行线与截线','Parallel lines'],[['锐角','Acute angle',30,80,54]],a=>parallel(a)+note(`${a}° + ${180-a}° = 180°`,L('两个绿色角是同位角，隔着交点正对的角是对顶角。','The green angles correspond. Across each intersection, vertically opposite angles are equal.')),
 ['平行线的同位角（corresponding angles）相等，对顶角也相等，组成平角的两个角和为 180°。','Corresponding angles on parallel lines are equal, as are vertically opposite angles. A straight angle is 180°.'],
 ['一个角是 54°，同位角也是 54°，与它组成平角的角是 126°。','A 54° angle has a 54° corresponding angle and a 126° neighbour on a straight line.']),
 lab('E2.2',['拆开多边形','Polygon angles'],[['边数','Sides',3,10,6]],n=>polygon(n)+note(L(`正 ${n} 边形的每个内角是 ${r((n-2)*180/n)}°${n===7?'（约）':''}。`,`Each interior angle of a regular polygon with ${n} sides is ${n===7?'about ':''}${r((n-2)*180/n)}°.`)),
 ['凸多边形（convex polygon）能从一个顶点分成边数减 2 个三角形。','From one vertex, a convex polygon with n sides splits into n − 2 triangles.'],
 ['五边形能分成 3 个三角形，内角和为 3 × 180° = 540°。','A pentagon contains three such triangles. The angles add to 3 × 180° = 540°.']),
 lab('E2.4',['勾股定理','Pythagorean theorem'],[['直角边 a','Leg a',2,12,3],['直角边 b','Leg b',2,12,4]],(a,b)=>{
 const z=a*a+b*b,c=Math.sqrt(z),hyp=Number.isInteger(c)?c:'≈ '+c.toFixed(2)
 return triangle(a,b,hyp)+note(`${a}² + ${b}² = ${z} &nbsp; · &nbsp; c ${Number.isInteger(c)?'= ':''}${hyp}`)
 },['直角三角形中，两条直角边的平方和等于斜边（hypotenuse）的平方。','In a right triangle, the squares of the two legs add up to the square of the hypotenuse.'],
 ['直角边 3 m 和 4 m，斜边长 √(9 + 16) = 5 m。','For legs 3 m and 4 m, the hypotenuse is √(9 + 16) = 5 m.'])
 ],[
 ()=>{const a=rand(31,78);return q(0,['平角','Straight angle'],[`两个角组成平角，一个是 ${a}°，另一个多少度？`,`Two angles form a straight line. One is ${a}°. How many degrees is the other?`],180-a,'°',tile(`${a}° + ? = 180°`),['直线表示半圈。','A straight line makes a half turn.'],['用半圈的度数减去已知角。','Subtract the known angle from a half turn.'],`180° − ${a}° = ${180-a}°`)},
 ()=>{const a=rand(32,76);return q(0,['同位角与邻角','Corresponding angles'],[`两平行线被同一条直线截过。一个锐角是 ${a}°，另一交点的钝角是多少度？`,`A transversal crosses parallel lines at an acute angle of ${a}°. Find the obtuse angle at the other crossing.`],180-a,'°',parallel(a,true),['先找相同位置的锐角。','First find the matching acute angle.'],['同位角相等，再用平角减去锐角。','Use equal corresponding angles, then subtract the acute angle from a straight angle.'],`180° − ${a}° = ${180-a}°`)},
 ()=>{const n=pick([5,6,8,9,10,12]);return q(1,['内角','Interior angles'],[`正 ${n} 边形的每个内角是多少度？`,`What is each interior angle of a regular ${n}-sided polygon, in degrees?`],(n-2)*180/n,'°',tile(`△ × (${n} − 2)`),['从一个顶点画对角线。','Draw diagonals from one vertex.'],['三角形数乘 180 得内角和，再除以边数。','Multiply the triangle count by 180. Divide by the number of sides.'],`(${n} − 2) × 180° ÷ ${n} = ${(n-2)*180/n}°`)},
 ()=>{const [a,b,c]=triple();return q(2,['求斜边','Hypotenuse'],[`向北走 ${b} m，再向东走 ${a} m。起点到终点的直线距离是多少米？`,`Walk ${b} m north and ${a} m east. How far apart are the endpoints in a straight line?`],c,'m',triangle(a,b),['东西和南北互相垂直。','The two paths meet at a right angle.'],['把两段长度分别平方，相加后开平方。','Square each length, add the squares, then take the square root.'],`√(${a}² + ${b}²) = ${c} m`)},
 ()=>{const [a,b,c]=triple();return q(2,['求直角边','Missing leg'],[`一座直角三角形花园的斜边长 ${c} m，一条直角边长 ${a} m，另一条是多少米？`,`A right triangular garden has hypotenuse ${c} m and one leg ${a} m. Find the other leg.`],b,'m',triangle(a,b,c,true),['找出最长边。','Identify the longest side.'],['斜边平方减去已知直角边的平方，再开平方。','Subtract the known leg squared from the hypotenuse squared. Take the square root.'],`√(${c}² − ${a}²) = ${b} m`)}
 ])


function track(a,b){
 const k=Math.min(396/(a+2*b),156/(2*b)),x=250-k*a/2,R=k*b,y=116-R
 return svg(`<rect x="${x-R}" y="${y}" width="${k*a+2*R}" height="${R*2}" rx="${R}" fill="#edddff" stroke="${plum}" stroke-width="2"/>`+
 rect(x,y,k*a,2*R,'#b9efe2')+line(x,116,x-R,116,plum,2)+dot(x,116,plum)+txt(x-R/2,107,b,plum)+txt(250,122,a,ink,22),225)
}
function blocks(a,b,h,k){
 // Oblique projection. Upper block covers exactly the left half of the top.
 const s=Math.min(325/a,147/(h+k)),X=250-(a+0.5*b)*s/2,Y=127+(h+k+0.35*b)*s/2
 const pt=(u,v,w)=>[X+(u+0.5*v)*s,Y-(w+v*.35)*s]
 const box=(width,z,H,fill)=>{
  const v=z+H
  return poly([pt(0,0,z),pt(width,0,z),pt(width,0,v),pt(0,0,v)],fill[0])+
  poly([pt(width,0,z),pt(width,b,z),pt(width,b,v),pt(width,0,v)],fill[1])+
  poly([pt(0,0,v),pt(width,0,v),pt(width,b,v),pt(0,b,v)],fill[2])
 }
 return svg(box(a,0,h,['#afeadd','#62c8bb','#d9faf4'])+box(a/2,h,k,['#ffdc99','#fab473','#fff0cb'])+
 txt(X+s*a/2,Y+26,a)+txt(X-19,Y-h*s/2+7,h)+txt(X-19,Y-s*(h+k/2)+7,k)+
 txt(X+s*(a+b*.25)+19,Y-s*b*.175+6,b)+txt(X+s*(a*.25+b*.5),Y-s*(h+k+b*.35)-9,a/2),280)
}
add(19,'E2.3',['组合图形与立体','Composite shapes and solids'],
 ['哈密尔顿的公园想修跑道和两层看台。小枫需要算围栏有多长、台阶占多少空间，还要算哪些面需要刷漆。','A Hamilton park is adding a track and two-tier seating. Help Maple measure the fence, the space inside the seats and the surfaces to paint.'],[
 lab('E2.3',['两条直道和两个半圆','Straights and semicircles'],[['直道长 (m)','Straight (m)',4,24,12],['半径 (m)','Radius (m)',2,8,4]],(a,b)=>track(a,b)+note(`P ≈ ${r(2*a+6.28*b)} m &nbsp; · &nbsp; A ≈ ${r(2*a*b+3.14*b*b)} m²`,L('取 π ≈ 3.14。绿色是长方形，紫色合成一个圆。','Use π ≈ 3.14. The green part is a rectangle. The purple ends form a circle.')),
 ['两个半圆拼成一个圆（circle），算周长只走外圈，算面积要把各块相加。','The two semicircles form a full circle. Trace the outside for perimeter and add the parts for area.'],
 ['直道 10 m，半径 3 m，取 π ≈ 3.14。周长约 20 + 18.84 = 38.84 m，面积约 60 + 28.26 = 88.26 m²。','With a 10 m straight, radius 3 m and π ≈ 3.14, the perimeter is about 20 + 18.84 = 38.84 m and area about 60 + 28.26 = 88.26 m².']),
 lab('E2.3',['组合看台','Two-tier stands'],[['下层宽 (m)','Lower width (m)',6,14,10,2],['两层进深 (m)','Shared depth (m)',2,6,4],['上层高 (m)','Upper height (m)',1,5,2]],(a,b,k)=>blocks(a,b,2,k)+note(`V = ${a*b*2} + ${a*b*k/2} = ${a*b*(2+k/2)} m³`,L(`总表面积（含底面）= ${2*(a*b+2*a+2*b)} + ${2*(a*b/2+k*a/2+k*b)} − 2 × ${a*b/2} = ${2*(a*b+2*a+2*b+k*a/2+k*b)} m²`,`Total surface area including the bottom = ${2*(a*b+2*a+2*b)} + ${2*(a*b/2+k*a/2+k*b)} − 2 × ${a*b/2} = ${2*(a*b+2*a+2*b+k*a/2+k*b)} m²`)),
 ['体积（volume）直接相加，总表面积（surface area）相加后要减去两份接触面积。','Add the volumes. For surface area, add the two surface areas and subtract twice the contact area.'],
 ['两个边长为 2 m 的正方体共用一个面，体积是 16 m³，表面积是 2 × 24 − 2 × 4 = 40 m²。','Join two cubes of side 2 m at one face. Volume is 16 m³ and surface area is 2 × 24 − 2 × 4 = 40 m².'])
 ],[
 ()=>{const a=rand(3,10);return q(0,['圆周长','Circumference'],[`两个半圆的半径都是 ${a} m，两条弧共长多少米？用 π ≈ 3.14。`,`Two semicircles each have radius ${a} m. Find the combined arc length. Use π ≈ 3.14.`],r(6.28*a),'m',tile('◠ + ◡ → ○'),['两段弧拼成整圈。','The arcs make a full circle.'],['把半径加倍求直径，再乘 π。','Double the radius to get the diameter, then multiply by π.'],`2 × 3.14 × ${a} ≈ ${r(6.28*a)} m`)},
 ()=>{const a=rand(8,18),b=rand(2,6);return q(0,['跑道周长','Track perimeter'],[`跑道由两条 ${a} m 的直道和两个半径 ${b} m 的半圆弧组成。周长多少米？取 π ≈ 3.14。`,`A track has two ${a} m straights and two semicircular ends of radius ${b} m. Find its perimeter using π ≈ 3.14.`],r(2*a+6.28*b),'m',track(a,b),['只沿外圈走。','Trace just the outside.'],['直道长乘 2，加上一个圆的周长。','Double the straight length and add a full circumference.'],`2 × ${a} + 6.28 × ${b} = ${r(2*a+6.28*b)} m`)},
 ()=>{const a=rand(7,18),b=rand(2,6);return q(0,['组合面积','Composite area'],[`矩形长 ${a} m，宽 ${2*b} m，两条宽边外各接一个以宽为直径的半圆。总面积是多少平方米？取 π ≈ 3.14。`,`A ${a} m by ${2*b} m rectangle has a semicircle attached to each ${2*b} m side as diameter. Find the total area using π ≈ 3.14.`],r(2*a*b+3.14*b*b),'m²',track(a,b),['半径是宽度的一半。','The radius is half the width.'],['先求矩形面积，再加 π 乘半径的平方。','Find the rectangle area, then add π times the square of the radius.'],`${a} × ${2*b} + 3.14 × ${b}² = ${r(2*a*b+3.14*b*b)} m²`)},
 ()=>{const a=rand(4,7),b=rand(2,4),k=rand(2,5);return q(1,['组合体积','Composite volume'],[`下层长方体 ${2*a} × ${b} × 2 m，上层 ${a} × ${b} × ${k} m。合起来的体积是多少立方米？`,`A ${2*a} × ${b} × 2 m box supports a ${a} × ${b} × ${k} m box. Find their total volume.`],a*b*(4+k),'m³',blocks(2*a,b,2,k),['两块没有重叠的空间。','The two boxes do not overlap.'],['每块都算长 × 宽 × 高，再求和。','Multiply the three dimensions of each box. Add the two results.'],`${4*a*b} + ${a*b*k} = ${a*b*(4+k)} m³`)},
 ()=>{const a=rand(3,6),b=rand(2,4),k=rand(1,4),s=2*(2*a*b+4*a+2*b),t=2*(a*b+a*k+b*k);return q(1,['外露表面积','Exposed surfaces'],[`两个长方体表面积分别为 ${s} 和 ${t} m²。把它们沿 ${a} m × ${b} m 的面贴合。含底面在内，总表面积是多少平方米？`,`Two boxes have surface areas ${s} and ${t} m². They touch over a ${a} m by ${b} m face. Find the total outer surface area including the bottom.`],s+t-2*a*b,'m²',blocks(2*a,b,2,k),['贴合处有两面被藏住了。','Two surfaces are hidden at the join.'],['把两块原表面积相加。接触面积算了两次，都要扣除。','Add the individual surface areas. Remove the contact area twice.'],`${s} + ${t} − 2 × ${a} × ${b} = ${s+t-2*a*b} m²`)}
 ])
})()
