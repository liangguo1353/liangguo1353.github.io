;(()=>{
'use strict'
const ink='#143451',teal='#008679',purp='#7147bb',ora='#c96916',aqua='#a4ecdd',sky='#d9ebfa',pink='#ffe1ac'
const svg=(body,w=500,h=242)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
const txt=(x,y,a,c=ink,s=18,align='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${s}" text-anchor="${align}" font-weight="700">${a}</text>`
const ln=([x,y],[u,v],c=ink,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d||'none'}"/>`
const poly=(p,c=aqua,b=teal,w=2)=>`<polygon points="${p.map(a=>a.join(',')).join(' ')}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`
const rect=(x,y,w,h,c,b=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${b}" stroke-width="1.6"/>`
const dot=([x,y],r=5,c=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const times=(n,cb)=>Array.from({length:n},(_,i)=>cb(i)).join('')
const roll=a=>a[rand(0,a.length-1)],pair=a=>[a,a],both=f=>[f(0),f(1)]
const math=s=>`<div class="mathline">${s}</div>`,note=s=>`<div class="labNote">${s}</div>`,tile=s=>`<span class="labTile">${s}</span>`
const radial=(x,y,r,a)=>[x+r*Math.cos(a*Math.PI/180),y-r*Math.sin(a*Math.PI/180)]
const names=[['正方形','Square'],['非正方形的长方形','Non-square rectangle'],['非正方形的菱形','Non-square rhombus'],['斜平行四边形','Slanted parallelogram'],['等腰梯形','Isosceles trapezoid'],['筝形','Kite']]
const shapes=[
 [[-65,-65],[65,-65],[65,65],[-65,65]],
 [[-90,-50],[90,-50],[90,50],[-90,50]],
 [[0,-66],[94,0],[0,66],[-94,0]],
 [[-48,-54],[96,-54],[48,54],[-96,54]],
 [[-45,-58],[45,-58],[92,58],[-92,58]],
 [[0,-93],[62,-27],[0,93],[-62,-27]]
]
const axes=[[0,45,90,135],[0,90],[0,90],[],[90],[90]], order=[4,2,2,2,1,1]
const props=[['等长','Equal length'],['垂直','Perpendicular'],['互相平分','Bisect each other']]
const checks=[[0,1,2],[0,2],[1,2],[2],[0],[1]]
const shapePicker=['图形','Shape',names,0]
function shape(i,kind,angle=0){
 const p=shapes[i]
 let body=poly(p)
 if(kind==='diagonal')body+=ln(p[0],p[2],purp,4)+ln(p[1],p[3],ora,4)
 if(kind==='mirror')body+=axes[i].map(a=>ln(radial(0,0,105,a),radial(0,0,105,a+180),purp,3,'7 5')).join('')
 if(kind==='turn')body+=`<g transform="rotate(${angle})">${poly(p,'#ffb55155',ora,3)}</g>`+dot([0,0],4)
 return body
}
function shapeImage(i,kind=''){
 return svg(`<g transform="translate(175 61) scale(.56)">${shape(i,kind)}</g>`,350,122)
}
function stacks(a,b,c){
 const at=(x,y,z)=>[47+33*(x+y),178+17*(x-y)-34*z]
 const cube=(x,y,z)=>{
  let p=at(x,y,z+1),q=at(x+1,y,z+1),r=at(x+1,y+1,z+1),s=at(x,y+1,z+1)
  return poly([p,q,at(x+1,y,z),at(x,y,z)],'#62cebd',ink,1.5)+poly([q,r,at(x+1,y+1,z),at(x+1,y,z)],'#81b3ef',ink,1.5)+poly([p,q,r,s],pink,ink,1.5)
 }
 return times(4,z=>(z<c?cube(0,1,z):'')+(z<a?cube(0,0,z):'')+(z<b?cube(1,0,z):''))
}
function views(a,b,c,lang,dx=0,dy=0){
 const cols=(x,y,heights,col)=>heights.map((n,k)=>times(n,j=>rect(x+21*k,y-(j+1)*21,21,21,col))).join('')
 const front=[Math.max(a,c),b],right=[Math.max(a,b),c]
 return `<g transform="translate(${dx} ${dy})">`+
  rect(22,44,21,21,c?pink:'#fff')+rect(43,44,21,21,'#fff')+rect(22,65,21,21,a?pink:'#fff')+rect(43,65,21,21,b?pink:'#fff')+
  cols(120,86,front,'#62cebd')+cols(218,86,right,'#81b3ef')+
  [ ['俯视','Top'],['正视','Front'],['右视','Right'] ].map((n,i)=>txt(43+98*i,111,n[lang])).join('')+'</g>'
}
register(16,{
 story:['多伦多冬季嘉年华要装饰冰堡。小枫先剪对称的窗花，再照着三张图搭冰块。哪些边能对齐？哪些冰块会被挡住？','At a Toronto winter carnival, Maple cuts paper windows for an ice fort and stacks blocks from three drawings. Which edges match? Which blocks are hidden?'],
 labs:[
 {title:['对角线的秘密','Compare diagonals'],code:'E1.1',controls:[shapePicker],draw(i){
  return svg(`<g transform="translate(127 119)">${shape(i,'diagonal')}</g>`+props.map((s,j)=>txt(247,71+j*54,label(s),ink,17,'start')+txt(467,71+j*54,checks[i].includes(j)?'✓':'×',checks[i].includes(j)?teal:ora,24)).join(''))+math(checks[i].map(k=>label(props[k])).join(' · '))
 },rule:['连接不相邻顶点的线段叫对角线（diagonal），可以比较它们是否等长、垂直或互相平分。','Diagonals join opposite corners. Check for equal lengths, right angles and bisection.'],example:['正方形的两条对角线等长、垂直，还各自把另一条分成两半。','The diagonals of a square are equal, perpendicular and bisect each other.']},
 {title:['折一折，转一转','Fold and turn'],code:'E1.1',controls:[shapePicker,['顺时针旋转 °','Clockwise turn °',0,360,90,45]],draw(i,t){
  const match=t%(360/order[i])===0
  return svg(`<g transform="translate(124 107)">${shape(i,'mirror')}</g><g transform="translate(370 107)">${shape(i,'turn',t)}</g>`+txt(124,234,L('对称轴','Lines of symmetry')+' × '+axes[i].length,purp)+txt(370,234,`${t}° · ${match?L('重合','Match'):L('没有重合','No match')}`,ora))+math(L('最小正旋转角','Smallest positive matching turn')+` = ${360/order[i]}°`)+note(L('左图沿虚线对折，右图试转橙色轮廓。','Fold on each dashed line. Rotate the orange outline.'))
 },rule:['沿对称轴（line of symmetry）对折能重合，绕中心旋转（rotation）不到一圈也能重合才有非平凡的旋转对称。','A mirror line makes matching halves. Rotational symmetry means a match before a full turn.'],example:['非正方形的长方形有 2 条对称轴，最小正旋转角是 180°。','A non-square rectangle has two mirror lines. Its first matching turn is 180°.']},
 {title:['用三视图搭冰堡','Build with three views'],code:'E1.2',controls:[['前左','Front left',0,4,2,1],['前右','Front right',0,4,1,1],['后左','Back left',0,4,3,1]],draw(a,b,c){
  return svg(stacks(a,b,c)+views(a,b,c,L(0,1),222,48)+txt(113,238,L('方块模型','Block model')))+math(L('总块数','Total cubes')+` = ${a} + ${b} + ${c} = ${a+b+c}`)+note(L('试搭一个 L 形底座，让正视图高 3、1 格，右视图高 2、3 格。右视图从左到右是前、后。','Try an L-shaped base. Target heights: front 3 and 1, right 2 and 3. Read the right view from front to back.'))
 },rule:['俯视图（top view）看占地，正视图（front view）和侧视图（side view）看各方向最高的一摞。','The top view shows occupied spots. Front and side views show the tallest stack on each line of sight.'],example:['前左 2、前右 1、后左 3，共 6 块。正面左边看到的是较高的 3 块。','Stacks of 2, 1 and 3 use 6 cubes. From the front, the left column shows the taller stack of 3.']}
 ],
 questions:[
 ()=>{const i=rand(0,5);return {lab:1,skill:['轴对称','Line symmetry'],ask:['这张窗花有几条对称轴？','How many lines of symmetry does this window have?'],figure:shapeImage(i),answer:axes[i].length,pic:svg(`<g transform="translate(175 61) scale(.56)">${shape(i)}${ln([0,-108],[0,108],purp,3,'7 5')}</g>`,350,122),hint:['竖线只是一种尝试，沿它对折能重合吗？','Try a vertical fold. Would the halves match?'],steps:['先试水平和竖直对折。<br>再试斜折，只有每个角都对上的折痕才算。','Test horizontal and vertical folds.<br>Try diagonal folds. Count only exact matches.'],why:[`图中有 ${axes[i].length} 条能让两边完全重合的折痕。`,`There are ${axes[i].length} folds giving exact matches.`]}},
 ()=>{const i=roll([1,2,3,4,5]),absent=roll([0,1,2].filter(j=>!checks[i].includes(j))),chosen=roll(checks[i]),findFalse=checks[i].length===2;return {lab:0,skill:['对角线性质','Diagonal properties'],ask:findFalse?['哪一项不符合图中两条对角线？','Which statement is false for these diagonals?']:['哪一项符合图中两条对角线？','Which statement is true for these diagonals?'],figure:shapeImage(i,'diagonal'),choices:props,answer:findFalse?absent:chosen,pic:shapeImage(i,'diagonal'),hint:['比较长度、交角、交点的位置。','Compare lengths, crossing angle and midpoint positions.'],steps:['平分要求交点恰好在中点。<br>垂直要求交角恰好为 90°。检查三个选项。','Bisection requires a midpoint.<br>Perpendicular means a 90° crossing. Check all three claims.'],why:both(k=>[findFalse?(k?'False':'不符合'):(k?'True':'符合'),props[findFalse?absent:chosen][k]].join(' · '))}},
 ()=>{const i=rand(0,5);return {lab:1,skill:['旋转对称','Rotational symmetry'],ask:['图形绕中心至少转多少度才能再次重合？请输入大于 0 的角度。','What is the smallest positive turn about the centre that matches the original?'],unit:pair('°'),figure:shapeImage(i),answer:360/order[i],pic:svg(`<g transform="translate(170 62) scale(.55)">${shape(i,'turn',45)}</g>`,340,126),hint:['先看橙色轮廓转 45° 的效果。','The orange outline shows a 45° turn.'],steps:['依次试四分之一圈、半圈。<br>若都没有重合，再试整圈。','Test a quarter turn and a half turn.<br>If neither works, try a full turn.'],why:[`一周有 ${order[i]} 次重合，360° ÷ ${order[i]} = ${360/order[i]}°。`,`There are ${order[i]} matches in a revolution. 360° ÷ ${order[i]} = ${360/order[i]}°.`]}},
 ()=>{const a=rand(1,4),c=roll([1,2,3,4].filter(x=>x!==a)),b=rand(1,4);return {lab:2,skill:['正视图中的高度','Front-view heights'],ask:[`前左 ${a} 块、前右 ${b} 块、后左 ${c} 块。正视图的左列高几格？`,`Front left has ${a} cubes, front right ${b} and back left ${c}. How tall is the left column from the front?`],answer:Math.max(a,c),pic:svg(`<g transform="translate(60 2) scale(.53)">${stacks(a,b,c)}</g>`+txt(244,68,`${a}  ?  ${c}`),340,124),hint:['只看左边前后两摞。','Look only at the two stacks on the left.'],steps:[`比较 ${a} 和 ${c}。<br>从正面看，较矮的不会增加总高度。`,`Compare ${a} and ${c}.<br>The shorter stack does not add to the visible height.`],why:[`左列最高有 ${Math.max(a,c)} 块，所以正视图高 ${Math.max(a,c)} 格。`,`The taller stack gives a height of ${Math.max(a,c)} cubes.`]}},
 ()=>{let a=rand(2,4),b=rand(1,a-1),c=rand(1,a-1);return {lab:2,skill:['从三视图还原立体','Reconstructing a model'],ask:['每个有色底格都立着一摞实心方块。右视图从左到右是前、后。这个模型一共用几块？','Each coloured spot in the top view holds a solid stack. Read the right view from front to back. How many cubes in all?'],figure:both(k=>svg(views(a,b,c,k,20,4),320,125)),answer:a+b+c,pic:svg(rect(105,10,50,50,pink)+rect(105,60,50,50,pink)+rect(155,60,50,50,pink)+txt(130,42,c)+txt(130,92,'?')+txt(180,92,b),310,118),hint:['把每一摞的高度写在俯视图里。','Write each stack height in the top view.'],steps:['正视图的右列只来自前右，右视图的后列只来自后左。<br>最高的那摞在哪里？三个高度相加。','Only the front-right stack fills the right column from the front. Only the back-left stack fills the back column from the right.<br>Locate the tallest stack, then add all three heights.'],why:[`前左 ${a}、前右 ${b}、后左 ${c}，共 ${a+b+c} 块。`,`Front left ${a}, front right ${b}, back left ${c}. Total ${a+b+c} cubes.`]}}
 ]
})
const pt=([x,y])=>`(${x}, ${y})`
const quad=([x,y])=>!x||!y?0:y>0?(x>0?1:2):(x<0?3:4)
const move=([x,y],u,v)=>[x+u,y+v]
const flip=([x,y],axis)=>axis?[-x,y]:[x,-y]
const turn=([x,y],a)=>[[x,y],[-y,x],[-x,-y],[y,-x]][(a/90)%4]
function plane(pts,figs=[],guide=0){
 const pos=([x,y])=>[216+x*23,143-y*23]
 let body=times(13,k=>ln(pos([k-6,-6]),pos([k-6,6]),'#cee0ec',1)+ln(pos([-6,k-6]),pos([6,k-6]),'#cee0ec',1))
 body+=ln([74,143],[359,143],guide===1?ora:ink,2)+ln([216,2],[216,285],guide===2?ora:ink,2)+txt(372,149,'x')+txt(232,16,'y')
 body+=times(7,k=>{let v=2*k-6;return v?txt(216+23*v,161,v,ink,15)+txt(200,148-v*23,v,ink,15):txt(206,158,'0',ink,14)})
 body+=['I','II','III','IV'].map((s,i)=>txt([381,49,49,381][i],[42,42,253,253][i],s,purp,20)).join('')
 body+=figs.map((f,i)=>poly(f.map(pos),i?'#ffc969bb':'#80e5dcaa',i?ora:teal,2.5)).join('')
 if(pts.length>1)body+=ln(pos(pts[0]),pos(pts[1]),purp,2,'6 6')
 body+=pts.map((p,i)=>dot(pos(p),i?5:7,i?ora:teal)).join('')
 return svg(body,432,288)
}
const coord=()=>[roll([-4,-3,-2,-1,1,2,3,4]),roll([-4,-3,-2,-1,1,2,3,4])]
const axesPicker=['镜面','Mirror line',[pair('x'),pair('y')],0],turnPick=['逆时针旋转 °','Turn anticlockwise °',0,360,90,90]
const tri=[[1,1],[4,1],[1,3]]
const drawMove=(f,guide=0)=>plane([tri[0],f(tri[0])],[tri,tri.map(f)],guide)+math(tile(`A ${pt(tri[0])}`)+' '+tile(`A′ ${pt(f(tri[0]))}`))
function question(lab,skill,answer,ask,pic,hint,steps,why,unit){
 return {lab,skill,answer,ask,pic,hint,steps,why,...(unit?{unit:pair(unit)}:{})}
}
const s17=[['判断象限','Read quadrants'],['平移距离','Translation distance'],['关于坐标轴翻转','Reflect across an axis'],['绕原点旋转','Rotate about the origin'],['组合变换','Compose transformations']]
register(17,{
 story:['渥太华的冰上寻宝开始了！冰场中心是原点。小枫要看懂坐标，再按顺序平移、翻转和旋转寻宝图。','A skating treasure hunt starts in Ottawa. The centre of the rink is the origin. Can Maple read the coordinates, slide, reflect and turn the map?'],
 labs:[
 {title:s17[0],code:'E1.3',controls:[['横坐标','x',-6,6,3,1],['纵坐标','y',-6,6,-2,1]],draw(x,y){const p=[x,y],n=quad(p);return plane([p])+math(`${pt(p)} · `+(n?L(`第 ${n} 象限`,`Quadrant ${n}`):x||y?L('在坐标轴上','On an axis'):L('原点','Origin')))},rule:['坐标（coordinates）先横后纵，坐标轴上的点不属于任何象限。','Read x first and y second. A point on an axis is in no quadrant.'],example:['(−3, 2) 从原点向左 3 格，再向上 2 格，落在第二象限。','(−3, 2) is 3 left and 2 up from the origin, in quadrant II.']},
 {title:s17[1],code:'E1.3',controls:[['左右移动','Horizontal shift',-5,5,4,1],['上下移动','Vertical shift',-5,5,-2,1]],draw(x,y){return plane([[0,0],[x,y]])+math(`(0, 0) + ${pt([x,y])} = ${pt([x,y])}`)+note(L('负数表示向左或向下。','Negative shifts move left or down.'))},rule:['平移（translation）让每个点沿同方向移动同样远。','A translation moves every point the same distance in the same direction.'],example:['从 (−2, 1) 到 (3, −2)，向右 5 格、向下 3 格。','From (−2, 1) to (3, −2), move 5 right and 3 down.']},
 {title:s17[2],code:'E1.4',controls:[axesPicker],draw(k){return drawMove(p=>flip(p,k),k+1)+note(k?'(x, y) → (−x, y)':'(x, y) → (x, −y)')},rule:['翻转（reflection）后，对应点到镜面的垂直距离相等。','A reflection keeps each point the same perpendicular distance from the mirror.'],example:['(3, 1) 关于 y 轴翻转到 (−3, 1)。','Reflect (3, 1) across the y-axis to get (−3, 1).']},
 {title:s17[3],code:'E1.4',controls:[turnPick],draw(a){return drawMove(p=>turn(p,a))+note(L('以原点为中心，橙色是转后的图形。','Rotate about the origin. Orange shows the result.'))},rule:['旋转（rotation）时，每个顶点到旋转中心的距离不变。','A rotation preserves each vertex’s distance from its centre.'],example:['绕原点逆时针转 90°，(3, 1) 变成 (−1, 3)。','A 90° counterclockwise turn about the origin takes (3, 1) to (−1, 3).']},
 {title:s17[4],code:'E1.4',controls:[['先水平平移','Shift first',-5,2,-3,1],axesPicker,turnPick],draw(d,k,a){const p=tri[0],m=move(p,d,0),r=flip(m,k);return drawMove(v=>turn(flip(move(v,d,0),k),a))+note(`${pt(p)} → ${pt(m)} → ${pt(r)} → ${pt(turn(r,a))}`)},rule:['组合变换（combined transformations）要依次做，每一步都从上一步的结果出发。','Apply transformations in order, using the previous result each time.'],example:['(1, 1) 左移 3 格，再关于 x 轴翻转，最后绕原点逆时针转 90°，到 (1, −2)。','From (1, 1), go 3 left, reflect across x and turn 90° counterclockwise about the origin to reach (1, −2).']}
 ],
 questions:[
 ()=>{const p=coord(),q=quad(p);return question(0,s17[0],q,[`点 ${pt(p)} 在第几象限？填 1 至 4。`,`Which quadrant contains ${pt(p)}? Enter 1 to 4.`],pair(tile(`x = ${p[0]}`)+tile(`y = ${p[1]}`)),['先判断左右，再判断上下。','Check left or right, then up or down.'],['正数指向右或上。<br>从右上角起，沿逆时针方向数象限。','Positive means right or up.<br>Count counterclockwise from the upper right.'],[`点 ${pt(p)} 属于第 ${q} 象限。`,`${pt(p)} is in quadrant ${q}.`])},
 ()=>{const p=coord(),a=rand(1,5),z=move(p,p[0]>0?-a:a,rand(-2,2));return question(1,s17[1],a,[`从 ${pt(p)} 平移到 ${pt(z)}，水平方向移动几格？`,`Moving from ${pt(p)} to ${pt(z)}, how many squares do you move horizontally?`],pair(tile(`x = ${p[0]}`)+' → '+tile(`x = ${z[0]}`)),['只看横坐标。','Look only at x.'],['找出较大的横坐标。<br>从小数到大数数一数间隔。','Identify the larger x-coordinate.<br>Count the intervals from smaller to larger.'],pair(`${Math.max(z[0],p[0])} − (${Math.min(z[0],p[0])}) = ${a}`))},
 ...[2,3,4].map(i=>()=>{
  const p=coord(),k=rand(0,1),axis=k?'y':'x',ang=roll(i===3?[90,180,270,360]:[90,270]),d=rand(1,3)
  const m=i===4?move(p,d,0):p,r=i===3?m:flip(m,k),z=i===2?r:turn(r,ang)
  const task=both(l=>[i===4?(l?`move right ${d}`:`向右移 ${d} 格`):'',i!==3?(l?`reflect across the ${axis}-axis`:`关于 ${axis} 轴翻转`):'',i!==2?(l?`turn ${ang}° counterclockwise around the origin`:`绕原点逆时针转 ${ang}°`):''].filter(Boolean).join(l?', then ':'，再'))
  const alternatives=[z,[-z[0],-z[1]],[-z[1],z[0]],[z[1],-z[0]]]
  return {...question(i,s17[i],0,[`点 ${pt(p)} ${task[0]}。终点在哪里？`,`From ${pt(p)}, ${task[1]}. Where do you land?`],plane([p],[],i===3?0:k+1),['在纸上标出起点，按顺序画。','Mark the start on paper. Follow each move in order.'],[`${i===4?`先到 ${pt(m)}。<br>`:''}${i!==3?'翻转只改变垂直于镜面的那一项的符号。':''}${i!==2?`把转角拆成 ${ang/90} 个逆时针的四分之一圈。`:''}`,`${i===4?`Move first to ${pt(m)}.<br>`:''}${i!==3?'Reflect by reversing the coordinate perpendicular to the mirror. ':''}${i!==2?`Use ${ang/90} quarter turns counterclockwise.`:''}`],pair([pt(p),...(i===4?[pt(m)]:[]),...(i!==3?[pt(r)]:[]),...(i!==2?[pt(z)]:[])].join(' → '))),choices:alternatives.map(v=>pair(pt(v)))}
 })
 ]
})
const units=[
 ['长度','Length','m','cm',100,'冰场边线','rink markings'],
 ['长度','Length','km','m',1000,'步道','trail'],
 ['长度','Length','cm','mm',10,'徽章','pin'],
 ['面积','Area','m²','cm²',10000,'地垫','mat'],
 ['质量','Mass','kg','g',1000,'燕麦','oats'],
 ['容量','Capacity','L','mL',1000,'枫糖浆','maple syrup']
]
const fmt=n=>+n.toFixed(5)
const s18=[['长度单位换算','Length conversions'],['换算面积','Area conversions'],['质量与容量','Mass and capacity']]
function unitDraw(i,n,back){
 const [z,e,b,s,f,u,v]=units[i],small=n*f/10,large=n/10
 const a=`${large} ${b}`,d=`${small} ${s}`
 let visual=''
 if(i===3){
  const len=140*n/10
  visual=rect(180,41,140,140,'white',teal)+rect(180,181-len,140,len,aqua,teal)+times(9,j=>ln([180+14*(j+1),41],[180+14*(j+1),181],teal,1)+ln([180,41+14*(j+1)],[320,41+14*(j+1)],teal,1))+txt(250,28,'1 m = 100 cm')+txt(330,187-len/2,`${10*n} cm`,purp,18,'start')+txt(250,213,'1 m² = 100 × 100 cm²')
 }else if(i===5){
  visual=rect(180,24,140,170,sky)+rect(180,194-n*17,140,n*17,'#ffc765',ora)+times(11,j=>ln([320,194-j*17],[330,194-j*17]))+txt(340,34,`1 ${b}`,ink,18,'start')+txt(250,222,d,ora)
 }else if(i===4){
  visual=times(10,j=>rect(138+j%5*46,55+Math.floor(j/5)*58,42,52,j<n?aqua:'#fff',teal))+txt(250,35,'1 kg')+txt(250,205,L('每包','Each bag')+' = 100 g')
 }else{
  visual=rect(48,88,400,63,'#fff6d4',ora)+rect(48,88,n*40,63,pink,ora)+times(41,k=>ln([48+k*10,88],[48+k*10,k%4?98:114],ink,1.7))+txt(48,176,0)+txt(448,176,`1 ${b}`)+ln([48,70],[48+40*n,70],teal,5)+txt(Math.min(444,48+n*40),51,d,teal)
 }
 return svg(visual,500,230)+math(`${back?d:a} = ${back?a:d}`)+note(`${L(u,v)} · 1 ${b} = ${f} ${s} · ${back?'÷':'×'} ${f}`)
}
const tenth=['十分之几','Tenths',1,10,6,1],direction=['换算方向','Direction',[['大单位到小单位','Larger to smaller'],['小单位到大单位','Smaller to larger']],0]
register(18,{
 story:['小枫在安省农场帮忙，要量步道、铺地垫、称燕麦、装糖浆。换个单位，东西会变多吗？','At an Ontario farm, Maple measures a trail, lays mats, weighs oats and bottles syrup. Does the amount change when the unit changes?'],
 labs:[
 {title:s18[0],code:'E2.1',controls:[['量什么','Object',units.slice(0,3).map(v=>v.slice(5)),0],tenth,direction],draw:(i,n,d)=>unitDraw(i,n,d),rule:['量长度（length）时，1 km = 1,000 m，1 m = 100 cm，1 cm = 10 mm。','For length, 1 km = 1,000 m, 1 m = 100 cm and 1 cm = 10 mm.'],example:['1.3 km 的步道长 1.3 × 1,000 = 1,300 m。','A 1.3 km trail is 1.3 × 1,000 = 1,300 m long.']},
 {title:s18[1],code:'E2.1',controls:[tenth,direction],draw:(n,d)=>unitDraw(3,n,d),rule:['面积（area）有两个方向，把平方米换成平方厘米要乘 100 两次。','Area has two dimensions. Multiply by 100 twice to convert m² to cm².'],example:['地垫面积 5,000 cm² ÷ 10,000 = 0.5 m²。','A mat covers 5,000 cm², or 5,000 ÷ 10,000 = 0.5 m².']},
 {title:s18[2],code:'E2.1',controls:[['量什么','Object',units.slice(4).map(v=>v.slice(5)),1],tenth,direction],draw:(i,n,d)=>unitDraw(4+i,n,d),rule:['质量（mass）用 kg 或 g，容量（capacity）用 L 或 mL，这两组各相差 1,000 倍。','Mass uses kg or g. Capacity uses L or mL. Both pairs have a factor of 1,000.'],example:['2 kg 燕麦重 2,000 g，750 mL 糖浆能装满 0.75 L 的瓶子。','2 kg of oats weigh 2,000 g. A 750 mL serving fills a 0.75 L bottle.']}
 ],
 questions:[
 ()=>{const i=rand(0,3),choices=['km','m²','kg','mL'];return {...question([0,1,2,2][i],['选择适当单位','Choose an appropriate unit'],i,[['徒步路线的全长适合用哪个单位？','Which unit suits a hiking trail length?'],['地垫的面积用哪个单位？','Which unit measures a mat’s area?'],['一袋燕麦的质量用哪个单位？','Which unit describes a bag of oats by mass?'],['一小瓶枫糖浆的容量用哪个单位？','Which unit suits a small syrup bottle’s capacity?']][i],both(k=>units.filter((_,j)=>[1,3,4,5].includes(j)).map(x=>tile(x[k])).join(' ')),['先确定你在量什么。','Decide what you are measuring.'],['先区分距离、占地、轻重、能装多少。<br>再选相应单位。','Is this distance, coverage, weight or how much fits?<br>Pick the matching unit.'],both(k=>units[[1,3,4,5][i]][k]+' · '+choices[i])),choices:choices.map(pair)}},
 ...[0,1,2].map(index=>()=>{
  const i=[roll([0,1,2]),roll([4,5]),3][index],lab=[0,2,1][index],n=rand(1,28),big=n/10,[,,b,s,f]=units[i],small=n*f/10,back=index===1||index===2&&rand(0,1)
  const from=back?`${small} ${s}`:`${big} ${b}`,to=back?b:s,op=back?'÷':'×',a=back?big:small
  return question(lab,s18[lab],a,pair(`${from} = ? ${to}`),tile(`1 ${b}`)+' = '+tile(`${f} ${s}`),['观察两个单位的倍数关系。','Compare the two units.'],[`${back?'小单位换成大单位，数值变小。':'大单位换成小单位，数值变大。'}<br>算 ${back?small:big} ${op} ${f}。`,`${back?'The larger unit needs a smaller number.':'The smaller unit needs a larger number.'}<br>Calculate ${back?small:big} ${op} ${f}.`],pair(`${from} = ${a} ${to}`),to)
 }),
 ()=>{const n=rand(2,6),v=roll([125,180,225,250,300]),b=rand(2,4);return question(2,s18[2],b*1000-v*n,[`有 ${b} L 枫糖浆，装满 ${n} 瓶，每瓶 ${v} mL。还剩多少毫升？`,`Start with ${b} L of syrup. Fill ${n} bottles of ${v} mL each. How many millilitres remain?`],tile(`${b} L`)+` − `+tile(`${n} × ${v} mL`),['先统一单位。','Use the same units first.'],[`将 ${b} L 换成毫升。<br>用总量减去 ${n} × ${v} mL。`,`Convert ${b} L to mL.<br>Subtract ${n} × ${v} mL.`],pair(`${b} × 1,000 − ${n} × ${v} = ${b*1000-v*n} mL`),'mL')}
 ]
})
const s19=[['全圆量角器','Full-circle protractor'],['余角和补角','Complements and supplements'],['对顶角','Opposite angles'],['内角与外角','Interior and exterior angles']]
function arc(x,y,r,start,end,col){
 const points=Array.from({length:Math.ceil(Math.abs(end-start)/3)+1},(_,j)=>radial(x,y,r,start+(end-start)*j/Math.max(1,Math.ceil(Math.abs(end-start)/3))))
 return `<polyline fill="none" stroke="${col}" stroke-width="5" points="${points.map(p=>p.join(',')).join(' ')}"/>`
}
function gauge(angle,clock){
 const a=clock?-1:1,p=d=>radial(240,144,116,d*a)
 let body=dot([240,144],116,sky)+dot([240,144],108,'white')
 body+=times(72,j=>ln(p(j*5),radial(240,144,j%6?108:101,j*5*a),ink,j%6?1:2))
 body+=times(12,j=>{const [x,y]=radial(240,144,86,j*30*a);return txt(x,y+6,j*30,ink,17)})
 body+=arc(240,144,53,0,a*angle,ora)+ln([240,144],p(0),teal,3)+ln([240,144],p(angle),purp,3)+dot([240,144])+dot(p(angle),5,purp)
 return svg(body,480,275)
}
function sectors(a,t,kind,show=true){
 let x=240,y=kind===2?122:174,r=124
 const at=d=>radial(x,y,r,d)
 let body=''
 if(kind===2)body+=ln(at(0),at(180),ink,3)+ln(at(a),at(a+180),ink,3)+arc(x,y,54,180,180+a,purp)
 else body+=ln([x,y],at(0),ink,3)+ln([x,y],at(t),ink,3)+ln([x,y],at(a),ink,3)+arc(x,y,58,a,t,purp)
 if(kind===3)body+=ln(at(a),at(180),teal,3)
 body+=arc(x,y,40,0,a,ora)+dot([x,y])
 const labelAt=(d,str,c)=>{const [u,v]=radial(x,y,88,d);return txt(u,v+6,str,c)}
 body+=labelAt(a/2,a+'°',ora)
 const b=kind===2?a:t-a
 body+=labelAt(kind===2?180+a/2:(a+t)/2,show?b+'°':'?',purp)
 return svg(body,480,kind===2?252:205)
}
register(19,{
 story:['金斯顿港口的灯塔转动光束。顺时针和逆时针，哪条路更短？小枫想用量角器画出两条路线。','A lighthouse beam turns in Kingston Harbour. Is clockwise or counterclockwise shorter? Help Maple draw both turns.'],
 labs:[
 {title:s19[0],code:'E2.2',controls:[['转角 °','Turn °',0,360,125,1],['方向','Direction',[['逆时针','Counterclockwise'],['顺时针','Clockwise']],0]],draw(a,k){return gauge(a,k)+math(`${a}° + ${360-a}° = 360°`)+note(L(`从右边的 0° 起，${k?'顺':'逆'}时针量 ${a}°，另一方向量 ${360-a}°。`,`From 0° at the right, turn ${a}° ${k?'clockwise':'counterclockwise'} or ${360-a}° the other way.`))},rule:['用量角器（protractor）时，中心对顶点，零线对起始边，按选定方向读数并画出终边。','Centre the protractor on the vertex, align zero with the first ray, read in the chosen direction and draw the other ray.'],example:['从同一条边到同一条终边，顺时针 110° 对应逆时针 360° − 110° = 250°。','For the same rays, clockwise 110° corresponds to counterclockwise 360° − 110° = 250°.']},
 {title:s19[1],code:'E2.3',controls:[['已知角 °','Known angle °',15,75,35,5],['总角度','Total',[pair('90°'),pair('180°')],0]],draw(a,k){let t=k?180:90;return sectors(a,t,k)+math(`${a}° + ${t-a}° = ${t}°`)},rule:['余角（complementary angles）合计 90°，补角（supplementary angles）合计 180°。','Complementary angles total 90°. Supplementary angles total 180°.'],example:['35° 的余角是 90° − 35° = 55°，补角是 180° − 35° = 145°。','The complement of 35° is 90° − 35° = 55°. Its supplement is 180° − 35° = 145°.']},
 {title:s19[2],code:'E2.3',controls:[['交角 °','Angle °',25,155,65,5]],draw(a){return sectors(a,180,2)+math(`${a}° + ${180-a}° + ${a}° + ${180-a}° = 360°`)},rule:['两条直线相交时，隔着顶点相对的对顶角（opposite angles）相等。','Opposite angles formed by two intersecting lines are equal.'],example:['交角为 65°，对面也是 65°，相邻的是 180° − 65° = 115°。','An angle of 65° has an opposite angle of 65° and an adjacent angle of 180° − 65° = 115°.']},
 {title:s19[3],code:'E2.3',controls:[['内角 °','Interior angle °',25,145,55,5]],draw(i){return sectors(180-i,180,3)+math(L(`紫色内角 ${i}° + 橙色外角 ${180-i}° = 180°`,`Interior ${i}° + exterior ${180-i}° = 180°`))+note(L('三角形三个内角之和为 180°，四边形为 360°。','Interior angles total 180° in a triangle and 360° in a quadrilateral.'))},rule:['延长三角形的一条边，相邻内角（interior angle）与外角（exterior angle）合成平角。','Extend a side of a triangle. The adjacent interior and exterior angles make a straight angle.'],example:['内角 55°，外角就是 180° − 55° = 125°，也等于另外两个内角之和。','An interior angle of 55° gives an exterior angle of 180° − 55° = 125°, equal to the two remote interior angles combined.']}
 ],
 questions:[
 ()=>{let a=rand(1,11)*30;return {...question(0,s19[0],a,['从右边 0° 开始，逆时针转到紫色射线，读数是多少度？','Starting at 0° on the right, turn counterclockwise to the purple ray. How many degrees?'],tile('0° · 30° · 60° · …'),['沿橙色弧线数刻度。','Trace the orange arc.'],['先找到右边的 0°。<br>逆时针读到紫色射线，每个标数间隔是 30°。','Start at the 0° on the right.<br>Count 30° per numbered interval counterclockwise.'],[`从 0° 数 ${a/30} 个大格，读出 ${a}°。`,`Count ${a/30} large intervals from 0° to get ${a}°.`],'°'),figure:gauge(a,false)}},
 ()=>{let a=rand(3,33)*10;return question(0,s19[0],360-a,[`灯光顺时针转 ${a}°。从同一起点逆时针转多少度能到同一终点？`,`The beam turns ${a}° clockwise. From the same start, how far counterclockwise reaches that endpoint?`],gauge(a,true),['看看橙色弧线没有经过哪一段。','Look for the part outside the orange arc.'],['整圈是 360°。<br>减掉已经转过的角度。','A full turn is 360°.<br>Subtract the clockwise turn.'],pair(`360° − ${a}° = ${360-a}°`),'°')},
 ()=>{let k=rand(0,1),a=rand(4,14)*5,t=k?180:90;return question(1,s19[1],t-a,[`${a}° 的${k?'补':'余'}角是多少度？`,`What is the ${k?'supplement':'complement'} of ${a}°?`],sectors(a,t,k,false),['先确定两角合计多少度。','Find the total first.'],[`总角度为 ${t}°。<br>从中减去 ${a}°。`,`The total is ${t}°.<br>Subtract ${a}°.`],pair(`${t}° − ${a}° = ${t-a}°`),'°')},
 ()=>{let a=roll([35,45,62,78,105,125,144]);return question(2,s19[2],180-a,[`两条直线相交。一个角是 ${a}°，它的对顶角的补角是多少度？`,`Two lines intersect. One angle is ${a}°. What is the supplement of its opposite angle?`],sectors(a,180,2,false),['先找对面的角，再看它的邻角。','Find the opposite angle, then look next to it.'],['对顶角相等。<br>从平角里减去这个对顶角。','Opposite angles are equal.<br>Subtract that angle from a straight angle.'],pair(`180° − ${a}° = ${180-a}°`),'°')},
 ()=>{let a=rand(3,7)*10,b=rand(4,8)*10;return question(3,s19[3],a+b,[`三角形两个内角为 ${a}° 和 ${b}°，第三个内角旁的外角是多少度？`,`Two interior angles of a triangle measure ${a}° and ${b}°. What is the exterior angle next to the third angle?`],tile(`${a}° + ${b}° + △ = 180°`)+tile('△ + ? = 180°'),['两个式子中的 △ 都表示第三个内角。','The triangle symbol means the third interior angle in both equations.'],['从 180° 中减去已知的两个内角。<br>再从平角中减去刚找到的第三个内角。','Subtract both known angles from 180°.<br>Subtract that third angle from a straight angle.'],pair(`180° − (${180-a-b}°) = ${a+b}°`),'°')}
 ]
})
})();
