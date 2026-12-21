'use strict';
const paths={
 map:'<path d="m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2zM8 3v15m8-12v15"/>',
 book:'<path d="M12 6q-4-4-10-2v15q6-2 10 2 4-4 10-2V4q-6-2-10 2v15"/>',
 cup:'<path d="M6 3h12v5c0 12-12 12-12 0ZM6 5H2q0 8 5 8m11-8h4q0 8-5 8m-5 4v4m-5 0h10"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3zm13-1q4 4 0 8m3-11q6 7 0 14"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3zm13 1 6 6m0-6-6 6"/>',
 globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 play:'<path d="M6 4v16l14-8z" fill="currentColor"/>',
 flag:'<path d="M5 21V4c4-4 10 4 15 0v10c-5 4-11-4-15 0"/>',
 repeat:'<path d="M4 5v6h6M4.5 10A8 8 0 1 1 6 18"/>',
 scissors:'<circle cx="6" cy="6" r="3.5"/><circle cx="6" cy="18" r="3.5"/><path d="M8.4 8.4 21 21M8.4 15.6 21 3"/>',
 bulb:'<path d="M9 21h6m-6-4c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 pencil:'<path d="M3 21l5-1L21 7l-4-4L4 16zm11-15 4 4M5 15l4 4"/>',
 save:'<path d="M6 17a5 5 0 0 1 0-10 7 7 0 0 1 13 2 4 4 0 0 1 0 8M9 16l2.5 2.5L16 13"/>'
}
function icon(n,s=22){return `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round">${paths[n]||''}</svg>`}
const star=`<svg class="star" viewBox="0 0 32 32" aria-hidden="true"><path fill="#eca30f" stroke="#dc8200" stroke-width="1.7" d="M14 3Q16 0 18 3L22 10 30 12Q32 13 30 16L24 22 25 29Q25 31 22 30L16 27 9 30Q6 31 6 28L7 21 2 15Q0 12 3 11L11 10Z"/><path fill="#ffcf26" d="m16 2 5 9 9 2-7 7 1 8-8-4-9 4 2-8-7-7 10-2z"/><path fill="none" d="m6.5 14 6.4-1.4 3-6" stroke="#fff9ba" stroke-width="2.4" stroke-linecap="round"/></svg>`
const logo=`<svg class="logo" viewBox="0 0 58 55" aria-hidden="true"><g transform="rotate(-9 26 27)" stroke-linejoin="round"><path d="M4 17 20 13 37 18 52 14 54 46 36 51 20 46 4 50Z" fill="#1a8aba" stroke="#145e93" stroke-width="3"/><path d="M4 16 20 12 37 17 52 13 54 43 36 48 20 43 4 47Z" fill="#81ead1" stroke="#225a7f" stroke-width="2"/><path d="M20 13 37 18 36 47 20 42Z" fill="#11bfd1"/><path d="m6 21 13-4v10L8 32Zm32 12 13-9 1 17-14 4Z" fill="#fff792"/><path d="M9 40C19 27 27 44 43 33" stroke="#126897" stroke-dasharray="3.6 4" stroke-linecap="round" stroke-width="2.7" fill="none"/></g><path d="M31 36S17 25 17 15a14 14 0 1 1 28 0c0 10-14 21-14 21Z" fill="#f95c47" stroke="#b93c32" stroke-width="2"/><circle cx="31" cy="15" r="6.5" fill="white"/></svg>`

