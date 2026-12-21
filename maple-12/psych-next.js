;(() => {

'use strict'
const {svg,text:T,line:L,circle:C,rect:R,path:P,arrow:A,poly:Y}=S
const ink='#18334B',purple='#7045AA',lilac='#E9DFFE',teal='#00796C',mint='#C9F2E8',orange='#AE4A15',peach='#FFE6C0',grey='#536C82',white='#fff'
const one=(n,title,hook,key,frames,art,cards,quiz)=>lesson('p',n,'U'+(3+Math.floor((n-10)/3)),title,{hook,key,frames,art:(i,en)=>svg(art(i,(z,e)=>en?e:z)),cards,quiz})
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const tag=(x,y,w,s,c=purple,b=lilac,size=16)=>R(x-w/2,y-17,w,34,b,12)+T(x,y+6,s,c,size)
const person=(x,y,c=purple,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">`+P('M-24 28 C-24 -5 24 -5 24 28 Z','none',0,c)+C(0,-12,15,white)+C(0,-12,12,c)+'</g>'
const topic=(s)=>T(260,31,s,ink,20)
const caption=s=>T(260,278,s,grey,16)
const glass=(x,w,h,d)=>R(x-w/2,214-d,w,d,'#7BDDD8',0)+P(`M${x-w/2} ${214-h}v${h}h${w}v-${h}`,ink,3)+L(x-w/2,214-d,x+w/2,214-d,teal,3)
const group=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`
const heart=col=>P('M0 22 C-15 10 -31 -1 -23 -15 Q-14 -28 0 -15 Q14 -28 23 -15 C31 -1 15 10 0 22 Z','none',0,col)
const ticket=col=>R(-29,-19,58,38,col,6)+C(-29,0,6,white)+C(29,0,6,white)+L(12,-14,12,14,white,2,'3 5')+P('M-18 0l7 7 13-15',white,4)
const bell=()=>P('M-27 17 Q-19 9 -19 -2 C-19 -31 19 -31 19 -2 Q19 9 27 17 Z',orange,3,'#FFD17D')+C(0,-26,4,orange)+P('M-6 22 Q0 31 6 22',orange,4)+P('M-31 -5q-1 -13 8 -20 M31 -5q1 -13 -8 -20',orange,3)
const lemon=()=>P('M-31 -5 A31 31 0 0 0 31 -5 Z',orange,3,'#FFD469')+[-20,0,20].map(x=>L(0,-5,x,x===0?23:15,white,3)).join('')+P('M4 -11q8 -21 27 -16q-4 18 -27 16Z','none',0,teal)
const drop=()=>P('M0 -28 C-4 -17 -22 1 -20 10 A20 20 0 0 0 20 10 C22 1 4 -17 0 -28Z','#2F75A0',2,'#82D2F2')+P('M-10 6 Q-14 15 -6 18',white,4)
const laptop=()=>R(-31,-23,62,42,white,4,purple,3)+P('M-40 25h80',purple,6)+P('M-15 1l10 9 18-21',teal,4)
const icon=(x,y,pic,bg)=>C(x,y,43,bg)+group(x,y,pic)
one(10,['一生中的发展','Development across life'],
 ['不加一滴水，把果汁倒进高杯，弟弟却说变多了。几年后再问，他还会这样想吗？','A little brother thinks there is more juice after it moves into a taller glass. Would he say that again years later?'],
 ['研究发展（development）既要看思维、语言和人际关系怎样改变，也要看研究者在比较谁。','Development involves changes in thinking, language and relationships. Who gets compared matters.'],
 [
  [['液体守恒','Conservation'],['在皮亚杰的实验中，孩子可能只盯着水位，忽略杯子变窄。理解守恒（conservation）后，他能同时考虑高和宽，还能想象倒回原杯会怎样。','In Piaget’s task a child may focus only on height and overlook width. With conservation, he can consider both dimensions and imagine pouring the liquid back into the first glass.']],
  [['学会规则','Language rules'],['孩子把 go 的过去式说成 goed，是规则过度泛化（overgeneralization）。他能自己套用语法规则，接着还得学会 went 这个例外。','A child who says “goed” is overgeneralizing a grammar rule. The child can generate new forms and still needs to learn the exception “went.”']],
  [['追踪同一群人','Follow a cohort'],['研究者在 15、18 和 21 岁三次访问同一批人，追踪埃里克森关注的身份认同（identity）如何发展。这种纵向研究能看个人变化，但有人会中途退出。','Interviewing the same people at 15, 18 and 21 about Erikson’s theme of identity exploration makes this a longitudinal study. It tracks individual change, though participants may drop out.']]
 ],
 (i,t)=>{
  if(!i)return topic(t('同一份果汁，杯子换了','Same juice, different glasses'))+glass(125,112,108,56)+A(218,154,301,154,purple,4)+glass(394,56,154,112)+T(125,241,t('宽杯','Wide'))+T(394,241,t('窄杯','Narrow'))+caption(t('想象把它倒回去，水位会到哪儿？','Imagine pouring it back. Where will the level be?'))
  if(i===1)return topic(t('从几个例子抽出一条规则','Inferring a rule from examples'))+tag(110,93,168,'walk → walked')+tag(110,151,168,'play → played')+P('M194 93 H214 V151 H194',ink,2)+A(214,122,246,122,ink,2)+C(285,122,34,peach)+T(285,129,'+ ed',orange,20)+A(320,122,348,122)+tag(418,122,122,'goed?',orange,peach)+A(418,149,418,195,teal)+tag(418,221,130,'went',teal,mint,20)+T(300,227,t('例外','Exception'),teal)+caption(t('能说出没听过的形式，是学习规则的线索。','A novel form offers a clue to rule learning.'))
  return topic(t('纵向研究 · 同一群人','Longitudinal study · Same people'))+many(3,j=>T(88+j*170,72,`${[15,18,21][j]} ${t('岁','years')}`,grey)+many(3,k=>j===2&&k===1?T(88+170*j,103+k*59+6,'?',grey,24):person(88+170*j,103+k*59,[purple,teal,orange][k],.74))+ (j<2?many(3,k=>A(118+170*j,103+59*k,224+170*j,103+59*k,j===1&&k===1?'#A5B4CA':[purple,teal,orange][k],2)):''))
  +caption(t('每一行是同一个人。问号表示失访。','Each row follows one person. A ? marks lost contact.'))
 },
 [
  ['守恒','Conservation','外形改变后，数量仍可保持不变。','Quantity can remain constant when appearance changes.'],
  ['纵向研究','Longitudinal study','在多个时间点追踪同一批人。','Follows the same participants over time.'],
  ['横断研究','Cross-sectional study','同一时点比较不同年龄组，可能混入世代差异。','Compares age groups at one time. Cohort differences may affect the comparison.']
 ],
 [
  [['两排棋子原本一样多。拉开一排的间距后，小孩说它更多了。哪种理解还不稳定？','A child says a row has more counters after the counters are spread apart. Which understanding is still developing?'],[['数量守恒','Conservation of number'],['客体永久性','Object permanence'],['语法规则','Syntax'],['身份认同','Identity']],['棋子看得见，也没增减。','All counters remain visible and none are added.'],['改变的是间距。客体永久性讨论看不见的东西是否还存在。','Only spacing changed. Object permanence concerns whether hidden objects continue to exist.']],
  [['幼儿说出从未听过的 two mouses，最可能发生了什么？','A toddler says “two mouses” without ever hearing that phrase. What likely happened?'],[['把复数规则套给例外词','Applying a plural rule to an exception'],['逐字模仿成人','Copying an adult verbatim'],['遗忘母语','Forgetting a first language'],['把同一个词用于许多动物','Using one label for many animals']],['观察词尾发生了什么。','Look at the ending of the word.'],['加 s 是常见的复数规则。这里用错词形，跟把所有动物都叫老鼠不同。','The plural ending was overgeneralized. Overextension would mean using “mouse” to name a wider range of animals.']],
  [['研究者今年只测一次，发现 70 岁组比 20 岁组更少使用网络俚语。为什么不能直接归因于变老？','One survey finds less online slang among 70-year-olds than 20-year-olds. Why can’t the difference be attributed directly to ageing?'],[['两代人的成长经历也不同','The cohorts had different early experiences'],['反复测量产生练习效应','Repeated testing created practice effects'],['同一批人随访中退出','People dropped out during follow-up'],['年龄已经随机分配','Age was randomly assigned']],['哪些人是在同一时间接受测量的？','Who was compared at one moment?'],['横断比较把年龄和出生世代混在一起。本研究没有反复追踪个人。','The cross-sectional comparison mixes age and cohort. The same people were never tested repeatedly.']]
 ])
one(11,['经典条件作用','Classical conditioning'],
 ['校餐厅每次送来酸柠檬，都会先响一声铃。后来，铃声一响，同学就开始分泌唾液。','A chime precedes sour lemon samples at the cafeteria. Eventually, the chime alone makes a student salivate.'],
 ['经典条件作用（classical conditioning）让原本中性的线索学会预告另一件事。','In classical conditioning, a once-neutral cue comes to predict another event.'],
 [
  [['原有反应','Before learning'],['酸味本来就能引起唾液分泌，叫无条件刺激（US）。此时分泌唾液是无条件反应（UR）。铃声暂时只是中性刺激。','Sour taste naturally elicits salivation. The taste is the unconditioned stimulus (US) and salivation is the unconditioned response (UR). Initially, the chime is neutral.']],
  [['获得联结','Acquisition'],['铃声可靠地预告酸味。获得（acquisition）联结后，单独响铃也会让人分泌唾液。铃声现在是条件刺激（CS），它引出的反应叫 CR。','The chime reliably predicts sour taste. After acquisition, the chime alone can trigger salivation. The chime is now the conditioned stimulus (CS) and this salivation is the conditioned response (CR).']],
  [['消退与恢复','Extinction'],['反复只响铃，反应逐渐变弱，这是消退（extinction）。假期后又响铃，反应短暂重现叫自发恢复，提示原联结仍可能保留。','When chimes repeatedly occur without lemon, salivation weakens through extinction. A brief return after a break is spontaneous recovery, suggesting the original association can persist.']]
 ],
 (i,t)=>{
  if(i===2)return topic(t('反应强度示意图','Illustrative response strength'))+R(317,65,54,160,lilac,4)+L(66,225,482,225)+L(66,56,66,225)+T(62,49,t('强','High'),grey,14)+T(42,227,t('弱','Low'),grey,14)+P('M70 79 Q126 90 172 167 Q209 216 309 216',teal,5)+P('M380 144 Q413 197 475 210',purple,5)+C(380,144,6,purple)+T(174,82,t('消退','Extinction'),teal)+T(398,120,t('自发恢复','Recovery'),purple)+T(344,205,t('休息','Rest'),ink,14)+caption(t('从左向右，每次都只有铃声。','Time moves right. Each trial uses the chime alone.'))
  return topic(i?t('学会后，铃声能单独引发反应','After learning, the chime works alone'):t('学习前，酸味自然引发反应','Before learning, sour taste triggers a response'))+
  icon(107,143,i?bell():lemon(),peach)+A(170,143,349,143,purple,4)+icon(413,143,drop(),'#D7F1FF')+
  T(107,217,i?t('铃声 · CS','Chime · CS'):t('酸味 · US','Sour taste · US'))+T(413,217,i?t('分泌唾液 · CR','Salivation · CR'):t('分泌唾液 · UR','Salivation · UR'))+
  tag(260,106,164,i?t('学来的联结','Learned link'):t('自然反应','Natural reflex'))+
  caption(i?t('反复经历铃声后有酸味，铃声成为线索。','A predictive pairing makes the chime a cue.'):t('铃声此时还不会引发唾液分泌。','The chime does not yet elicit salivation.'))
 },
 [
  ['条件刺激','Conditioned stimulus','通过学习获得预测作用的线索。','A cue that gains predictive value through learning.'],
  ['条件反应','Conditioned response','由已学会的线索引发。区分 CR 与 UR 时看触发物。','A learned response to the CS. Look at the trigger to distinguish CR from UR.'],
  ['刺激泛化','Stimulus generalization','相似但未训练过的线索也引出反应。','A similar, untrained cue also elicits the response.']
 ],
 [
  [['学习后，听到铃声就分泌唾液。铃声是什么？','After learning, a chime triggers salivation. What is the chime?'],[['条件刺激','Conditioned stimulus'],['条件反应','Conditioned response'],['无条件刺激','Unconditioned stimulus'],['无条件反应','Unconditioned response']],['把引发反应的东西与反应本身分开。','Separate the trigger from the reaction.'],['铃声是学来的线索。唾液分泌才是反应，酸味则是原有触发物。','The chime is the learned cue. Salivation is the response and sour taste is the original trigger.']],
  [['换了一种音调相近的铃声，同学仍有反应。这最能说明什么？','A slightly different chime also triggers salivation. What does this show?'],[['刺激泛化','Stimulus generalization'],['刺激分化','Stimulus discrimination'],['自发恢复','Spontaneous recovery'],['消退','Extinction']],['新旧声音相似，反应有没有区分它们？','Does the response distinguish the similar sounds?'],['相近的声音也引起反应，说明反应扩展到了相似线索。分化则会区别对待两种声音。','The response extends to a similar sound. Discrimination would involve responding differently to the two sounds.']],
  [['不断只响铃，反应先减弱。几天后第一次响铃又短暂出现反应。哪项解释最合理？','The reaction fades over chime-only trials and briefly returns days later. Which explanation fits?'],[['消退后出现自发恢复','Spontaneous recovery after extinction'],['重新配对造成再获得','Reacquisition after new pairings'],['铃声成了无条件刺激','The chime became an unconditioned stimulus'],['出现了新的奖励行为','A newly rewarded action emerged']],['留意间隔，以及间隔后有没有酸味。','Consider the pause and whether lemon returned.'],['休息后旧反应重新出现，没有重新配对。再获得需要新的配对经历。','An old reaction returned after a rest. Reacquisition would require new pairings, which did not occur.']]
 ])


one(12,['后果与榜样','Consequences and models'],
 ['练习室电脑会不断提示保存。按下保存键提示就消失，小枫后来更常按了。这算惩罚吗？','A computer reminds Maple to save a file. Saving stops the alert, so Maple saves more often. Is that punishment?'],
 ['操作性条件作用（operant conditioning）看后果怎样改变行为，观察学习则从别人的经历中获取信息。','Operant conditioning links actions with consequences. Observational learning draws on what happens to others.'],
 [
  [['行为增减','Behaviour change'],['强化（reinforcement）让行为更常出现，惩罚让行为减少。先盯住目标行为，再比较后续频率。奖品有没有起强化作用，要看行为后来怎么变。','Reinforcement increases future behaviour and punishment decreases it. Identify the target action and compare its later frequency. A prize counts as a reinforcer only if the behaviour increases.']],
  [['增加或移除','Add or remove'],['正负表示加入或移除刺激。按保存后，恼人的提示消失，保存行为增多。移除刺激又让行为增加，所以是负强化（negative reinforcement）。','Positive means adding a stimulus and negative means removing one. Saving removes the annoying alert and saving becomes more frequent. This is negative reinforcement.']],
  [['看别人学','Watch a model'],['队友先演示快捷键，新队员看后照做，属于观察学习（observational learning）。如果看到队友受表扬后更愿模仿，这还涉及替代强化。','A new teammate copies a keyboard shortcut after watching a demonstration. This is observational learning. Seeing praise for the model and then becoming more likely to imitate illustrates vicarious reinforcement.']]
 ],
 (i,t)=>{
  if(i===0)return topic(t('每节课主动保存次数 · 模拟数据','Saves per class · Simulated counts'))+L(76,229,451,229)+
   [2,6].map((v,j)=>R(121+j*188,229-v*24,85,v*24,j?teal:purple,5)+T(164+j*188,217-v*24,v,ink,22)+T(164+j*188,258,j?t('之后','After'):t('之前','Before'))).join('')+A(219,163,281,125,teal,4)
  if(i===1)return topic(t('先看方向，再看刺激怎么变','Direction first, then stimulus change'))+
   T(210,76,t('行为增加 ↑','More ↑'),teal)+T(399,76,t('行为减少 ↓','Less ↓'),orange)+
   T(65,125,t('加入 +','Add +'))+T(65,203,t('移除 −','Remove −'),ink,15)+
   [t('正强化','Positive reinforcement'),t('正惩罚','Positive punishment'),t('负强化','Negative reinforcement'),t('负惩罚','Negative punishment')].map((s,j)=>R(120+j%2*189,j<2?90:168,181,58,j===2?teal:j%2?peach:mint,10)+T(210+j%2*189,j<2?124:202,s,j===2?white:ink,13.5)).join('')+caption(t('提示音消失，保存行为增多。','The alert disappears. Saving increases.'))
  return topic(t('先观察，再模仿','Watch, then imitate'))+person(90,136,purple,1.43)+person(427,136,teal,1.43)+
   icon(259,140,laptop(),lilac)+A(140,139,204,139,purple)+A(313,139,377,139,teal)+
   T(90,215,t('榜样','Model'),purple)+T(259,215,'Ctrl + S')+T(427,215,t('观察者','Observer'),teal)+caption(t('看一次示范，也可能学到新行为。','A demonstration can teach a new action.'))
 },
 [
  ['负强化','Negative reinforcement','移除刺激，使行为增加。','Removing a stimulus increases a behaviour.'],
  ['负惩罚','Negative punishment','拿走某样东西，使行为减少。','Taking something away decreases a behaviour.'],
  ['替代强化','Vicarious reinforcement','看到榜样得到奖励，因而更愿意模仿。','Imitation becomes more likely after seeing a model rewarded.']
 ],[
  [['表扬后，按时交作业的次数增加。哪项最贴切？','On-time submissions increase after praise. What is this?'],[['正强化','Positive reinforcement'],['正惩罚','Positive punishment'],['负强化','Negative reinforcement'],['负惩罚','Negative punishment']],['表扬带来了什么，提交行为又怎样改变？','What was added? How did submissions change?'],['加入表扬，行为增加。若后果让行为下降，才属于惩罚。','Praise was added and behaviour increased. Punishment would decrease the behaviour.']],
  [['因插队被取消一次优先选座权后，插队变少了。属于哪一类？','After losing first choice of seats for cutting in line, a student cuts in less. Which process occurred?'],[['负惩罚','Negative punishment'],['正惩罚','Positive punishment'],['负强化','Negative reinforcement'],['刺激泛化','Stimulus generalization']],['留意被拿走的权利和插队次数。','Track the lost privilege and frequency of cutting in.'],['选座权被拿走，插队减少。负强化也移除刺激，却使目标行为增加。','A privilege was removed and cutting in decreased. Negative reinforcement also removes something but increases the target behaviour.']],
  [['两组学生看同样的动作示范，只有甲组看到示范者领奖。随后甲组更常模仿。哪项机制最直接？','Two groups watch the same skill. Only group A sees the model win a prize. Group A later copies the skill more often. Which mechanism fits?'],[['替代强化','Vicarious reinforcement'],['直接正强化','Direct positive reinforcement'],['经典条件作用的消退','Classical extinction'],['负惩罚','Negative punishment']],['奖品给了谁？','Who received the prize?'],['领奖的是榜样，观察者没有亲自得到奖励，区别在于看见别人的后果。','The model received the prize. The observers saw another person’s consequence without being directly rewarded.']]
 ])
one(13,['归因与群体影响','Attribution and influence'],
 ['小组展示快开始了，搭档还没来。你听到有人说“他就是不负责”。这句话忽略了什么？','Your presentation is starting and a partner is late. Someone says, “He’s irresponsible.” What could that judgement miss?'],
 ['归因（attribution）解释行为的原因，社会影响还会改变我们公开表达的判断。','Attributions explain behaviour. Social influence can shift what people say in public.'],
 [
  [['人还是情境','Person or situation'],['把迟到归为懒散是性格归因，想到暴雪封路是情境归因。看别人时高估性格、低估环境，属于基本归因错误（fundamental attribution error）。','Calling someone lazy is dispositional. Considering a snow closure is situational. Overestimating personal causes and underestimating circumstances when judging others illustrates the fundamental attribution error.']],
  [['跟随多数','Following others'],['心里仍选 B，却为了融入大家而公开选 A，是规范性影响（normative influence）。如果相信其他人掌握更多信息而改选，则是信息性影响。','Publicly choosing A to fit in while privately preferring B illustrates normative influence. Changing your mind because others seem better informed illustrates informational influence.']],
  [['态度改变','Attitude change'],['你相信应该听取各方意见，却没听解释就责怪搭档，感到认知失调（cognitive dissonance）。承认判断太快并修正看法，能减轻这份不适。','Blaming a partner without hearing their side conflicts with a belief in fairness. The discomfort is cognitive dissonance. Acknowledging the rushed judgement and revising it can ease the tension.']]
 ],
 (i,t)=>{
  if(i===0)return topic(t('一次迟到，两种归因','One late arrival, two attributions'))+C(260,100,38,white,ink,3)+P('M260 73 V100 L281 111',purple,4)+A(221,130,142,176,purple)+A(299,130,378,176,teal)+person(114,199,purple,.85)+group(404,198,many(3,j=>`<g transform="rotate(${60*j})">`+L(-23,0,23,0,teal,3)+P('M14 -7 L7 0 L14 7 M-14 -7 L-7 0 L-14 7',teal,2)+'</g>'))+tag(115,268,176,t('性格 · 懒散','Trait · Laziness'))+tag(405,268,184,t('情境 · 暴雪','Situation · Storm'),teal,mint)
  if(i===1)return topic(t('为了合群而附和','Agreeing to fit in'))+many(4,j=>person(82+j*115,161,j===3?teal:purple,1.18)+tag(82+j*115,90,66,'A',j===3?teal:purple,j===3?mint:lilac,21))+L(417,202,398,228,teal,2,'4 5')+tag(386,252,198,t('心里仍选 B','Privately chooses B'),teal,mint)+T(132,258,t('公开回答都一样','Same public answer'),grey,16)
  return topic(t('想法与行为不一致','When belief and action conflict'))+tag(118,92,195,t('我重视公平','I value fairness'))+tag(402,92,195,t('我先责怪了他','I blamed him first'),orange,peach)+P('M217 92l14 -12 13 22 15 -22 13 22 14 -22 17 12',orange,3)+A(260,118,260,165,grey)+T(260,191,t('心理不适','Discomfort'),orange,18)+A(260,204,260,227,teal)+tag(260,258,260,t('听取解释，修正判断','Listen and reconsider'),teal,mint)
 },
 [
  ['情境归因','Situational attribution','借外部条件解释行为。','Explains behaviour through surrounding circumstances.'],
  ['规范性社会影响','Normative social influence','人为了获得接纳或避免排斥而附和。','Conforming to gain acceptance or avoid rejection.'],
  ['认知失调','Cognitive dissonance','信念、态度或行为相互冲突带来的不适。','Discomfort arising from inconsistent beliefs, attitudes or actions.']
 ],[
  [['老师用公交停运解释迟到。这是哪种归因？','A teacher attributes lateness to cancelled buses. Which explanation is this?'],[['情境归因','Situational attribution'],['性格归因','Dispositional attribution'],['自利偏差','Self-serving bias'],['群体极化','Group polarization']],['原因来自学生本人还是外部条件？','Does the cause lie within the student or outside?'],['公交停运是外部条件，不能由此推断学生的性格。','Cancelled transit is an external constraint and does not establish a personal trait.']],
  [['陌生场馆里，观众觉得熟客认路，于是跟着他们走。这是什么影响？','At an unfamiliar arena, a visitor follows regulars because they seem to know the way. Which influence is at work?'],[['信息性影响','Informational influence'],['规范性影响','Normative influence'],['服从权威','Obedience to authority'],['社会懈怠','Social loafing']],['访客最想获得方向还是认同？','Does the visitor primarily seek directions or acceptance?'],['相信别人有更可靠的信息才跟随。规范性影响的动机是获得接纳。','The visitor relies on others’ knowledge. Normative influence would centre on acceptance.']],
  [['一位重视环保的学生自愿购买许多一次性用品，感到不安，随后认定减少垃圾没那么重要。哪种解释最合适？','A student values sustainability, freely buys many disposable items, feels uneasy and then decides waste matters less. Which account best fits?'],[['改变态度来减少认知失调','Changing attitudes to reduce dissonance'],['从众以取得群体认同','Conforming to gain acceptance'],['将成败归因于运气','Attributing outcomes to luck'],['小组讨论使观点更极端','Group polarization']],['注意不安发生在购买之后。','Notice that the unease follows the purchase.'],['学生改变信念来配合已做的行为。没有群体讨论或寻求认同的线索。','The student revises a belief to fit a past action. Nothing suggests group discussion or a desire to fit in.']]
 ])
one(14,['人格的不同视角','Perspectives on personality'],
 ['同一个人在辩论社主动发言，在初次见面的团队却安静得多。稳定特质和情境如何一起解释？','An outspoken debater stays quiet in a new group. How can enduring traits and changing situations both matter?'],
 ['人格（personality）理论回答不同问题，既可以描述行为倾向，也可以解释人和环境如何相互塑造。','Personality theories can describe tendencies or explain how people and environments shape each other.'],
 [
  [['特质维度','Trait dimensions'],['大五人格（Big Five）把开放性、尽责性、外向性、宜人性和神经质看作连续维度。外向得分高表示总体倾向，不能预测每一次发言。','The Big Five describe openness, conscientiousness, extraversion, agreeableness and neuroticism on continua. High extraversion indicates a general tendency but cannot predict every speaking decision.']],
  [['交互决定','Reciprocal effects'],['相信自己能讲好的人会更常练习，练习吸引同伴反馈，反馈又改变信心。社会认知理论称这种个人、行为与环境的相互影响为交互决定（reciprocal determinism）。','Confidence encourages practice, practice draws peer feedback, and feedback reshapes confidence. Social-cognitive theory calls this interaction of personal factors, behaviour and environment reciprocal determinism.']],
  [['理论对照','Comparing theories'],['解释沉默时，心理动力学会追问无意识冲突。人本主义（humanistic）会问，学生能否感到被接纳，真实自我和理想自我相距多远。','To explain silence, a psychodynamic account might examine unconscious conflict. A humanistic account might explore acceptance and the gap between the student’s actual and ideal selves.']]
 ],
 (i,t)=>{
  if(!i)return topic(t('大五人格 · 虚构档案','Big Five · Illustrative profile'))+[t('开放性','Openness'),t('尽责性','Conscientiousness'),t('外向性','Extraversion'),t('宜人性','Agreeableness'),t('神经质','Neuroticism')].map((s,j)=>T(194,78+39*j,s,ink,16,'end')+L(219,72+39*j,470,72+39*j,lilac,10)+C([337,407,444,350,281][j],72+39*j,9,j===2?teal:purple)).join('')+T(219,270,t('低','Low'),grey)+T(470,270,t('高','High'),grey)
  if(i===1)return topic(t('交互决定','Reciprocal determinism'))+tag(260,79,180,t('个人 · 信心','Person · Belief'))+tag(124,235,196,t('行为 · 练习','Action · Practice'),orange,peach)+tag(397,235,196,t('环境 · 反馈','Context · Feedback'),teal,mint)+A(209,109,128,201,orange)+A(234,235,284,235,teal)+A(394,201,313,109,purple)+person(260,167,purple,1.06)
  return topic(t('同一种沉默，不同的提问','Same silence, different questions'))+L(260,57,260,278,'#D3DDE9',2)+P('M27 148 H237 V221 H27Z','none',0,'#D7ECFA')+Y([[67,148],[122,81],[152,118],[180,148],[206,168],[163,205],[89,194]],lilac,purple,2)+L(28,148,235,148,teal,3)+T(132,69,t('可见的行为','Visible act'),ink,15)+T(131,178,t('无意识','Unconscious'),purple,15)+T(131,260,t('心理动力学','Psychodynamic'))+C(360,147,59,lilac,purple)+C(417,147,59,'#85D9C680',teal)+T(342,152,t('真实','Real'),purple,15)+T(437,152,t('理想','Ideal'),teal,15)+T(390,260,t('人本主义','Humanistic'))
 },
 [
  ['特质','Trait','跨情境相对稳定的行为倾向。','A relatively enduring tendency across situations.'],
  ['自我效能感','Self-efficacy','相信自己能完成某项特定任务。','Belief in one’s ability to perform a specific task.'],
  ['无条件积极关注','Unconditional positive regard','接纳一个人的价值，不要求先达到某个标准。','Valuing a person without requiring them to meet conditions first.']
 ],[
  [['长期守时、按计划完成任务，最贴近大五中的哪个维度？','Being consistently punctual and organized reflects which Big Five dimension?'],[['尽责性','Conscientiousness'],['开放性','Openness'],['宜人性','Agreeableness'],['外向性','Extraversion']],['想想自我管理和可靠性。','Think about reliability and self-management.'],['有条理、守承诺体现尽责性。宜人性更关注合作与体谅。','Organization and dependability reflect conscientiousness. Agreeableness concerns cooperation and consideration.']],
  [['“我相信我能讲好这次演讲。”这句话最具体地描述什么？','“I believe I can give this speech well.” Which concept is most specific?'],[['自我效能感','Self-efficacy'],['自尊','Self-esteem'],['无意识冲突','Unconscious conflict'],['无条件积极关注','Unconditional positive regard']],['把完成任务的信心与整体价值感分开。','Separate task confidence from overall self-worth.'],['这份信心针对演讲任务。自尊是对自身价值更宽泛的评价。','The belief concerns a specific task. Self-esteem refers to a broader sense of worth.']],
  [['队员信心增加便主动练习，教练因此给更多反馈，队员又更有信心。哪一理论最直接解释整个过程？','Confidence encourages practice, which elicits coaching feedback that increases confidence. Which theory directly accounts for this loop?'],[['社会认知理论','Social-cognitive theory'],['单用特质维度描述','Trait description alone'],['心理动力学理论','Psychodynamic theory'],['人本主义理论','Humanistic theory']],['寻找个人因素、行为和环境之间的循环。','Look for a loop involving person, behaviour and environment.'],['交互决定解释三方面怎样彼此影响。单列一个特质不能说明这条反馈路径。','Reciprocal determinism explains the feedback loop. Naming a trait alone would leave that process unexplained.']]
 ])


one(15,['动机与情绪','Motivation and emotion'],
 ['校队决赛和第一次上台演奏都会让心跳加快。为什么一个人觉得兴奋，另一个却有点害怕？','A final match and a first recital can both make a heart race. Why might one person feel excited and another afraid?'],
 ['动机（motivation）解释行为朝哪里走，理解情绪还要看生理唤醒、情境和个人解读。','Motivation directs behaviour. Understanding emotion also calls for attention to arousal, context and personal interpretation.'],
 [
  [['为何投入','Why take part?'],['为了享受音乐本身而练琴是内在动机（intrinsic motivation），为了拿奖而练是外在动机。同一场练习可以同时受这两种动机推动。','Practising for the pleasure of music reflects intrinsic motivation. Practising for a prize reflects extrinsic motivation. Both motives can contribute to the same practice session.']],
  [['唤醒与表现','Arousal'],['适度唤醒（arousal）有时有助于表现，过高则可能干扰复杂任务。熟练动作和陌生难题的适宜唤醒水平可能不同。图中曲线只展示理论趋势。','Moderate arousal can help performance, while intense arousal can interfere with complex tasks. A familiar skill may have a different optimal level from an unfamiliar problem. The curves illustrate a theoretical pattern.']],
  [['怎样解读','Interpreting cues'],['在强调认知标签（cognitive label）的解释中，心跳加快时，看到队友庆祝可能体验到兴奋，发现危险则可能感到害怕。只看心率无法辨别两者。','In an account emphasizing cognitive labels, a racing heart during a team celebration may feel like excitement. In danger, it may feel like fear. Heart rate alone cannot distinguish the two.']]
 ],
 (i,t)=>{
  if(i===0)return topic(t('两种动机，同一场练习','Two motives, one practice session'))+icon(94,129,heart(purple),lilac)+icon(426,129,ticket(orange),peach)+A(150,129,197,129,purple)+A(370,129,323,129,orange)+C(260,129,49,mint)+T(260,147,'♫',teal,52)+T(94,208,t('享受音乐','Enjoyment'),purple)+T(426,208,t('获得奖品','Prize'),orange)+caption(t('动机可以并存。','The motives can coexist.'))
  if(i===1)return topic(t('唤醒与表现 · 理论示意','Arousal and performance · Model'))+L(50,224,474,224)+L(50,58,50,224)+P('M50 216 C130 37 197 36 271 131 S365 208 470 219',purple,4)+P('M50 216 C142 195 256 81 318 81 S410 131 470 210',teal,4)+T(170,66,t('复杂任务','Complex'),purple,16)+T(337,66,t('熟练动作','Well practised'),teal,16)+T(78,246,t('低','Low'))+T(452,246,t('高','High'))+T(260,250,t('唤醒程度 →','Arousal →'))+caption(t('曲线越高，表现越好。','Higher curves indicate better performance.'))
  return topic(t('同样的心跳，不同的解读','Same heartbeat, different interpretations'))+P('M39 145 H68 L82 128 L96 179 L110 92 L126 146 H176',orange,5)+T(111,218,t('心跳加快','Racing heart'))+A(190,139,240,91,teal)+A(190,152,240,200,purple)+tag(371,86,227,t('庆祝 → 兴奋','Celebration → Joy'),teal,mint)+tag(371,205,227,t('危险 → 害怕','Danger → Fear'))+caption(t('情境为身体信号提供线索。','Context can shape the label.'))
 },
 [
  ['内在动机','Intrinsic motivation','活动本身让人想参与。','Interest in the activity itself drives engagement.'],
  ['外在动机','Extrinsic motivation','活动以外的结果激励参与。','An outcome beyond the activity motivates engagement.'],
  ['生理唤醒','Physiological arousal','身体的激活状态，可伴随多种情绪。','A state of bodily activation that can accompany different emotions.']
 ],[
  [['哪一行为最清楚地体现内在动机？','Which behaviour most clearly reflects intrinsic motivation?'],[['喜欢解谜过程，所以玩数独','Enjoying the challenge of Sudoku'],['为了学分参加比赛','Competing for credit'],['为避免罚款按时还书','Returning books to avoid a fine'],['为了奖品集章','Collecting stamps for a prize']],['活动过程本身有没有吸引力？','Look for satisfaction in the activity itself.'],['谜题本身就有吸引力。学分、罚款与奖品都是外在结果。','The puzzle itself is rewarding. Credits, fines and prizes are external consequences.']],
  [['根据唤醒与表现的理论，强烈紧张最容易干扰哪项任务？','According to the arousal model, which task is most vulnerable to very high arousal?'],[['首次解决复杂逻辑题','Solving a complex new logic puzzle'],['重复已熟练的节奏','Repeating a familiar rhythm'],['抄写自己的名字','Copying your own name'],['按一个熟悉的按钮','Pressing a familiar button']],['哪个任务最需要集中加工新信息？','Which task relies most on processing unfamiliar information?'],['陌生难题需要更复杂的信息加工，过度唤醒可能造成干扰。熟练动作通常更自动化。','A novel puzzle requires complex processing that high arousal may disrupt. Well-practised actions tend to be more automatic.']],
  [['两名选手心率相同，一人说紧张，一人说兴奋。这一观察最支持什么？','Two athletes have the same heart rate. One reports nervousness and one excitement. What does this observation support?'],[['仅凭心率不能确定情绪','Heart rate alone cannot identify emotion'],['情绪必定先于身体变化','Emotion always precedes bodily change'],['身体反应与情绪毫无关系','Bodily reactions are irrelevant'],['两人有相同的比赛动机','Both athletes have identical motives']],['注意观察里有没有记录时间先后或参赛原因。','Were timing or reasons for competing measured?'],['同一读数对应不同体验。观察无法确定先后顺序，也没测动机。','One reading accompanied two experiences. The observation established neither timing nor motivation.']]
 ])
one(16,['压力、应对与韧性','Stress and resilience'],
 ['展板明天截止，打印机偏偏坏了。换一家店和重新看待焦虑，有什么区别？','The printer breaks the day before a poster deadline. How is finding another printer different from reframing worry?'],
 ['压力评价（appraisal）会受到任务要求和可用资源的影响，应对策略可以改变问题或调节情绪。','Appraisal weighs demands and resources. Coping can target a problem or the emotions it evokes.'],
 [
  [['评估资源','Appraisal'],['截止日期是压力源（stressor）。先判断事情有多重要、可能损失什么，再评估能用的资源。知道图书馆也能打印，可能改变你对威胁的看法。','The deadline is a stressor. First consider what is at stake, then consider the resources available. Learning that a library can print the poster may change the perceived threat.']],
  [['应对目标','Coping goals'],['问题聚焦应对（problem-focused coping）直接改变困境，例如联系打印店。情绪聚焦应对则调节感受，例如重新理解一次失误。两者可以配合。','Problem-focused coping targets the difficulty, such as arranging another printer. Emotion-focused coping targets emotional responses, such as reframing a setback. Both can be used together.']],
  [['读懂韧性','Resilience'],['积极心理学（positive psychology）也研究优势和社会支持。模拟图里两组在挫折后恢复程度不同，能描述关联，却不能只凭分组推断支持造成了恢复。','Positive psychology studies strengths and support. In the simulated graph, groups recover differently after a setback. An observational comparison can reveal an association without establishing that support caused recovery.']]
 ],
 (i,t)=>{
  if(!i)return topic(t('一次压力事件，两次评价','A stressor and two appraisals'))+icon(101,129,bell(),peach)+T(101,210,t('截止日期','Deadline'))+A(157,129,228,129,ink)+tag(364,89,236,t('会失去什么？','What is at stake?'),orange,peach)+A(364,118,364,162,grey,2)+tag(364,191,237,t('能用哪些资源？','What can help?'),teal,mint)+caption(t('资源变化后，可以重新评价。','New resources can prompt reappraisal.'))
  if(i===1)return topic(t('看应对的目标','What is the target?'))+icon(137,132,laptop(),lilac)+icon(383,132,heart(teal),mint)+T(137,208,t('改变处境','Change the situation'),purple)+T(383,208,t('调节感受','Regulate feelings'),teal)+T(137,247,t('另找打印机','Find another printer'),grey,15)+T(383,247,t('换个角度想','Reframe the setback'),grey,15)
  return topic(t('日常功能 · 模拟观察','Everyday functioning · Simulated'))+L(72,220,465,220)+L(72,55,72,220)+T(46,72,t('高','High'),grey,14)+T(46,218,t('低','Low'),grey,14)+L(116,57,116,220,grey,1,'4 4')+[teal,purple].map((c,j)=>{
   return [[79,198,132,83],[79,198,182,143]][j].map((y,k,ys)=>C(84+k*100,y,5,c)+(k?L(84+k*100,y,84+(k-1)*100,ys[k-1],c,3):'')).join('')
  }).join('')+T(444,88,t('支持较多','More support'),teal,14)+T(444,148,t('支持较少','Less support'),purple,14)+T(116,246,t('挫折','Setback'))+T(386,246,t('时间 →','Time →'))+caption(t('按自报支持程度分组，未随机分派。','Groups reflect reported support, without random assignment.'))
 },
 [
  ['压力源','Stressor','可能带来压力反应的事件或要求。','A demand or event that can evoke a stress response.'],
  ['问题聚焦应对','Problem-focused coping','目标是改变压力来源或处理处境。','Efforts aimed at changing or managing the stressor.'],
  ['心理韧性','Resilience','面对逆境时适应或恢复的能力与过程。','The capacity and process of adapting to adversity.']
 ],[
  [['同学问“我能找到什么帮助？”这主要是在评价什么？','“What help can I find?” What is being appraised?'],[['应对资源','Coping resources'],['最初的威胁程度','Initial threat'],['人格特质','Personality traits'],['用过的奖励次数','Frequency of rewards']],['这句话关心困难本身还是可用的办法？','Does the question concern danger or possible responses?'],['寻找支持属于评估自己能做什么，威胁评价则问有什么利害。','The student considers available options. Threat appraisal asks what is at stake.']],
  [['打印机坏了，哪项最直接体现问题聚焦应对？','Which response most directly targets the printing problem?'],[['预约图书馆的打印机','Book a library printer'],['重新理解挫折','Reframe the setback'],['写下自己的担忧','Journal about worry'],['听音乐调节心情','Use music to regulate mood']],['哪项直接改变完成作业的条件？','Which changes the conditions for completing the task?'],['预约设备能解决打印受阻的问题。其余选项主要调节感受。','Booking equipment addresses the printing obstacle. The other actions mainly target feelings.']],
  [['模拟调查中，自报支持较多的学生也报告恢复较快。下列哪项最需要避免？','In a simulated survey, students reporting greater support also report faster recovery. Which conclusion should be avoided?'],[['更多支持一定导致更快恢复','Greater support necessarily caused faster recovery'],['两项自报数据有关联','The self-reports are associated'],['先前资源可能影响两者','Prior resources could influence both'],['自报数据可能有偏差','Self-reports could be biased']],['调查有随机分派支持程度吗？','Did the survey randomly assign support?'],['单凭调查不能排除第三变量和反向影响。观察到一起变化仍然有价值。','A survey alone cannot rule out confounding or reverse influence. An observed association can still be useful.']]
 ])


one(17,['分类与证据','Classification and evidence'],
 ['学校心理学社团准备做一期展览。有人建议看到某个行为就贴上诊断标签，展板应该怎样改？','A school psychology club is making an exhibit. A draft labels a single behaviour with a diagnosis. What should the club change?'],
 ['心理障碍（psychological disorders）的分类需要多方面证据，不能依据单个行为给人下诊断。','Understanding psychological disorders requires multiple lines of evidence. A single behaviour cannot establish a diagnosis.'],
 [
  [['考虑背景','Look at context'],['专业评估会关注症状模式、持续时间、文化背景、显著痛苦或功能受损（impairment）。一种行为少见，不能单独说明有障碍。','Professional assessment considers patterns of symptoms, duration, cultural context, significant distress or impairment. A behaviour that is unusual in a group does not by itself establish a disorder.']],
  [['概念辨析','Separate concepts'],['在强迫相关障碍的学术讨论中，强迫观念（obsession）是反复侵入且不想要的想法等，强迫行为则是感到必须重复的动作或心理活动。','In studying obsessive-compulsive and related disorders, distinguish unwanted, intrusive thoughts or images called obsessions from compulsions, which are behaviours or mental acts a person feels driven to repeat.']],
  [['解释与分类','Explanatory models'],['分类手册帮助专业人员描述现象。生物心理社会模型（biopsychosocial model）则探讨生物易感性、思维模式和社会环境如何共同影响风险。','Classification manuals help professionals describe patterns. The biopsychosocial model addresses a different question by exploring how biological vulnerability, thought patterns and social conditions can jointly influence risk.']]
 ],
 (i,t)=>{
  if(!i)return topic(t('从孤立行为到多方面证据','From one observation to wider evidence'))+C(260,154,54,white,purple,3)+T(260,161,t('行为','Act'),purple,20)+[t('持续多久','Duration'),t('感受与痛苦','Distress'),t('文化背景','Culture'),t('功能影响','Function')].map((s,j)=>{
   const x=j%2?407:113,y=j<2?98:211
   return L(x,y,260+(j%2?53:-53),154+(j<2?-27:27),grey,2)+tag(x,y,155,s,j<2?purple:teal,j<2?lilac:mint)
  }).join('')+caption(t('少见的行为本身不足以下结论。','Rarity on its own is insufficient.'))
  if(i===1)return topic(t('辨别描述的对象','What is being described?'))+C(83,174,6,lilac)+C(98,158,12,lilac)+C(132,119,43,lilac)+C(90,126,26,lilac)+C(172,121,32,lilac)+T(133,133,'…?',purple,32)+P('M424 117 A43 43 0 1 0 420 145',teal,5)+Y([[424,128],[406,109],[433,100]],teal)+T(380,139,'↻',teal,38)+L(260,57,260,264,'#D1DBE5',2)+T(130,214,t('强迫观念','Obsession'),purple)+T(390,214,t('强迫行为','Compulsion'),teal)+T(130,252,t('侵入性想法','Intrusive thought'),ink,15)+T(390,252,t('重复动作或心理活动','Repeated act or ritual'),ink,15)
  return topic(t('生物心理社会模型','Biopsychosocial model'))+C(213,133,78,'#C8ACFF88',purple)+C(307,133,78,'#92E8D999',teal)+C(260,200,78,'#FFCA7799',orange)+T(186,115,t('生物','Biology'),purple,16)+T(338,115,t('社会','Society'),teal,16)+T(260,244,t('心理','Psychology'),orange,16)+C(260,151,8,ink)
 },
 [
  ['功能受损','Impairment','在学业、工作或人际生活等方面出现明显困难。','Substantial difficulty functioning at school, work or in relationships.'],
  ['强迫观念','Obsession','反复闯入的、不想要的想法、冲动或意象。','Recurrent, intrusive and unwanted thoughts, urges or images.'],
  ['强迫行为','Compulsion','感到必须重复的外显行为或心理活动。','A repeated behaviour or mental act one feels driven to perform.']
 ],[
  [['为什么仅凭“罕见”无法判定某个行为属于心理障碍？','Why is rarity alone insufficient to classify a behaviour as a disorder?'],[['少见与功能受损是不同概念','Rarity and impairment are distinct'],['只有常见行为才符合标准','Only common behaviours qualify'],['任何少见行为都来自遗传','All rare behaviours are inherited'],['文化因素永远无关','Culture is always irrelevant']],['想想少见但有益的能力。','Consider an unusual yet useful ability.'],['统计上少见也可能与正常功能并存。需要参考情境、症状模式及其影响。','A rare trait can coexist with everyday functioning. Context, symptom patterns and impact matter.']],
  [['哪项描述在概念上属于强迫行为，而非强迫观念？','Which description illustrates a compulsion rather than an obsession?'],[['感到必须反复默数来缓解痛苦','Feeling driven to count silently to ease distress'],['不想要的意象反复出现','An unwanted image repeatedly intrudes'],['不请自来的怀疑一再出现','An unwelcome doubt recurs'],['不想要的念头突然闯入','An unwanted thought intrudes']],['心理活动也可能是一种反复执行的动作。','A repeated act can happen internally.'],['默数是重复执行的心理活动。其余描述的是侵入体验。这些例子只用于辨析概念。','Silent counting is a performed mental act. The others describe intrusive experiences. These examples distinguish concepts only.']],
  [['研究者同时考察遗传易感性、消极解释习惯和社会孤立。哪个模型最贴切？','A study examines inherited vulnerability, negative interpretations and social isolation together. Which approach fits?'],[['生物心理社会模型','Biopsychosocial model'],['单一遗传决定论','Genetic determinism alone'],['单纯文化解释','Cultural explanation alone'],['只描述分类标准','Classification criteria alone']],['把三个因素分别归入不同层面。','Sort the three factors by level of explanation.'],['遗传、思维和社会关系分别涉及三个层面。分类标准本身不解释这些影响如何互动。','Heredity, thinking and relationships span three levels. Classification criteria alone do not explain their interplay.']]
 ])
one(18,['治疗取向与研究','Therapy and evidence'],
 ['两篇文章都说某种心理治疗有效。一篇讲一位参与者，另一篇比较了两组人。你会怎样评估这些主张？','Two articles claim a therapy is effective. One profiles a participant. The other compares groups. How would you weigh the evidence?'],
 ['比较心理治疗（psychotherapy）时，先分清理论与方法，再检查研究设计、结果及适用范围。','Compare psychotherapy approaches by distinguishing theories and methods, then checking study design, outcomes and limits.'],
 [
  [['倾听与探索','Listening'],['人本主义取向（humanistic approach）重视共情、积极倾听和接纳。心理动力取向则探索无意识冲突和早期关系模式如何影响当前体验。','Humanistic approaches emphasize empathy, active listening and acceptance. Psychodynamic approaches explore how unconscious conflicts and patterns in earlier relationships might influence current experiences.']],
  [['思维与行为','Thought and action'],['认知行为疗法（CBT）结合认知和学习原理。研究者既会考察人怎样解释事件，也会观察行为及后果如何维持原来的想法。','Cognitive behavioural therapy combines cognitive and learning principles. Researchers can study how people interpret events and how patterns of behaviour and consequences may maintain existing beliefs.']],
  [['阅读效果图','Read the evidence'],['模拟随机分组研究中，两组平均分都从 20 起步，分数越低越好。干预组下降 8 分，对照组下降 3 分。平均改善差（difference）为 5 分，还需查看变异和样本。','In a simulated randomized study, both groups start at 20. Lower is better. The intervention group improves by 8 points and the control group by 3. The improvement difference is 5 points. Check variability and the sample too.']]
 ],
 (i,t)=>{
  if(i===0)return topic(t('与来访者的对话','A therapeutic conversation'))+person(92,160,purple,1.55)+person(424,160,teal,1.55)+R(166,66,189,61,lilac,17)+Y([[169,98],[149,116],[178,114]],lilac)+T(260,104,t('我觉得……','I feel …'),purple)+R(159,150,204,60,mint,17)+Y([[352,171],[372,191],[342,189]],mint)+T(261,186,t('我听到你说……','I hear you saying …'),teal,16)+caption(t('积极倾听包括核对自己是否理解准确。','Active listening includes checking one’s understanding.'))
  if(i===1)return topic(t('认知行为取向的关系图','A cognitive behavioural model'))+tag(260,78,157,t('思维','Thoughts'))+tag(110,220,155,t('情绪','Feelings'),orange,peach)+tag(410,220,155,t('行为','Behaviour'),teal,mint)+A(194,105,123,188,orange,3)+A(204,220,316,220,teal,3)+A(397,188,326,105,purple,3)+caption(t('想法、感受和行动可能彼此影响。','Thoughts, feelings and actions can influence each other.'))
  return topic(t('平均分越低越好 · 模拟数据','Lower mean score is better · Simulated'))+L(45,214,476,214)+L(45,214,45,74)+[0,10,20].map(n=>T(28,220-6*n,n,grey,14)+L(45,214-6*n,476,214-6*n,'#CBD9E7',1,'4 5')).join('')+[20,12,20,17].map((v,j)=>{
    const x=[97,166,311,380][j]
    return R(x,214-6*v,60,6*v,j%2?teal:purple,3)+T(x+30,205-6*v,v,ink)
  }).join('')+T(160,240,t('干预组','Intervention'))+T(375,240,t('对照组','Control'))+C(182,273,7,purple)+T(222,279,t('之前','Before'),ink,15)+C(293,273,7,teal)+T(329,279,t('之后','After'),ink,15)
 },
 [
  ['治疗联盟','Therapeutic alliance','来访者与专业人员之间的合作关系和共同目标。','A collaborative relationship with shared therapeutic goals.'],
  ['认知行为疗法','Cognitive behavioural therapy','同时关注思维过程与学得的行为模式。','An approach addressing thinking and learned behaviour patterns.'],
  ['元分析','Meta-analysis','用统计方法合并多项研究的结果，需考虑研究质量与差异。','A statistical synthesis of studies that depends on their quality and comparability.']
 ],[
  [['强调共情、积极倾听和无条件积极关注的是哪种取向？','Which approach emphasizes empathy, active listening and unconditional positive regard?'],[['人本主义','Humanistic'],['心理动力学','Psychodynamic'],['单纯行为取向','Behavioural alone'],['生物医学','Biomedical']],['哪种理论重视接纳和自我成长？','Which theory emphasizes acceptance and growth?'],['这组重点符合人本主义。心理动力学更关注无意识过程。','These emphases fit humanistic theory. Psychodynamic theory focuses more on unconscious processes.']],
  [['一项研究同时考察解释偏差和回避行为的变化，最符合哪种理论组合？','A study examines changes in biased interpretations and avoidance behaviour. Which theoretical combination fits best?'],[['认知与行为','Cognitive and behavioural'],['仅限认知','Cognitive only'],['仅限行为','Behavioural only'],['仅限生物医学','Biomedical only']],['一个变量是解释方式，另一个是行动。','One variable concerns interpretations and one concerns actions.'],['认知视角分析解释方式，行为视角分析学得的反应。只用其一就少了一个层面。','Cognitive theory addresses interpretations, while behavioural theory addresses learned responses. Each alone covers only part of the question.']],
  [['模拟研究中，A 组均分从 24 降至 15，B 组从 22 降至 18。越低越好，A 组平均多改善几分？','In a simulated study, group A goes from 24 to 15 and B from 22 to 18. Lower is better. By how many points did A improve more?'],[['5 分','5 points'],['3 分','3 points'],['9 分','9 points'],['4 分','4 points']],['先分别求每组的变化，再比较。','Calculate each change before comparing them.'],['A 改善 9 分，B 改善 4 分，相差 5 分。只比末次读数会忽略两组起点不同。','A improved by 9 and B by 4, a difference of 5. Comparing final scores alone overlooks the unequal starting values.']]
 ])

})()
