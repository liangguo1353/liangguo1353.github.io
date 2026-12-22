;(function(){
'use strict'
const teal='#007d71',violet='#7147bb',rust='#a64c0b',ink='#143451'
const svg=(contents,h=250)=>`<svg viewBox="0 0 480 ${h}" xmlns="http://www.w3.org/2000/svg" role="img" font-size="19" font-weight="750" text-anchor="middle" fill="${ink}">${contents}</svg>`
const text=(x,y,what,c=ink)=>`<text x="${x}" y="${y}" fill="${c}" dy=".32em">${what}</text>`
const seg=(x,y,u,v,c=ink)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="2" stroke-dasharray="5 4"/>`
const rect=(x,y,w,h,c='#b1eee3',stroke=teal)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${stroke}" stroke-width="2"/>`
const poly=(coords,c='#b1eee3',s=teal)=>`<polygon points="${coords.flat().join(' ')}" fill="${c}" stroke="${s}" stroke-width="2" stroke-linejoin="round"/>`
const formula=s=>`<div class="mathline">${s}</div>`
const note=s=>`<div class="labNote">${s}</div>`
const tile=s=>`<span class="labTile">${s}</span>`
const squareCM=['cm²','cm²'],cad=['加元','CAD']
const num=(ask,answer,unit,lab,skill,pic,hint,steps,why)=>({ask,answer,unit,lab,skill,pic,hint,steps,why})
function diamond(k,w,h,tiny=false){
 const s=(tiny?112:186)/Math.max(w,h),X=240,Y=tiny?76:125,l=X-w*s/2,r=X+w*s/2,t=Y-h*s/2,b=Y+h*s/2,m=t+(k?1/3:1/2)*h*s
 return svg(rect(l,t,r-l,b-t,'#eef9fd','#9dbec9')+
  poly([[X,t],[l,m],[r,m]],'#ffd399',rust)+poly([[l,m],[r,m],[X,b]])+
  seg(l,m,r,m)+seg(X,t,X,b,violet)+`<path d="M240 ${m-9}h9v9" fill="none" stroke="${ink}" stroke-width="2"/>`+
  text(X,t-15,w+' cm',teal)+text(r+43,Y,h+' cm',violet),2*Y)
}
function floor(w,h,z,tiny=false){
 const s=(tiny?128:204)/Math.max(w,h),l=240-s*w/2,r=l+s*w,t=18,b=t+h*s,P=r-z*s,Q=t+z*s
 return svg(rect(l,t,r-l,b-t,'#e6e2ff',violet)+rect(l,t,P-l,b-t)+rect(P,Q,r-P,b-Q,'#ffe1a8',rust)+
  text(l-32,(b+t)/2,h+' m',teal)+text(r+33,(Q+t)/2,z+' m',violet)+text(240,b+17,w+' m',teal)+
  seg(P,Q,r,Q,violet)+seg(P,t,P,Q,violet),b+35)
}
function boxNet(a,b,h,offset,tiny=false){
 const s=Math.min((tiny?305:375)/(2*a+2*b),(tiny?145:215)/(h+2*b))
 const x=240-(a+b)*s,y=19+b*s,w=a*s,d=b*s,f=h*s
 const edge=x+(offset?w+d:0)
 return svg(
  rect(x,y,w,f)+rect(x+w,y,d,f,'#ffdcaa',rust)+rect(x+w+d,y,w,f)+rect(x+w*2+d,y,d,f,'#ffdcaa',rust)+
  rect(edge,y-d,w,d,'#e7dcff',violet)+rect(edge,y+f,w,d,'#e7dcff',violet)+
  seg(edge,y,edge+w,y)+seg(edge,y+f,edge+w,y+f)+seg(x+w,y,x+w,y+f)+seg(x+w+d,y,x+w+d,y+f)+seg(x+2*w+d,y,x+2*w+d,y+f)+
  text(edge+w/2,17/2,a+' cm',violet)+text(edge+w+36,y-d/2,b+' cm',violet)+text(x-29,y+f/2,h+' cm',teal),y+f+d+12)
}
function tent(a,h,tiny=false){
 const s=(tiny?135:196)/(a+h*2),cx=240,cy=(a+h*2)*s/2+12,r=a*s/2,d=h*s
 const u=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>[cx+x*r,cy+y*r])
 const tips=[[cx,cy-r-d],[cx+r+d,cy],[cx,cy+r+d],[cx-r-d,cy]]
 const tris=tips.map((p,i)=>poly([p,u[i],u[(i+1)%4]],'#ffe1b0',rust)).join('')
 return svg(tris+rect(cx-r,cy-r,2*r,2*r)+seg(cx,cy-r,cx,cy-r-d,violet)+
  `<path d="M240 ${cy-r-9}h9v9" fill="none" stroke="${violet}" stroke-width="2"/>`+
  text(cx+r+26,cy-r-d*.55,h+' cm',violet)+seg(cx-r,cy+r,cx-r,2*cy)+seg(cx+r,cy+r,cx+r,2*cy)+
  text(cx,2*cy+6,a+' cm',teal),2*cy+21)
}
register(20,{
 story:['安省的风筝节需要纸风筝、展台地垫和礼盒。每件作品要准备多少材料？','An Ontario kite festival needs paper kites, floor mats and gift boxes. How much material does each take?'],
 labs:[
  {title:['菱形与筝形','Rhombuses and kites'],code:'E2.4',
   controls:[['形状','Shape',[['菱形','Rhombus'],['筝形','Kite']],1],['横对角线 (cm)','Across (cm)',4,12,8,1],['竖对角线 (cm)','Vertical (cm)',6,14,12,1]],
   draw:(k,w,h)=>diamond(k,w,h)+formula(`${w} × ${h} ÷ 2 = ${w*h/2} cm²`)+note(L('上下两块三角形，各占自己所在小长方形的一半。','Each triangle covers half its own section of the rectangle.')),
   rule:['菱形（rhombus）和筝形（kite）的面积都是两条对角线长度之积的一半。','A rhombus or kite has half the product of its diagonal lengths as its area.'],
   example:['筝形的两条对角线长 6 cm 和 10 cm，面积为 6 × 10 ÷ 2 = 30 cm²。','For diagonals of 6 cm and 10 cm, the kite covers 6 × 10 ÷ 2 = 30 cm².']},
  {title:['拼出 L 形地垫','An L-shaped mat'],code:'E2.4',
   controls:[['总宽 (m)','Width (m)',6,12,10,1],['总高 (m)','Height (m)',6,10,8,1],['缺角边长 (m)','Cut-out side (m)',1,5,3,1]],
   draw:(w,h,z)=>floor(w,h,z)+formula(`${w} × ${h} − ${z} × ${z} = ${w*h-z*z} m²`)+note(L('也能把绿、橙两个长方形加起来。','You can also add the green and orange rectangles.')+`<br>${w-z} × ${h} + ${z} × ${h-z} = ${w*h-z*z} m²`),
   rule:['求组合多边形（composite polygon）的面积，可以从大图形里减去缺角。','Find the area of a composite polygon by subtracting a cut-out from a larger shape.'],
   example:['一块 9 m × 7 m 的地垫剪去边长 3 m 的正方形，剩下 63 − 9 = 54 m²。','Cut a 3 m square from a 9 m by 7 m mat. That leaves 63 − 9 = 54 m².']},
  {title:['长方体展开图','Rectangular prism nets'],code:'E2.5–E2.6',
   controls:[['长 (cm)','Length (cm)',5,10,7,1],['高 (cm)','Height (cm)',3,8,5,1],['连接位置','Attach bases',[['靠左','On the left'],['靠右','On the right']],0]],
   draw:(a,h,k)=>boxNet(a,4,h,k)+formula(`2 × (${a} × 4 + ${a} × ${h} + 4 × ${h}) = ${2*(a*4+a*h+4*h)} cm²`)+note(L('盒宽固定 4 cm。拖动或更换底面位置，看看哪两张面能重合。','Width stays 4 cm. Move the bases and look for matching pairs of faces.')),
   rule:['长方体（rectangular prism）的展开图（net）有三对全等的长方形，把六个面的面积相加就得到表面积。','A rectangular prism’s net has three matching pairs of rectangles. Add all six areas for its surface area.'],
   example:['6 cm × 4 cm × 3 cm 的礼盒，表面积为 2 × (24 + 18 + 12) = 108 cm²。','A 6 cm by 4 cm by 3 cm box has surface area 2 × (24 + 18 + 12) = 108 cm².']},
  {title:['正四棱锥展开图','Square pyramid nets'],code:'E2.5–E2.6',
   controls:[['底边 (cm)','Base side (cm)',3,8,6,1],['侧面三角形的高 (cm)','Face height (cm)',5,10,5,1]],
   draw:(a,h)=>tent(a,h)+formula(`${a}² + 4 × (${a} × ${h} ÷ 2) = ${a*a+2*a*h} cm²`)+note(L('紫色虚线在侧面上。折起来后，四个三角形的顶点会碰到一起。','The purple line is on a face. Fold up the triangles so their tips meet.')),
   rule:['正四棱锥（square pyramid）的表面积（surface area）等于一个正方形底面加四个相同三角形的面积。','For a regular square pyramid, add the square base and all four matching triangular faces.'],
   example:['底边 4 cm，侧面三角形高 5 cm。底面 16 cm²，每个侧面 10 cm²，总共 56 cm²。','A 4 cm base side and 5 cm face height give 16 cm² for the base and 10 cm² per triangle, or 56 cm² in all.']}
 ],
 questions:[
  ()=>{const w=rand(2,5)*2,h=rand(5,11),A=w*h/2;return num(
   [`菱形的对角线长 ${w} cm 和 ${h} cm。面积是多少？`,`The diagonals of a rhombus are ${w} cm and ${h} cm. Find its area.`],A,squareCM,0,['菱形面积','Rhombus area'],diamond(0,w,h,true),
   ['看看菱形占外框的几分之几。','What fraction of the outer rectangle does it cover?'],
   [`先算外框面积 ${w} × ${h}。<br>把结果平分成两份，取其中一份。`,`Multiply ${w} by ${h} to find the rectangle’s area.<br>Take half of that product.`],
   Array(2).fill(`${w} × ${h} ÷ 2 = ${A} cm²`))},
  ()=>{const w=rand(3,6)*2,h=rand(3,6)*3;return num(
   [`筝形风筝的横对角线长 ${w} cm，竖对角线分成 ${h/3} cm 和 ${2*h/3} cm 两段。风筝面积是多少？`,`A kite’s horizontal diagonal is ${w} cm. The vertical diagonal has parts of ${h/3} cm and ${2*h/3} cm. Find the area.`],w*h/2,squareCM,0,['筝形的整条对角线','Whole diagonals of a kite'],diamond(1,w,h,true).replace(/(fill="#7147bb" dy=".32em">)\d+ cm</,'$1? cm<'),
   ['上下两个三角形共用同一条底边。','The two triangles share the same base.'],
   [`先算竖对角线全长 ${h/3} + ${2*h/3}。<br>乘 ${w} 后，别忘了除以 2。`,`Add ${h/3} + ${2*h/3} for the full vertical length.<br>Multiply by ${w} and halve the result.`],
   Array(2).fill(`${w} × (${h/3} + ${2*h/3}) ÷ 2 = ${w*h/2} cm²`))},
  ()=>{const w=rand(8,12),h=rand(6,10),z=rand(2,5);return num(
   [`从 ${w} m × ${h} m 的地垫右上角剪掉边长 ${z} m 的正方形。剩下多少平方米？`,`A ${z} m square is cut from one corner of a ${w} m by ${h} m mat. What area remains?`],w*h-z*z,['m²','m²'],1,['组合面积','Composite area'],floor(w,h,z,true),
   ['紫色的正方形已经剪掉了。','The purple square has been removed.'],
   [`先算 ${w} × ${h}。<br>再减 ${z} × ${z}。`,`Find ${w} × ${h}.<br>Subtract ${z} × ${z}.`],
   Array(2).fill(`${w*h} − ${z*z} = ${w*h-z*z} m²`))},
  ()=>{const a=rand(6,10),b=rand(3,5),h=rand(3,8);return num(
   [`长方体纸盒长 ${a} cm、宽 ${b} cm、高 ${h} cm。包括盖子在内，六个面共需多少纸？忽略接缝。`,`A closed box measures ${a} cm by ${b} cm by ${h} cm. Find the paper area for all six faces, ignoring seams.`],2*(a*b+a*h+b*h),squareCM,2,['棱柱表面积','Prism surface area'],boxNet(a,b,h,0,true),
   ['同色的面有几张？','Count the faces of each colour.'],
   [`各取一面，算 ${a} × ${b}、${a} × ${h}、${b} × ${h}。<br>三者相加后乘 2。`,`Find one of each colour with ${a} × ${b}, ${a} × ${h} and ${b} × ${h}.<br>Add and double.`],
   Array(2).fill(`2 × (${a*b} + ${a*h} + ${b*h}) = ${2*(a*b+a*h+b*h)} cm²`))},
  ()=>{const a=2*rand(2,4),h=rand(5,10);return num(
   [`正四棱锥底边长 ${a} cm，每个侧面三角形高 ${h} cm。它的表面积是多少？`,`A regular square pyramid has a ${a} cm base side. Each triangular face is ${h} cm high. Find the total surface area.`],a*a+2*a*h,squareCM,3,['棱锥表面积','Pyramid surface area'],tent(a,h,true),
   ['底部也要包起来。','Cover the base as well as the triangles.'],
   [`底面算 ${a} × ${a}。<br>每个侧面算 ${a} × ${h} ÷ 2。<br>把底面和四个侧面相加。`,`Square ${a} for the base.<br>Each triangle covers ${a} × ${h} ÷ 2.<br>Add the base and four triangles.`],
   Array(2).fill(`${a*a} + 4 × ${a*h/2} = ${a*a+2*a*h} cm²`))}
 ]
})
const money=n=>'$'+Number(n.toFixed(2)).toString()
const dual=s=>[s,s]
const ways=[['现金','Cash'],['借记卡','Debit card'],['信用卡','Credit card'],['礼品卡','Gift card']]
const same=(...items)=>items.map(i=>tile(i)).join(' ')
function balance(left,price){
 const mx=Math.max(left,price,1)
 return svg(rect(96,25,290*left/mx,26)+rect(96,80,290*price/mx,26,'#ffe2a8',rust)+
  text(44,38,L('已有','Have'))+text(44,93,L('需要','Need'))+text(431,38,money(left),teal)+text(431,93,money(price),rust),130)
}
function payCard(i,cost){
 const colours=['#087768','#2b6aa1','#7848b9','#a34b13']
 return svg(`<rect x="83" y="15" width="314" height="148" rx="${i?19:4}" fill="${colours[i]}"/>
 <rect x="94" y="26" width="292" height="126" rx="${i?12:1}" fill="none" stroke="white" opacity=".65" stroke-width="2"/>
 ${text(240,54,label(ways[i]),'#fff')}<g font-size="34">${text(240,105,money(cost),'#fff')}</g>`,180)
}
function planPic(weekEarn,weekSpend){
 return [same(`收入 $${weekEarn}`,`花费 $${weekSpend}`,'每周存下 ?'),same(`Earn $${weekEarn}`,`Spend $${weekSpend}`,'Save ? per week')]
}
function choice(ask,choices,answer,lab,skill,pic,hint,steps,why){return {ask,choices,answer,lab,skill,pic,hint,steps,why}}
register(21,{
 story:['渥太华的冰场快开放了。小枫想攒钱买护具。要存多久？到店里怎么付款？','The Ottawa rink opens soon. Maple wants to buy protective gear. How long will saving take, and how can Maple pay?'],
 labs:[
  {title:['用什么付款？','How will you pay?'],code:'F1.1',
   controls:[['支付方式','Payment method',ways,0],['价格 ($)','Price ($)',5,40,20,5]],
   draw:(i,v)=>{
    const compare=[
     ['现金（cash）当场付清，不用读卡机。丢失后可能找不回来。','Cash works without a card reader. Lost cash may be hard to recover.'],
     ['借记卡（debit card）从账户扣款，方便查账。余额不足时可能付不了。','Debit uses money in your account and leaves a record. A low balance may stop the payment.'],
     ['信用卡（credit card）能先买后付。账单没按时全额还清，可能产生利息。','Credit lets you buy now and repay later. An unpaid balance may cost interest.'],
     ['礼品卡（gift card）能限制花费，但指定商店以外可能不能用。','A gift card limits spending but may work only at certain stores.']
    ]
    const line=i===2?L(`家长刷卡后，账单增加 $${v}。`,`The adult cardholder now owes $${v} more.`):L(`${['手里','账户里','','礼品卡里'][i]}原有 $40，还剩 $${40-v}。`,`Of the $40 you had, $${40-v} remains.`)
    return payCard(i,v)+formula(line)+note(label(compare[i]))
   },
   rule:['选支付方式（payment method）时，先看商店收不收，再想用谁的钱、什么时候付。','Check which methods a store accepts, where the money comes from and when you must pay.'],
   example:['摊位不收卡，一双手套 $15。付 $20 现金，找回 $5。','The stall takes no cards. Pay $20 in cash for $15 gloves and get $5 change.']},
  {title:['定一个存钱计划','Set a savings goal'],code:'F1.2',
   controls:[['目标金额 ($)','Goal ($)',20,100,60,5],['每周赚 ($)','Earn per week ($)',8,20,12,1],['每周花 ($)','Spend per week ($)',0,7,4,1]],
   draw:(g,e,s)=>{
    const n=Math.ceil(g/(e-s)),rate=e-s
    return balance(4*rate,g)+formula(L(`4 周后存下 4 × (${e} − ${s}) = $${4*rate}`,`Saved after 4 weeks: 4 × (${e} − ${s}) = $${4*rate}`))+
     note(L(`从零开始，每周末存 $${rate}，第 ${n} 周末够买。`,`Start with $0 and save $${rate} at the end of each week. Reach your goal in week ${n}.`))
   },
   rule:['收入目标（earning goal）说要赚多少，储蓄目标（saving goal）还得扣掉开销。','An earning goal tracks income. A saving goal tracks what you keep after spending.'],
   example:['目标是 5 周攒够 $40。和家人约好每周做家务赚 $10，花 $2，记下存款。5 × $8 = $40。','To save $40 in 5 weeks, agree on chores at home, earn $10 a week, spend $2 and record savings. 5 × $8 = $40.']},
  {title:['计划变了怎么办？','When plans change'],code:'F1.3',
   controls:[['每周存款 ($)','Weekly savings ($)',5,16,10,1],['周数','Weeks',1,8,5,1],['一次性变化','One-time change',[['照原计划','No change'],['额外赚 $8','Earn $8 extra'],['修车花 $10','Bike repair costs $10'],['护具便宜 $6','Gear costs $6 less']],0]],
   draw:(n,w,k)=>{
    const g=k===3?54:60,amount=10+n*w+[0,8,-10,0][k]
    return balance(amount,g)+formula(`$10 + ${w} × $${n}${['',' + $8',' − $10',''][k]} = $${amount}`)+note(L(`原有 $10。${amount>=g?'可以购买，买完还剩 $'+(amount-g):'距离目标还差 $'+(g-amount)}。`,`Start with $10. ${amount>=g?'You can buy the gear and keep $'+(amount-g):'You still need $'+(g-amount)}.`))
   },
   rule:['收入、必要开支（expenses）和价格都会改变到达目标的时间。','Income, necessary expenses and price changes can affect when you reach your goal.'],
   example:['已经存了 $35，目标是 $60。临时多花 $5，差额就从 $25 增加到 $30。','With $35 saved toward $60, a surprise $5 expense changes the gap from $25 to $30.']}
 ],
 questions:[
  ()=>{const i=rand(0,3),v=rand(2,7)*5
   const asks=[
    [`摊位不收任何卡，只收纸币和硬币。如何付 $${v}？`,`The stall accepts only bills and coins. How can you pay $${v}?`],
    [`家长想刷卡直接从银行账户扣 $${v}，不借钱。用哪张卡？`,`A parent wants to pay $${v} by card straight from a bank account without borrowing. Which one?`],
    [`家长想先刷卡购买 $${v} 的护具，收到银行账单后再还款。用哪张卡？`,`A parent wants to buy $${v} gear now and repay the card issuer when the bill arrives. Which card fits?`],
    [`教练送了一张只能在冰场商店消费、预存 $${v} 的卡。它是哪一种？`,`The coach gives you a card loaded with $${v} for the rink shop only. What type of card is it?`]]
   return choice(asks[i],ways,i,0,['区分付款方式','Payment methods'],
    [same('纸币与硬币','已有存款','以后还账','商店额度'),same('Bills and coins','Bank balance','Repay later','Store balance')],
    ['先找钱从哪里来。','Find the source of the money.'],
    ['先分清是不是用卡。<br>再看钱是预存的、直接扣的，还是要以后还的。','Is a card involved?<br>Check for preloaded money, an immediate bank withdrawal or repayment later.'],
    [['纸币和硬币都是现金。','Bills and coins are cash.'],['借记卡直接使用账户余额。','Debit uses the bank account balance.'],['信用卡先向发卡方借款，以后还。','A credit card borrows from the issuer for later repayment.'],['商店礼品卡装有预付金额。','A store gift card has a prepaid balance.']][i])},
  ()=>{const i=rand(0,3)
   return choice([`使用${ways[i][0]}时，可能遇到哪种限制？`,`Which drawback can come with this payment method, ${ways[i][1].toLowerCase()}?`],
    [['丢了纸币很难追回','Lost bills can be hard to recover'],['银行账户余额不足可能刷不了','Too little in the bank account can stop payment'],['没按时还清借款可能要付利息','An unpaid borrowed balance may cost interest'],['可能只能在指定商店花预存金额','A prepaid balance may work at one store only']],i,0,['付款的利弊','Payment trade-offs'],
    [tile(ways[i][0])+' '+tile('谁承担费用？'),tile(ways[i][1])+' '+tile('Who pays?')],
    ['想一想付款时用的是什么。','Think about what you use at checkout.'],
    ['先判断有没有借款。<br>再想想它依靠实物、银行账户还是商店余额。','Does the method involve borrowing?<br>Check for physical money, a bank balance or store credit.'],
    [['现金方便，但遗失的钞票可能找不回。','Cash is convenient but lost bills can be hard to recover.'],['借记卡直接从账户扣款，余额很重要。','Debit draws on your bank balance.'],['信用卡的借款可能有利息。','Borrowed credit may cost interest.'],['有些礼品卡只能在指定商家使用。','Some gift cards work at one store only.']][i])},
  ()=>{const e=rand(10,19),s=rand(2,7),w=rand(3,7);return num(
   [`每周赚 $${e}，花 $${s}，其余存下。${w} 周共能存多少？`,`Earn $${e} and spend $${s} each week. How much can you save in ${w} weeks?`],(e-s)*w,cad,1,['每周净储蓄','Weekly savings'],planPic(e,s),
   ['只把花完后剩下的钱存起来。','Save only the part left after spending.'],
   [`先算 ${e} − ${s}。<br>再乘 ${w}。`,`Subtract ${s} from ${e}.<br>Multiply by ${w}.`],dual(`(${e} − ${s}) × ${w} = $${(e-s)*w}`))},
  ()=>{const n=rand(3,8),v=rand(4,10),start=rand(5,14),g=start+n*v-rand(1,v-1)
   return num([`已存 $${start}，每周末再存 $${v}。最早第几周末能攒够 $${g}？`,`You have $${start} and save $${v} at the end of each week. How many full weeks until you have at least $${g}?`],n,['周','weeks'],1,['到达目标的时间','Time to reach a goal'],
    dual(same(`$${start}`,`+ $${v}`,`+ $${v}`,`…`,`$${g}`)),
    ['按整周计算，目标可以超过。','Count full weeks. Saving a little extra is fine.'],
    [`还差 ${g} − ${start}。<br>每周补 $${v}，有余数就再等一周。`,`Find the gap with ${g} − ${start}.<br>Divide by ${v}. A remainder means waiting one more week.`],
    [`第 ${n-1} 周有 $${start+(n-1)*v}，第 ${n} 周才够，有 $${start+n*v}。`,`Week ${n-1} gives $${start+(n-1)*v}. Week ${n} gives $${start+n*v}, enough for the goal.`])},
  ()=>{const n=rand(3,6),e=rand(9,18),s=rand(2,6),repair=rand(5,10),gap=rand(3,11),g=n*(e-s)+gap
   return num([`目标是 $${g}。从零开始，每周赚 $${e}、花 $${s}。${n} 周后又花 $${repair} 修车，还差多少？`,`Your goal is $${g}. Start at $0, earn $${e} and spend $${s} weekly. After ${n} weeks you also spend $${repair} fixing a bike. How much more do you need?`],gap+repair,cad,2,['临时开销与差额','Unexpected costs and gaps'],planPic(e,s),
    ['修车只花一次，日常开支每周都有。','The repair happens once. Regular costs happen every week.'],
    [`先算 ${n} × (${e} − ${s})。<br>减掉 $${repair}。<br>用目标减去实际存款。`,`Find ${n} × (${e} − ${s}).<br>Subtract $${repair} once.<br>Subtract actual savings from the goal.`],
    dual(`${g} − [${n} × (${e} − ${s}) − ${repair}] = $${gap+repair}`))}
 ]
})
const flow=[['交易','Trading'],['借出','Lending'],['借入','Borrowing'],['捐赠','Donating']]
const prompts=[
 ['拿自己的拼图换来一本书','Swap your puzzle for a book'],
 ['把球给同学用，约好周五收回','Let a friend use your ball until Friday'],
 ['领到图书馆的书，下周归还','Take a library book to return next week'],
 ['把书送给社区中心，不要回报','Give books to the community centre with nothing expected in return']]
const rates=[[2,0],[4,3],[5,6],[3,12]]
const accounts=[['枫树银行 · 储蓄','Maple Bank · Savings'],['松树信用社 · 储蓄','Pine CU · Savings'],['枫树银行 · 贷款','Maple Bank · Loan'],['松树信用社 · 贷款','Pine CU · Loan']]
function barMoney(p,r,fee,loan){
 const i=p*r/100,scale=320/Math.max(i,fee,1)
 return svg(rect(99,15,i*scale,34)+text(49,32,L('利息','Interest'))+text(448,32,money(i),teal)+
  (fee?rect(99,72,fee*scale,34,'#ffe2a8',rust):'')+text(49,89,L('费用','Fees'))+text(448,89,money(fee),rust),122)+
  formula(`${money(i)} ${loan?'+':'−'} ${money(fee)} = ${money(loan?i+fee:i-fee)}`)
}
register(22,{
 story:['多伦多社区中心准备开一个器材共享角。大家可以怎样共享器材？存钱或借钱又要考虑哪些费用？','A Toronto community centre is starting an equipment library. How can people share gear? What might saving or borrowing money cost?'],
 labs:[
  {title:['一年有多少利息？','One year of interest'],code:'F1.4',
   controls:[['本金 ($)','Principal ($)',100,500,200,100],['年利率 (%)','Annual rate (%)',1,10,5,1],['情境','Situation',[['存款','Saving'],['贷款','Borrowing']],0]],
   draw:(p,r,k)=>{
    const i=p*r/100
    return svg(Array.from({length:p/100},(_,j)=>rect(50,10+44*j,280,32)+text(190,26+44*j,'$100')+text(354,26+44*j,'+')+text(409,26+44*j,money(r),rust)).join(''),p/100*44+10)+formula(`$${p} × ${r}% = $${i}`)+
     note(L(`假设利率固定，一年后一次结清，不计费用。${k?'连本带息应还':'存款本息合计'} $${p+i}。`,`One fixed-rate year, no fees or earlier payments. ${k?'Amount due':'Total savings'} $${p+i}.`))
   },
   rule:['年利率（annual interest rate）表示每 $100 本金一年的利息比例，存款赚利息，贷款付利息。','An annual interest rate tells you the yearly interest per $100. Savers earn interest and borrowers pay it.'],
   example:['一年只算一次利息，$300 存款按 2% 计，利息是 3 × $2 = $6。','With interest paid once after one year, $300 at 2% earns 3 × $2 = $6.']},
  {title:['利率和费用要分开看','Rates and fees'],code:'F1.4',
   controls:[['模拟方案','Sample plan',accounts,1],['本金 ($)','Principal ($)',100,500,200,100]],
   draw:(k,p)=>{
    const [r,fee]=rates[k],loan=k>1
    return note(L(`虚构方案 · 固定年利率 ${r}% · ${loan?'一次性申请费':'年账户费'} $${fee}`,`Fictional plan · Fixed annual rate ${r}% · ${loan?'Application fee':'Annual account fee'} $${fee}`))+
     barMoney(p,r,fee,loan)+note(loan?L('上式算出借一年的成本，不含本金。假设年末一次还清。','This is the cost of borrowing, excluding principal, with one payment at year-end.'):L('上式算出年末净收益。利息按初始本金计算一次。','This is net gain after one year, with interest calculated once on the starting amount.'))
   },
   rule:['固定利率（fixed rate）按约定保持不变，浮动利率（variable rate）可能变化，费用（fees）还要另算。','Fixed rates stay the same for the agreed period. Variable rates can change. Fees are separate.'],
   example:['两个虚构储蓄账户各存 $100 一年。2% 免年费，赚 $2。4% 收 $3 年费，只赚 $1。','For $100 saved for one year, a sample 2% account with no fees earns $2. A 4% account with a $3 fee earns $1.']},
  {title:['谁借给谁？','Who shares what?'],code:'F1.5',
   controls:[['小枫的行为','Maple’s action',flow,1],['物品数','Items',1,5,2,1]],
   draw:(k,n)=>{
    const x=k===2?5+n:5-n,y=10-x
    const phrase=label([
     [`小枫用 ${n} 本书交换 ${n} 张卡片。`,`Maple trades ${n} books for ${n} cards.`],
     [`小枫把 ${n} 本书借给学校，月底收回。`,`Maple lends the school ${n} books until month-end.`],
     [`小枫向学校借 ${n} 本书，月底归还。`,`Maple borrows ${n} books from school until month-end.`],
     [`小枫捐给学校 ${n} 本书，不要求归还。`,`Maple donates ${n} books to the school. No return is expected.`]
    ][k])
    const stack=(count,y,c,stroke)=>Array.from({length:count},(_,i)=>rect(134+i*30,y-19,22,38,c,stroke)).join('')+text(454,y,count)
    return note(L('双方起初各有 5 本书。下图是现在手里的书。','Both start with 5 books. Here are the books each holds now.'))+
     svg(text(65,35,L('小枫','Maple'))+stack(x,35,'#a8efe2',teal)+text(65,100,L('学校','School'))+stack(y,100,'#ffdfb4',rust),140)+formula(phrase)
   },
   rule:['交易（trade）会换回东西，借出（lend）和借入（borrow）要约定归还，捐赠（donate）不求回报。','Trades involve an exchange. Lenders expect a return and borrowers must give the item back. Donations are gifts.'],
   example:['小枫借给球社 3 个球，球社借入 3 个球。若改为捐赠，球社就不用还。','When Maple lends 3 balls, the club borrows 3. If Maple donates them, the club need not return them.']}
 ],
 questions:[
  ()=>{const i=rand(0,3)
   return choice([`小枫的做法是“${prompts[i][0]}”。这属于什么？`,`Maple’s action is “${prompts[i][1]}.” What is Maple doing?`],
    flow,i,2,['资源共享','Resource sharing'],
    [same('暂时使用','永久转移'),same('Temporary use','Permanent transfer')],
    ['物品以后要还吗？','Does the item have to go back?'],
    ['若要还，看小枫是给出还是拿到。<br>若不用还，看是否换回了东西。','If it goes back, who received it?<br>If it stays, was anything traded for it?'],
    [['换回了书，是交易。','Something is received in exchange. This is trading.'],['小枫之后要收回球，是借出。','Maple gets the ball back. That is lending.'],['书要还给图书馆，是借入。','Maple must return the book. That is borrowing.'],['赠书不用还，也没换东西，是捐赠。','No return or exchange is expected. It is a donation.']][i])},
  ()=>{const k=rand(0,2),fee=rand(1,8),r=rand(2,6)
   return choice([`模拟账户年利率 ${r}%，${k===0?'一年不变':k===1?'随约定的市场指标变动':'另收 $'+fee+' 月费'}。${k===2?'这笔 $'+fee+' 属于什么？':'这是哪类利率？'}`,`A sample account has a ${r}% annual rate ${k===0?'that stays the same for a year':k===1?'that tracks a changing market index':'and a $'+fee+' monthly charge'}. ${k===2?'What is the $'+fee+' charge?':'Which rate type is this?'}`],
    [['固定利率','Fixed rate'],['浮动利率','Variable rate'],['账户服务费','Account fee']],k,1,['区分利率和费用','Rate and fee types'],
    [same(`%`,'$'),same('%','$')],
    ['找找百分号和金额。','Look for a percent or a dollar charge.'],
    ['先看问的是百分比还是另收的钱。<br>如果是百分比，再看是否保持不变。','Is the question about a percent or a separate charge?<br>For a percent, check whether it can change.'],
    [['约定期间不变，是固定利率。','A fixed rate stays the same during the term.'],['随指标变动，是浮动利率。','A rate that changes with an index is variable.'],['每月另收的钱是账户服务费。','The monthly charge is a separate account fee.']][k])},
  ()=>{const p=rand(2,6)*100,r=rand(2,7)
   return num([`模拟存款 $${p}，年利率 ${r}%。年末计算一次利息，没有费用。只算利息，是多少？`,`A sample deposit of $${p} earns ${r}% for one year, paid once at year-end. No fees. How much is the interest alone?`],p*r/100,cad,0,['一年利息','Interest for one year'],
    dual(Array.from({length:p/100},()=>tile('$100')).join(' ')),
    ['每 $100 就是一份。','Group the money into hundreds.'],
    [`每 $100 赚 $${r}。<br>用份数乘 ${r}，不要加本金。`,`Each $100 earns $${r}.<br>Multiply the number of groups by ${r}. Leave out the principal.`],
    dual(`$${p} × ${r}% = $${p*r/100}`))},
  ()=>{const n=rand(2,5),r=rand(3,6),f=rand(1,5);return num(
   [`虚构信用社的一笔 $${n*100} 存款按年利率 ${r}% 计算一次利息，年末扣 $${f} 账户费。一年净赚多少？`,`A fictional credit union pays ${r}% once on $${n*100} and charges $${f} at year-end. What is the net gain over one year?`],n*r-f,cad,1,['存款净收益','Net savings gain'],
    [same(`利息 ${r}%`,`扣费 $${f}`),same(`Interest ${r}%`,`Fee $${f}`)],
    ['利息让存款增加，费用让存款减少。','Interest adds money. Fees take it away.'],
    [`先算 ${n} × ${r}。<br>从所得利息中扣掉 $${f}。`,`First find ${n} × ${r}.<br>Subtract the $${f} fee from the interest.`],
    dual(`$${n*100} × ${r}% − $${f} = $${n*r-f}`))},
  ()=>{const n=rand(2,7),r=rand(3,8),f=rand(3,10),p=100*n;return num(
   [`社区中心模拟借款 $${p}，年利率 ${r}%，年末一次还清本金和一年利息，另付 $${f} 手续费。总共要付多少？`,`A centre models a $${p} loan at ${r}% for one year. Principal and interest are due together at year-end, plus a $${f} fee. What is the total payment?`],p+n*r+f,cad,1,['还款总额','Total loan payment'],
    [same(`本金 $${p}`,`利息 ?`,`手续费 $${f}`),same(`Principal $${p}`,`Interest ?`,`Fee $${f}`)],
    ['借来的钱也要还。','Include the money originally borrowed.'],
    [`先算利息 ${n} × ${r}。<br>加 $${f} 得到借款成本。<br>再加本金。`,`Find interest with ${n} × ${r}.<br>Add the $${f} fee for borrowing costs.<br>Add the principal.`],
    dual(`$${p} + $${n*r} + $${f} = $${p+n*r+f}`))}
 ]
})
})()
