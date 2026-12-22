'use strict';
// Coordinates are in the stated length unit. The SVG camera uses one uniform scale.
function shapeParts(a,b,h){
 const d=(b-a)/2, mid=h/2, left=[d/2,mid],right=[b-d/2,mid]
 return {d,mid, pivot:right,top:[[d,0],[d+a,0],right,left],bottom:[left,right,[b,h],[0,h]]}
}
function turned(points,[x,y],turn,gap=0){
 const cos=Math.cos(Math.PI*turn),sin=Math.sin(Math.PI*turn)
 return points.map(([u,v])=>[x+(u-x)*cos-(v-y)*sin,y+(u-x)*sin+(v-y)*cos-gap])
}
function area({a,b,h}){return (a+b)*h/2}
function frame({a,b,h}, {turn=0,separate=0,focus='',u='cm',hiddenHeight=false,hideHalf=false,moving=false,hideSum=false}={}){
 const {d,mid,pivot,top,bottom}=shapeParts(a,b,h),joined=turn===1
 const raised=turned(top,pivot,turn,separate*.34),all=bottom.concat(raised)
 const loX=Math.min(...all.map(p=>p[0])),hiX=Math.max(...all.map(p=>p[0]))
 const loY=Math.min(...all.map(p=>p[1])),hiY=Math.max(...all.map(p=>p[1]))
 const W=600,H=328,scale=Math.min((W-80)/(a+b+d/2),212/(h+.34),304/((a+b+h)/2))
 const x=n=>W/2+(n-(loX+hiX)/2)*scale
 const y=n=>H/2+(n-(loY+hiY)/2)*scale
 const point=p=>[x(p[0]),y(p[1])].join(',')
 const dots=ps=>ps.map(point).join(' ')
 const topColor=turn||separate?'#ffd07c':'#92eada',bottomColor='#67dccc'
 const label=(cx,cy,str,c='#153c58',size=23)=>`<text x="${cx}" y="${cy}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${c}" paint-order="stroke" stroke="#fbffff" stroke-width="7" stroke-linejoin="round" dy=".32em">${str}</text>`
 const line=(x0,y0,x1,y1,color,w=3,attr='')=>`<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${color}" stroke-width="${w}" ${attr}/>`
 const measure=(v,l,r,color,caption,above=false,emphasize=false)=>{
  let hgt=above?-1:1
  return line(l,v,r,v,color,emphasize?7:4)+[l,r].map(i=>`<circle cx="${i}" cy="${v}" r="${emphasize?6:4.5}" fill="${color}"/>`).join('')+label((l+r)/2,v+hgt*27,caption,color)
 }
 const lb=joined?a+b:b
 let highY=y(joined?mid:loY),lowY=y(h),topText=''
 const alt=joined?L(`平行四边形，底为 ${b} 加 ${a}`,`Parallelogram with base ${b} plus ${a}`):L(`梯形，上底 ${a} ${u}，下底 ${b} ${u}`,`Trapezoid with bases ${a} ${u} and ${b} ${u}`)
 const heightName=hiddenHeight?'?':(joined?mid:h)
 const hb=joined?x(b*.4):x(b/2)-26, hc='#7045ba'
 const hLine=`${line(hb,highY,hb,lowY,hc,focus==='height'?5:3,'stroke-dasharray="7 6"')}
  <path d="M${hb} ${lowY-14} h14 v14" stroke="${hc}" stroke-width="3" fill="none"/>
  ${label(hb+((heightName+'').length>2?47:40),(highY+lowY)/2,`${heightName} ${u}`,hc,22)}`
 if(joined){
  topText=measure(highY,x(d/2),x(lb+d/2),'#1161a0',hideSum?`(${b} + ${a}) ${u}`:`${b} + ${a} = ${a+b} ${u}`,true,focus==='base')
  topText+=measure(lowY,x(0),x(b),'#1161a0',`${b} ${u}`,false,focus==='base')+measure(lowY,x(b),x(b+a),'#b35008',`${a} ${u}`,false,focus==='base')
 }else{
  topText=measure(highY,x(d),x(d+a),'#b35008',`${a} ${u}`,true,focus==='base')+measure(lowY,x(0),x(b),'#1161a0',`${b} ${u}`,false,focus==='base')
 }
 // A separated half has its own dimension. Do not include the visual gap in the measurement.
 const cutText=separate?`${label(x(b/2),y(mid/2-.34*separate),`${hideHalf?'?':mid} ${u}`,hc,21)}${label(x(b/2),y(1.5*mid),`${hideHalf?'?':mid} ${u}`,hc,21)}`:hLine
 return `<svg class="geometry" viewBox="0 0 ${W} ${H}" role="img" aria-label="${alt}${L('，高 ', ', height ')}${heightName} ${u}" stroke-linejoin="round" stroke-linecap="round">
 <polygon points="${dots(bottom)}" fill="${bottomColor}" stroke="#0a998c" stroke-width="3"/>
 <polygon points="${dots(raised)}" fill="${topColor}" stroke="${separate||turn?'#d88119':'#0a998c'}" stroke-width="3"/>
 ${!turn&&!moving&&!separate?line(x(d/2),y(mid),x(pivot[0]),y(mid),'#efffff',4)+line(x(d/2),y(mid),x(pivot[0]),y(mid),'#174b60',3.5,'stroke-dasharray="9 8"'):''}
 ${moving?'':topText+cutText}
 ${moving||separate?`<circle cx="${x(pivot[0])}" cy="${y(mid)}" r="7" stroke="#fff" stroke-width="3" fill="#ea6047"/>`:''}
 </svg>`
}
let animation=0
function animateShape(from,to){
 const target=$('#model')
 if(!target)return
 const start=performance.now(),ms=to===2?1550:560
 const draw=(now)=>{
  if(!target.isConnected)return
  const t=Math.min(1,Math.max(0,(now-start)/ms))
  const ease=x=>x*x*(3-2*x)
  let turn=to===2?ease(Math.max(0,(t-.15)/.85)):0
  let separate=to===2?1-ease(Math.min(1,t/.15)):ease(t)
  if(t<1){
   target.innerHTML=frame(state,{turn,separate,moving:true})
   animation=requestAnimationFrame(draw)
  }else updateDiagram()
 }
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&from!==to)animation=requestAnimationFrame(draw)
}