Object.assign(paths,{
 cards:'<path d="m5 17-3-11 13-3 1 3M7 9h15v12H7zM11 13h7m-7 4h4"/>',
 review:'<path d="M5 3h14v18H5zM3 7h4M3 12h4M3 17h4m3-9h6m-6 4h5m-5 4h3"/>',
 right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="M15 5l-7 7 7 7"/>',next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
 p:'<path d="M12 6c0-5-7-5-7 0-3 1-4 5-2 7-1.5 3 0 5 2 5 1 5 7 4 7 0V6Zm0 0c0-5 7-5 7 0 3 1 4 5 2 7 1.5 3 0 5-2 5-1 5-7 4-7 0M5 6q0 3 3 3m11-3q0 3-3 3M5 18q-1-4 3-5m11 5q1-4-3-5m-7 3q3 0 4-3"/>',
 b:'<path d="M3 3c0 11 18 7 18 18M3 21C3 10 21 14 21 3M4 6h16M4 18h16M7 9h10M7 15h10"/>',
 k:'<circle cx="15" cy="4" r="2"/><path d="m6 11 3-4 4 1 4 4 4-1m-8-3-3 6 6 2-1 6m-5-8-3 5H2"/>',
 bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',saved:'<path d="M6 3h12v18l-6-4-6 4z" fill="currentColor"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',shuffle:'<path d="M2 6h3c6 0 7 12 13 12h4m-3-3 3 3-3 3M2 18h3c6 0 7-12 13-12h4m-3-3 3 3-3 3"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6m0-10v.5"/>',expand:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>'
})
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const S={
 svg:b=>`<svg class="science" viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round">${b}</svg>`,
 text:(x,y,s,c='#18334B',f=17,a='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${f}" font-weight="650" text-anchor="${a}">${esc(s)}</text>`,
 path:(d,c='#18334B',w=2,f='none',dash='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" ${dash?`stroke-dasharray="${dash}"`:''}/>`,
 line:(x,y,u,v,c='#18334B',w=2,dash='')=>S.path(`M${x} ${y}L${u} ${v}`,c,w,'none',dash),
 arrow:(x,y,u,v,c='#18334B',w=3)=>{
  const r=Math.atan2(v-y,u-x),s=Math.min(Math.hypot(v-y,u-x)*.4,6+1.6*w)
  return S.line(x,y,u-s*.7*Math.cos(r),v-s*.7*Math.sin(r),c,w)+S.poly([[u,v],...[r+.46,r-.46].map(t=>[u-s*Math.cos(t),v-s*Math.sin(t)])],c)
 },
 circle:(x,y,r,f,c='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`,
 rect:(x,y,a,b,f,r=10,c='none',w=2)=>`<rect x="${x}" y="${y}" width="${a}" height="${b}" fill="${f}" rx="${r}" stroke="${c}" stroke-width="${w}"/>`,
 poly:(pts,f,c='none',w=2)=>`<polygon points="${pts.map(q=>q.join(',')).join(' ')}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`
}
const subjects={
 p:{name:['AP 心理学','AP Psychology'],tag:'AP Psychology',units:{
 Methods:['心理学研究方法','Research methods'],U1:['行为的生物学基础','Biological bases of behaviour'],U2:['认知','Cognition'],U3:['发展与学习','Development and learning'],U4:['社会心理与人格','Social psychology and personality'],U5:['身心健康','Mental and physical health']}},
 b:{name:['生物','Biology'],tag:'SBI4U',units:{
 A:['科学探究与职业','Inquiry and careers'],B:['生物化学','Biochemistry'],C:['代谢过程','Metabolic processes'],D:['分子遗传学','Molecular genetics'],E:['内环境稳态','Homeostasis'],F:['种群动态','Population dynamics']}},
 k:{name:['运动机能学','Kinesiology'],tag:'PSK4U',units:{
 A1:['体育与社会变迁','Sport and social change'],A2:['运动参与与影响','Participation and benefits'],B1:['人体运动基础','Body systems in movement'],B2:['运动表现','Factors in performance'],C1:['生物力学','Biomechanics'],C2:['动作发展与学习','Motor development and learning']}}
}
const ids=Object.keys(subjects),byId=Object.create(null)
function lesson(s,n,unit,title,data){
 const id=s+n
 if(byId[id]||!subjects[s]?.units[unit])throw new Error('Lesson registration '+id+' '+unit)
 byId[id]={id,s,n,unit,title,...data}
}
