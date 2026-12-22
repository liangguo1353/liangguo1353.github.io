;(function(){
'use strict'
// All quotes, fees and tax rates below are fictional teaching examples in CAD.
const cad=['加元','CAD'],months=['个月','months']
const pair=x=>[x,x]
const round=x=>Math.round((x+Number.EPSILON)*100)/100
const fmt=x=>Number(round(x).toFixed(2)).toString()
const money=x=>(x<0?'−':'')+'$'+fmt(Math.abs(x))
const pick=a=>a[rand(0,a.length-1)]
const eq=x=>`<div class="mathline">${x}</div>`,note=x=>`<div class="labNote">${x}</div>`
const tiles=(...a)=>a.map(x=>`<span class="labTile">${x}</span>`).join(' ')
const q=(lab,skill,ask,answer,pic,hint,steps,why,unit=cad)=>({lab,skill,ask,answer,pic,hint,steps,why,unit})
const mc=(lab,skill,ask,choices,answer,pic,hint,steps,why)=>({lab,skill,ask,choices,answer,pic,hint,steps,why})
const colours=['#00796d','#814dc1','#bb570d','#1c69a7']
const svg=(h,s)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 ${h}" font-weight="700" font-size="18" fill="#143451" text-anchor="middle">${s}</svg>`
function bars(rows,unit=money){
 const peak=Math.max(1,...rows.map(r=>r[1]))
 return svg(12+rows.length*52,rows.map(([name,value],i)=>{
  const y=8+52*i
  return `<text x="4" text-anchor="start" y="${y+23}">${name}</text><rect x="152" y="${y+3}" width="237" height="28" rx="6" fill="#e5eff1"/><rect x="152" y="${y+3}" width="${237*value/peak}" height="28" rx="6" fill="${colours[i%4]}"/><text x="493" text-anchor="end" y="${y+23}">${unit(value)}</text>`
 }).join(''))
}
function table(data){
 return `<table>${data.map((r,i)=>`<tr>${r.map(val=>i?`<td>${val}</td>`:`<th>${val}</th>`).join('')}</tr>`).join('')}</table>`
}
const info=(z,e)=>note(L(z,e))
const dollarPics=(z,e)=>[tiles(...z),tiles(...e)]
const fx=[['美元 USD','US dollar · USD'],['欧元 EUR','Euro · EUR'],['英镑 GBP','Pound · GBP']]
const cur=['USD','EUR','GBP'],quotes=[1.3,1.5,1.8]
const quote=(unit,r)=>`1 ${unit} = ${fmt(r)} CAD`
const fxSkill=['外币换加元','Foreign currency to CAD']
const fxInput=['外币数额','Foreign amount',10,200,60,10]
const useFX=()=>[pick(cur),pick([1.2,1.25,1.35,1.4,1.5,1.6])]
registerGrade(7,20,4,'F1.1',['货币与汇率','Currency exchange'],{
 story:['多伦多的学校举办国际书展。小枫带着加元（CAD）逛摊位。外国书标的价，换成加元是多少？本关都用模拟汇率，不收手续费。','Maple visits a Toronto school book fair with Canadian dollars. What do foreign prices cost in CAD? Use the sample rates in this level, without fees.'],
 labs:[
  {code:'F1.1',title:['一份外币值多少？','One unit of currency'],
   controls:[['外币','Currency',fx,0],fxInput],
   draw:(i,n)=>{
    const r=quotes[i],m=round(n*r)
    return info('模拟汇率，免手续费。','Sample rates, no fees.')+table([['',cur[i],'CAD'],[L('一份','One unit'),1,fmt(r)],[L('十份','Ten units'),10,fmt(10*r)],[L('买书','Books'),n,m]])+
     eq(`${n} × ${r} = ${m} CAD`)+note(L(`反过来，${m} ÷ ${r} = ${n} ${cur[i]}。`,`Reverse it with ${m} ÷ ${r} = ${n} ${cur[i]}.`))
   },
   rule:['汇率（exchange rate）若是每单位外币值多少加元，外币换加元就乘，反向就除。','For a quote in CAD per foreign unit, multiply to get CAD and divide to go the other way.'],
   example:['若 1 USD = 1.30 CAD，20 美元换 26 加元，26 加元也能换回 20 美元。','At 1 USD = 1.30 CAD, 20 USD buys 26 CAD and 26 CAD buys 20 USD.']},
  {code:'F1.1',title:['比较两家兑换点','Compare two quotes'],
   controls:[['兑换美元数','Amount in USD',20,200,80,20],['甲：每美元值几加元','A · CAD per USD',1.2,1.5,1.3,.05],['方向','Direction',[['买美元','Buy USD'],['卖美元','Sell USD']],0]],
   draw:(n,r,sell)=>{
    const a=round(n*r),b=round(n*1.35)
    const better=a===b?L('两家相同','Tie'):(sell?a>b:a<b)?'A':'B'
    return info('模拟报价，免手续费。两家都用 CAD / USD。','Sample quotes in CAD per USD. No fees.')+
     bars([['A · '+fmt(r),a],['B · 1.35',b]])+eq(`${sell?L('多收','Gain'):L('少付','Save')} ${money(Math.abs(a-b))} CAD`)+
     note(L(`${sell?'卖美元，想收到更多加元':'买美元，想付更少加元'}。优选 ${better}。`,`${sell?'Sell for more CAD':'Buy with fewer CAD'}. Best option · ${better}.`))
   },
   rule:['比较报价（quotes）时，先统一货币单位，再看自己要付钱还是收钱。','Compare the same currency units, then decide whether you are paying or receiving the quoted amount.'],
   example:['买 50 USD，报价 1.25 和 1.30 CAD/USD，分别需 62.50 和 65 CAD，前者省 2.50 CAD。','For 50 USD, rates of 1.25 and 1.30 cost 62.50 and 65 CAD. The first saves 2.50 CAD.']}
 ],
 questions:[
  ()=>{let [u,r]=useFX(),n=5*rand(2,15),m=round(n*r)
   return q(0,fxSkill,[`模拟汇率 ${quote(u,r)}。${n} ${u} 的绘本值多少加元？`,`At a sample rate of ${quote(u,r)}, how much is a ${n} ${u} book in CAD?`],m,
    dualFX(u,r,n,'?'),['看一单位外币的加元价值。','Look for CAD per unit.'],[`每份值 ${r} 加元。<br>把它乘 ${n}。`,`One unit is ${r} CAD.<br>Multiply it by ${n}.`],pair(`${n} × ${r} = ${m} CAD`))},
  ()=>{let [u,r]=useFX(),n=10*rand(2,14),m=round(n*r)
   return q(0,['加元换外币','CAD to foreign currency'],[`模拟汇率 ${quote(u,r)}，${m} 加元能换多少 ${u}？`,`With ${quote(u,r)}, how many ${u} can ${m} CAD buy?`],n,dualFX(u,r,'?',m),
    ['每一份外币需要多少加元？','What does each foreign unit cost?'],[`总共有 ${m} 加元。<br>按每份 ${r} 加元分组。`,`Start with ${m} CAD.<br>Divide into groups worth ${r} CAD.`],pair(`${m} ÷ ${r} = ${n} ${u}`),pair(u))},
  ()=>{let [u,r]=useFX(),n=10*rand(2,10),m=round(n*r)
   return q(0,['反求单位汇率','Find a unit rate'],[`小枫用 ${m} CAD 恰好换到 ${n} ${u}，免手续费。每 1 ${u} 值多少加元？`,`Maple exchanges ${m} CAD for ${n} ${u}, without fees. How much CAD is 1 ${u} worth?`],r,
    pair(table([[u,'CAD'],[n,m],[1,'?']])),['两列都要缩小相同倍数。','Scale both columns by the same factor.'],
    [`把 ${n} 变成 1，要除以 ${n}。<br>加元总额也除以这个数。`,`Divide ${n} by ${n} to get 1.<br>Do the same to the CAD amount.`],pair(`${m} ÷ ${n} = ${r} CAD`))},
  ()=>{const a=rand(121,130),b=rand(132,146),n=10*rand(3,18),sell=rand(0,1)
   return q(1,['比较兑换差额','Exchange differences'],[`模拟报价：A 每美元 ${a/100} 加元，B 每美元 ${b/100} 加元。${sell?'卖出':'买入'} ${n} 美元，选更好的报价能${sell?'多收':'少付'}多少加元？`,`A quotes ${a/100} and B quotes ${b/100} CAD per USD. ${sell?'Selling':'Buying'} ${n} USD, how much ${sell?'more do you get':'can you save'} in CAD with the better quote?`],round((b-a)*n/100),
    bars([['A',a/100],['B',b/100]],fmt),[sell?'卖出想多收。':'买入想少付。',sell?'Sell for more.':'Buy for less.'],
    [`每美元相差 ${b/100} − ${a/100}。<br>求 ${n} 美元的总差额。`,`Find the difference ${b/100} − ${a/100}.<br>Scale up to ${n} USD.`],pair(`${sell?'B':'A'} · (${b/100} − ${a/100}) × ${n} = ${fmt((b-a)*n/100)} CAD`))},
  ()=>{const x=rand(4,14)*5,y=rand(4,9)*5,a=pick([1.2,1.3,1.4]),b=pick([1.5,1.6]),v=round(x*a+y*b)
   return q(1,['跨币种合计','Combine currencies'],[`模拟书展中，画册 ${x} USD，地图 ${y} EUR。每美元 ${a} CAD，每欧元 ${b} CAD。付 200 加元，找回多少？`,`A book costs ${x} USD and a map costs ${y} EUR. Use ${a} CAD per USD and ${b} CAD per EUR. How much change from 200 CAD?`],round(200-v),pair(tiles(`${x} USD × ${a}`,`${y} EUR × ${b}`)),
    ['先把两笔钱都换成加元。','Convert both prices to CAD first.'],[`分别算 ${x} × ${a} 和 ${y} × ${b}。<br>把两项相加，再从 200 扣掉。`,`Compute ${x} × ${a} and ${y} × ${b}.<br>Add them and subtract from 200.`],pair(`200 − (${fmt(x*a)} + ${fmt(y*b)}) = ${fmt(200-v)} CAD`))}
 ]
})
function dualFX(u,r,n,m){return pair(table([[u,'CAD'],[1,r],[n,m]]))}
const sources=[['学校最新通知','Current school notice'],['自己的收支记录','Your income and spending log'],['商店的最新价目表','Current shop price list']]
const sourcePrompts=[['班级露营报名费','the fee for the class camping trip'],['上个月实际存了多少','what you actually saved last month'],['头盔在这家店的现价','the current price of a helmet at this shop']]
const reasons=[['学校负责安排活动，最新通知列出费用和期限。','The school organizes the trip. Its latest notice lists costs and deadlines.'],['自己的完整记录能核对收入和支出。','Your complete log shows what came in and what went out.'],['这家店的最新标价比旧广告更适合估算现价。','The shop’s current price list is more useful than an old ad.']]
const impacts=[['公交票涨价','Bus fares rise'],['同伴邀你一起买新款','Friends suggest buying a new style'],['多接一次遛狗任务','An extra dog-walking job'],['家里的自行车要修','Your family bike needs repairs']]
const details=[
 ['这是公共价格变化。如果还坐车，交通费就增加。','This is a public price change. Taking the same bus now costs more.'],
 ['同伴会影响想买什么。你也可以不跟着买。','Friends may influence wants. You can choose to skip the purchase.'],
 ['个人可用时间会影响收入，但多工作也要花时间。','Personal availability affects earnings. Extra work takes time.'],
 ['家庭需求会改变优先次序，必要维修可能要先做。','Household needs shift priorities. Essential repairs may come first.']]
const goalCtrl=['目标 ($)','Goal ($)',120,300,240,20]
const track=(target,saved)=>bars([[L('目标','Goal'),target],[L('已存','Saved'),saved]])+
 note(saved>=target?L(`已达标，多出 ${money(saved-target)}。`,`Goal met with ${money(saved-target)} to spare.`):L(`还差 ${money(target-saved)}。`,`${money(target-saved)} still to go.`))
registerGrade(7,21,4,'F1.2–F1.4',['储蓄目标与预算','Goals and budgets'],{
 story:['金斯顿的露营活动半年后开始。小枫要核实报名费，再做六个月的预算（budget）。如果交通费变了呢？金额均为模拟加元。','Maple has six months to save for a Kingston camp. Check prices and make a budget. What happens if fares rise? Use fictional CAD amounts.'],
 labs:[
  {title:['先找可靠资料','Check your sources'],code:'F1.2',
   controls:[['要查什么？','Question',sourcePrompts,0],['查看资料','Source',sources,0]],
   draw:(i,j)=>note(label(sourcePrompts[i])+'?')+eq(label(sources[j]))+note(label(reasons[j]))+eq(i===j?L('匹配！再核对日期和金额。','Good match! Check dates and amounts.'):L('这份资料没直接回答问题，换一份试试。','That source answers a different question. Try another.')),
   rule:['选可靠来源（reliable source），要核对发布者、日期和它是否直接回答问题。','Choose a reliable source by checking who produced it, the date and whether it answers your question.'],
   example:['同学说露营 $180，学校新通知写 $200。先用通知做预算，有疑问再问老师。','A friend says $180 but the current notice says $200. Budget for $200 and ask the teacher about the difference.']},
  {title:['跟踪六个月的预算','A six-month budget'],code:'F1.3',
   controls:[goalCtrl,['每月收入 ($)','Monthly income ($)',50,100,70,5],['每月支出 ($)','Monthly spending ($)',10,50,30,5]],
   draw:(g,i,s)=>track(g,(i-s)*6)+table([[L('月末','Month-end'),1,2,3,4,5,6],[L('累计存款','Saved'),...Array.from({length:6},(_,k)=>(k+1)*(i-s))]])+eq(`6 × (${i} − ${s}) = ${money(6*(i-s))}`),
   rule:['长期预算（budget）要按期记录收入和支出，定期把实际积累和储蓄目标比较。','Track income and spending regularly, and compare actual savings with your long-term target.'],
   example:['每月收入 $65、支出 $30，六个月存 $210。要攒 $240，每月还要多存 $5。','With $65 income and $30 spending each month, six months brings $210. For $240, save $5 more each month.']},
  {title:['应对变化','Adjust your plan'],code:'F1.4',
   controls:[['发生了什么？','What changed?',impacts,0],['影响金额 ($)','Amount ($)',5,35,15,5],['削减非必要消费 ($)','Cut optional costs ($)',0,20,5,5]],
   draw:(k,v,c)=>{
    const gain=k===2
    return info('原本预计半年能存 $240，假设发生一次变化。','Projected savings were $240 over six months. Assume one change.')+
     bars([[L('原计划','Plan'),240],[L('调整后','Revised'),240+(gain?v:-v)+c]])+eq(`240 ${gain?'+':'−'} ${v} + ${c} = ${money(240+(gain?v:-v)+c)}`)+note(label(details[k]))
   },
   rule:['个人因素（personal factors）和社会因素（societal factors）都可能改变收入、需要或选择。','Personal and societal factors can change income, needs or choices.'],
   example:['公交月票比原来贵 $5，六个月多花 $30。若每月少买 $5 零食，原储蓄计划仍可实现。','A $5 monthly fare increase adds $30 in six months. Cutting snacks by $5 each month keeps savings on track.']}
 ],
 questions:[
  ()=>{const i=rand(0,2);return mc(0,['选择可靠来源','Choose a reliable source'],[`要核实${sourcePrompts[i][0]}，哪项资料最直接？`,`Which source directly verifies ${sourcePrompts[i][1]}?`],sources,i,dollarPics(['谁记录？','何时更新？'],['Who recorded it?','When?']),
   ['先找负责定价或记录的人。','Who sets that price or records that amount?'],['先判断是个人记录还是公开价格。<br>再找实际负责这件事的来源。','Personal record or public price?<br>Match the information to its original source.'],reasons[i])},
  ()=>{const i=rand(0,3);return mc(2,['辨别决策因素','Factors in a decision'],[`“${impacts[i][0]}”最直接涉及哪个因素？`,`“${impacts[i][1]}.” Which factor is most directly involved?`],[['公共服务定价','Public service pricing'],['同伴影响','Peer influence'],['额外工作机会','An extra earning opportunity'],['家庭维修需求','Household repair needs']],i,
   dollarPics(['社会环境','个人或家庭'],['Society','Personal or family']),['是谁或什么事情改变了原计划？','Who or what changed the plan?'],['找到变化的原因。<br>分清是价格、他人意见、工作还是家庭需要。','Identify the cause.<br>Check prices, influence, work and family needs.'],details[i])},
  ()=>{const i=rand(6,12)*10,s=rand(2,5)*10,n=rand(4,10);return q(1,['累计储蓄','Total savings'],[`从零开始，每月收入 $${i}，支出 $${s}。${n} 个月存下多少？`,`Start at zero, earn $${i} and spend $${s} monthly. How much is saved in ${n} months?`],(i-s)*n,
    bars([['+',i],['−',s]]),['只累计每月结余。','Only the monthly surplus accumulates.'],[`先算 ${i} − ${s}。<br>将结余乘 ${n}。`,`Subtract ${s} from ${i}.<br>Multiply the surplus by ${n}.`],pair(`${n} × (${i} − ${s}) = ${money(n*(i-s))}`))},
  ()=>{const g=rand(5,9)*40,s=rand(2,4)*25,n=rand(3,8),ans=Math.ceil((g-s)/n);return q(1,['调整每月目标','Revise monthly targets'],[`目标 $${g}，已存 $${s}，还剩 ${n} 个月。每月存相同的整加元，至少存多少？`,`Target $${g}. Saved $${s}. With ${n} months left, what is the minimum whole-dollar amount to save each month?`],ans,
   bars([['A',g],['B',s]]),['只要把还差的钱分摊到各月。','Spread only the remaining gap across the months.'],[`计算 (${g} − ${s}) ÷ ${n}。<br>若不是整数，向上取整。`,`Calculate (${g} − ${s}) ÷ ${n}.<br>Round up if necessary.`],pair(`${s} + ${n} × ${ans} = ${s+n*ans} ≥ ${g} · ${money(ans)}`))},
  ()=>{const s=rand(6,10)*5,n=rand(3,8),v=rand(3,7),f=n*rand(1,4);return q(2,['抵消新增开销','Offset new costs'],[`原计划每月存 $${s} 正好达标。最后 ${n} 个月的每张月票比原来贵 $${v}，另有一次修车费 $${f}。每月要少花多少零用钱才能按期达标？`,`Saving $${s} a month would exactly meet the goal. For the last ${n} months each pass costs $${v} more than planned, plus a one-time $${f} repair. What equal monthly spending cut keeps the plan on track?`],v+f/n,
    dollarPics([`每月 $${v}`,`一次 $${f}`],[`Monthly $${v}`,`Once $${f}`]),['每个月都要多付同样的票价差，维修只算一次。','The same extra fare applies each month. Count the repair once.'],
    [`新增费用共 ${v} × ${n} + ${f}。<br>分摊给剩余 ${n} 个月。`,`Extra costs total ${v} × ${n} + ${f}.<br>Spread them over ${n} months.`],pair(`(${v} × ${n} + ${f}) ÷ ${n} = ${money(v+f/n)}`))}
 ]
})
const principal=['本金 ($)','Principal ($)',100,1000,500,100]
const yr=['年数','Years',1,6,3,1]
const pct=['年利率 (%)','Annual rate (%)',1,10,4,1]
const banking=[['存款','Savings'],['定息投资','Fixed return'],['借款','Loan']]
const interestPic=(p,r,n)=>pair(tiles(`$${p}`,`${r}%`, `× ${n}`))
registerGrade(7,22,4,'F1.5–F1.6',['利息与金融方案','Interest and fees'],{
 story:['滑铁卢的学校乐队要买乐器。先存钱、定期投资或借款，利息（interest）怎样改变计划？本关的模拟报价都按原本金计息。','A Waterloo school band needs instruments. What changes if it saves, invests at a fixed rate or borrows? All sample plans use interest on the original principal.'],
 labs:[
  {title:['利息归谁？','Who gets the interest?'],code:'F1.5',
   controls:[['情境','Situation',banking,0],pct,yr],
   draw:(j,r,n)=>{
    const i=5*r*n
    return info('本金 $500，固定年利率，期末结清，免手续费。','Start with $500 at a fixed annual rate. Settle at the end, no fees.')+
     bars([[L('本金','Principal'),500],[L('总利息','Interest'),i],[L('本息合计','Total'),500+i]])+
     eq(`500 × ${r}% × ${n} = ${money(i)}`)+note(label([
      ['存款利息归乐队。','The band earns the savings interest.'],['这里假设投资回报固定，其他投资可能亏损。','This example assumes a fixed return. Other investments can lose value.'],['利息由借款方支付，借得越久，成本越高。','Borrowers pay the interest. A longer term costs more here.']][j]))
   },
   rule:['按原本金（principal）计息，年利率或年数增加，存款收益和借款成本都会增加。','When interest uses the original principal, higher rates or longer terms raise both earnings and borrowing costs.'],
   example:['$500 按 4% 存 3 年，利息 $60。按同样条件借 $500，期末要还 $560。','Saving $500 at 4% for 3 years earns $60. Borrowing on the same terms means repaying $560.']},
  {title:['哪家更划算？','Compare institutions'],code:'F1.6',
   controls:[['产品','Product',[['储蓄账户','Savings account'],['一年贷款','One-year loan']],0],principal],
   draw:(loan,p)=>{
    const ra=loan?4:2,rb=loan?6:4,fa=loan?12:0,fb=loan?0:10
    const a=p*ra/100+(loan?fa:-fa),b=p*rb/100+(loan?fb:-fb)
    return info('两家虚构机构，期限一年，年末一次结清。','Two fictional institutions. Settle once after one year.')+
     table([['',L('利率','Rate'),L('费用','Fee'),loan?L('借款成本','Cost'):L('净收益','Net gain')],[L('A 银行','Bank A'),ra+'%',money(fa),money(a)],[L('B 信用社','Credit union B'),rb+'%',money(fb),money(b)]])+
     eq(a===b?L('一样划算','Equal value'):L('优选 ','Best value ')+((loan?a<b:a>b)?'A':'B'))+
     note(loan?L('利息加手续费，越少越好。','Add fees to interest. Lower cost wins.'):L('利息减账户费，越多越好。','Subtract fees from interest. Higher net gain wins.'))
   },
   rule:['同样金额和期限下，存款看净收益（net gain），借款看利息加费用的总成本（cost）。','For the same amount and term, compare net gains for savings or total interest and fees for loans.'],
   example:['存 $300 一年，2% 免年费净赚 $6，4% 扣 $10 后只赚 $2。','For $300 over one year, 2% with no fee earns $6. At 4% with a $10 fee, the gain is $2.']}
 ],
 questions:[
  ()=>{let p=rand(2,9)*100,r=rand(2,7);return q(0,['年利息','Yearly interest'],[`模拟存款 $${p}，年利率 ${r}%，一年免手续费。只赚多少利息？`,`A sample $${p} deposit earns ${r}% for one year without fees. Find the interest only.`],p*r/100,interestPic(p,r,1),
   ['每 $100 是一组。','Think in groups of $100.'],[`分成 ${p} ÷ 100 组。<br>每组赚 $${r}。`,`Make ${p} ÷ 100 groups.<br>Each earns $${r}.`],pair(`${p} × ${r}% = ${money(p*r/100)}`))},
  ()=>{let p=rand(2,8)*100,r=rand(2,6),n=rand(2,5);return q(0,['定息投资','Fixed return'],[`投资 $${p}，每年固定获得原本金的 ${r}%，不再投入利息。${n} 年共赚多少？`,`Invest $${p} at a fixed ${r}% each year on the original principal. Without reinvesting, how much is earned in ${n} years?`],p*r*n/100,interestPic(p,r,n),
   ['每年的收益相同。','Each year earns the same amount.'],[`一年收益为 ${p} × ${r}%。<br>再乘 ${n} 年。`,`One year earns ${p} × ${r}%.<br>Multiply by ${n} years.`],pair(`${p} × ${r}% × ${n} = ${money(p*r*n/100)}`))},
  ()=>{let p=rand(3,10)*100,r=rand(3,9),n=rand(2,4),f=rand(4,15);return q(0,['分清成本和总还款','Total repayment'],[`借 $${p}，每年按原本金的 ${r}% 计息。${n} 年末一次还本付息，另交 $${f} 手续费。共付多少？`,`Borrow $${p} at ${r}% yearly on the original amount. Settle after ${n} years with one $${f} fee. How much is paid in total?`],p+p*r*n/100+f,interestPic(p,r,n),
   ['本金也要还。','Return the principal too.'],[`先算 ${p} × ${r}% × ${n}。<br>加上本金和一次手续费。`,`Find ${p} × ${r}% × ${n}.<br>Add principal and one fee.`],pair(`${p} + ${p*r*n/100} + ${f} = ${money(p+p*r*n/100+f)}`))},
  ...[false,true].map(loan=>()=>{
   const p=rand(2,10)*100,ra=loan?4:2,rb=ra+2,fee=rand(5,18)
   const a=p*ra/100+(loan?fee:0),b=p*rb/100-(loan?0:fee),i=a===b?2:((loan?a<b:a>b)?0:1)
   return mc(1,loan?['比较贷款','Compare loans']:['比较储蓄','Compare savings'],
    [`${loan?'借':'存'} $${p} 一年，期末一次结清。A 银行 ${ra}%，${loan?`费用 $${fee}`:'免费'}。B 信用社 ${rb}%，${loan?'免费':`费用 $${fee}`}。${loan?'哪家成本更低？':'哪家净收益更高？'}`,`${loan?'Borrow':'Save'} $${p} for a year and settle at year-end. Bank A offers ${ra}% ${loan?`with a $${fee} fee`:'without fees'}. Credit union B offers ${rb}% ${loan?'without fees':`with a $${fee} fee`}. Which ${loan?'costs less':'earns more after fees'}?`],
    [['A 银行','Bank A'],['B 信用社','Credit union B'],['相同','Tie']],i,
    pair(table([['','%','$'],['A',ra,loan?fee:0],['B',rb,loan?0:fee]])),['利率只是其中一部分。','The rate is only part of the picture.'],
    ['分别用本金乘年利率。<br>'+(loan?'加上各自的费用，找较小的。':'减去各自的费用，找较大的。'),'Multiply each rate by the principal.<br>'+(loan?'Add fees and seek the lower cost.':'Subtract fees and seek the higher gain.')],
    pair(`A · ${money(a)} ${a===b?'=':a<b?'&lt;':'&gt;'} ${money(b)} · B`))
  })
 ]
})
const pay=['付款方法','Payment method',[['换现金','Cash exchange'],['刷卡','Card'],['取款机取现','ATM withdrawal']],0]
const methods=[['换好现金后，没信号也能付，但遗失或剩下零钱有风险。','Cash works offline, but can be lost or left over.'],['刷卡方便查账，可能按比例收费，且摊位未必收卡。','Cards offer records but may charge a percentage. Some vendors do not accept them.'],['取款机能提供当地现金，但每取一次可能都要付费。','An ATM supplies local cash, but each withdrawal may cost extra.']]
registerGrade(8,20,4,'F1.1',['跨币种付款','Paying abroad'],{
 story:['小枫从温莎去底特律看球赛。摊位用美元（USD）标价，家人用加元（CAD）支付。哪种方式方便又合算？本关汇率和费用均为虚构。','Maple travels from Windsor to Detroit for a game. The vendors price in USD. The family pays in CAD. How do convenience and cost compare? All rates and fees are fictional.'],
 labs:[
  {title:['外币付款的取舍','Payment trade-offs'],code:'F1.1',controls:[pay,['金额 (USD)','Amount (USD)',10,200,60,10]],
   draw:(i,n)=>{
    const cost=n*1.25,f=[4,cost*.02,6][i]
    return info('模拟汇率 1 USD = 1.25 CAD，每次只收所示费用。','Sample rate of 1.25 CAD per USD. Only the shown fee applies.')+
     bars([[L('换算价','Converted'),cost],[L('费用','Fee'),f],[L('合计','Total'),cost+f]])+
     eq(`${n} × 1.25 + ${i===1?fmt(cost)+' × 2%':f} = ${money(cost+f)} CAD`)+note(label(methods[i]))
   },
   rule:['跨币种付款（foreign currency payment）要同时考虑汇率、费用、是否接受和携带现金的风险。','When paying abroad, weigh exchange rates, fees, acceptance and the risk of carrying cash.'],
   example:['摊位只收现金时，免手续费的卡也用不上。换 40 USD，若每美元 1.25 CAD，另收 4 CAD，共 54 CAD。','A cash-only stall cannot take a fee-free card. At 1.25 CAD per USD, 40 USD plus a 4 CAD exchange fee costs 54 CAD.']},
  {title:['固定费还是百分比？','Fixed or percentage fee?'],code:'F1.1',controls:[['消费 (USD)','Price (USD)',20,400,120,20],['刷卡费率 (%)','Card fee (%)',1,5,2,1],['换现金费用 (CAD)','Cash fee (CAD)',1,10,4,1]],
   draw:(n,r,f)=>{
    const v=n*1.25,c=v*r/100
    return info('同样按每美元 1.25 CAD，现金和刷卡都能用。只比较这一次。','Both methods are accepted at 1.25 CAD per USD. Compare one transaction.')+
     bars([[L('换现金','Cash'),v+f],[L('刷卡','Card'),v+c]])+eq(`${money(v)} × ${r}% = ${money(c)} CAD`)+
     note(c===f?L('两种方式费用相同。','The fees match.'):L(`${c<f?'刷卡':'换现金'}省 ${money(Math.abs(c-f))}。`,`${c<f?'Card':'Cash'} saves ${money(Math.abs(c-f))}.`))
   },
   rule:['固定费（flat fee）按次收，百分比费（percentage fee）随支付金额增加。','A flat fee is charged per transaction. A percentage fee increases as the amount grows.'],
   example:['80 USD 换算成 100 CAD，刷卡费 2% 是 2 CAD，比收 4 CAD 的固定费少 2 CAD。','For 80 USD converted to 100 CAD, a 2% card fee costs 2 CAD, saving 2 CAD over a flat 4 CAD fee.']}
 ],
 questions:[
  ()=>{const i=rand(0,2);return mc(0,['匹配付款情境','Match payment needs'],
   [['摊位只收现金，没有取款机。出发前应准备什么？','A cash-only stall has no nearby ATM. What should you prepare before leaving?'],['店里收卡，家人想在账单里看见这笔消费记录。怎样付款？','The store accepts cards. How can the family have this exact purchase on a statement?'],['只收现金，现场没有兑换柜台。手里只有可取现的银行卡，旁边有取款机。可以怎么做？','Cash only, no exchange desk. The family has an ATM card and a nearby ATM. What can it do?']][i],
   [['提前换现金','Exchange cash in advance'],['直接刷卡买东西','Pay by card at checkout'],['在当地取款机取现金','Withdraw local cash at an ATM']],i,dollarPics(['商家','支付工具','费用'],['Vendor','Method','Fee']),
   ['先排除不能用的方式。','Rule out unavailable methods first.'],['先看商家收什么。<br>再看时间、地点和记录需求。','Check what the seller accepts.<br>Then consider timing, location and records.'],methods[i])},
  ()=>{const n=20*rand(1,9),r=pick([1.25,1.3,1.4]),f=rand(2,8)
   return q(0,['现金兑换成本','Cash exchange cost'],[`换 ${n} USD，每美元 ${r} CAD，另收一次 ${f} CAD。总共多少加元？`,`Buy ${n} USD at ${r} CAD per USD with one ${f} CAD fee. How many Canadian dollars in total?`],round(n*r+f),
    pair(tiles(`${n} USD × ${r}`,`+ ${f} CAD`)),['手续费已经是加元。','The fee is already in CAD.'],['先把美元换成加元。<br>最后加一次固定费。','Convert USD to CAD first.<br>Add the flat fee once.'],pair(`${n} × ${r} + ${f} = ${fmt(n*r+f)} CAD`))},
  ()=>{const n=20*rand(2,10),r=rand(1,4)
   return q(1,['刷卡换汇费','Card conversion fee'],[`消费 ${n} USD，按 1.25 CAD/USD 换算后收 ${r}%。只求手续费。`,`Spend ${n} USD at 1.25 CAD per USD. A ${r}% fee applies after conversion. Find the fee alone in CAD.`],n*1.25*r/100,
   pair(tiles(`${n} USD`,`? CAD`,`× ${r}%`)),['先算百分比的基数。','Which amount is the percentage based on?'],[`用 ${n} × 1.25 求加元价。<br>乘 ${r} ÷ 100。`,`Find ${n} × 1.25 in CAD.<br>Multiply by ${r} ÷ 100.`],pair(`${n} × 1.25 × ${r}% = ${fmt(n*1.25*r/100)} CAD`))},
  ()=>{const f=rand(3,10),r=pick([1,2,4,5]),n=80*f/r
   return q(1,['费用相同的金额','Equal-cost point'],[`每美元 1.25 CAD。换现金每次 ${f} CAD，刷卡收换算后金额的 ${r}%。一次消费多少美元时两种费用相同？`,`At 1.25 CAD per USD, cash has a flat ${f} CAD fee. A card costs ${r}% after conversion. For what purchase in USD are the fees equal?`],n,
   pair(tiles(`? USD × 1.25`,`× ${r}%`,`= ${f} CAD`)),['先求费用相等时的加元价。','Find the CAD price that gives equal fees.'],
   [`用 ${f} ÷ (${r} ÷ 100) 求加元价。<br>再除以 1.25 换回美元。`,`Divide ${f} by (${r} ÷ 100) for CAD.<br>Divide by 1.25 to return to USD.`],pair(`${f} ÷ ${r}% ÷ 1.25 = ${n} USD`),pair('USD'))},
  ()=>{const n=20*rand(3,15),r=pick([1,2,3]),flat=rand(2,7),a=round(n*1.25*(1+r/100)),b=round(n*1.2+flat),i=a===b?2:a<b?0:1
   return mc(1,['比较含费总价','Compare total costs'],[`一笔 ${n} USD，两种方式都可用。刷卡每美元 1.25 CAD 加 ${r}%，换现金每美元 1.20 CAD 加一次 ${flat} CAD。哪种总价更低？`,`Both methods work for ${n} USD. A card charges 1.25 CAD per USD plus ${r}%. Cash costs 1.20 CAD per USD plus ${flat} CAD once. Which total is lower?`],
    [['刷卡','Card'],['现金','Cash'],['一样','Tie']],i,pair(tiles(`1.25 · ${r}%`,`1.20 · $${flat}`)),['两边的汇率不同。','The rates differ.'],
    [`刷卡算 ${n} × 1.25 × (1 + ${r}%)。<br>现金算 ${n} × 1.20 + ${flat}。比较合计。`,`Card costs ${n} × 1.25 × (1 + ${r}%).<br>Cash costs ${n} × 1.20 + ${flat}. Compare totals.`],[`刷卡 ${money(a)}，现金 ${money(b)}。`,`Card ${money(a)}, cash ${money(b)}.`])}
 ]
})
const gross=['月毛收入 ($)','Gross monthly ($)',400,800,600,50]
const tax=['模拟扣税 (%)','Sample tax (%)',5,25,15,5]
const spending=['每月总支出 ($)','Monthly costs ($)',150,300,240,10]
const budgets=[['正常月份','Typical month'],['冬季取暖上涨','Winter heating'],['零工收入减少','Less side income'],['出售旧书','Used book sale']]
function budget(k,extra,optional){
 const main=420,side=[100,100,25,150][k]+extra,needs=k===1?400:330,travel=60
 const balance=main+side-needs-travel-optional
 return table([[L('税后收入','After-tax income'),'CAD',L('支出','Spending'),'CAD'],[L('固定收入','Regular'),main,L('必需品','Needs'),needs],[L('其他收入','Other'),side,L('交通','Travel'),travel],['','',''+L('可选','Optional'),optional],
  [L('总收入','Total in'),main+side,L('总支出','Total out'),needs+travel+optional]])+
  eq(`${main+side} − ${needs+travel+optional} = ${money(balance)}`)+
  note(balance>=0?L(`没有超支，可存下 ${money(balance)}。`,`Within budget. Save ${money(balance)}.`):L(`还差 ${money(-balance)}。试试减少可选支出或增加收入。`,`Short by ${money(-balance)}. Try reducing wants or increasing income.`))
}
registerGrade(8,21,4,'F1.2–F1.3',['税后收入与预算','Tax and budgeting'],{
 story:['伦敦市的一名学生计划一年后买一台二手电脑。先把收入、扣税和开销记清楚。这里用虚构的加元金额和统一扣税比例练习。','A student in London, Ontario, is saving for a used computer next year. Track income, taxes and expenses with fictional CAD figures and a simplified flat tax.'],
 labs:[
  {title:['一年储蓄计划','A one-year plan'],code:'F1.2',controls:[gross,tax,spending],
   draw:(g,r,c)=>{
    const t=g*r/100,n=g-t-c
    return info('每月毛收入统一扣税，无其他扣款。每月金额不变，目标 $1,200。','A sample flat tax is the only deduction. Monthly amounts stay fixed. Goal $1,200.')+
     bars([[L('扣税','Tax'),t],[L('生活费','Expenses'),c],[L('每月存下','Saved monthly'),n]])+
     eq(`(${g} − ${t} − ${c}) × 12 = ${money(n*12)}`)+note(n>=100?L('一年内可以达标。','On target in a year.'):L(`每月还要多存 ${money(100-n)}。`,`Save ${money(100-n)} more each month.`))
   },
   rule:['用税后收入（net income）减掉开支，再看长期目标每月需要存多少。','Subtract expenses from net income and compare the remainder with your required monthly savings.'],
   example:['每月 $500 扣 20% 的模拟税，花 $320 后剩 $80。一年存 $960，离 $1,200 还差 $240。','At a sample 20% tax, $500 less tax and $320 expenses leaves $80. A year gives $960, short of $1,200 by $240.']},
  {title:['收支记录表','Monthly ledger'],code:'F1.3',controls:[['情境','Scenario',budgets,0],['可选支出 ($)','Optional costs ($)',0,180,90,10],['新增税后收入 ($)','Extra after tax ($)',0,100,0,10]],
   draw:budget,
   rule:['用收支记录表（ledger）记下每一笔收入与支出，避免把同一笔钱重复计算。','Record each income and expense once in a ledger. Check that spending and planned savings fit your income.'],
   example:['税后收入 $500，开销 $530。减少 $10 娱乐费，再增加 $20 收入，就能平衡预算（balanced budget）。','With $500 income and $530 spending, trim $10 of entertainment and add $20 of income to balance the budget.']},
  {title:['半年后再调整','Midyear check-in'],code:'F1.2–F1.3',
   controls:[['半年已存 ($)','Saved so far ($)',300,900,450,30],['每月能存 ($)','Monthly savings ($)',50,180,110,10],['目标 ($)','Target ($)',1000,1600,1200,50]],
   draw:(s,n,g)=>track(g,s+n*6)+eq(`${s} + 6 × ${n} = ${money(s+6*n)}`)+info(`后半年每月至少要存 ${money(Math.ceil((g-s)/6))}（整加元）。`,`Monthly minimum for the last 6 months is ${money(Math.ceil((g-s)/6))} in whole dollars.`),
   rule:['调整计划（revise a plan）时，把剩余差额分给还没过去的月份。','Divide the remaining gap by the remaining months to revise a plan.'],
   example:['目标 $1,200，半年存下 $480，后半年每月须存 ($1,200 − $480) ÷ 6 = $120。','A goal of $1,200 with $480 saved at midyear calls for ($1,200 − $480) ÷ 6 = $120 per month.']}
 ],
 questions:[
  ()=>{const g=100*rand(3,9),r=5*rand(1,5)
   return q(0,['税后收入','Net income'],[`毛收入 $${g}，仅扣模拟税 ${r}%。到手多少钱？`,`Gross income is $${g}. The only deduction is ${r}% sample tax. What is the net income?`],g-g*r/100,pair(tiles(`100%`,`− ${r}%`)),['收入要分成扣税和到手两部分。','Split the total into tax and take-home pay.'],
    [`求 ${g} × ${r}%。<br>从毛收入扣掉税。`,`Compute ${g} × ${r}%.<br>Subtract tax from gross income.`],pair(`${g} − ${g*r/100} = ${money(g-g*r/100)}`))},
  ()=>{const i=rand(3,7)*100,s=rand(2,8)*10,a=i-80,b=rand(2,8)*10,c=rand(1,4)*5
   return q(1,['记录所有收支','Record every entry'],[`税后工资 $${i}，另有 $${s} 收入。房租 $${a}、交通 $${b}、用品 $${c}。本月结余多少？`,`Net pay $${i}, other income $${s}. Rent $${a}, transit $${b} and supplies $${c}. What is left this month?`],i+s-a-b-c,
    pair(tiles(`+ ${i}`,`+ ${s}`,`− ${a}`,`− ${b}`,`− ${c}`)),['两项收入，三项支出。','Two inflows and three outflows.'],
    ['分别求收入与开支总额。<br>总收入减总开支，负数表示超支。','Total income and costs separately.<br>Subtract costs. A negative result means a deficit.'],pair(`${i+s} − ${a+b+c} = ${money(i+s-a-b-c)}`))},
  ()=>{const i=rand(4,7)*100,d=rand(4,9)*10,a=rand(1,3)*10
   return q(1,['平衡预算','Balance a budget'],[`月收入 $${i}，预算开销 $${i+d}。新增税后收入 $${a}，至少还要削减多少开销才不超支？`,`Income $${i}, planned spending $${i+d}. After $${a} extra net income, what minimum spending cut balances the budget?`],d-a,
   pair(tiles(`+ $${i}`,`+ $${a}`,`− $${i+d}`)),['先把新增收入记到账本。','Record the extra income first.'],['加总两笔收入。<br>用支出减去更新后的收入。','Combine both incomes.<br>Subtract revised income from spending.'],pair(`${i+d} − (${i} + ${a}) = ${money(d-a)}`))},
  ()=>{const g=rand(5,8)*100,r=pick([10,15,20]),s=rand(25,38)*10,n=rand(6,12)
   return q(0,['长期税后储蓄','Long-term savings'],[`月毛收入 $${g}，仅扣模拟税 ${r}%，每月花 $${s}。从零开始，${n} 个月存多少？`,`Gross monthly pay $${g}, a flat ${r}% sample tax and $${s} monthly spending. Starting at zero, how much is saved in ${n} months?`],n*(g-g*r/100-s),
    pair(tiles(`$${g}`,`− ${r}%`,`− $${s}`,`× ${n}`)),['每个月先扣税，再减开支。','Take out tax, then expenses, each month.'],[`到手 ${g} × (1 − ${r}%)。<br>减去 ${s}，再乘 ${n}。`,`Net pay is ${g} × (1 − ${r}%).<br>Subtract ${s}, then multiply by ${n}.`],pair(`(${g-g*r/100} − ${s}) × ${n} = ${money(n*(g-g*r/100-s))}`))},
  ()=>{const g=rand(4,7)*100,r=pick([10,20]),s=rand(3,7)*50,n=rand(5,9),m=rand(8,15)*10
   return q(2,['倒推支出上限','Find a spending cap'],[`目标 $${s+n*m}，已存 $${s}，剩 ${n} 个月。月毛收入 $${g}，只扣模拟税 ${r}%。若每月花费相同，最多能花多少？`,`Target $${s+n*m}. Saved $${s}. There are ${n} months left. Monthly gross pay $${g} with only a flat ${r}% sample tax. What is the maximum equal monthly spending?`],g-g*r/100-m,
    pair(tiles(`$${s}`,`+ ${n} × ?`,`= $${s+n*m}`)),['先预留每月必须存的钱。','Set aside the required monthly savings first.'],
    [`差额除以 ${n} 得每月储蓄。<br>求税后月收入。<br>税后收入减去必须存的钱。`,`Divide the gap by ${n}.<br>Find net monthly income.<br>Subtract required monthly savings.`],pair(`${g-g*r/100} − ${m} = ${money(g-g*r/100-m)}`))}
 ]
})
function growth(p,r,n){
 const flat=[0],compound=[0],pts=a=>a.map((v,j)=>[47+j*425/n,186-155*v/peak].join(',')).join(' ')
 for(let k=1;k<=n;k++){
  flat.push(p*r*k/100)
  compound.push(p*((1+r/100)**k-1))
 }
 const peak=compound[n]
 const path=(a,c)=>`<polyline points="${pts(a)}" stroke="${c}" fill="none" stroke-width="4"/>`
 return info('只画累计利息，年末计息，中途不存取，不扣费。','Cumulative interest only. Yearly crediting, no deposits, withdrawals or fees.')+
  svg(231,`<path d="M47 20V186H478" stroke="#7389a3" stroke-width="2" fill="none"/>${path(compound,colours[1])}${path(flat,colours[0])}
  <text x="48" y="210">0</text><text x="459" y="210">${n}</text><text x="252" y="211">${L('年','Years')}</text>
  <text x="50" y="15" text-anchor="start">${money(peak)}</text>`)+
  note(`<strong style="color:${colours[0]}">${L('单利','Simple')} ${money(flat[n])}</strong> · <strong style="color:${colours[1]}">${L('复利','Compound')} ${money(peak)}</strong>`)+
  eq(`${L('复利本息','Compound balance')} = ${money(p*(1+r/100)**n)}`)
}
const compare=(a,b)=>eq(a===b?L('总成本相同','Equal costs'):L(`${a<b?'A':'B'} 省 ${money(Math.abs(a-b))}`,`${a<b?'A':'B'} saves ${money(Math.abs(a-b))}`))
const opts=[['A 方案','Plan A'],['B 方案','Plan B'],['费用相同','Same cost']]
function planQ(lab,skill,ask,a,b,pic,hint,steps){
 const i=a===b?2:a<b?0:1
 return mc(lab,skill,ask,opts,i,pic,hint,steps,[`A 共 ${money(a)}，B 共 ${money(b)}。${labelFixed(i,0)}`,`A costs ${money(a)}. B costs ${money(b)}. ${labelFixed(i,1)}`])
}
function labelFixed(i,l){return [['选 A。','Choose A.'],['选 B。','Choose B.'],['两者一样。','They tie.']][i][l]}
registerGrade(8,22,4,'F1.4–F1.6',['复利与消费选择','Growth and value'],{
 story:['汉密尔顿的机器人社团想攒钱买工具。利息如何增长？打折、返现和低月费真的省钱吗？这里用虚构的税后总价和简化合同做比较。','A Hamilton robotics club is saving for tools. How does interest grow? Do sales, rewards and low monthly fees really save money? Use fictional final prices and simplified contracts.'],
 labs:[
  {title:['单利与复利','Simple and compound interest'],code:'F1.4',controls:[principal,pct,['年数','Years',1,15,8,1]],
   draw:growth,
   rule:['单利（simple interest）只按本金算，复利（compound interest）连以前的利息也会生息。','Simple interest uses only the principal. Compound interest also earns interest on previous interest.'],
   example:['$100 年利率 10%，两年单利共 $20。按年复利，第二年在 $110 上再赚 $11，共赚 $21。时间越长，差额越大。','At 10% on $100, simple interest earns $20 in two years. Annual compounding earns $10 then $11, or $21. Over longer periods the gap grows.']},
  {title:['打折和会员积分','Sales and points'],code:'F1.5',
   controls:[['原价 ($)','Price ($)',40,300,120,20],['A 立减 (%)','A · Discount (%)',5,30,15,5],['B 可用积分价值 ($)','B · Usable points ($)',0,30,20,5]],
   draw:(p,r,v)=>info('同款工具，A 当场打折，B 按原价付款，积分可在下次原计划的购物中抵扣。过期就把可用价值调成 0。','Same tool. A discounts now. B charges full price but awards points for a planned purchase. Set expired points to 0.')+
    bars([['A',p-p*r/100],['B',p-v]])+compare(p-p*r/100,p-v)+note(L('图中比较扣除可用奖励后的成本。','The bars show costs after usable rewards.')),
   rule:['比较折扣（discount）和会员奖励（loyalty rewards），只扣掉实际能用的优惠。','Compare discounts and loyalty rewards by counting only the benefits you can use.'],
   example:['$80 立减 15% 省 $12。若另一店给 $15 积分但过期前用不上，立减更值。','15% off $80 saves $12. If another shop’s $15 points expire before you can use them, take the sale.']},
  {title:['信用卡成本','Credit card costs'],code:'F1.6',
   controls:[['全年可返现消费 ($)','Eligible spending ($)',500,4000,2000,250],['全年计息余额 ($)','Balance all year ($)',0,1000,500,100]],
   draw:(s,b)=>{
    const a=s+.18*b-.01*s,v=s+.12*b+40-.02*s
    return info('模拟一年。余额固定，按单利计算。新消费及时付清，返现全可用。图中计入新消费，不含偿还旧本金。','One year. Simple interest on a fixed old balance. New purchases are paid on time. All cash back is used. Costs exclude old principal.')+
     table([['',L('年利率','Rate'),L('年费','Annual fee'),L('返现','Cash back')],['A','18%','$0','1%'],['B','12%','$40','2%']])+
     bars([['A',a],['B',v]])+compare(round(a),round(v))
   },
   rule:['比较信用卡（credit card）要合并利息和年费，再减可用返现（cash back）。','For credit cards, add interest and annual fees, then subtract usable cash back.'],
   example:['消费 $1,000，全年余额为零。A 免年费返 1%，净省 $10。B 年费 $40 返 2%，净多付 $20。','At $1,000 spent and no carried balance, A gives $10 back without a fee. B gives $20 back but charges $40, costing $20 extra.']},
  {title:['合约总价','Full contract cost'],code:'F1.6',
   controls:[['使用月数','Months used',1,24,12,1],['B 开通费 ($)','B · Setup fee ($)',0,120,60,10],['B 一次性抵扣 ($)','B · One-time credit ($)',0,20,10,5]],
   draw:(m,f,c)=>info('相同服务，可随时免费取消。A 每月 $30，B 每月 $25，开通时一次收费和抵扣。','Same service, no cancellation cost. A costs $30 monthly. B costs $25 monthly plus a setup fee less one credit.')+
    bars([['A',30*m],['B',25*m+f-c]])+eq(`B = 25 × ${m} + ${f} − ${c}`)+compare(30*m,25*m+f-c),
   rule:['比较消费合约（contract）时，把同一使用期内的月费、一次性费用和优惠全部算进去。','Compare contracts over the same period, including monthly payments, one-time charges and credits.'],
   example:['使用 6 个月，A 共 $180。B 共 $150 加开通费 $60 再减 $10 抵扣，总计 $200。','Over 6 months, A costs $180. B costs $150 plus $60 setup minus a $10 credit, or $200.']}
 ],
 questions:[
  ()=>{const p=rand(2,8)*100,r=rand(2,7),n=rand(2,5)
   return q(0,['单利增长','Simple interest growth'],[`$${p} 按年单利 ${r}% 存 ${n} 年，免手续费。共赚利息多少？`,`Save $${p} at ${r}% simple annual interest for ${n} years without fees. Find the interest earned.`],p*r*n/100,interestPic(p,r,n),
    ['每年都用最初的本金。','Use the same initial amount each year.'],['本金乘年利率求一年利息。<br>再乘年数。','Multiply principal by the annual rate.<br>Multiply by the number of years.'],pair(`${p} × ${r}% × ${n} = ${money(p*r*n/100)}`))},
  ()=>{const p=rand(2,9)*100,r=pick([2,4,5,8,10]),a=round(p*(1+r/100)**2)
   return q(0,['按年复利','Annual compounding'],[`本金 $${p}，年利率 ${r}%，每年末复利一次，无其他存取或费用。两年后本息合计多少？`,`Start with $${p} at ${r}% compounded annually. No transactions or fees. Find the total balance after two years.`],a,
    pair(tiles(`$${p}`,`× ${fmt(1+r/100)}`,`× ${fmt(1+r/100)}`)),['第二年，第一年的利息也会赚利息。','Year two earns interest on year one’s interest.'],
    [`第一年末有 ${p} × (1 + ${r}%)。<br>这个余额再乘同一个增长因子。`,`Year one ends with ${p} × (1 + ${r}%).<br>Multiply the balance by the same factor again.`],
    pair(`${p} × ${fmt(1+r/100)}² = ${money(a)}`))},
  ()=>{const p=rand(3,10)*20,r=pick([10,15,20,25]),v=rand(1,8)*5,can=rand(0,1)
   return planQ(1,['奖励的实际价值','Usable rewards'],[`同款 $${p}，A 立减 ${r}%，B 原价返 $${v} 积分。积分${can?'可在计划中的下次购物全用完':'在能使用前就过期'}。哪种实际成本低？`,`Same $${p} item. A gives ${r}% off now. B awards $${v} in points at full price. Points ${can?'will all be used on a planned purchase':'expire before you can use them'}. Which costs less overall?`],p-p*r/100,p-v*can,
    pair(tiles(`A · −${r}%`,`B · $${v}?`)),['积分能用掉多少？','How many points can you actually use?'],
    [`A 从 ${p} 减去折扣。<br>B 从 ${p} 减去能用上的积分价值。`,`Subtract the sale amount from ${p} for A.<br>Subtract usable rewards from ${p} for B.`])},
  ()=>{const m=rand(4,14),a=rand(26,35),d=rand(3,8),f=rand(4,12)*10,c=rand(1,5)*5
   return planQ(3,['合约总成本','Total contract cost'],[`相同服务使用 ${m} 个月。A 每月 $${a}，B 每月 $${a-d} 加一次开通费 $${f}，另有一次 $${c} 抵扣。无其他费用。哪种总成本更低？`,`Same service for ${m} months. A costs $${a} monthly. B costs $${a-d} monthly plus $${f} setup less a $${c} one-time credit. No other fees. Which costs less?`],m*a,m*(a-d)+f-c,
    pair(tiles(`A · $${a} × ${m}`,`B · $${a-d} × ${m}`,`+ $${f} − $${c}`)),['开通费和抵扣都只算一次。','Setup and credit both apply once.'],
    ['先用各自月费乘使用月数。<br>只在 B 加开通费、减抵扣。','Multiply each monthly rate by months used.<br>Adjust B once for setup and credit.'])},
  ()=>{const s=rand(5,25)*100,b=rand(0,8)*100,f=rand(3,7)*10
   return planQ(2,['信用卡综合成本','Full card costs'],[`模拟一年，新消费 $${s} 按时付清，旧余额 $${b} 固定计单利。A 年利率 18%，免年费，返现 1%。B 年利率 12%，年费 $${f}，返现 2%。返现按新消费算，哪种成本低？`,`For one sample year, $${s} of new purchases are paid on time. An old balance of $${b} stays fixed and incurs simple interest. A charges 18%, no fee, 1% cash back. B charges 12%, a $${f} fee, 2% cash back. Rewards apply to new purchases. Which costs less?`],
    s+b*18/100-s/100,s+b*12/100+f-2*s/100,pair(table([['','%','$','+ %'],['A',18,0,1],['B',12,f,2]])),
    ['利息和返现用不同的基数。','Interest and rewards use different amounts.'],
    [`旧余额 ${b} 乘各自利率。<br>加年费和新消费。<br>减去按 ${s} 计算的返现。`,`Apply each rate to ${b}.<br>Add fees and new purchases.<br>Subtract rewards on ${s}.`])}
 ]
})
})()
