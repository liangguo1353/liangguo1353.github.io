;(()=>{
'use strict'
const {svg,text:t,line:l,arrow:a,circle:c,rect:r,path:p,poly}=S
const ink='#18334B',sea='#00776D',mint='#A8E7D8',sun='#F5A348',orange='#AC4218',peach='#FFE3BC',plum='#7043AC',lilac='#DCCDF9',lake='#20719D',blue='#BCE2F4',red='#B6384D',rose='#FABEC2',white='#FFFFFF',fog='#D3E0E9'
const seq=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
const loc=en=>(zh,eng)=>en?eng:zh
const f=(z,e,zh,en)=>[[z,e],[zh,en]]
const q=(z,e,opts,zh,en,why,because)=>[[z,e],opts.map(o=>o.split('|')),[zh,en],[why,because]]
const put=(n,code,zh,en,hook,key,frames,art,cards,quiz)=>lesson('k',n,code,[zh,en],{hook,key,frames,art,cards,quiz})
const caption=(s,col=ink)=>t(260,279,s,col,17)
const shift=(x,y,body,scale=1,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${body}</g>`
function stick(){
 const outline='M-5 0 Q-47 -38 -32 -89 Q0 -108 32 -89 Q47 -38 5 0 Z'
 return l(0,0,0,92,ink,12)+l(0,0,0,92,sun,7)+p(outline,ink,5,peach)+seq(5,j=>l(-24+j*12,-89,-4+j*2,-9,orange,1.6))+[28,31,30,25,18,9].map((w,j)=>l(-w,-83+j*14,w,-83+j*14,orange,1.7)).join('')
}
function field(){
 return r(76,94,368,133,'#7AC9AB',13,sea,3)+r(90,106,340,109,'none',1,white,2)+l(260,106,260,215,white,2)+c(260,160,31,'none',white,2)+[130,390].map((x,i)=>c(x,160,21,'none',white,2)+l(x,145,x,175,orange,5)+[[42,-24],[76,14],[28,30],[95,-39]].map(([dx,dy])=>c(x+(i?-dx:dx),160+dy,6,i?plum:orange,white,2)).join('')).join('')
}
put(1,'A1','袋棍球与加拿大','Lacrosse in Canada',
 ['校史展把 1867 年写成袋棍球的诞生年。看完三幅图，你会怎样改这张展签？','A school exhibit calls 1867 the birth of lacrosse. How would you rewrite the label after seeing these three panels?'],
 ['区分文化起源、规则编订与国家认可，才能读懂体育史。','Separate cultural origins, codified rules and official recognition when interpreting sport history.'],
 [
 f('起源','Origins','欧洲移民到来前，北美多个第一民族（First Nations）已有各自的持杆球类传统。对一些群体来说，比赛还承载仪式和疗愈意义，这些传统延续至今。','Long before European settlement, many First Nations had distinct stickball traditions. For some communities the game carries ceremonial and healing significance, and these traditions continue today.'),
 f('规则','Rules','19 世纪，移民社团编订比赛规则（codification）。乔治·比尔斯推动的加拿大袋棍球协会于 1867 年成立，方便不同球队竞赛，传统玩法也继续流传。','In the 1800s, settler clubs codified competition rules. George Beers helped establish the Canadian Lacrosse Association in 1867. Standard rules supported interclub competition while traditional games continued.'),
 f('认可','Recognition','1994 年，加拿大正式确认袋棍球是夏季国球（national summer sport），冰球是冬季国球。展签应把这年标为官方认可，把 1867 年标为协会成立。','Canada recognized lacrosse as its national summer sport and hockey as its national winter sport in 1994. Label that date as recognition and 1867 as the association’s founding.')
 ],
 (i,en)=>{
  const T=loc(en)
  const lane=i===0?
   c(260,139,101,'#E3F6F1')+shift(226,140,stick(),1.04,-32)+shift(294,140,stick(),1.04,32)+c(260,99,16,white,sea,3)+caption(T('不同民族的传统持续至今','Living traditions across Nations'),sea):
   i===1?t(260,73,T('协会成立','Association founded'),ink,21)+field()+caption(T('球队开始采用共同的竞赛规则','Clubs share competition rules'),sea):
   r(43,70,202,161,'#FFF1D8',19)+r(275,70,202,161,'#E2F3FD',19)+shift(143,135,stick(),.62,36)+p('M400 84 L360 174 L313 174',ink,11)+p('M400 84 L360 174 L313 174',white,5)+r(405,170,35,12,ink,5)+t(144,219,T('夏季 · 袋棍球','Summer · Lacrosse'),orange,17)+t(376,219,T('冬季 · 冰球','Winter · Hockey'),lake,17)+caption(T('加拿大的两项国球','Canada’s two national sports'))
  return svg(t(260,34,[T('第一民族的球类传统','First Nations stickball traditions'),'1867','1994'][i],i===0?sea:orange,21)+lane)
 },
 [
 ['第一民族','First Nations','加拿大特定原住民族的统称，各族传统并不相同。','Distinct Indigenous peoples in Canada, with diverse traditions.'],
 ['规则编订','Codification','将竞赛规则整理成通行的条文。','Formalizing shared rules for competition.'],
 ['官方认可','Official recognition','正式确认某种地位，时间可远晚于运动起源。','Formal status can come long after a sport began.']
 ],
 [
 q('加拿大正式认可的夏季国球是哪项？','Which sport is Canada’s official national summer sport?',['袋棍球|Lacrosse','冰球|Ice hockey','棒球|Baseball','足球|Soccer'],'区分夏季与冬季的官方称号。','Distinguish the summer and winter designations.','袋棍球对应夏季，冰球对应冬季。','Lacrosse is the summer sport. Hockey is the winter sport.'),
 q('1867 年的协会记录最直接说明什么？','What does the association’s 1867 record most directly document?',['有组织的竞赛制度发展|Growth of organized competition','最初发明球杆|The invention of the first stick','国球地位正式确立|Official national status','各族传统在同一天统一|All traditions merged on one day'],'这份记录来自一个体育组织。','Think about what a sports organization records.','协会可以协调规则和比赛，它的成立日期不能证明运动何时起源。','An association coordinates competition. Its founding date cannot date the origin of the game.'),
 q('展览想呈现今天仍在延续的文化意义，最适合增加什么资料？','What addition would best show the game’s continuing cultural significance?',['经同意录制的当地第一民族球员讲述|A consenting local First Nations player’s account','全国联赛球票价格|National league ticket prices','各队球门的标准尺寸|Standard goal dimensions','1994 年国球称号记录|The 1994 national designation'],'寻找能解释个人与社区体验的材料。','Look for evidence about lived experience.','亲历者能说明当代社区的意义，不能用一份讲述概括所有民族。','A player can describe a community’s experience. One account cannot represent all Nations.')
 ])


put(2,'A1','谁上了体育头条？','Who makes the sports news?',
 ['学校男女篮球队各打了 10 场，校报却登了 8 篇男队报道、2 篇女队报道。你会查什么？','Each school basketball team played 10 games. The paper ran eight stories on the boys’ team and two on the girls’. What would you check?'],
 ['用可比的分母衡量曝光差距，再查证背后的原因。','Compare exposure using a common denominator, then investigate what could explain a gap.'],
 [
 f('测量','Measure','用这组模拟数据，先算媒体曝光（media exposure）。男队平均每场有 0.8 篇报道，女队为 0.2 篇。前者是后者的 4 倍，但数据尚未说明原因。','In this fictional example, coverage averages 0.8 stories per boys’ game and 0.2 per girls’ game. The ratio is four to one, but the figures do not explain why.'),
 f('经济','Economics','体育赞助（sponsorship）连接球队、观众与企业。曝光可能带来赞助，赞助又可支持赛事制作。转播、营销和场馆运营都是相关的职业方向。','Media exposure may attract sponsors. Funding can then support production of future events. Broadcasting, sport marketing and venue management are career paths within this wider economy.'),
 f('判断','Evaluate','公平（equity）要看机会是否可及。假设女队多在截稿后开赛，可试行滚动截稿，再比较每场报道量和头版比例，检验安排是否影响曝光。','Equity asks who can access opportunities. If girls’ games often start after deadline, try rolling deadlines. Compare stories per game and front-page shares before and after the change.')
 ],
 (i,en)=>{
  const T=loc(en)
  if(i===1){
   const lens=r(58,106,72,49,lake,9)+poly([[130,119],[153,106],[153,155],[130,142]],lake)+c(78,88,15,blue,lake,3)+c(114,88,15,blue,lake,3)
   return svg(lens+c(258,123,45,mint,sea,3)+t(258,135,'$',sea,37)+r(368,85,90,73,white,6,orange,3)+l(387,146,387,163,orange,6)+l(440,146,440,163,orange,6)+r(378,96,70,38,peach,4)+t(413,123,'▶',orange,22)+a(164,124,201,124,sea)+a(314,124,353,124,orange)+
    t(102,198,T('媒体曝光','Exposure'))+t(258,198,T('赞助','Sponsorship'))+t(414,198,T('赛事制作','Production'))+p('M414 211 Q260 283 103 211',plum,3,'none','6 5')+a(130,223,103,211,plum)+caption(T('可能形成的反馈循环','A possible feedback loop'),plum))
  }
  const blocks=[T('男队','Boys'),T('女队','Girls')].map((name,j)=>{
   const n=[8,2][j],tone=j?sea:plum,y=88+87*j
   return t(74,y+28,name,ink,17)+r(130,y,285,43,'#E5EEF5',4)+r(130,y,285*n/10,43,tone,4)+t(454,y+28,i===0?String(n):(n/10).toFixed(1),tone,21)
  }).join('')
  return svg(t(260,43,i===0?T('报道总数','Total stories'):T('平均每场报道篇数','Stories per game'),ink,21)+blocks+caption(i===0?T('模拟数据 · 两队各打 10 场','Model data · 10 games per team'):T('模拟数据 · 按每场计算仍相差 4 倍','Model data · A fourfold gap per game'),orange))
 },
 [
 ['媒体曝光','Media exposure','媒体给予某项活动的可见度。','Visibility that media give an activity.'],
 ['体育赞助','Sport sponsorship','企业提供资金或资源，换取品牌关联等回报。','Resources offered in exchange for benefits such as brand association.'],
 ['公平','Equity','考虑不同群体面临的障碍，改善实际机会。','Addressing different barriers to improve access to opportunities.']
 ],
 [
 q('哪项是衡量校报报道强度的合适指标？','Which measure best compares newspaper coverage intensity?',['每场报道篇数|Stories per game','全队人数|Roster size','全校学生总数|School enrolment','平均每场得分|Points per game'],'把媒体内容与比赛机会联系起来。','Connect media output to game opportunities.','报道除以场次才衡量每场曝光。得分衡量运动表现。','Stories divided by games measure coverage. Points measure performance.'),
 q('模拟联赛中甲队 12 场有 6 篇，乙队 8 场有 4 篇。哪项成立？','Team A gets six stories in 12 games and B gets four in eight. What follows?',['每场平均报道相同|Equal stories per game','甲队每场多一半|A has 50% more per game','乙队每场多一倍|B has twice as many per game','两队头版次数相同|Equal front-page counts'],'独立计算两个比值。','Compute both rates.','6 ÷ 12 和 4 ÷ 8 都是 0.5。总篇数不同，头版位置未知。','Both rates equal 0.5. The totals differ, and placement was never reported.'),
 q('校报发现大量比赛在截稿后结束。哪项检验最切题？','Many games finish after deadline. Which test most directly investigates its role?',['调整截稿时间再比较每场曝光|Change deadlines and compare coverage per game','只调查谁最喜欢篮球|Ask who likes basketball most','直接断定记者有偏见|Conclude reporters are biased','比较去年球队装备费用|Compare last year’s uniform costs'],'选择能改变所怀疑因素的方案。','Look for a test that changes the suspected factor.','调整时间并跟踪曝光能检验假设，单凭原差距无法判断动机。','Changing timing tests the hypothesis. A gap alone cannot establish motives.')
 ])
const person=(x,y,col)=>c(x,y-11,6,col)+p(`M${x-9} ${y+11}v-5a9 9 0 0 1 18 0v5z`,col,1,col)
put(3,'A2','从报名到真正参与','From sign-up to participation',
 ['奥克维尔一所学校提供免费放学后运动，住得远的学生却很少来。问题可能在哪？','An Oakville school offers free after-school sport. Students who live farther away seldom attend. What might explain that?'],
 ['参与机会取决于个人、同伴和环境之间的配合。','Participation depends on the fit between individual, social and environmental conditions.'],
 [
 f('障碍','Barriers','参与障碍（barriers）有不同层次。担心跟不上是个人因素，没有同伴是社会因素。末班车比活动早走是环境因素，即使免报名费也可能来不了。','Barriers work at different levels. Low confidence is personal, lacking a partner is social, and an early bus is environmental. Free registration may leave all three barriers in place.'),
 f('调整','Change','在模拟校历中，运动 16 时结束，末班车 15 时 40 分离开。把班车延后到 16 时 15 分是促进因素（facilitator），但要再确认步行到车站的时间。','In this fictional schedule, sport ends at 4 pm but the bus leaves at 3:40. Moving it to 4:15 could help. Check the time needed to reach the stop too.'),
 f('追踪','Follow up','用持续参与率（retention rate）评估。假设最初 20 人报名，四周后其中 15 人仍参加，留存率就是 75%。新加入的人要另计。','Track retention rather than sign-ups alone. If 15 of the original 20 are still active four weeks later, retention is 75%. Count new participants separately.')
 ],
 (i,en)=>{
  const T=loc(en)
  if(i===2)return svg(t(260,44,T('模拟班级 · 原报名者','Model group · Original members'),ink,19)+seq(20,j=>person(94+(j%5)*47,88+40*Math.floor(j/5),j<15?sea:'#9DAFBC'))+
    t(407,128,'15 / 20',ink,22)+t(407,177,'75%',sea,36)+caption(T('绿色代表四周后仍在参加','Green = still active after four weeks'),sea))
  const x=i?396:200,col=i?sea:orange
  return svg(t(260,37,T('模拟课后时间线','Sample afternoon schedule'),ink,20)+
   r(88,96,224,34,lilac,5,plum,2)+t(200,119,T('运动','Sport'),plum)+l(88,146,452,146,ink,3)+[0,20,40,60].map((n,j)=>l(88+n*5.6,140,88+n*5.6,153)+t(88+n*5.6,175,['15:20','15:40','16:00','16:20'][j])).join('')+
   l(x,91,x,150,col,3,'4 4')+r(x-36,53,72,30,col,6)+seq(3,j=>r(x-30+j*20,58,15,12,white,2))+c(x-23,83,7,ink)+c(x+23,83,7,ink)+
   l(312,133,312,221,plum,2,'4 4')+l(x,181,x,221,col,2,'4 4')+a(312,215,x,215,col)+t((312+x)/2,204,i?'+15 min':'−20 min',col)+caption(i?T('末班车 16:15 · 留出 15 分钟','Bus at 16:15 · 15 minutes to spare'):T('末班车 15:40 · 早于活动结束','Bus at 15:40 · Before sport ends'),col))
 },
 [
 ['参与障碍','Barrier','妨碍开始或继续参与的因素。','A factor that makes starting or continuing harder.'],
 ['促进因素','Facilitator','使参与更容易的条件或支持。','A condition or support that makes participation easier.'],
 ['留存率','Retention rate','原始群体中仍在参与的人数占比。','Share of the original group still participating.']
 ],
 [
 q('哪项最直接属于环境障碍？','Which is most directly an environmental barrier?',['车站在训练结束前停止服务|Bus service ends before practice does','担心没学过这项运动|Feeling inexperienced','朋友不愿意参加|Friends decline to join','偏好其他活动|Preferring another activity'],'把外部安排和个人想法分开。','Separate external schedules from individual thoughts.','班车是交通条件，同伴的选择则属于社会因素。','Bus availability is a transport condition. Peer decisions are social factors.'),
 q('一群初学者担心被嘲笑。什么调整最贴合？','Beginners fear being mocked. Which change addresses that concern?',['引入同伴伙伴并约定尊重规则|Offer buddies and set respect norms','只延长班车时间|Only extend bus service','提高入队技能门槛|Raise entry standards','公开每周垫底名单|Post weekly lowest scores'],'考虑让学生不自在的互动方式。','Think about the interactions that worry students.','伙伴和群体规则能改变社交环境，交通补贴解决的是别的问题。','Peer support and norms address the social climate. Transport changes target another barrier.'),
 q('原来 24 人，四周后原班留下 18 人，另有 3 名新人。留存率多少？','Of 24 starters, 18 remain and three newcomers join. What is retention?',['75%|75%','87.5%|87.5%','12.5%|12.5%','25%|25%'],'先圈出最初报名的那群人。','Follow the original cohort.','18 ÷ 24 = 75%。加上新人算出的 87.5% 不能代表留存。','18 divided by 24 is 75%. Adding newcomers would mix two cohorts.')
 ])


put(4,'A2','运动带来了哪些变化？','What changed with participation?',
 ['步行社成员说爬楼更轻松了，也认识了朋友。这些变化都能归功于社团吗？','Walking club members report easier stair climbs and new friendships. Can we attribute all the changes to the club?'],
 ['个人表现和社会体验需要不同指标，相关性本身不能证明因果。','Measure individual and social outcomes separately. Association alone cannot establish causation.'],
 [
 f('选指标','Measures','观察耐力（endurance）可以比较相同条件下的定时步行距离。想了解社会归属感，应另用匿名问卷。跑得更远和融入团队是两种结果。','Distance walked in a fixed time under comparable conditions can indicate endurance. A separate anonymous survey could measure belonging. Physical performance and social connection are distinct outcomes.'),
 f('读数据','Compare','模拟调查中，社员归属感（belonging）均分由 5 升到 8，非社员由 5 升到 6，满分 10 分。比较变化量，社员比非社员多升了 2 分。','On a fictional ten-point belonging scale, members move from 5 to 8 and non-members from 5 to 6. The difference between the changes is two points.'),
 f('查原因','Interpret','学生自行报名可能造成自选偏差（self-selection bias）。原本喜欢交友的人可能更愿加入，也更容易交到朋友。两组起点均分相同，仍可能存在这种差异。','Students choose whether to join. More outgoing students may both join and make friends more easily. Matching the starting averages cannot rule out this self-selection effect.')
 ],
 (i,en)=>{
  const T=loc(en)
  if(i===0)return svg(r(31,40,214,197,'#E4F6F0',18)+r(275,40,214,197,'#E9EDFF',18)+
   p('M74 111a26 26 0 0 1 26 -26h76a26 26 0 0 1 26 26v28a26 26 0 0 1 -26 26h-76a26 26 0 0 1 -26 -26Z',sea,13)+a(106,85,145,85,white,4)+t(138,133,'m',sea,23)+
   c(382,124,51,'none',plum,2)+[0,1,2,3].map(j=>shift(382+51*Math.cos(j*Math.PI/2),124+51*Math.sin(j*Math.PI/2),c(0,0,20,white)+person(0,0,plum))).join('')+
   t(138,216,T('步行距离','Walk distance'),sea)+t(382,216,T('归属感问卷','Belonging survey'),plum)+caption(T('两种结果，两种测量方法','Two outcomes, two measures')))
  if(i===1)return svg(t(260,32,T('归属感均分 · 模拟数据','Mean belonging · Model data'),ink,19)+[0,5,10].map(n=>l(78,222-n*16,468,222-n*16,fog)+t(56,228-n*16,n)).join('')+
   [5,8,5,6].map((h,j)=>r(111+j*68+(j>1?54:0),222-h*16,53,h*16,j%2?sea:plum,2)+t(137+j*68+(j>1?54:0),211-h*16,h)).join('')+t(172,246,T('社员','Members'))+t(362,246,T('非社员','Non-members'))+t(208,280,T('之前','Before'),plum)+t(317,280,T('之后','After'),sea))
  return svg(r(143,27,234,56,lilac,14)+t(260,61,T('原本爱交友','Social inclination'),plum)+a(213,90,134,154,plum)+a(307,90,386,154,plum)+r(23,166,182,57,blue,13)+r(315,166,182,57,mint,13)+t(114,200,T('报名步行社','Joining the club'),ink,16)+t(406,200,T('结交朋友','Making friends'),ink,16)+l(212,194,308,194,orange,3,'6 6')+t(260,181,'?',orange,22)+caption(T('第三个因素可能同时影响两者','One factor could affect both'),plum))
 },
 [
 ['指标','Indicator','用来追踪某个结果的可测量信息。','A measurable sign used to track an outcome.'],
 ['相关','Association','两个变量共同变化的模式。','A pattern in which two variables vary together.'],
 ['自选偏差','Self-selection bias','自己选择是否加入，使组间比较受到影响。','Choosing to join can make groups systematically different.']
 ],
 [
 q('什么数据最贴近社交归属感？','Which measure most directly captures belonging?',['匿名群体认同评分|Anonymous group inclusion rating','步行路线长度|Walking route length','累计训练时长|Total practice time','社团成员人数|Number of members'],'关注成员如何感受自己的位置。','Think about how a member feels in a group.','自评直接询问体验，成员数量只显示规模。','A rating asks about experience. Headcount measures size.'),
 q('甲组由 4 升至 8，乙组由 6 升至 7。甲组比乙组多提高几分？','A rises from 4 to 8. B rises from 6 to 7. How much larger is A’s gain?',['3 分|3 points','1 分|1 point','4 分|4 points','2 分|2 points'],'先分别计算每组变化量。','Find each group’s gain first.','4 − 1 = 3 分。只比较期末分数会得到 1 分。','Four minus one equals three. Comparing only the final scores gives one.'),
 q('课后自愿参加球类运动的学生报告更多友谊。结论应如何表述？','Voluntary sport participants report more friendships. Which conclusion is justified?',['存在关联，仍需考虑自选偏差|An association exists and self-selection is possible','运动必然使每个人交到朋友|Sport guarantees friendships','交友必然导致参赛|Friendships must cause participation','自愿报名等于随机分组|Voluntary sign-up is random assignment'],'试着用两种不同的因果方向解释。','Try explaining the result in two different directions.','主动报名者可能本来就更外向。自愿样本无法单独排除这种解释。','Volunteers may already be more outgoing. This comparison cannot rule that out.')
 ])
const limb=(x,y,u,v,col=ink,w=12)=>l(x,y,u,v,col,w)+c(x,y,w/2,col)+c(u,v,w/2,col)
function frontBody(){
 return c(0,-84,17,peach,ink,2)+l(0,-68,0,-55,ink,11)+p('M-32 -52 Q0 -64 32 -52 L22 11 L-22 11Z',ink,3,blue)+
 [-1,1].map(z=>limb(z*30,-47,z*39,-9,ink,11)+limb(z*39,-9,z*43,24,ink,9)+limb(z*14,11,z*17,56,ink,16)+limb(z*17,56,z*18,97,ink,13)+limb(z*18,99,z*25,99,ink,9)).join('')
}
put(5,'B1','看懂运动平面与轴','Planes and axes of motion',
 ['深蹲、开合跳和转体都在动。用哪个平面描述主要动作，又该把转轴画在哪里？','Squats, jumping jacks and torso turns all involve movement. Which plane best describes each main action, and where is its axis?'],
 ['动作发生在平面内，理想化的旋转轴与这个平面垂直。','A movement lies in a plane and turns about an axis perpendicular to that plane.'],
 [
 f('矢状面','Sagittal','以解剖姿势为参照，矢状面（sagittal plane）分左右。深蹲时膝屈伸主要发生在这个面内，旋转轴水平穿过膝关节，方向是左右。','From anatomical position, a sagittal plane divides left and right. Knee flexion and extension in a squat occur mainly in this plane about a side-to-side axis.'),
 f('额状面','Frontal','额状面（frontal plane）分前后。开合跳时手臂从身侧向外上方抬起叫外展，回落叫内收。这组动作主要绕前后轴完成。','A frontal plane separates front and back. In a jumping jack, the arms abduct away from the sides and adduct on return, mainly about a front-to-back axis.'),
 f('横断面','Transverse','横断面（transverse plane）分上下，转体主要绕纵轴完成。冰球射门时，躯干旋转可用这个面分析，膝屈伸则主要看矢状面。','A transverse plane separates upper and lower parts. In a hockey shot, torso rotation occurs mostly around a vertical axis, while knee flexion is mainly sagittal.')
 ],
 (i,en)=>{
  const T=loc(en)
  const planes=[
   [[113,68],[250,27],[250,232],[113,267]],
   [[89,44],[263,44],[263,253],[89,253]],
   [[56,175],[121,119],[296,119],[231,175]]
  ],col=[sea,plum,orange][i]
  const axes=[[60,126,291,177],[88,227,264,72],[174,270,174,21]][i]
  const move=[
   limb(357,105,435,144,sea)+limb(435,144,407,195,sea)+limb(407,195,445,195,sea,9)+p('M411 131 Q390 150 420 168',orange,3)+c(435,144,7,sun),
   c(400,106,13,peach,ink,2)+limb(400,128,400,183,ink,17)+l(389,132,387,186,fog,9)+l(411,132,413,186,fog,9)+limb(389,132,347,96,plum,10)+limb(411,132,453,96,plum,10)+limb(395,179,361,210,ink,9)+limb(405,179,439,210,ink,9),
   r(342,133,113,29,blue,14)+c(398,147,23,peach,ink,2)+p('M343 128 A58 58 0 1 1 393 205',orange,4)+a(394,205,377,201,orange,4)
  ][i]
  return svg(poly(planes[i],[mint,lilac,peach][i],col)+shift(174,148,frontBody(),.88)+a(...axes,col,4)+c(174,150,5,white,col,3)+t(398,53,[T('膝屈曲','Knee flexion'),T('肩外展','Abduction'),T('转体 · 俯视','Turn · top view')][i],col,17)+move+t(398,250,[T('左右轴','Side-to-side axis'),T('前后轴','Front-to-back axis'),T('纵轴','Vertical axis')][i],col,16))
 },
 [
 ['解剖姿势','Anatomical position','直立面向前方、掌心向前的标准参照姿势。','Reference stance facing forward with palms forward.'],
 ['外展','Abduction','肢体离开身体中线的动作。','Moving a limb away from the midline.'],
 ['内收','Adduction','肢体向身体中线靠近的动作。','Moving a limb toward the midline.']
 ],
 [
 q('哪个面将身体分成左右两侧？','Which plane divides the body into left and right portions?',['矢状面|Sagittal','横断面|Transverse','额状面|Frontal','斜面|Oblique'],'想象从侧面观察一次深蹲。','Imagine viewing a squat from the side.','矢状面分左右，额状面分前后。','The sagittal plane separates left from right. The frontal plane separates front from back.'),
 q('开合跳中双臂从身体两侧向外抬起属于什么动作？','What shoulder action raises the arms sideways during a jumping jack?',['外展|Abduction','内收|Adduction','屈肘|Elbow flexion','伸膝|Knee extension'],'看上臂与中线的距离如何变化。','Track the upper arm’s distance from the midline.','手臂离开中线属于外展，回落才是内收。','Raising the arms away from the midline is abduction. Returning is adduction.'),
 q('冰球射门时分析躯干的左右旋转，最佳组合是？','Which combination best models torso rotation in a hockey shot?',['横断面与纵轴|Transverse plane and vertical axis','额状面与纵轴|Frontal plane and vertical axis','矢状面与左右轴|Sagittal plane and side-to-side axis','横断面与左右轴|Transverse plane and side-to-side axis'],'从头顶俯看，找与转动平面垂直的轴。','Look down from above and find the perpendicular axis.','转体主要围绕上下方向，矢状面与左右轴更适合描述屈膝。','The torso turns about a vertical axis. A sagittal model better describes knee flexion.')
 ])


const bone=(d)=>p(d,'#996936',3,'#FFF4D5')
put(6,'B1','骨骼与关节','Bones and joints',
 ['同样是抬手接球，肩膀能向很多方向转动，肘部却主要弯曲和伸直。为什么？','Why can the shoulder move in so many directions while the hinge at the elbow mainly bends and straightens?'],
 ['关节形状限制动作方向，肌腱传递肌力，韧带协助稳定关节。','Joint shape constrains movement. Tendons transmit muscle force and ligaments support stability.'],
 [
 f('连接','Connections','骨在关节（joint）处相接。滑膜关节的关节软骨覆盖骨端，减少摩擦。韧带连接骨与骨，肌腱则把肌肉产生的拉力传给骨。','Bones meet at joints. Articular cartilage covers bone ends in synovial joints, reducing friction. Ligaments connect bones, while tendons transmit muscle force to bones.'),
 f('铰链','Hinge','肱骨在上臂，尺骨与桡骨在前臂。肱骨和尺骨形成的铰链关节（hinge joint）主要允许屈伸。翻转掌心还需要桡尺关节参与。','The upper arm contains the humerus. The forearm contains the ulna and radius. The humeroulnar hinge mainly bends and straightens. Turning the palm also involves the radioulnar joints.'),
 f('球窝','Ball and socket','肩关节是球窝关节（ball-and-socket joint），能绕多个轴转动。接高球时肩部调整上臂方向，肘伸展增加触及距离。','The ball-and-socket shoulder allows motion about several axes. To catch a high pass, the shoulder repositions the upper arm and elbow extension increases reach.')
 ],
 (i,en)=>{
  const T=loc(en)
  if(i===0)return svg(bone('M185 32V82Q152 136 183 132H232Q267 135 230 82V32Z')+bone('M185 250V207Q150 157 183 157H232Q268 156 230 207V250Z')+
    r(175,132,67,9,sea,3)+r(175,148,67,9,sea,3)+l(164,111,164,179,plum,12)+p('M285 27Q245 68 281 103Q320 62 285 27Z',red,3,rose)+p('M281 103 Q282 174 236 206',orange,7)+
    l(91,112,158,137,plum)+t(87,99,T('韧带','Ligament'),plum)+l(237,140,346,127,sea)+t(405,131,T('软骨','Cartilage'),sea)+l(275,161,346,187,orange)+t(405,194,T('肌腱','Tendon'),orange)+caption(T('滑膜关节示意','Synovial joint model')))
  if(i===1)return svg(bone('M142 33V157Q120 207 168 204Q207 201 176 156V33Z')+
    bone('M129 183Q132 233 195 217L393 207L393 184L198 193Q147 229 129 183Z')+
    bone('M207 155L395 146V168L207 175Z')+
    t(77,97,T('肱骨','Humerus'))+l(118,95,142,95)+t(435,161,T('桡骨','Radius'))+t(435,205,T('尺骨','Ulna'))+
    p('M315 135 A159 159 0 0 0 228 39',sea,4)+a(250,51,228,39,sea)+t(362,75,T('屈肘','Flexion'),sea)+caption(T('观察肘关节的弯曲','Bending at the elbow')))
  return svg(bone('M54 45L167 75Q110 137 164 189L125 221L54 183Z')+p('M164 77Q114 132 161 185',sea,10)+
    bone('M244 108Q206 53 163 105Q141 163 204 175L322 252L344 215L249 138Z')+
    c(201,131,7,orange)+a(201,131,365,131,orange)+a(201,131,201,36,plum)+a(201,131,297,61,lake)+t(388,52,T('多轴运动','Multiple axes'),sea)+t(403,187,T('肱骨头','Humeral head'))+l(343,183,228,154)+caption(T('肩关节示意','Shoulder joint model')))
 },
 [
 ['肌腱','Tendon','将肌肉的拉力传给骨。','Transmits muscle force to bone.'],
 ['韧带','Ligament','连接骨与骨并限制过度运动。','Connects bones and limits excessive motion.'],
 ['关节软骨','Articular cartilage','覆盖滑膜关节内的骨端，提供平滑表面。','Smooth covering on bone ends in a synovial joint.']
 ],
 [
 q('哪种组织把肌肉拉力传给骨？','Which structure transmits muscle pull to bone?',['肌腱|Tendon','韧带|Ligament','软骨|Cartilage','滑液|Synovial fluid'],'看示意图中与肌肉相连的结构。','Follow the structure leaving the muscle.','肌腱传递肌力。韧带通常连接两块骨。','Tendons transmit muscle force. Ligaments typically link bones.'),
 q('哪两块骨形成肘部主要的铰链？','Which bones make the main elbow hinge?',['肱骨和尺骨|Humerus and ulna','桡骨和尺骨|Radius and ulna','肱骨和肩胛骨|Humerus and scapula','股骨和胫骨|Femur and tibia'],'一块在上臂，另一块在前臂。','Find one upper-arm bone and one forearm bone.','肱尺关节主导肘屈伸。桡尺关节参与前臂旋转。','The humeroulnar joint permits elbow flexion and extension. Radioulnar joints support forearm rotation.'),
 q('模型要模拟上臂向前、向外抬起及旋转，应选什么？','A model must let the upper arm rise forward, lift sideways and rotate. Which design fits?',['球窝关节|Ball-and-socket joint','单轴铰链|Single-axis hinge','固定骨缝|Immobile suture','单轴枢轴|Single-axis pivot'],'数数动作需要多少个轴。','Count the axes required.','肩部球窝结构允许多轴运动，单轴关节不够。','A shoulder socket supports multiple axes. A single-axis joint cannot model all three actions.')
 ])
function arm(i){
 const x=[304,343,328][i],y=[82,175,238][i]
 return limb(191,40,191,176,'#F4C78A',41)+limb(191,176,x,y,'#F4C78A',31)+c(191,176,13,white,ink,3)+
  p('M191 46 L191 164',ink,7)+l(202,176,x,y,ink,6)+
  p(`M203 48 Q${i===0?272:254} 86 211 ${[142,156,174][i]} Q180 88 203 48Z`,red,3,rose)+l(211,[142,156,174][i],191+.25*(x-191),176+.25*(y-176),red,4)+
  shift(x,y,l(-27,0,27,0,ink,8)+r(-31,-20,13,40,ink,3)+r(18,-20,13,40,ink,3)+c(0,0,9,peach,ink,2))+
  (i===0?a(370,156,335,68,sea,5):i===1?l(298,204,393,204,sea,4,'6 6'):a(382,153,371,232,orange,5))
}
put(7,'B1','肌肉如何发力','Muscle actions',
 ['慢慢放下背包时，肘部逐渐伸直。肘屈肌在休息，还是在控制下降？','When you slowly lower a backpack, your elbow straightens. Are the elbow flexors resting or controlling the descent?'],
 ['判断肌肉收缩类型时，先确认它在发力，再看它的长度怎样改变。','Identify the active muscle, then check whether it shortens, holds length or lengthens under tension.'],
 [
 f('向心','Concentric','运动神经元及其支配的肌纤维构成运动单位（motor unit）。举起负重时，肱二头肌等肘屈肌受激活并缩短，产生向心收缩。','A motor unit includes a motor neuron and the muscle fibres it controls. Elbow flexors such as the biceps shorten under tension in a concentric action while lifting.'),
 f('等长','Isometric','前臂水平停住时，重力仍试图使肘伸直。肌肉保持张力，整体长度近似不变，叫等长收缩（isometric contraction）。看不见运动也可能有力。','Gravity still tends to straighten the elbow during a horizontal hold. The flexors maintain tension at nearly constant length. This is an isometric action, even without visible movement.'),
 f('离心','Eccentric','缓慢放下时，屈肌在张力下变长，这是离心收缩（eccentric contraction）。若换成主动对抗阻力伸肘，则肱三头肌可成为缩短的主动肌。','During controlled lowering, the elbow flexors lengthen under tension in an eccentric action. When actively pushing against resistance to straighten the elbow, the triceps can instead shorten as the prime mover.')
 ],
 (i,en)=>{
  const T=loc(en)
  return svg(arm(i)+t(88,97,T('肘屈肌','Flexors'),red)+l(133,92,216,92,red,2)+t(392,39,[T('举起','Lifting'),T('保持','Holding'),T('慢放','Lowering')][i],ink,20)+caption([T('发力并缩短','Active and shortening'),T('发力，长度近似不变','Active at nearly constant length'),T('发力并变长','Active and lengthening')][i],red))
 },
 [
 ['向心收缩','Concentric action','发力时肌肉缩短。','An active muscle shortens.'],
 ['等长收缩','Isometric action','产生张力，长度近似不变。','Tension develops at nearly constant length.'],
 ['离心收缩','Eccentric action','肌肉在张力下变长。','An active muscle lengthens under tension.']
 ],
 [
 q('哪个组合构成一个运动单位？','What makes up a motor unit?',['一个运动神经元和它支配的肌纤维|A motor neuron and its muscle fibres','一条肌腱和一条韧带|A tendon and a ligament','一对拮抗肌|A pair of antagonist muscles','一个关节和一块骨|A joint and one bone'],'想想一条神经指令到达哪里。','Follow one motor signal to its targets.','一个运动神经元控制一组肌纤维，拮抗肌描述的是肌肉之间的作用关系。','A motor neuron controls a set of fibres. Antagonists describe opposing muscle roles.'),
 q('保持前臂水平托住一本书，肘屈肌主要怎样发力？','How do the elbow flexors act while holding a book still with the forearm horizontal?',['等长|Isometrically','离心|Eccentrically','向心|Concentrically','完全放松|Fully relaxed'],'重力还在，肘角没有改变。','Gravity persists but the elbow angle stays fixed.','等长收缩产生力来平衡重力矩。没有位移仍可有肌肉张力。','Isometric tension balances the gravitational torque. No movement does not imply relaxation.'),
 q('弯举负重后，缓慢放回起点。肘屈肌依次怎样变化？','During a loaded curl followed by a controlled return, how do the elbow flexors act?',['向心再离心|Concentric then eccentric','离心再向心|Eccentric then concentric','向心再彻底放松|Concentric then fully relaxed','全程等长|Isometric throughout'],'持续跟踪同一组肌肉的长度。','Track the length of the same muscles.','举起时缩短，慢放时仍发力并逐渐变长。','The flexors shorten to lift and lengthen under tension to control lowering.')
 ])


put(8,'B1','从肺泡到跑动的肌肉','Oxygen on the move',
 ['校队接力跑时，空气里的氧怎样到达腿部肌肉？心跳快一倍，每分钟泵血量也一定翻倍吗？','During a school relay, how does oxygen reach leg muscles? Does doubling heart rate always double the volume pumped per minute?'],
 ['气体交换依靠分压差，每分钟泵血量由心率和每搏量共同决定。','Gas exchange depends on partial pressure gradients. Heart rate and stroke volume together determine cardiac output.'],
 [
 f('交换','Exchange','通气让空气进出肺部。在肺泡（alveoli）与毛细血管之间，氧沿分压梯度扩散进入血液，二氧化碳则从血液进入肺泡，随后随呼气排出。','Ventilation moves air in and out. Oxygen diffuses down its partial pressure gradient from alveoli into capillary blood. Carbon dioxide diffuses the other way and leaves during exhalation.'),
 f('循环','Circulation','肺循环（pulmonary circulation）把右心的血送往肺，富氧血再回到左心。左心把血泵向全身，血红蛋白携带大部分氧。肌肉摄取氧后，血液回流右心。','The right heart pumps blood to the lungs. Oxygen-rich blood returns to the left heart, then travels to tissues. Haemoglobin carries most oxygen. Blood returns from tissues to the right heart.'),
 f('泵血量','Output','心输出量（cardiac output）等于心率乘每搏量。用模拟数据计算，每分钟 120 次、每次 90 毫升，则每分钟泵血 10,800 毫升，即 10.8 升。','Multiply heart rate by stroke volume. In a model with 120 beats per minute and 90 mL per beat, cardiac output is 10,800 mL per minute, or 10.8 L/min.')
 ],
 (i,en)=>{
  const T=loc(en)
  if(i===0)return svg(p('M233 24V55C74 85 125 172 260 163C395 172 446 85 287 55V24',lake,4,'#DEF5FF')+t(260,101,T('肺泡','Alveolus'),lake,21)+
   r(70,205,380,42,rose,21,red,2)+seq(7,j=>r(84+50*j,217,31,18,red,10))+
   a(192,128,192,213,sea,4)+t(161,194,'O₂',sea,19)+a(325,215,325,128,plum,4)+t(362,194,'CO₂',plum,19)+caption(T('肺部毛细血管','Pulmonary capillary'),red))
  if(i===1)return svg(r(163,25,194,49,blue,15)+t(260,56,T('肺','Lungs'))+r(163,222,194,49,peach,15)+t(260,253,T('全身组织','Body tissues'))+
   r(29,120,151,54,lake,15)+t(104,154,T('右心','Right heart'),white)+r(340,120,151,54,red,15)+t(415,154,T('左心','Left heart'),white)+
   a(105,111,155,54,lake,4)+a(365,54,414,111,red,4)+a(414,183,365,242,red,4)+a(155,242,105,183,lake,4)+t(260,138,T('蓝 · 氧较少','Blue · less O₂'),lake,16)+t(260,169,T('红 · 氧较多','Red · more O₂'),red,16))
  return svg(t(260,38,T('模拟数据 · 每分钟泵血量','Cardiac output · Model data'),ink,20)+
   [[60,90],[120,90],[120,60]].map(([hr,sv],j)=>t(91,102+60*j,`${hr} × ${sv}`)+r(151,79+60*j,hr*sv/40,34,j===1?sea:lake,6)+t(468,102+60*j,hr*sv/1000)).join('')+caption(T('心率 × 每搏量 ÷ 1,000 = 升/分','beats/min × mL/beat ÷ 1,000 = L/min'),sea))
 },
 [
 ['通气','Ventilation','空气进出肺部的过程。','Movement of air into and out of the lungs.'],
 ['每搏量','Stroke volume','一次心跳中一个心室射出的血量。','Volume ejected by one ventricle per beat.'],
 ['心输出量','Cardiac output','一个心室每分钟泵出的血量。','Volume pumped by one ventricle each minute.']
 ],
 [
 q('正常肺部气体交换时，氧往哪边扩散？','Which way does oxygen diffuse during normal pulmonary exchange?',['从肺泡到血液|From alveoli to blood','从血液到肺泡|From blood to alveoli','从肌肉到血液|From muscle to blood','从右心到左心直接扩散|Directly from right to left heart'],'在肺部，氧与二氧化碳的净流动方向相反。','The gases move in opposite net directions in the lungs.','氧从肺泡扩散入血，二氧化碳的方向相反。','Oxygen enters blood from alveoli. Carbon dioxide moves in the reverse direction.'),
 q('从右心出发，哪条路线正确？','Starting at the right heart, which sequence is correct?',['肺、左心、身体组织|Lungs, left heart, tissues','身体组织、肺、左心|Tissues, lungs, left heart','左心、肺、身体组织|Left heart, lungs, tissues','身体组织、左心、肺|Tissues, left heart, lungs'],'先走肺循环。','Trace pulmonary circulation first.','右心泵血到肺，左心接收富氧血并泵给身体。','The right heart sends blood to the lungs. The left receives it and pumps to the body.'),
 q('模拟心率由 60 升至 120 次/分，每搏量由 90 降至 60 mL。新心输出量是多少？','Model heart rate rises from 60 to 120 beats/min and stroke volume falls from 90 to 60 mL. Find the new output.',['7.2 L/min|7.2 L/min','10.8 L/min|10.8 L/min','5.4 L/min|5.4 L/min','3.6 L/min|3.6 L/min'],'只用变化后的两项数值。','Use both new values.','120 × 60 = 7,200 mL/min。10.8 用的是原来的每搏量。','120 × 60 gives 7,200 mL/min. Using the original stroke volume would give 10.8 L/min.')
 ])
put(9,'B1','三大供能系统','Three energy systems',
 ['起跑、400 米比赛和越野长跑都需要 ATP。肌肉补充 ATP 的方式有什么不同？','A sprint start, a 400 m race and a cross-country run all require ATP. How do muscles replenish it in each event?'],
 ['三套系统共同再合成 ATP，运动强度与持续时间改变各自的贡献。','All three systems resynthesize ATP. Intensity and duration change their relative contributions.'],
 [
 f('爆发','Burst','肌肉收缩直接消耗 ATP。磷酸肌酸（phosphocreatine）能快速把磷酸基团转给 ADP，补充 ATP。储量有限，所以这种途径特别适合起跑等短暂爆发。','Muscle contraction uses ATP. Phosphocreatine quickly transfers a phosphate group to ADP to replenish ATP. Limited stores make this pathway especially important in short explosive efforts.'),
 f('持续冲刺','Hard effort','快速糖酵解（glycolysis）分解葡萄糖，不直接依赖氧就能补充 ATP。400 米全力跑时这条途径贡献显著，同时有氧供能也已经参与。','Rapid glycolysis breaks down glucose and replenishes ATP without directly using oxygen. It contributes substantially to a hard 400 m run, alongside oxidative energy production.'),
 f('耐力','Endurance','氧化供能（oxidative system）利用氧，能持续从糖类和脂肪获取能量。长跑通常主要靠它，终点加速时快速供能系统的贡献也会上升。','The oxidative system uses oxygen and supports sustained ATP production from carbohydrates and fats. It usually dominates a distance run. A finishing sprint increases demand for rapid ATP resynthesis too.')
 ],
 (i,en)=>{
  const T=loc(en)
  const rows=[[T('磷酸肌酸','Phosphocreatine'),T('磷酸原系统','Phosphagen'),orange,peach],[T('葡萄糖','Glucose'),T('糖酵解','Glycolysis'),plum,lilac],[T('糖类或脂肪 + 氧','Carbs or fats + O₂'),T('氧化供能','Oxidation'),sea,mint]]
  return svg(rows.map(([fuel,title,col,fill],j)=>{
   const y=58+j*75
   return r(26,y-31,192,62,i===j?fill:white,12,i===j?col:fog,2)+t(122,y-4,title,col,17)+t(122,y+18,fuel,ink,15)+a(224,y,319,133+(j-1)*30,col,3)
  }).join('')+c(365,133,47,ink)+t(365,142,'ATP',white,25)+a(365,185,365,214,ink)+t(365,240,T('肌肉收缩','Contraction'))+caption([T('起跑 · 突出快速补充','Start · Rapid replenishment'),T('400 米 · 快速分解糖','400 m · Fast glucose breakdown'),T('长跑 · 持续供能','Distance run · Sustained supply')][i],rows[i][2]))
 },
 [
 ['磷酸原系统','ATP-PC system','可极快再合成 ATP，储量有限。','Very fast ATP resynthesis with limited capacity.'],
 ['糖酵解','Glycolysis','分解葡萄糖的过程，不直接消耗氧。','Glucose breakdown that does not directly consume oxygen.'],
 ['氧化系统','Oxidative system','依赖氧的持续供能途径。','Oxygen-dependent energy supply for sustained activity.']
 ],
 [
 q('肌肉收缩直接使用哪种分子提供能量？','Which molecule directly powers muscle contraction?',['ATP|ATP','氧|Oxygen','葡萄糖|Glucose','磷酸肌酸|Phosphocreatine'],'找出三条途径共同补充的分子。','Identify what all three pathways replenish.','收缩直接使用 ATP，磷酸肌酸帮助再合成 ATP。','Contraction uses ATP directly. Phosphocreatine helps replenish it.'),
 q('全力起跑头几秒，哪种物质能迅速给 ADP 提供磷酸基团？','What rapidly donates a phosphate to ADP in the first seconds of a sprint?',['磷酸肌酸|Phosphocreatine','血红蛋白|Haemoglobin','氧气|Oxygen','脂肪酸|Fatty acid'],'找出容量小但极快的途径。','Look for the fast, low-capacity pathway.','磷酸肌酸可直接转移磷酸基团，脂肪供能需要更多步骤。','Phosphocreatine transfers phosphate directly. Fat oxidation requires many more steps.'),
 q('越野跑最后冲刺时，下列哪项更准确？','What best describes a finishing sprint during a distance run?',['氧化供能持续，快速途径贡献上升|Oxidative supply continues as rapid pathways contribute more','氧化供能立即停止|Oxidation stops instantly','只靠脂肪供能|Fat alone supplies energy','糖酵解只能在完全缺氧时启动|Glycolysis starts only without oxygen'],'强度改变时，系统之间有重叠。','The systems overlap as intensity changes.','冲刺增加了 ATP 的需求，氧化系统仍在工作，糖酵解也可在有氧时进行。','Sprint demand rises while oxidation continues. Glycolysis also operates when oxygen is available.')
 ])
})()
