;(()=>{
'use strict'
const ink='#143451',green='#008679',violet='#7147bb',orange='#c96916',pale='#a5e8da',gold='#ffdb97',ice='#dbedff',blue='#2469a3'
const pair=x=>[x,x],both=f=>[f(0),f(1)],pick=xs=>xs[rand(0,xs.length-1)]
const many=(n,cb)=>Array.from({length:n},(_,i)=>cb(i)).join('')
const round=x=>Number(x.toFixed(6))
const math=x=>`<div class="mathline">${x}</div>`,note=x=>`<div class="labNote">${x}</div>`,tile=x=>`<span class="labTile">${x}</span>`
const svg=(body,w=500,h=240)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`
const text=(x,y,t,c=ink,s=18,a='middle')=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" font-size="${s}" font-weight="700">${t}</text>`
const path=(d,c=ink,w=2,f='none',dash='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-dasharray="${dash}"/>`
const line=(p,q,c=ink,w=2,dash='none')=>path(`M${p} L${q}`,c,w,'none',dash)
const poly=(pts,c=pale,b=ink,w=2)=>path(`M${pts.join(' L')} Z`,b,w,c)
const rect=(x,y,w,h,c=pale,b=ink,s=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${b}" stroke-width="${s}"/>`
const circ=(x,y,r,c=ice,b=blue,s=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${b}" stroke-width="${s}"/>`
const dot=(p,c=ink,r=4)=>circ(...p,r,c,'none')
const oval=(x,y,w,h,c=pale,b=ink)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" stroke="${b}" stroke-width="2"/>`
const radial=(x,y,r,degrees)=>[x+r*Math.cos(Math.PI*degrees/180),y-r*Math.sin(Math.PI*degrees/180)]
const corners=(x,y,r,n,ang=0)=>Array.from({length:n},(_,i)=>radial(x,y,r,360*i/n+ang))
const move=(p,x=0,y=0)=>[p[0]+x,p[1]+y]
const info=(points,lab,answer,ask,pic,hint,steps,why,unit)=>({lab,skill:points[lab],answer,ask,pic,hint,steps,why,...(unit?{unit:pair(unit)}:{})})
function cylinder(x,y,r,h,ry=.28*r){
 return path(`M${x-r} ${y} v${h} a${r} ${ry} 0 0 0 ${2*r} 0 v${-h} Z`,ink,2,pale)+path(`M${x-r} ${y+h} a${r} ${ry} 0 0 1 ${2*r} 0`,green,1.5,'none','5 5')+oval(x,y,r,ry,gold)
}
function solid(kind,n,x=126,top=52,h=122,r=82){
 if(kind===2)return cylinder(x,top,r,h)
 const p=corners(x,top+h,r,n,90+180/n).map(([a,b])=>[a,top+h+.34*(b-top-h)])
 const q=p.map(v=>kind===1?[x,top]:move(v,0,-h))
 const faces=p.map((a,i)=>{let j=(i+1)%n;return {depth:(a[1]+p[j][1])/2,shape:poly([a,p[j],q[j],q[i]],i%2?pale:'#75bbe8')}})
 return faces.sort((a,b)=>a.depth-b.depth).map(v=>v.shape).join('')+(kind===1?'':poly(q,gold))
}
const kinds=[['直棱柱','Right prism'],['正棱锥','Regular pyramid'],['直圆柱','Right cylinder']]
const sides=['底面边数','Base sides',[3,4,5,6].map(v=>pair(String(v))),1]
const scales=[50,100,200]
const skills15=[['按特征分立体','Classify solids'],['对称面与旋转','Planes and turns'],['按比例画三视图与透视图','Scaled views and perspective']]
const q15=(...args)=>info(skills15,...args)
registerGrade(7,15,3,'E1.1–E1.2',['立体与比例视图','Solids and scaled views'],{
 story:['渥太华冰场要搭一间热饮亭。小枫想用棱柱做亭身、棱锥做屋顶、圆柱做杯子。怎样画图让木工看清每一面？','Maple is planning a hot drink kiosk at an Ottawa rink. A prism for the walls, a pyramid for the roof and a cylinder for each cup. What views will help the builders?'],
 labs:[
 {title:skills15[0],code:'E1.1',controls:[['立体','Solid',kinds,0],sides],draw(k,j){
   const n=j+3,f=k?n+1:n+2,v=k?n+1:2*n,e=k?2*n:3*n
   const rows=k===2?[[L('圆形底面','Circular bases'),2],[L('曲面','Curved surface'),1],[L('顶点','Vertices'),0]]:[[L('平面','Flat faces'),f],[L('棱','Edges'),e],[L('顶点','Vertices'),v]]
   return svg(solid(k,n)+rows.map(([t,v],i)=>text(249,65+i*51,t,ink,18,'start')+text(460,65+i*51,v,green,21)).join(''))+math(label(kinds[k]))+note(k===2?L('圆底没有多边形的直边。换边数只会改变棱柱和棱锥。','A circular base has no straight sides. The side count only changes prisms and pyramids.'):k?L(`底面有 ${n} 条边，${n} 个三角形在尖顶相遇。`,`${n} base edges give ${n} triangles meeting at one apex.`):L(`两个全等、平行的底面，连接它们的是 ${n} 个长方形。`,`Two congruent parallel bases are joined by ${n} rectangles.`))
  },rule:['看底面和侧面，就能区分棱柱（prism）、棱锥（pyramid）与圆柱（cylinder）。','Use the bases and lateral surfaces to tell prisms, pyramids and cylinders apart.'],example:['五棱柱有 2 个底面和 5 个侧面，共 7 个面。五棱锥有 1 个底面和 5 个侧面，共 6 个面。','A pentagonal prism has 2 + 5 = 7 faces. A pentagonal pyramid has 1 + 5 = 6.']},
 {title:skills15[1],code:'E1.1',controls:[['立体','Solid',kinds,1],sides,['绕竖轴转 °','Turn about vertical axis °',0,360,90,6]],draw(k,j,t){
   const n=3+j,ang=90+180/n,match=k===2||t*n%360===0
   const axes=k===2?[0,30,60,90,120,150]:Array.from({length:n},(_,i)=>ang+i*180/n)
   let left=solid(k,n,115,47,122,74)+line([115,9],[115,201],violet,2,'5 4')
   if(k!==1)left+=poly([[20,109],[115,77],[210,109],[115,141]],'#ac7aff60',violet,1.5)
   const right=k===2?circ(356,108,75,pale,orange,3):poly(corners(356,108,75,n,ang),pale,green)+poly(corners(356,108,75,n,ang-t),'#fcaf3a40',orange,3)
   const planes=axes.map(a=>line(radial(356,108,85,a),radial(356,108,85,a+180),violet,1.5,'4 5')).join('')
   return svg(left+right+planes+text(115,228,k===1?L('没有水平对称面','No horizontal mirror'):L('水平对称面','Horizontal mirror'),violet,16)+text(356,228,`${t}° · ${match?L('重合','Match'):L('未重合','No match')}`,orange))+math(k===2?L('无数个竖直对称面，转任意角都重合。','Infinitely many vertical mirror planes. Every turn matches.'):L(`${n} 个竖直对称面，最小正旋转角 ${360/n}°。`,`${n} vertical mirror planes. First matching turn ${360/n}°.`))+note(L('右图是俯视图，虚线代表竖直对称面，圆形只示范几条。','Dashed lines in the top view mark vertical mirror planes. Only a few are shown for a circle.'))
  },rule:['正多边形底的直棱柱和正棱锥有竖直对称面（planes of symmetry），绕竖直中心轴的旋转对称（rotational symmetry）取决于底面。','Vertical mirror planes and matching turns around the central vertical axis follow the regular base of a right prism or regular pyramid.'],example:['正六棱锥底面有 6 条对称轴，竖直对称面有 6 个。绕竖轴转 360° ÷ 6 = 60° 就重合。','A regular hexagonal pyramid has six vertical mirror planes. A 360° ÷ 6 = 60° turn around its vertical axis matches.']},
 {title:skills15[2],code:'E1.2',controls:[['宽度 m','Width in m',2,5,4,1],['进深 m','Depth in m',2,4,3,1],['图纸比例','Drawing scale',scales.map(s=>pair(`1 ∶ ${s}`)),1]],draw(w,d,k){
   const scale=scales[k],cm=100/scale,h=3,s=14*cm
   const view=(x,a,b,title,c)=>rect(x-a*s/2,128-b*s,a*s,b*s,c)+text(x,151,title)+text(x,175,`${a*cm} × ${b*cm} cm`,green,16)
   // One-point perspective. Back corners lie on the sight lines through the front corners.
   const front=[[57,213-h*s],[57+w*s,213-h*s],[57+w*s,213],[57,213]],eye=[301,132-h*s]
   const back=front.map(([x,y])=>[eye[0]+(x-eye[0])*(10/(10+d)),eye[1]+(y-eye[1])*(10/(10+d))])
   let hut=poly([front[1],back[1],back[2],front[2]],ice)+poly([front[0],back[0],back[1],front[1]],gold)+poly(front,pale)
   return svg(view(86,w,d,L('俯视','Top'),gold)+view(250,w,h,L('正视','Front'),pale)+view(414,d,h,L('右视','Right'),ice)+`<g transform="translate(0 111)">${hut}</g>`+text(365,245,L('透视图','Perspective'),violet)+text(365,273,L('近大远小','Farther looks smaller'),ink,16)+text(365,300,L('高度固定为 3 m','Fixed height 3 m'),ink,16),500,338)+math(`${w} m × ${d} m × 3 m · 1 ∶ ${scale}`)+note(L('三视图的尺寸按图纸厘米标注。透视图只在正面保留这个比例，其余边向远处收拢。','View labels give paper dimensions in centimetres. In perspective, only the front face keeps the scale.'))
  },rule:['画比例图（scale drawing）先统一单位，再把各个方向看得到的宽、高或深除以比例尺的后项。','Use the same units, then divide each visible dimension by the scale denominator.'],example:['1 ∶ 50 图纸上，4 m 宽、3 m 高的正视图要画成 400 ÷ 50 = 8 cm 宽、300 ÷ 50 = 6 cm 高。','At 1 ∶ 50, a 4 m by 3 m front view measures 400 ÷ 50 = 8 cm by 300 ÷ 50 = 6 cm.']}
 ],
 questions:[
 ()=>{let k=rand(0,2),n=rand(3,6)
  return {...q15(0,k,['图中是哪类立体？','Which family does this solid belong to?'],both(i=>[i?'Bases':'底面',i?'Sides':'侧面',i?'Apex':'尖顶'].map(tile).join(' ')),['从上往下看，底面是什么形状？','Look at the base shape.'],['先看是不是圆底和曲面。<br>有平直侧面时，再看它们是否在尖顶相交。','Look for circles and a curved surface.<br>For flat sides, check if they meet at an apex.'],[['两个全等多边形底面由长方形连接，这是直棱柱。','Matching polygonal bases joined by rectangles make a right prism.'],['三角形侧面相交于一个顶点，这是正棱锥。','The triangular faces meet at an apex. It is a regular pyramid.'],['两个圆底由曲面相连，这是直圆柱。','Two circular bases are joined by a curved surface. It is a right cylinder.']][k]),choices:kinds,figure:svg(solid(k,n,165,39,86,60),330,158)}
 },
 ()=>{let n=rand(3,8),p=rand(0,1),b=p?1:2;return q15(0,n+b,[`底面有 ${n} 条边的${p?'棱锥':'棱柱'}一共有几个面？`,`A ${p?'pyramid':'prism'} has a ${n}-sided base. How many faces does the solid have?`],svg(solid(p,n,170,36,79,59),340,145),['每条底边对应一个侧面。','Each base edge has a side face.'],['先数侧面。<br>再加上所有底面。','Count the side faces first.<br>Add the base or bases.'],pair(`${n} + ${b} = ${n+b}`))},
 ()=>{const n=pick([3,4,5,6]),p=rand(0,1);return q15(1,360/n,[`一个${p?'正棱锥':'直棱柱'}底面是正 ${n} 边形。绕竖直中心轴最少转多少度会再次重合？`,`A ${p?'regular pyramid':'right prism'} has a regular ${n}-sided base. What is its smallest positive matching turn around the central vertical axis?`],svg(poly(corners(168,68,56,n))+dot([168,68]),336,136),['俯视图转到下一个顶点时，立体也重合。','Think of the top view turning one vertex ahead.'],['整圈有 360°。<br>把这个角度平均分给底面的各条边。','A full turn is 360°.<br>Share that angle equally among the edges.'],pair(`360° ÷ ${n} = ${360/n}°`),'°')},
 ()=>{let w=rand(3,7),d=rand(2,5),s=pick(scales)
  return q15(2,100*d/s,[`亭宽 ${w} m、深 ${d} m、高 3 m。用 1 ∶ ${s} 画右视图，图上横向多长？`,`A kiosk is ${w} m wide, ${d} m deep and 3 m tall. How wide is its right-side drawing at 1 ∶ ${s}?`],svg(rect(151-13*d,21,26*d,78,ice)+text(151,123,'? cm'),302,136),['从右边看，横向看到的是进深。','The right view shows depth horizontally.'],[`将 ${d} m 变成厘米。<br>再除以 ${s}。`,`Convert ${d} m to centimetres.<br>Divide by ${s}.`],pair(`${d*100} ÷ ${s} = ${d*100/s} cm`),'cm')
 },
 ()=>{const w=rand(3,8),d=rand(2,6),s=pick(scales)
  return q15(2,w*d,[`比例 1 ∶ ${s} 的俯视图是 ${100*w/s} cm × ${100*d/s} cm 的长方形。实际占地多少平方米？`,`A 1 ∶ ${s} top view measures ${100*w/s} cm by ${100*d/s} cm. What floor area does the rectangular footprint have?`],svg(rect(150-9*w,15,18*w,18*d,gold)+text(150,15+9*d+6,'? m²'),300,138),['先把两条边都换成实际长度。','Recover both actual lengths first.'],[`图上各边分别乘 ${s}，再除以 100 得米数。<br>把实际长和宽相乘。`,`Multiply each drawing length by ${s} and divide by 100 to get metres.<br>Multiply the actual dimensions.`],pair(`${w} m × ${d} m = ${w*d} m²`),'m²')
 }
 ]
})
const s16=[['放大与缩小','Dilate a triangle'],['平移与翻转','Slide and reflect'],['旋转与组合','Turn and combine']]
const q16=(...args)=>info(s16,...args),coord=p=>`(${p.join(', ')})`
const flip=([x,y],axis)=>axis===1?[x,-y]:axis===2?[-x,y]:[x,y]
const turn=([x,y],n)=>[[x,y],[-y,x],[-x,-y],[y,-x]][n%4]
const triangle=[[1,1],[3,1],[1,2.5]]
const dilate=([x,y],k,[a,b]=[0,0])=>[a+k*(x-a),b+k*(y-b)]
function plane(before,after,centre=[0,0],axis=0,guide=false){
 const at=([x,y])=>[220+x*21,142-y*21]
 let body=many(13,j=>line(at([j-6,-6]),at([j-6,6]),'#c1d9e8',1)+line(at([-6,j-6]),at([6,j-6]),'#c1d9e8',1))
 body+=line([80,142],[360,142],axis===1?violet:ink,axis===1?4:2)+line([220,6],[220,277],axis===2?violet:ink,axis===2?4:2)+text(378,148,'x')+text(237,15,'y')
 body+=many(7,j=>{const n=2*j-6;return n?text(at([n,0])[0],159,n,ink,15)+text(201,at([0,n])[1]+5,n,ink,15):text(207,159,'0',ink,15)})
 if(guide)body+=before.map((p,i)=>line(at(centre),at(after&&Math.abs(after[i][0]-centre[0])>=Math.abs(p[0]-centre[0])?after[i]:p),violet,1.6,'5 5')).join('')
 if(before.length>2)body+=poly(before.map(at),'#56cfba85',green,3)
 if(after&&after.length>2)body+=poly(after.map(at),'#ffc35b75',orange,3)
 if(after&&!guide)body+=line(at(before[0]),at(after[0]),violet,2,'4 5')
 body+=dot(at(before[0]),green,6)+(after?dot(at(after[0]),orange,4):'')+dot(at(centre),violet,4)
 return svg(body,440,286)
}
const axisChoices=[['不翻转','No reflection'],['关于 x 轴','Across x'],['关于 y 轴','Across y']]
const turns=['逆时针 °','Counterclockwise °',0,360,90,90]
const nonzero=()=>pick([-4,-3,-2,-1,1,2,3,4])
function choicesFor(p){
 let [a,b]=p
 return [p,[-b,a],[-a,-b],[b,-a]].map(pt=>pair(coord(pt)))
}
registerGrade(7,16,3,'E1.3–E1.4',['缩放与坐标变换','Dilations and transformations'],{
 story:['为安大略湖的帆船节做标志，小枫要把三角帆放大、翻转，再搬到海报的另一角。怎样让帆的形状保持不变？','Maple is designing a Lake Ontario sailing poster. Can you enlarge, flip and reposition a sail while keeping its shape?'],
 labs:[
 {title:s16[0],code:'E1.3',controls:[['缩放倍数','Scale factor',0.5,2,1.5,0.5],['缩放中心','Centre',[[0,0],[1,1],[2,-1]].map(p=>pair(coord(p))),0]],draw(k,index){
   const c=[[0,0],[1,1],[2,-1]][index],p=triangle.map(v=>dilate(v,k,c))
   return plane(triangle,p,c,0,true)+math(`2 × ${k} = ${k*2}`)+note(L(`以紫点 ${coord(c)} 为中心。绿色帆底长 2，橙色帆底长 ${k*2}，对应角一样大。`,`Purple centre ${coord(c)}. The green base is 2 and the orange base is ${k*2}. Matching angles stay equal.`))
  },rule:['缩放（dilation）让每个点到中心的距离同倍变化，对应角相等、对应边成比例，所以两图相似（similar）。','A dilation scales each distance from the centre by one factor. Equal corresponding angles and proportional sides make the images similar.'],example:['以原点为中心缩小到一半，(4, −2) 变成 (2, −1)，6 格长的边变成 3 格。','With centre (0, 0) and factor 0.5, (4, −2) becomes (2, −1) and a 6-unit side becomes 3 units.']},
 {title:s16[1],code:'E1.4',controls:[['水平位移','Horizontal shift',-6,3,-4,1],['竖直位移','Vertical shift',-6,3,2,1],['再翻转','Reflect next',axisChoices,1]],draw(dx,dy,k){
   const b=triangle.map(p=>move(p,dx,dy)),c=b.map(p=>flip(p,k))
   return plane(triangle,c,[0,0],k)+math(`${coord(triangle[0])} → ${coord(b[0])}${k?' → '+coord(c[0]):''}`)+note(L('追踪绿色点。向右、向上用正数，向左、向下用负数。','Track the green dot. Right and up are positive. Left and down are negative.'))
  },rule:['平移（translation）把相同位移加到各点，关于 x 轴翻转（reflection）改变 y 的符号，关于 y 轴翻转改变 x 的符号。','Translate each point by the same shift. Reflect across x to reverse y, or across y to reverse x.'],example:['(1, 1) 向左 4 格、向上 2 格到 (−3, 3)，再关于 x 轴翻转到 (−3, −3)。','Move (1, 1) left 4 and up 2 to (−3, 3), then reflect across x to (−3, −3).']},
 {title:s16[2],code:'E1.4',controls:[turns,['水平位移','Horizontal shift',-3,3,2,1],['顺序','Order',[['先旋转','Rotate first'],['先平移','Translate first']],0]],draw(t,d,k){
   const a=triangle.map(p=>k?move(p,d,0):turn(p,t/90)),b=a.map(p=>k?turn(p,t/90):move(p,d,0))
   return plane(triangle,b)+math(`${coord(triangle[0])} → ${coord(a[0])} → ${coord(b[0])}`)+note(L('绕原点逆时针旋转。试着换一下顺序，终点相同吗？','Turn counterclockwise about the origin. Swap the order. Does the endpoint stay the same?'))
  },rule:['绕原点逆时针旋转（rotation）90°，点 (x, y) 变成 (−y, x)，转两次就是 180°。','For a 90° counterclockwise rotation around the origin, (x, y) becomes (−y, x). Two such turns give 180°.'],example:['(1, 1) 先转 90° 再右移 2 格到 (1, 1)，先右移再转 90° 却到 (−1, 3)。','From (1, 1), turn 90° then move 2 right to reach (1, 1). Move first, then turn, and you reach (−1, 3).']}
 ],
 questions:[
 ()=>{const a=2*rand(2,7),k=pick([.5,1.5,2,3]);return q16(0,a*k,[`三角帆的底长 ${a} cm。缩放倍数为 ${k}，新底长多少？`,`The sail has a ${a} cm base. After a dilation by ${k}, how long is the base?`],svg(line([40,31],[120,31],green,6)+line([40,85],[40+80*k,85],orange,6)+text(80,21,`${a} cm`)+text(40+k*40,113,'?'),326,122),['对应边也按同样的倍数变化。','Corresponding sides scale by the same factor.'],[`原底长是 ${a} cm。<br>用它乘 ${k}，检查变长还是变短。`,`Start with ${a} cm.<br>Multiply by ${k}. Check if the result should be longer or shorter.`],pair(`${a} × ${k} = ${a*k} cm`),'cm')},
 ()=>{let a=rand(2,6),b=rand(7,11),k=pick([2,3,4]);return q16(0,b*k,[`两块相似标志的对应短边是 ${a} cm 和 ${a*k} cm。小标志的长边为 ${b} cm，大标志的对应长边是多少？`,`Two similar signs have matching short sides of ${a} cm and ${a*k} cm. The smaller sign has a long side of ${b} cm. Find the larger long side.`],tile(`${a} → ${a*k}`)+' '+tile(`${b} → ?`),['找出短边放大的倍数。','Find the factor for the short sides.'],[`用 ${a*k} ÷ ${a} 得到倍数。<br>再用它放大另一条边。`,`Divide ${a*k} by ${a}.<br>Apply the same factor to the long side.`],pair(`${b} × (${a*k} ÷ ${a}) = ${b*k} cm`),'cm')},
 ()=>{const p=[nonzero(),nonzero()],a=rand(1,2),d=p[0]<0?rand(1,2):-rand(1,2),u=move(p,d,0),z=flip(u,a),axis=a===1?'x':'y'
  return {...q16(1,0,[`将 ${coord(p)} 向${d>0?'右':'左'}移 ${Math.abs(d)} 格，再关于 ${axis} 轴翻转。终点是？`,`Translate ${coord(p)} ${Math.abs(d)} units ${d>0?'right':'left'}, then reflect across the ${axis}-axis. Where do you land?`],plane([p],null,[0,0],a),['先平移，再用紫色的轴作镜面。','Slide first, then reflect across the purple axis.'],[`平移到 ${coord(u)}。<br>只改变 ${a===1?'y':'x'} 坐标的符号。`,`Translate to ${coord(u)}.<br>Reverse the sign of ${a===1?'y':'x'} only.`],pair(`${coord(p)} → ${coord(u)} → ${coord(z)}`)),choices:choicesFor(z)}
 },
 ()=>{const p=[nonzero(),nonzero()],n=rand(1,3),z=turn(p,n)
  return {...q16(2,0,[`将 ${coord(p)} 绕原点逆时针旋转 ${n*90}°，终点是？`,`Rotate ${coord(p)} counterclockwise ${n*90}° about the origin. Where do you land?`],plane([p]),['把角度拆成四分之一圈。','Split the rotation into quarter turns.'],[`要转 ${n} 个 90°。<br>每次都把 (x, y) 变成 (−y, x)。`,`Make ${n} quarter turns.<br>Each time, replace (x, y) with (−y, x).`],pair(Array.from({length:n+1},(_,i)=>coord(turn(p,i))).join(' → '))),choices:choicesFor(z)}
 },
 ()=>{const c=[pick([-1,1]),pick([-1,1])],p=[-2*c[0],-2*c[1]],k=pick([1.5,2]),z=dilate(p,k,c),r=turn(z,1)
  return {...q16(0,0,[`将 ${coord(p)} 以 ${coord(c)} 为中心放大到 ${k} 倍，再绕原点逆时针转 90°。终点是？`,`Dilate ${coord(p)} about ${coord(c)} by ${k}, then turn 90° counterclockwise about the origin. Where do you land?`],plane([p],null,c,0,true),['紫色是缩放中心。先找绿色点相对紫点的位移。','Purple marks the dilation centre. Find the offset to the green point.'],[`位移乘 ${k} 后加回中心坐标。<br>再按 (x, y) → (−y, x) 旋转。`,`Multiply the offset by ${k} and add back the centre.<br>Apply (x, y) → (−y, x).`],pair(`${coord(p)} → ${coord(z)} → ${coord(r)}`)),choices:choicesFor(r)}
 }
 ]
})
const s17g=[['体积和容量','Volume and capacity'],['周长、面积与换算','Perimeter and area'],['立方单位换算','Cubic units']]
const q17=(...args)=>info(s17g,...args)
function box(w,d,h,fluid=h,s=1){
 // Oblique projection. Each back face is shifted along the same depth vector.
 const a=w*s,b=.58*d*s,c=.35*d*s,t=h*s,v=fluid*s,x=(500-a-b)/2,y=183
 const bottom=[[x,y],[x+a,y],[x+a+b,y-c],[x+b,y-c]],level=l=>bottom.map(p=>move(p,0,-l))
 const cap=level(t),surface=level(v)
 return poly(bottom,'#deedf2',blue)+poly([bottom[0],bottom[1],surface[1],surface[0]],'#81c6ef',blue)+poly([bottom[1],bottom[2],surface[2],surface[1]],'#57b2e7',blue)+poly(surface,'#99e1ef',blue)+poly(cap,'none',ink)+bottom.map((p,j)=>line(p,cap[j],ink,1.8,j===3?'4 4':'none')).join('')+
 line([x-12,y-t],[x-12,y],violet,2)+text(x-20,y-t/2+6,`${h} cm`,violet,17,'end')+text(x+a/2,y+28,`${w} cm`)+text(x+a+b+12,y-c/2+8,`${d} cm`,ink,17,'start')
}
const conversion=['换算方向','Direction',[['换成小单位','To smaller units'],['换成大单位','To larger units']],0]
registerGrade(7,17,3,'E2.1–E2.2',['容量与公制换算','Capacity and metric units'],{
 story:['多伦多水族馆的小鱼要换展示缸。小枫要量底垫、装饰边和缸内空间。水量和缸的容量是同一个数吗？','A Toronto aquarium needs a new display tank. Maple is measuring its mat, trim and inside space. Is the volume of water always the tank’s capacity?'],
 labs:[
 {title:s17g[0],code:'E2.1',controls:[['内长 cm','Inside length cm',5,12,10,1],['内高 cm','Inside height cm',4,9,8,1],['注水百分比','Fill percent',0,100,50,10]],draw(w,h,p){
   const d=6,t=w*d*h,v=round(t*p/100)
   return svg(box(w,d,h,h*p/100,14)+text(250,236,L('缸内尺寸，忽略壁厚','Inside dimensions only'),blue,16),500,246)+math(L(`容量 ${t} mL · 现有水 ${v} mL`,`Capacity ${t} mL · Water ${v} mL`))+note(`${w} × ${d} × ${h} × ${p}% = ${v} cm³ = ${v} mL`)
  },rule:['体积（volume）是所占空间，容量（capacity）是容器最多能装的量，1 cm³ = 1 mL。','Volume measures occupied space. Capacity is how much a container can hold. One cubic centimetre equals one millilitre.'],example:['内长 10 cm、宽 6 cm、高 8 cm 的缸能装 480 mL。装一半时水的体积是 240 cm³。','A 10 cm by 6 cm by 8 cm tank holds 480 mL. When half full, its water occupies 240 cm³.']},
 {title:s17g[1],code:'E2.2',controls:[['垫长 cm','Mat length cm',50,200,150,10],['垫宽 cm','Mat width cm',40,100,80,10],conversion],draw(w,d,k){
   const P=2*(w+d),A=w*d,x=250-w,y=111-d
   const outline=rect(x,y,2*w,2*d,pale,orange,4)+many(w/10-1,i=>line([x+20*(i+1),y+3],[x+20*(i+1),y+2*d-3],green,1))+many(d/10-1,i=>line([x+3,y+(i+1)*20],[x+2*w-3,y+(i+1)*20],green,1))
   const measure=(n,u,t,f)=>k?`${n} ${u} = (${n} ÷ ${f}) ${t} = ${round(n/f)} ${t}`:`${round(n/f)} ${t} = (${round(n/f)} × ${f}) ${u} = ${n} ${u}`
   return svg(outline+text(250,235,`${w} cm`)+`<text x="${x-13}" y="111" text-anchor="middle" fill="${ink}" font-size="17" transform="rotate(-90 ${x-13} 111)">${d} cm</text>`,500,246)+math(`P = ${measure(P,'cm','m',100)}<br>A = ${measure(A,'cm²','m²',10000)}`)+note(L('橙色是周长。每小格 10 cm × 10 cm，面积为 100 cm²。','Orange traces the perimeter. Each 10 cm by 10 cm square covers 100 cm².'))
  },rule:['周长（perimeter）按长度比例换算，面积（area）要把同一比例用两次。','Convert perimeter with the length factor and area with that factor squared.'],example:['1.5 m × 0.8 m 地垫的周长是 4.6 m = 460 cm，面积是 1.2 m² = 12,000 cm²。','A 1.5 m by 0.8 m mat has perimeter 4.6 m = 460 cm and area 1.2 m² = 12,000 cm².']},
 {title:s17g[2],code:'E2.2',controls:[['棱长 cm','Edge length cm',10,100,40,10],conversion],draw(a,k){
   const v=a**3,m=round(v/1e6)
   return svg(box(a,a,a,a,1.24),500,220)+math(k?`${v} cm³ ÷ 1,000,000 = ${m} m³`:`${m} m³ × 1,000,000 = ${v} cm³`)+note(L(`正方体每条棱 ${a} cm，体积 ${a} × ${a} × ${a} cm³。`,`Each edge is ${a} cm. Volume is ${a} × ${a} × ${a} cm³.`))
  },rule:['立方单位（cubic units）沿长、宽、高都要换算，所以 1 m³ = 100³ cm³ = 1,000,000 cm³。','Convert length, width and height, so 1 m³ = 100³ cm³ = 1,000,000 cm³.'],example:['边长 50 cm 的正方体体积是 125,000 cm³，也就是 0.125 m³。','A cube of edge 50 cm has volume 125,000 cm³, or 0.125 m³.']}
 ],
 questions:[
 ()=>{const v=rand(4,25)*25
  return q17(0,v,[`量杯里的水占 ${v} cm³，读数是多少毫升？`,`Water occupies ${v} cm³ in a measuring jug. What is the reading in millilitres?`],tile('1 cm³')+' = '+tile('1 mL'),['两种单位都能量这份水。','Both units measure this water.'],['找出每立方厘米水对应的毫升数。<br>用体积乘这个换算倍数。','Find how many millilitres fill one cubic centimetre.<br>Multiply by the conversion factor.'],pair(`${v} cm³ = ${v} mL`),'mL')
 },
 ()=>{let w=rand(7,12),h=rand(4,8),d=rand(4,8),n=rand(1,h-1)
  return q17(0,w*d*(h-n),[`长方体水缸内长 ${w} cm、宽 ${d} cm、高 ${h} cm。水深 ${n} cm，还能加多少毫升？`,`A tank measures ${w} × ${d} × ${h} cm inside. Water is ${n} cm deep. How many more millilitres will fit?`],svg(box(w,d,h,n,14),500,221),['看水面上方的空白。','Look at the space above the water.'],[`剩余高度为 ${h} − ${n} cm。<br>乘底面积 ${w} × ${d}，再把 cm³ 换成 mL。`,`Find the empty height with ${h} − ${n}.<br>Multiply by the base area ${w} × ${d}, then convert cm³ to mL.`],pair(`${w} × ${d} × (${h} − ${n}) = ${w*d*(h-n)} mL`),'mL')
 },
 ...[0,1].map(k=>()=>{
  const w=rand(11,20)*10,h=rand(4,10)*10,P=2*(w+h),A=w*h
  const pic=svg(rect(145-w*.6,15,w*1.2,h*1.2,k?pale:'none',k?green:orange,3)+text(145,154,`${w/100} m`) + text(300,21+.6*h,`${h} cm`),350,166)
  return q17(1,k?round(A/1e4):P,[`长方形垫长 ${w/100} m、宽 ${h} cm。${k?'面积是多少平方米？':'绕一圈需多少厘米的装饰边？'}`,`A mat measures ${w/100} m by ${h} cm. ${k?'What is its area in square metres?':'How many centimetres of trim go around it?'}`],pic,['算之前把长和宽换成相同的单位。','Use the same units for both sides first.'],k?[`把 ${h} cm 除以 100 换成米。<br>再乘以 ${w/100} m。`,`Divide ${h} by 100 to get metres.<br>Multiply by ${w/100}.`]:[`把 ${w/100} m 乘 100 换成厘米。<br>长和宽之和再乘 2。`,`Multiply ${w/100} by 100 to get centimetres.<br>Double the sum of the two dimensions.`],pair(k?`${w/100} × ${h/100} = ${round(A/1e4)} m²`:`2 × (${w} + ${h}) = ${P} cm`),k?'m²':'cm')
 }),
 ()=>{let d=rand(4,9)*10,w=rand(10,18)*10,h=rand(3,7)*10,v=w*d*h
  return q17(2,v/1000,[`水箱内部尺寸为 ${w/100} m × ${d} cm × ${h/100} m。装满需要多少升？`,`A tank has inside dimensions ${w/100} m × ${d} cm × ${h/100} m. How many litres fill it?`],tile('m → cm')+' '+tile('cm³ → mL → L'),['最好先统一成厘米。','Start with centimetres throughout.'],['把以米表示的两条边换成厘米。<br>三边相乘得到 cm³，也就是 mL。<br>毫升数除以 1,000。','Convert the two lengths in metres to centimetres.<br>Multiply all three lengths for cm³, equivalent to mL.<br>Divide by 1,000.'],pair(`${w} × ${d} × ${h} = ${v} cm³ = ${v/1000} L`),'L')
 }
 ]
})
const pi=3.14,approx=[`本题用 π = 3.14。`,`Use π = 3.14 for this problem.`]
const piAsk=(a,b)=>[`${a} ${approx[0]}`,`${b} ${approx[1]}`]
const circleNote=()=>note(L('算式取 π ≈ 3.14，图形按实际圆绘制。','Calculations use π ≈ 3.14. Diagrams show true circles.'))
const valueC=r=>round(2*pi*r),valueA=r=>round(pi*r*r)
const s18g=[['半径、直径与周长','Radius, diameter and circumference'],['按条件作圆','Construct a circle'],['拆拼圆的面积','Find area with sectors']]
const q18=(...args)=>info(s18g,...args)
function circleModel(r,showR=false,showD=false,showC=false){
 const n=9*r
 return svg(circ(182,115,n,ice,green,3)+line([182-n,115],[182+n,115],blue,3)+line([182,115],[182,115-n],orange,4)+dot([182,115])+text(293,68,`r = ${showR?r:'?'} cm`,orange,19,'start')+text(293,121,`d = ${showD?2*r:'?'} cm`,blue,19,'start')+text(293,174,`C = ${showC?valueC(r):'?'} cm`,green,19,'start'),475,230)
}
function sectorDisplay(n,r){
 const R=12*r,th=Math.PI/n,dx=R*Math.sin(th),h=R*Math.cos(th)
 const x0=250-(n+1)*dx/2,y0=138-h/2
 // Identical sectors, alternating up and down. Adjacent radii coincide exactly.
 const body=many(n,i=>{
  const x=x0+(i+1)*dx,y=y0+(i%2?h:0),apex=y0+(i%2?0:h)
  return path(`M${x} ${apex} L${x-dx} ${y} A${R} ${R} 0 0 ${i%2?0:1} ${x+dx} ${y} Z`,i%2?orange:green,1.35,i%2?gold:pale)
 })
 const arcs=many(n/2,j=>path(`M${x0+j*dx*2} ${y0} a${R} ${R} 0 0 1 ${2*dx} 0`,green,3))
 return svg(body+arcs+text(250,31,`C ÷ 2 = πr ≈ ${round(pi*r)} cm`,green)+text(250,240,`r = ${r} cm`,orange),500,258)
}
const radius=['半径 cm','Radius cm',2,8,5,1]
registerGrade(7,18,3,'E2.3–E2.5',['从周长到圆面积','Circumference and area'],{
 story:['滑铁卢的自行车节要做圆形车轮贴纸。绕一圈需要多长的边条？贴满整个圆又要多少纸？','At a Waterloo bike festival, Maple is making round wheel stickers. How much trim goes around one circle? How much paper covers it?'],
 labs:[
 {title:s18g[0],code:'E2.3',controls:[radius],draw(r){
   const rad=8*r,x=250-Math.PI*rad
   let ring=circ(250,86,rad,pale,green,3)+line([250-rad,86],[250+rad,86],blue,3)+line([250,86],[250,86-rad],orange,4)+dot([250,86])
   ring+=line([x,171],[x+2*Math.PI*rad,171],green,5)+many(3,i=>line([x+i*rad*2+1,192],[x+(i+1)*rad*2-1,192],blue,6)+text(x+(i*2+1)*rad,219,'d',blue))
   ring+=line([x+6*rad,192],[x+2*Math.PI*rad,192],orange,6)
   return svg(ring,500,232)+math(`d = 2 × ${r} = ${2*r} cm · C ≈ ${valueC(r)} cm`)+note(L('展开绿线，能排下 3 条蓝色直径，还多一点。圆周长 ÷ 直径总是 π。','The green rim straightens into three blue diameters and a bit more. Circumference divided by diameter is always π.'))+circleNote()
  },rule:['直径（diameter）是半径（radius）的两倍，圆周长（circumference）是直径的 π 倍，C = πd = 2πr。','Diameter is twice the radius. Circumference is π times the diameter, so C = πd = 2πr.'],example:['半径为 4 cm，直径为 8 cm，周长约为 3.14 × 8 = 25.12 cm。','For r = 4 cm, d = 8 cm and C ≈ 3.14 × 8 = 25.12 cm.']},
 {title:s18g[1],code:'E2.4',controls:[['已知条件','Given',[['半径 r','Radius r'],['直径 d','Diameter d'],['周长 C','Circumference C']],1],['题目组','Set',1,7,4,1],['圆规张开 cm','Compass opening cm',1,10,3,1]],draw(k,n,r){
   const target=n+1,R=9*r,T=9*target
   const given=[`r = ${target} cm`,`d = ${2*target} cm`,`C ≈ ${valueC(target)} cm`][k]
   return svg(circ(226,114,T,'none',green,3)+`<circle cx="226" cy="114" r="${R}" stroke="${orange}" fill="#ffc97824" stroke-width="3" stroke-dasharray="5 4"/>`+line([226,114],[226+R,114],orange,3)+dot([226,114])+text(117,29,given,green)+text(380,202,`r = ${r} cm`,orange))+math([L('直接用半径','Use the radius'),`r = ${2*target} ÷ 2`,`r ≈ ${valueC(target)} ÷ (2 × 3.14)`][k])+note(r===target?L('重合了！固定针尖，铅笔绕中心转一圈。','A match! Fix the pivot and turn the pencil one full turn.'):L(`调整橙色虚线。圆规再${r<target?'张大':'收小'}一点。`,`Adjust the dashed circle. ${r<target?'Open the compass wider.':'Close the compass a bit.'}`))
  },rule:['作圆（construct a circle）先找半径，再将圆规（compass）张开到这个长度，固定圆心画一圈。','Find the radius. Open a compass that far, anchor the centre and trace a full circle.'],example:['周长约为 31.4 cm，用 31.4 ÷ (2 × 3.14) = 5，圆规张开约 5 cm。','For a circumference of about 31.4 cm, set the compass to 31.4 ÷ (2 × 3.14) = 5 cm.']},
 {title:s18g[2],code:'E2.5',controls:[radius,['等分扇形数','Equal sectors',[6,12,24,48].map(n=>pair(String(n))),1]],draw(r,k){
   const n=[6,12,24,48][k]
   return sectorDisplay(n,r)+math(`A = π × ${r}² ≈ ${valueA(r)} cm²`)+note(L('把扇形一正一倒排列。分得越细，越像长为半个圆周、宽为半径的长方形。','Alternate equal sectors. Thinner pieces look more like a rectangle with half the circumference for its length and the radius for its width.'))+circleNote()
  },rule:['圆面积（area）等于半个圆周长乘半径，所以 A = πr² = π(d ÷ 2)²。','Area is half the circumference times the radius, so A = πr² = π(d ÷ 2)².'],example:['直径 12 cm，半径 6 cm。用 π ≈ 3.14，面积约为 3.14 × 6 × 6 = 113.04 cm²。','With diameter 12 cm, radius is 6 cm. Using π ≈ 3.14 gives area ≈ 3.14 × 6 × 6 = 113.04 cm².']}
 ],
 questions:[
 ()=>{const r=rand(2,10);return q18(0,2*r,[`圆形贴纸的半径是 ${r} cm，直径是多少？`,`A circular sticker has radius ${r} cm. What is its diameter?`],circleModel(r,true),['直径经过圆心，左右各有一条半径。','A diameter passes through the centre, one radius on each side.'],['找到一条半径。<br>把两条同样长的半径加起来。','Find one radius.<br>Add two equal radii.'],pair(`2 × ${r} = ${2*r} cm`),'cm')},
 ()=>{const r=rand(3,10);return q18(0,valueC(r),piAsk(`直径 ${2*r} cm 的圆周长是多少？`,`Find the circumference of a circle of diameter ${2*r} cm.`),circleModel(r,false,true),['周长是围一圈的距离。','Measure the distance around the rim.'],['直径已知，不必再乘 2。<br>用 π 乘直径。','The diameter is given. Do not double it.<br>Multiply it by π.'],pair(`3.14 × ${2*r} = ${valueC(r)} cm`),'cm')},
 ()=>{const r=rand(2,9);return q18(1,r,piAsk(`要画一个周长 ${valueC(r)} cm 的圆，圆规应张开多少厘米？`,`To draw a circle of circumference ${valueC(r)} cm, how wide should the compass open?`),circleModel(r,false,false,true),['圆规的张开长度是半径。','The compass opening equals the radius.'],['用周长除以 π，得到直径。<br>再把直径平分。','Divide circumference by π for the diameter.<br>Halve that diameter.'],pair(`${valueC(r)} ÷ 3.14 ÷ 2 = ${r} cm`),'cm')},
 ()=>{const r=rand(2,10);return q18(2,valueA(r),piAsk(`直径 ${2*r} cm 的圆形徽章要用多少平方厘米的纸？`,`How much paper covers a circular badge ${2*r} cm across?`),circleModel(r,false,true),['先求半径，再想面积。','Find the radius before the area.'],[`把 ${2*r} 除以 2。<br>用所得半径乘自身，再乘 π。`,`Divide ${2*r} by 2.<br>Multiply the radius by itself and then by π.`],pair(`3.14 × ${r}² = ${valueA(r)} cm²`),'cm²')},
 ()=>{const r=rand(3,10),n=rand(2,5);return q18(2,round(n*valueA(r)),piAsk(`有 ${n} 张同样的圆贴纸，每张周长 ${valueC(r)} cm。总面积是多少？`,`Each of ${n} identical round stickers has circumference ${valueC(r)} cm. What is the total area?`),tile('C → d → r')+' '+tile('A = πr²'),['先算一张贴纸。','Work with one sticker first.'],[`用 ${valueC(r)} ÷ 3.14 ÷ 2 得半径。<br>算出一个圆的面积，再乘 ${n}。`,`Find the radius with ${valueC(r)} ÷ 3.14 ÷ 2.<br>Find one area and multiply by ${n}.`],pair(`${n} × 3.14 × ${r}² = ${round(n*valueA(r))} cm²`),'cm²')}
 ]
})
const s19g=[['圆柱展开图与表面积','Cylinder nets and surface area'],['从底面积到体积','Base area and volume'],['反求柱高和底面积','Find height or base area']]
const q19=(...args)=>info(s19g,...args)
function net(r,h,lids=2){
 const sc=Math.min(370/(2*Math.PI*r),208/(h+4*r)),a=sc*r,b=sc*h,length=2*Math.PI*a
 const x=(500-length)/2,y=(262-b)/2
 return svg(rect(x,y,length,b,ice,blue)+circ(250,y+b+a,a,gold,orange)+
   (lids===2?circ(250,y-a,a,gold,orange):'')+
   line([250,y+b+a],[250+a,y+b+a],orange,2)+dot([250,y+b+a],orange,3)+
   text(250,y+b/2+6,'2πr',ink)+text(x+length+8,y+b/2+6,`${h} cm`,blue,16,'start')+
   text(250+a+9,y+b+a+6,`r = ${r} cm`,orange,17,'start'),500,262)
}
function column(r,h,circular){
 const sc=Math.min(140/h,77/r),radius=r*sc,H=h*sc
 const shape=circular?cylinder(215,50,radius,H)+line([215,50],[215+radius,50],orange,3)+dot([215,50],orange):solid(0,4,215,50,H,radius*Math.SQRT2)
 let layers=''
 for(let j=1;j<h;j++){
  const y=50+j*sc
  if(circular)layers+=path(`M${215-radius} ${y} a${radius} ${radius*.28} 0 0 0 ${radius*2} 0`,green,1.3)
  else layers+=line([215-radius,y+.34*radius],[215+radius,y+.34*radius],blue,1.4)
 }
 return svg(shape+layers+line([327,50],[327,50+H],violet,3)+text(343,56+H/2,`h = ${h} cm`,violet,18,'start')+text(215,239,circular?`r = ${r} cm`:`${2*r} cm × ${2*r} cm`,orange),500,253)
}
const Vformula=tile('V = B × h')
registerGrade(7,19,3,'E2.6–E2.7',['圆柱表面积与柱体体积','Cylinder surfaces and solid volume'],{
 story:['安省枫糖农场要订一批糖浆罐。小枫要估算制罐的金属面积，还要确认每罐的容量。两道问题要用同一个公式吗？','An Ontario maple farm needs syrup cans. Maple has to estimate metal for the cans and check how much each can holds. Do those questions use the same formula?'],
 labs:[
 {title:s19g[0],code:'E2.6',controls:[['半径 cm','Radius cm',2,7,4,1],['高 cm','Height cm',4,15,9,1],['盖子','Lid',[['无盖','Open top'],['有盖','Closed']],1]],draw(r,h,k){
   const n=k+1,S=round(valueC(r)*h+n*valueA(r))
   return net(r,h,n)+math(`S ≈ ${round(valueC(r)*h)} + ${n} × ${valueA(r)} = ${S} cm²`)+note(L('蓝色长方形的长是底面周长，宽是罐高。再加上橙色圆面的面积。','The blue rectangle is as long as the base circumference and as wide as the can is tall. Add the orange circles.'))+circleNote()
  },rule:['封闭圆柱的展开图（net）有两个圆和一个长方形，表面积（surface area）是 2πr² + 2πrh。','A closed cylinder’s net has two circles and one rectangle. Its surface area is 2πr² + 2πrh.'],example:['半径 2 cm、高 5 cm 的带盖罐，表面积约为 2 × 12.56 + 12.56 × 5 = 87.92 cm²。','A closed can of radius 2 cm and height 5 cm has area about 2 × 12.56 + 12.56 × 5 = 87.92 cm².']},
 {title:s19g[1],code:'E2.7',controls:[['柱体','Solid',[['直圆柱','Right cylinder'],['方底直棱柱','Square prism']],0],['底面跨度 cm','Base width cm',4,12,8,2],['高 cm','Height cm',1,12,6,1]],draw(k,d,h){
   const B=k?d*d:valueA(d/2)
   return column(d/2,h,!k)+math(`B ${k?'=':'≈'} ${B} cm² · V ${k?'=':'≈'} ${B} × ${h} = ${round(B*h)} cm³`)+note(L(`每层厚 1 cm。${h} 层的底面积都一样。${k?'方底面积为边长的平方。':'圆底直径为跨度，π 取 3.14。'}`,`Each of the ${h} layers is 1 cm thick and has the same base area. ${k?'Square the side length for B.':'The base width is the diameter. Use π ≈ 3.14.'}`))
  },rule:['棱柱和圆柱每层的底面积（base area）B 相同，体积（volume）V 等于 B 乘垂直高度 h。','Prisms and cylinders have equal-area layers. Volume V equals base area B times perpendicular height h.'],example:['底面积 24 cm²，每层厚 1 cm。叠 6 层，体积是 24 × 6 = 144 cm³。','A base area of 24 cm² makes each 1 cm layer 24 cm³. Six layers give 24 × 6 = 144 cm³.']},
 {title:s19g[2],code:'E2.7',controls:[['底面积 cm²','Base area cm²',8,40,20,4],['高度 cm','Height cm',2,10,5,1],['反求','Find',[['高度','Height'],['底面积','Base area']],0]],draw(B,h,k){
   const V=B*h
   return svg(many(h,i=>rect(250-B*4,206-17*(i+1),B*8,17,i%2?ice:pale,blue,1))+text(250,23,`V = ${V} cm³`)+text(250,232,L('每格代表 1 cm 厚的一层','Each strip is one 1 cm layer')),500,243)+math(k?`B = ${V} ÷ ${h} = ${B} cm²`:`h = ${V} ÷ ${B} = ${h} cm`)+note(L('图条的宽度表示底面积，条数表示高度。','Strip width represents the base area. The number of strips represents height.'))
  },rule:['用体积除以底面积得到高（height），用体积除以高得到底面积。','Divide volume by base area to get height. Divide volume by height to get base area.'],example:['体积 120 cm³、高 6 cm 的棱柱，底面积为 120 ÷ 6 = 20 cm²。','A prism of volume 120 cm³ and height 6 cm has base area 120 ÷ 6 = 20 cm².']}
 ],
 questions:[
 ()=>{const r=rand(2,8),h=rand(4,10);return q19(0,valueC(r),piAsk(`半径 ${r} cm、高 ${h} cm 的圆柱，侧面展开后沿底面绕一圈的边长多少？`,`A cylinder has radius ${r} cm and height ${h} cm. How long is the edge of its unrolled side that wraps around the base?`),net(r,h),['这条边与圆底的周长相同。','That edge wraps around one circular base.'],['先把半径加倍求直径。<br>再乘 π。','Double the radius for diameter.<br>Multiply by π.'],pair(`2 × 3.14 × ${r} = ${valueC(r)} cm`),'cm')},
 ()=>{const b=rand(7,35),h=rand(3,11);return q19(1,b*h,[`底面积 ${b} cm²、高 ${h} cm 的三棱柱体积是多少？`,`A triangular prism has base area ${b} cm² and height ${h} cm. Find its volume.`],Vformula,['底面积已经给出。','The base area is already known.'],['每层厚 1 cm，体积的数值等于底面积的数值。<br>乘以层数。','A 1 cm layer has the same numerical volume as the area of the base.<br>Multiply by the number of layers.'],pair(`${b} × ${h} = ${b*h} cm³`),'cm³')},
 ()=>{const b=rand(8,40),h=rand(3,12),k=rand(0,1)
  return q19(2,k?b:h,[`一根棱柱体积为 ${b*h} cm³，${k?`高 ${h} cm，求底面积。`:`底面积 ${b} cm²，求高。`}`,`A prism has volume ${b*h} cm³. ${k?`Its height is ${h} cm. Find the base area.`:`Its base area is ${b} cm². Find its height.`}`],tile(`${b*h} = ${k?'?':b} × ${k?h:'?'}`),['把已知结果和一个因数写出来。','Identify the product and the known factor.'],['体积等于底面积乘高。<br>把体积除以已知因数。','Multiply base area and height to get volume.<br>Divide that volume by the known factor.'],pair(`${b*h} ÷ ${k?h:b} = ${k?b:h} ${k?'cm²':'cm'}`),k?'cm²':'cm')
 },
 ()=>{const r=rand(2,6),h=rand(5,12),n=rand(1,2),v=round(n*valueA(r)+valueC(r)*h)
  return q19(0,v,piAsk(`做一个${n===2?'带盖':'无盖'}圆柱形罐，半径 ${r} cm，高 ${h} cm。不计接缝，需要多少平方厘米金属？`,`A ${n===2?'closed':'lidless'} cylindrical can has radius ${r} cm and height ${h} cm. Ignoring seams, how much metal is needed?`),net(r,h,n),['先算侧面，再数圆面。','Find the side area, then count the circular faces.'],[`长方形面积为 2 × π × ${r} × ${h}。<br>再加上 ${n} 个圆的面积。`,`Use 2 × π × ${r} × ${h} for the rectangle.<br>Add the area of ${n===2?'two circles':'one circle'}.`],pair(`2 × 3.14 × ${r} × ${h} + ${n} × 3.14 × ${r}² = ${v} cm²`),'cm²')
 },
 ()=>{const r=rand(2,6),h=rand(6,13),v=round(valueA(r)*h)
  return q19(2,h,piAsk(`一个圆柱形糖浆罐的内直径是 ${2*r} cm，装满时有 ${v} mL。求内部高度。`,`A cylindrical syrup can has inside diameter ${2*r} cm and holds ${v} mL. What is its inside height?`),tile('1 mL = 1 cm³')+' '+Vformula,['先把容量看成体积，再找圆底面积。','Read capacity as volume and find the circular base area.'],[`直径除以 2 得半径。<br>用 πr² 算底面积。<br>用 ${v} 除以底面积。`,`Halve the diameter for radius.<br>Find πr² for the base area.<br>Divide ${v} by that area.`],pair(`${v} ÷ (3.14 × ${r}²) = ${h} cm`),'cm')
 }
 ]
})
})();
