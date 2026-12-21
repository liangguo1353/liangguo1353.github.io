;(()=>{
'use strict'
const {svg,text,line,arrow,circle,rect,path,poly}=S
const navy='#18334B',orange='#BF4C16',green='#057C6A',blue='#2361AC',purple='#7046AD'
const sand='#FFE3C6',mint='#C7F0E7',sky='#D8E8FE',lilac='#E7DBF9',pale='#D4DFE9',white='#fff'
const many=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
const same=s=>[s,s]
const loc=en=>(zh,eng)=>en?eng:zh
const title=t=>text(260,30,t,navy,19)
const caption=(t,c=green)=>rect(25,249,470,38,c===green?mint:sand,14)+text(260,274,t,c,16)
const rail=(x,y,w)=>line(x,y,x+w,y,pale,3)
const shoe=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})">`+
 path('M-44 -19 Q-26 -5 -12 -27 Q-2 -18 15 -11 L36 -5 Q43 -3 45 8 L-46 8 Z',navy,2,c)+
 path('M-45 8 H45 Q44 15 30 15 H-44 Z',navy,2,white)+
 many(3,j=>line(-9+j*8,-15+j*3,-15+j*8,-8+j*3,white,3))+'</g>'

lesson('k',10,'B2',['训练与适应','Training and adaptation'],{
 hook:['越野跑队员每天练短跑起步，为什么五公里成绩没跟着变好？','A cross-country runner practises sprint starts every day. Why might the 5 km time stay the same?'],
 key:['训练的专项性（specificity）决定主要适应方向，解读进步还要看负荷和恢复。','Specificity shapes the adaptation. Workload and recovery help explain how performance changes.'],
 frames:[
  [['认准目标','Match the goal'],['专项性（specificity）指训练效果偏向反复练到的动作和供能需求。起跑要迅速发力，五公里更考验持续供能和配速。','Specificity means that adaptations reflect the movements and energy demands practised. A start requires rapid force production, while a 5 km race rewards sustained energy delivery and pacing.']],
  [['读懂负荷','Read workload'],['超负荷（overload）指刺激超过已适应的水平，渐进则描述刺激如何随时间改变。间歇训练交替安排较强活动与恢复，两段都有意义。','Overload means a demand beyond what the body has adapted to. Progression describes how that demand changes over time. Interval training alternates harder efforts with periods of recovery.']],
  [['看长期变化','Read the trend'],['训练停止后，部分适应会逐渐消退，这叫可逆性（reversibility）。图中模拟成绩从 25 分改善到 23 分，停训后变成 24 分，仍快于起点。','Some adaptations fade when training stops. This is reversibility. In the simulated example, a 25-minute time improves to 23, then slips to 24 after a break, retaining some improvement.']]
 ],
 art:(i,en)=>{
  const t=loc(en)
  if(i===0)return svg(title(t('同样是跑步，要求却不同','Two different running demands'))+
   rect(24,55,218,172,sand,20)+rect(278,55,218,172,mint,20)+shoe(132,117,1.45,orange)+
   many(3,j=>line(41,126-j*8,61+j*4,126-j*8,orange,2))+
   rect(317,76,140,84,'none',42,green,16)+rect(317,76,140,84,'none',42,white,2)+circle(368,76,7,orange,white,2)+
   text(133,208,t('起跑','Sprint start'),orange,19)+text(388,208,'5 km',green,20)+caption(t('爆发力                         持续配速','Explosive force       •       Steady pacing')))
  if(i===1)return svg(title(t('间歇示意图','Interval pattern'))+
   rect(63,76,404,148,white,8)+many(4,j=>rect(69+99*j,88,48,136,sand,4,orange,2)+rect(117+99*j,172,43,52,mint,4,green,2))+
   arrow(60,225,480,225,navy,2)+arrow(60,225,60,49,navy,2)+text(82,66,t('强度','Effort'),navy,15,'start')+text(460,242,t('时间','Time'),navy,14)+
   text(95,121,t('快','Fast'),orange,15)+text(139,202,t('缓','Easy'),green,15)+caption(t('橙色为发力段，绿色为恢复段','Orange for work, green for recovery')))
  return svg(title(t('模拟 5 km 用时（分）','Simulated 5 km time (min)'))+
   many(4,j=>line(75,62+j*41,462,62+j*41,pale,1)+text(48,68+j*41,String(26-j),navy,15))+
   line(104,103,253,185,green,5)+line(253,185,414,144,orange,5)+
   [104,253,414].map((x,j)=>circle(x,[103,185,144][j],8,[blue,green,orange][j],white,2)+text(x,224,[t('开始','Start'),t('训练后','Trained'),t('停训后','After break')][j],navy,16)).join('')+
   caption(t('越低越快，最后仍快了 1 分钟','Lower is faster. Still 1 minute quicker.')))
 },
 cards:[
  ['专项性','Specificity','主要收获取决于练习中的具体要求。','Gains reflect the specific demands practised.'],
  ['渐进','Progression','随适应逐步改变要求。超负荷描述要求是否超过当前水平。','Gradually changing demands as adaptation occurs. Overload concerns whether the current demand exceeds familiar levels.'],
  ['可逆性','Reversibility','训练刺激消失后，部分适应可能减弱。','Some adaptations can diminish when the stimulus is removed.']
 ],
 quiz:[
  [['哪项最直接体现训练专项性？','Which example best illustrates specificity?'],[['划艇队分段练比赛配速','Rowers rehearse race pace in segments'],['划艇队每周延长活动时间','Rowers increase weekly activity time'],['队员停止练习后耐力下降','Endurance declines after a break'],['队员交替安排活动和休息','Athletes alternate work and rest']],['看训练内容与比赛要求是否相符。','Look for a match between practice and the event.'],['练比赛配速直接对应目标。延长时间体现渐进，停训后下降体现可逆性。','Race-pace work matches the event. Increasing time illustrates progression, and loss after a break illustrates reversibility.']],
  [['哪条记录最像间歇训练？','Which log describes interval training?'],[['重复快滑和慢滑恢复','Repeat fast skating with easy skating recoveries'],['全程匀速滑行','Skate continuously at a steady speed'],['周一游泳，周五骑车','Swim Monday and cycle Friday'],['连续听教练讲战术','Listen to a tactical briefing']],['观察一次活动里强度如何变化。','Look at the effort pattern within a session.'],['间歇训练反复交替发力与恢复。跨天换运动项目更接近交叉训练。','Intervals alternate effort and recovery. Switching sports across days is closer to cross-training.']],
  [['模拟跑步用时从 25 分到 23 分，再到 24 分。相对第一次，最后一次用时变化多少？','Simulated run times go from 25 to 23 to 24 minutes. How did the final time change relative to the first?'],[same('−4%'),same('+4%'),same('−8%'),same('+8%')],['先定比较的基准，再看用时增减。','Identify the baseline and the sign of the change.'],['(24 − 25) ÷ 25 = −4%。−8% 比较的是最好成绩和第一次。','(24 − 25) ÷ 25 = −4%. The −8% change compares the best time with the first.']]
 ]
})

lesson('k',11,'B2',['运动供能与恢复','Fuel and recovery'],{
 hook:['同一队员在看比赛和打完整场比赛时，身体使用燃料和散热的需求有什么变化？','How do fuel and cooling demands change when the same athlete watches a game or plays the whole match?'],
 key:['用供能、修复和散热三个角度，区分营养素（nutrients）在运动中的不同作用。','Distinguish nutrients by the roles they play in energy delivery, repair and cooling.'],
 frames:[
  [['供能','Energy'],['碳水化合物能补充肌肉和肝脏储存的糖原（glycogen）。脂肪也能供能。比赛中反复加速，肌肉对碳水化合物的依赖通常上升。','Carbohydrate helps replenish glycogen stored in muscle and liver. Fats also provide energy. During repeated high-intensity bursts, muscles generally rely more heavily on carbohydrate.']],
  [['修复','Repair'],['蛋白质提供氨基酸（amino acids），供身体更新肌肉蛋白。运动后的恢复还涉及补充燃料和休息，不能只看某一种营养素。','Protein supplies amino acids for rebuilding muscle proteins. Recovery also involves replenishing energy stores and resting. A single nutrient gives an incomplete picture of recovery.']],
  [['散热','Cooling'],['汗液蒸发（evaporation）带走热量。相同运动量下，潮湿空气可能让更多汗水滴落，蒸发散热反而减少，所以出汗多不一定散热快。','Evaporating sweat removes heat. At the same workload, humid air can leave more sweat dripping away and less evaporating. Heavy sweating alone does not prove efficient cooling.']]
 ],
 art:(i,en)=>{
  const t=loc(en)
  if(i===0){
   const nodes=[[70,142],[104,142],[138,142],[172,142],[206,142],[138,108],[138,74],[172,176],[172,210]]
   return svg(title(t('糖原储备与运动供能','Glycogen and energy delivery'))+
    line(70,142,206,142,orange,5)+line(138,142,138,74,orange,5)+line(172,142,172,210,orange,5)+
    nodes.map(([x,y])=>circle(x,y,13,sand,orange,2.5)).join('')+arrow(234,142,304,142,green,4)+
    rect(318,89,150,106,mint,20)+poly([[400,99],[365,150],[390,150],[377,186],[423,131],[396,131]],green)+
    text(391,223,t('合成 ATP','ATP production'),green)+caption(t('分支上的糖单元可以用于供能','Glucose units can help fuel muscle work')))
  }
  if(i===1)return svg(title(t('肌肉蛋白的更新','Muscle protein renewal'))+
   many(8,j=>circle(45+j*22,127+25*Math.sin(j*1.6),10,[green,orange,purple][j%3],white,1))+
   arrow(223,133,287,133,green,3)+
   many(3,j=>rect(310,77+j*39,154,30,[sand,lilac,mint][j],15)+many(6,k=>line(331+k*23,82+j*39,331+k*23,101+j*39,[orange,purple,green][j],3)))+
   text(119,214,t('氨基酸','Amino acids'),navy)+text(387,214,t('肌肉蛋白','Muscle proteins'),navy)+caption(t('蛋白质提供更新组织的原料','Protein supplies building blocks for repair')))
  return svg(title(t('汗水去了哪里？','Where does the sweat go?'))+
   [126,392].map((x,j)=>rect(x-101,53,202,127,j?sky:mint,18)+rect(x-101,162,202,30,sand,11)+
    many(3,k=>circle(x-54+54*k,154,7,blue)+
    (j&&k!==1?line(x-54+54*k,154,x-54+54*k+14,182,blue,4):arrow(x-54+54*k,136,x-54+54*k,83,green,3)))+
    text(x,222,j?t('潮湿','Humid'):t('干燥','Dry'),navy)).join('')+
   caption(t('向上箭头表示蒸发，示意图','Upward arrows represent evaporation')))
 },
 cards:[
  ['糖原','Glycogen','主要储存在肝脏和肌肉中的葡萄糖储备。','Stored glucose chains found mainly in muscles and liver.'],
  ['氨基酸','Amino acids','合成新蛋白质的基本单位。','Building blocks used to make proteins.'],
  ['蒸发散热','Evaporative cooling','汗液变成水蒸气时吸收热量，滴落的汗水作用不同。','Sweat absorbs heat as it becomes vapour. Sweat that drips away has a different effect.']
 ],
 quiz:[
  [['肌肉中的糖原主要储存什么？','What does muscle glycogen store?'],[['连接起来的葡萄糖','Linked glucose units'],['氨基酸链','Amino acid chains'],['成团的脂肪酸','Clusters of fatty acids'],['可直接吸入的氧','Breathable oxygen']],['想想碳水化合物的储存形式。','Consider the storage form of carbohydrate.'],['糖原由葡萄糖单元组成，氨基酸链则构成多肽。','Glycogen consists of glucose units. Amino acid chains make up polypeptides.']],
  [['一篇文章说“恢复只需要补充蛋白质”。哪项事实最能说明它遗漏了什么？','A post says “Recovery only needs protein.” What key fact does it overlook?'],[['运动也可能消耗糖原','Activity can also deplete glycogen'],['肌肉中含有蛋白质','Muscles contain protein'],['氨基酸能构成蛋白质','Amino acids form proteins'],['补给品包装会标注蛋白质含量','Products may list protein content']],['哪项事实指出了修复以外的需求？','Which fact points to a need beyond tissue repair?'],['补充糖原也是恢复的一部分。肌肉含蛋白质没有说明其他需求。','Fuel replenishment also matters. The presence of protein in muscle says nothing about other needs.']],
  [['同样跑速下，两人出汗量相同。甲的汗液蒸发比例更高。哪项推断最稳妥？','Two runners sweat equally at the same speed. More of A’s sweat evaporates. Which conclusion follows?'],[['甲通过蒸发散去更多热量','A loses more heat by evaporation'],['甲的总能量消耗一定更低','A must use less total energy'],['乙通过蒸发散去更多热量','B loses more heat by evaporation'],['两人的体温一定相同','Their body temperatures must match']],['题目给的是汗量和蒸发比例。','Use the sweat amount and the fraction evaporated.'],['相同汗量乘以较高比例，蒸发量更大。体温还取决于产热和其他散热途径。','A larger fraction of the same amount means more evaporation. Body temperature also depends on heat production and other routes of heat loss.']]
 ]
})


const options=(...choices)=>choices.map(c=>c.includes('|')?c.split('|'):same(c))
const target=(x,y,r,c)=>many(5,j=>circle(x,y,r*(5-j)/5,j%2?white:c,navy,1))
lesson('k',12,'B2',['唤醒与运动表现','Arousal and performance'],{
 hook:['射箭队员换了新弓和场地，成绩同时提高。怎样判断究竟是什么起了作用？','An archer switches bows and venues and scores higher. How could we tell which change mattered?'],
 key:['内在状态和外部环境都会改变表现。评价助力工具（ergogenic aid）还需可比的证据。','Internal states and external conditions both affect performance. Judging an ergogenic aid requires comparable evidence.'],
 frames:[
  [['区分因素','Factors'],['自我效能感（self-efficacy）是对自己能否完成特定任务的判断，属于内在因素。侧风属于外在因素，两者都可能影响射箭表现。','Self-efficacy is a belief about the ability to perform a specific task. It is an internal factor. Crosswinds are external factors. Both can affect an archer’s performance.']],
  [['找到状态','Arousal'],['唤醒水平（arousal）描述人的激活程度。太低可能走神，太高可能干扰精细控制。图中两条假设曲线展示不同选手可能有不同的适宜区间。','Arousal is the level of activation. Low arousal can leave attention wandering, while excessive arousal may disrupt fine control. The hypothetical curves illustrate different preferred states for two athletes.']],
  [['评估装备','Equipment'],['新弓是机械助力工具（ergogenic aid）。若新弓只在无风时使用，便分不清装备和风的影响。还要考虑安全、比赛规则和公平性。','A new bow is a mechanical aid. If the archer only uses it in calm conditions, wind and equipment effects are confounded. Safety, competition rules and fairness matter too.']]
 ],
 art:(i,en)=>{
  const t=loc(en)
  if(!i)return svg(title(t('同一次瞄准，两类影响','One shot, two influences'))+
   target(259,145,73,orange)+arrow(51,145,167,145,purple)+text(103,118,t('信心','Confidence'),purple)+
   many(3,j=>arrow(469-j*5,122+24*j,364-j*6,122+24*j,blue,2))+text(410,99,t('侧风','Crosswind'),blue)+
   caption(t('内在状态       •       外部环境','Internal state       •       External setting')))
  if(i===1)return svg(title(t('假设的表现曲线','Hypothetical performance curves'))+arrow(56,206,480,206)+arrow(56,206,56,50)+
   path('M64 186 Q190 -47 336 186',purple,4)+path('M174 186 Q324 -47 467 186',green,4)+
   text(190,61,'A',purple,18)+text(325,61,'B',green,18)+text(69,66,t('表现','Score'),navy,15,'start')+
   text(262,234,t('唤醒水平由低到高','Arousal from low to high'),navy,16)+caption(t('峰值位置因人和任务而异','Peaks can vary by person and task')))
  return svg(title(t('能把差异归功于新弓吗？','Did the new bow make the difference?'))+
   [132,386].map((x,j)=>rect(x-99,48,198,178,j?mint:sky,15)+target(x,121,53,j?green:blue)+
   (j?'':many(3,k=>arrow(x-81,96+23*k,x-42,96+23*k,navy,2)))+
   text(x,206,j?t('新弓 · 无风','New bow · calm'):t('旧弓 · 有风','Old bow · windy'),navy,16)).join('')+
   caption(t('装备和风力都改变了','Both equipment and wind changed'),orange))
 },
 cards:[
  ['自我效能感','Self-efficacy','对自己能否完成某项任务的信念。','Belief in one’s ability to perform a specific task.'],
  ['唤醒水平','Arousal','身体与心理的激活程度，可以伴随兴奋或焦虑。','Activation level, which can accompany excitement or anxiety.'],
  ['助力工具','Ergogenic aid','旨在提升运动表现的方法、物质或装备。','A method, substance or device intended to improve performance.']
 ],
 quiz:[
  [['哪个属于外部因素？','Which is an external factor?'],options('场地湿度|Venue humidity','任务信心|Task confidence','主观疲劳|Perceived fatigue','动机|Motivation'),['从运动员所处环境找线索。','Look at the athlete’s surroundings.'],['湿度来自环境，信心、疲劳感和动机来自个人。','Humidity is environmental. Confidence, perceived fatigue and motivation are personal.']],
  [['运动员甲在较低激活水平表现最好，乙在较高水平表现最好。可推断什么？','A performs best at lower activation and B at higher activation. What follows?'],options('适宜水平可能因人而异|Preferred levels may vary','甲一定缺乏动机|A must lack motivation','乙一定更有技术|B must be more skilled','越激动总是越好|Higher is always better'),['两人的峰值处在什么位置？','Compare the positions of the peaks.'],['峰值不同，无法据此推断两人的技术高低或动机。','The peaks differ. Their positions alone reveal neither skill rankings nor motivation.']],
  [['怎样更公平地比较两张弓？','Which comparison best isolates the bow’s effect?'],options('同一人同一环境，随机交替多次|Same archer and setting, repeated random order','新弓只在室内测试|Use the new bow only indoors','各取一人的最佳成绩|Use each archer’s best result','旧弓只在疲劳后测试|Test the old bow only after fatigue'),['哪些额外差异能解释分数变化？','What else could explain a change in scores?'],['控制场地和选手，再随机安排次序并重复测试，有助于减弱疲劳、环境和偶然波动的影响。','Matching conditions, randomizing order and repeating trials reduces the influence of fatigue, setting and chance variation.']]
 ]
})

function golfer(x,phase,active){
 const c=active?green:'#A1B7C6',shaft=active?navy:'#A1B7C6'
 const [hx,hy,u,v]=[[-29,122,-53,70],[16,154,36,205],[31,99,58,51]][phase]
 return `<g transform="translate(${x} 0)">`+
 line(-48,210,58,210,pale,3)+circle(7,80,12,shaft)+
 path('M5 101 L-7 145',c,19)+path('M-7 145 L-26 170 L-35 207 M-7 145 L14 174 L25 207',shaft,9)+
 line(-35,207,-22,207,shaft,6)+line(25,207,37,207,shaft,6)+line(4,104,hx,hy,c,9)+
 line(hx,hy,u,v,shaft,4)+line(u-4,v+2,u+5,v-2,shaft,7)+circle(phase===2?66:44,phase===2?164:205,5,orange)+
 (phase===2?line(38,204,62,172,orange,2,'4 5'):'')+'</g>'
}
lesson('k',13,'C1',['逐帧分析挥杆','Phases of a swing'],{
 hook:['学校高尔夫社拍下挥杆慢镜头。球已经离开杆面，后面的画面还有分析价值吗？','The school golf club records a slow-motion swing. Why keep watching after the ball leaves the club?'],
 key:['按准备、执行和随动分段，抓住接触（contact）发生的时刻，分清原因和线索。','Use preparation, execution and follow-through to tell what can affect ball motion and what provides clues about the swing.'],
 frames:[
  [['准备','Preparation'],['准备阶段（preparation）包括站位和后摆。后摆改变身体与球杆的位置，为前挥留出加速空间。画面里可以观察双脚支撑和球杆方向。','Preparation includes the stance and backswing. The backswing positions the body and club for acceleration. In a video, look for the base of support and the club’s orientation.']],
  [['执行','Execution'],['执行阶段（execution）包括前挥和触球。关节转动让杆头沿弧线加速，杆头接触球时施加的冲量改变球的动量。','Execution includes the forward swing and contact. Joint rotations accelerate the club head along an arc. Impulse during the brief contact changes the momentum of the ball.']],
  [['随动','Follow-through'],['随动（follow-through）是触球后身体和球杆继续运动并减速的阶段。若球偏左，可以回查触球时杆面朝向，球离杆后的动作无法再推球。','Follow-through continues as the body and club decelerate. For a shot that went left, review club-face orientation at impact. Once separated, the club can no longer push the ball.']]
 ],
 art:(i,en)=>{
  const t=loc(en)
  return svg(many(3,j=>rect(13+168*j,38,158,201,i===j?mint:white,17,i===j?green:pale,i===j?2:1)+
   golfer(91+168*j,j,i===j)+text(92+j*168,26,[t('准备','Prepare'),t('执行','Execute'),t('随动','Follow')][j],i===j?green:navy,17))+
   caption([t('建立支撑，向后挥杆','Set the stance and swing back'),t('接触期间，球的动量改变','Momentum changes during contact'),t('球离杆后，挥杆逐渐减速','The club slows after separation')][i]))
 },
 cards:[
  ['准备阶段','Preparation','建立起始姿势，为主动作创造条件。','Set up the body for the main action.'],
  ['执行阶段','Execution','完成传递力量的主要动作，包括触球。','Perform the main action, including contact in a strike.'],
  ['随动阶段','Follow-through','释放或触球后的延续与减速。','Continuation and deceleration after release or impact.']
 ],
 quiz:[
  [['挥杆时后摆属于哪一阶段？','Which phase includes the backswing?'],options('准备|Preparation','执行|Execution','随动|Follow-through','球的飞行|Ball flight'),['此时运动员正在为前挥定位。','The athlete is positioning for the forward swing.'],['后摆属于准备，前挥和触球属于执行。','The backswing prepares the action. The forward swing and contact are execution.']],
  [['挥杆过程中，球杆何时直接改变球的动量？','When does the club directly change ball momentum?'],options('杆面接触球时|During contact','后摆到最高点时|At peak backswing','球飞行中段|Mid-flight','球杆完全停下时|When the club stops'),['要让球杆直接施力，两者需要什么关系？','What must happen for direct force transfer?'],['接触期间球杆对球施力。分离后，杆头仍能运动，却不能再对球施接触力。','The club exerts force during contact. It can keep moving after separation without pushing the ball further.']],
  [['冰球队员射门后重心不稳。录像分析应如何使用随动画面？','A hockey player loses balance after a shot. How should a coach use follow-through footage?'],options('结合前面阶段查看支撑变化|Trace support across the phases','推断球离杆后杆仍在加速球|Infer continued force on the released puck','仅凭随动计算触球力|Calculate impact force from follow-through alone','忽略击球前的动作|Ignore the earlier movement'),['后面一帧能提示前面发生了什么吗？','Can a later frame point to something worth checking earlier?'],['随动是分析平衡的线索。单看它无法量出触球力，需前后对照。','Follow-through provides clues about balance. Compare earlier frames too, since the final pose alone cannot measure contact force.']]
 ]
})


lesson('k',14,'C1',['牛顿定律与冲量','Newton’s laws and impulse'],{
 hook:['冰球从静止开始滑行。球杆已经离开，球为什么还能继续向前？','A puck starts moving from rest. Why does it keep moving once the stick is gone?'],
 key:['合力（net force）决定加速度，合力在一段时间里的冲量等于动量变化。','Net force determines acceleration. Net impulse over an interval equals the change in momentum.'],
 frames:[
  [['惯性','Inertia'],['惯性（inertia）让物体保持原来的运动状态。模拟冰面上忽略阻力，若冰球受到的合力为零，它会以原来的速度沿直线滑行。','Inertia is the tendency to maintain velocity. In a model with negligible resistance on level ice, zero net force means a moving puck keeps its speed and direction.']],
  [['力与加速','Forces'],['牛顿第二定律（F = ma）说明合力决定加速度。球杆推冰球，冰球同时反推球杆。第三定律中的这对力大小相等、方向相反，作用在不同物体上。','Newton’s second law links net force to acceleration. As a stick pushes a puck, the puck pushes back equally and oppositely. This third-law pair acts on two different objects.']],
  [['力随时间','Impulse'],['冲量（impulse）是力与时间图上的有向面积。模拟平均合力为 30 N，持续 0.02 s，冲量就是 0.60 N·s，等于动量变化。','Impulse is signed area on a force–time graph. A simulated average net force of 30 N for 0.02 s gives 0.60 N·s of impulse, the change in momentum.']]
 ],
 art:(i,en)=>{
  const t=loc(en)
  if(!i)return svg(title(t('相同时间，滑过相同距离','Equal distances in equal times'))+rect(24,163,472,41,sky,11)+
   many(4,j=>rect(46+121*j,143,51,22,navy,8)+arrow(58+121*j,117,115+121*j,117,green,3)+text(72+121*j,85,`${j} s`,navy))+
   caption('ΣF = 0      →      a = 0'))
  if(i===1)return svg(title(t('一对相互作用力','An interaction pair'))+
   path('M90 55 L148 182 Q152 195 171 195 L237 195',orange,22)+rect(248,181,87,25,navy,9)+rail(33,208,452)+
   arrow(237,139,112,139,orange,4)+arrow(257,139,382,139,green,4)+line(237,148,237,180,navy,1,'3 4')+line(257,148,257,177,navy,1,'3 4')+
   text(189,111,t('球对杆','On stick'),orange)+text(332,111,t('杆对球','On puck'),green)+caption(t('相等、反向，作用对象不同','Equal and opposite, on different objects')))
  return svg(title(t('恒定合力示例','Model with constant net force'))+rect(95,93,281,111,mint,0,green,2)+
   arrow(95,204,472,204)+arrow(95,204,95,49)+text(83,66,'N',navy,16,'end')+
   text(83,99,'30',navy,16,'end')+text(95,229,'0')+text(376,229,'0.02')+text(466,229,'s')+
   text(235,155,'0.60 N·s',green,24)+caption('J = F̄ × Δt = Δp'))
 },
 cards:[
  ['合力','Net force','同一物体受到的所有外力的矢量和。','Vector sum of all external forces acting on one object.'],
  ['动量','Momentum','质量与速度的乘积，有方向，单位为 kg·m/s。','Mass times velocity. It has direction and units of kg·m/s.'],
  ['冲量','Impulse','力随时间的累积作用，合冲量等于动量变化。','Force accumulated over time. Net impulse equals change in momentum.']
 ],
 quiz:[
  [['物体有向右速度，随后合力始终为零。它会怎样？','An object moves right and the net force stays zero. What follows?'],options('匀速向右|Constant velocity to the right','逐渐停下|Slow to a stop','向右加速|Speed up to the right','立即静止|Stop immediately'),['零合力对应哪个量为零？','Which quantity vanishes with zero net force?'],['加速度为零，所以速度保持原值。初速度可以不为零。','Zero acceleration leaves velocity unchanged. Initial velocity can be nonzero.']],
  [['球杆以 30 N 的力推冰球，为什么冰球仍可能加速？','The stick pushes the puck with 30 N. Why can the puck accelerate?'],options('反作用力在球杆上|The reaction acts on the stick','反作用力小于 30 N|The reaction is below 30 N','反作用力稍后才出现|The reaction comes later','两力都在冰球上|Both forces act on the puck'),['先只看冰球受到了哪些力。','Isolate the forces on the puck.'],['第三定律的力分属两个物体，求冰球合力时只算作用在冰球上的力。','The third-law pair acts on separate objects. Only forces on the puck contribute to its net force.']],
  [['模拟 0.20 kg 物体从静止受到 0.60 N·s 向右合冲量。末速度多大？','A simulated 0.20 kg object at rest receives a net impulse of 0.60 N·s to the right. Find the final speed.'],options('3 m/s','0.12 m/s','0.60 m/s','30 m/s'),['先用冲量得到动量变化，再看质量。','Use impulse for momentum change, then consider mass.'],['J = mΔv，所以 Δv = 0.60 ÷ 0.20 = 3 m/s。0.60 是冲量的数值。','J = mΔv gives Δv = 0.60 ÷ 0.20 = 3 m/s. The number 0.60 describes impulse.']]
 ]
})

lesson('k',15,'C1',['杠杆、力矩与稳定','Levers, torque and stability'],{
 hook:['同一只书包，屈肘拿在身边和伸远拿，为什么手臂的感觉不同？','Why does holding the same backpack farther from the elbow feel different from holding it close?'],
 key:['力矩（torque）取决于力和垂直力臂。判断静态平衡，还要看重心投影与支撑面的关系。','Torque depends on force and the perpendicular moment arm. Static balance also depends on where the centre of mass projects onto the base of support.'],
 frames:[
  [['找中间点','Lever class'],['支点（fulcrum）、阻力点和施力点谁在中间，就能区分三类杠杆。屈肘时，肱二头肌的施力点位于肘关节和手中负重之间，属于第三类。','The middle element identifies the lever class. In elbow flexion, the biceps applies effort between the elbow pivot and the load in the hand, making a third-class lever.']],
  [['计算力矩','Torque'],['力臂（moment arm）是转轴到力的作用线的垂直距离。模拟负重为 20 N，作用线距肘 0.30 m，产生的力矩大小就是 6 N·m。','The moment arm is the perpendicular distance from an axis to a force’s line of action. A 20 N load acting 0.30 m horizontally from the elbow produces 6 N·m of torque.']],
  [['判断稳定','Stability'],['物体静止且仅受重力和地面支持时，质心（centre of mass）的垂直投影越接近支撑边缘，向该侧倾倒前可移动的余量越小。','For a stationary object supported only by the floor under gravity, a centre of mass projected near an edge leaves less room to shift toward that edge before tipping.']]
 ],
 art:(i,en)=>{
  const t=loc(en)
  if(!i)return svg(title(t('哪一个在中间？','Which element is in the middle?'))+
   [[1,0,2],[0,2,1],[0,1,2]].map((a,j)=>{
    const y=79+64*j
    return text(47,y+6,['I','II','III'][j],navy,19)+line(106,y,433,y,navy,6)+
     a.map((v,k)=>{const x=106+163*k;return v===0?poly([[x,y],[x-15,y+22],[x+15,y+22]],purple):
     v===1?(j===0?arrow(x,y-23,x,y+22,green,4):arrow(x,y+22,x,y-23,green,4)):rect(x-14,y-26,28,26,orange,3)}).join('')
   }).join('')+text(89,270,t('▲ 支点','▲ Pivot'),purple)+text(258,270,t('↕ 施力','↕ Effort'),green)+text(428,270,t('■ 阻力','■ Load'),orange))
  if(i===1)return svg(title(t('简化的前臂模型','Simplified forearm'))+
   line(111,74,111,145,sand,24)+line(111,145,398,145,sand,24)+circle(111,145,11,purple,white,2)+
   line(112,78,398,78,green,3)+line(111,65,111,89,green,3)+line(398,65,398,89,green,3)+text(255,65,'0.30 m',green)+
   line(398,79,398,221,orange,1,'4 4')+arrow(398,145,398,219,orange,4)+text(441,192,'20 N',orange)+
   text(109,185,t('肘轴','Pivot'),purple)+caption('20 N × 0.30 m = 6 N·m'))
  return svg(title(t('重心投影到边缘还有多远？','How far is the projection from the edge?'))+
   [137,382].map((x,j)=>{
    const d=j?57:0
    return poly([[x-75,188],[x+75,188],[x+75+d,64],[x-75+d,64]],j?sand:mint,navy)+
     circle(x+d/2,126,8,purple)+line(x+d/2,126,x+d/2,221,purple,2,'5 4')+line(x-75,191,x+75,191,navy,6)+
     line(x+d/2,217,x+75,217,orange,4)+line(x+75,204,x+75,225,orange,2)
   }).join('')+caption(t('橙线越短，向右移动的余量越小','Shorter orange line, less room to the right')))
 },
 cards:[
  ['第三类杠杆','Third-class lever','施力点在支点与负载之间。','Effort lies between the pivot and the load.'],
  ['力臂','Moment arm','从转轴到力的作用线的垂直距离。','Perpendicular distance from the axis to the force’s line of action.'],
  ['支撑面','Base of support','物体与支撑物的接触点及其围成的区域。','The area defined by and between the points of support.']
 ],
 quiz:[
  [['支点在左，负载居中，施力点在右。属于哪类杠杆？','Pivot left, load middle, effort right. Which lever class?'],options('第二类|Class II','第一类|Class I','第三类|Class III','还要知道力的大小|Need force magnitudes'),['只看三个位置的顺序。','Consider only their order.'],['负载居中为第二类。第一类是支点居中，第三类是施力点居中。','A central load means class II. Class I has the pivot in the middle and class III has the effort there.']],
  [['20 N 的竖直力与转轴的水平距离从 0.30 m 变为 0.15 m。新力矩大小是多少？','A vertical 20 N force moves from 0.30 m to 0.15 m horizontally from a pivot. Find the new torque magnitude.'],options('3 N·m','6 N·m','12 N·m','0.3 N·m'),['力没变，垂直力臂变了多少？','How did the perpendicular arm change at constant force?'],['20 × 0.15 = 3 N·m，力臂减半，力矩也减半。','20 × 0.15 = 3 N·m. Halving the arm halves the torque.']],
  [['忽略前臂自重。负重产生 6 N·m 力矩，肌肉力臂为 0.04 m。静止时需多大肌肉力来抵消？','Ignore forearm weight. A load produces 6 N·m of torque. With a 0.04 m muscle moment arm, what force balances it?'],options('150 N','20 N','0.24 N','24 N'),['平衡要求绕肘的合力矩为零。','The net torque about the elbow must vanish.'],['F × 0.04 = 6，得 150 N。力臂不同，平衡时两个力的大小可以不同。','F × 0.04 = 6 gives 150 N. Different moment arms allow different forces to produce equal opposing torques.']]
 ]
})


function flight(angle,c){
 const a=angle*Math.PI/180,vx=10*Math.cos(a),vy=10*Math.sin(a),T=2*vy/9.8,scale=40
 const pt=t=>[47+scale*vx*t,218-scale*(vy*t-4.9*t*t)]
 const [x,y]=pt(T/2)
 return path('M'+pt(0).join(' ')+' Q'+x+' '+(2*y-218)+' '+pt(T).join(' '),c,3.5)+
  many(5,k=>circle(...pt(T*k/4),5,c,white,1))
}
lesson('k',16,'C1',['抛射与出手角度','Projectile motion'],{
 hook:['运动会上，球抛得越高就一定飞得越远吗？用相同出手速度比较三条路线。','At a school field day, does a higher throw always go farther? Compare three releases at the same speed.'],
 key:['忽略空气阻力，出手与落点等高且初速固定时，45° 的水平射程（range）最大。','With a fixed launch speed, equal launch and landing heights and no drag, a 45° launch gives maximum horizontal range.'],
 frames:[
  [['拆分速度','Components'],['把初速度（initial velocity）拆成水平和竖直两个分量。模拟初速为 10 m/s，仰角 30°，水平分量约 8.66 m/s，竖直分量为 5 m/s。','Split initial velocity into horizontal and vertical components. A 10 m/s launch at 30° above horizontal starts with about 8.66 m/s horizontally and 5 m/s vertically.']],
  [['观察顶点','Apex'],['只考虑重力（gravity），水平速度不变，竖直速度逐渐减到零再转向下。到达顶点时，球仍在向前走，加速度仍指向下方。','With only gravity acting, horizontal velocity stays constant. Vertical velocity falls to zero and then turns downward. At the apex, the ball still moves forward and accelerates downward.']],
  [['比较射程','Range'],['等高落地时，互余角（complementary angles）30° 和 60° 的射程都约为 8.84 m，45° 约为 10.20 m。若出手点更高，就要重新分析。','With equal endpoint heights, complementary angles of 30° and 60° both give about 8.84 m. At 45° the range is about 10.20 m. A higher release changes the comparison.']]
 ],
 art:(i,en)=>{
  const t=loc(en)
  if(!i){
   const x=107+135*Math.sqrt(3)
   return svg(title(t('初速度分解 · 30°','Launch components · 30°'))+arrow(107,210,x,210,blue,3)+arrow(x,210,x,75,orange,3)+
    arrow(107,210,x,75,green,4)+text(220,234,'8.66 m/s',blue)+text(394,151,'5 m/s',orange)+text(197,116,'10 m/s',green)+
    path('M159 210 A52 52 0 0 0 152.03 184',purple,2)+text(181,195,'30°',purple,15)+caption('vₓ = v cos θ     •     vᵧ = v sin θ'))
  }
  return svg(rail(31,220,458)+(i===1?
   title(t('顶点的两个方向','Directions at the apex'))+flight(45,green)+arrow(251,116,341,116,blue,3)+
   arrow(251,116,251,195,orange,3)+text(309,97,t('速度','Velocity'),blue)+text(314,182,t('重力','Gravity'),orange)+caption('vᵧ = 0 m/s      •      aᵧ = −9.8 m/s²'):
   title(t('模拟初速 10 m/s，起落等高','Model at 10 m/s, equal endpoint heights'))+flight(30,orange)+flight(45,green)+flight(60,purple)+
   text(115,82,'60°',purple)+text(305,101,'45°',green)+text(163,191,'30°',orange)+caption('30° / 60° ≈ 8.84 m       •       45° ≈ 10.20 m')))
 },
 cards:[
  ['水平速度','Horizontal velocity','在无空气阻力且只有重力的模型里保持不变。','Constant in a gravity-only model with no air resistance.'],
  ['顶点','Apex','轨迹最高点，竖直速度暂时为零。','The highest point, where vertical velocity is momentarily zero.'],
  ['射程','Range','从出手到落地的水平距离。','Horizontal distance from release to landing.']
 ],
 quiz:[
  [['斜抛的球在最高点哪个量为零？忽略空气阻力。','Which quantity is zero at the apex of an oblique throw without drag?'],options('竖直速度|Vertical velocity','水平速度|Horizontal velocity','重力加速度|Gravitational acceleration','总速率|Total speed'),['找出由上转下的分量。','Find the component that changes from up to down.'],['竖直速度过零时水平速度仍存在，重力仍向下。','Vertical velocity passes through zero while horizontal motion and downward gravity persist.']],
  [['初速水平分量 6 m/s，飞行 1.5 s，忽略阻力。水平距离多大？','Horizontal velocity is 6 m/s. Flight lasts 1.5 s. Find horizontal distance without drag.'],options('9 m','4 m','7.5 m','6 m'),['水平方向是匀速运动。','Horizontal motion has constant velocity.'],['6 × 1.5 = 9 m。这里使用的是水平速度。','6 × 1.5 = 9 m. Use the horizontal component throughout the flight.']],
  [['同速、无阻力、同高起落。哪一角度与 25° 射程相同且飞行更久？','At fixed speed and equal endpoint heights without drag, which angle matches the range of 25° with longer flight?'],options('65°','45°','75°','50°'),['寻找两个角加起来为直角的关系。','Look for a pair that adds to a right angle.'],['25° 与 65° 互余，65° 对应更大的竖直初速度和更长的飞行时间。','25° and 65° are complementary. The steeper launch has a larger initial vertical component and longer flight.']]
 ]
})

function person(x,y,h,c){
 return circle(x,y-h*.88,h*.105,c)+path(`M${x} ${y-h*.69}v${h*.33}`,c,h*.17)+
 path(`M${x-h*.21} ${y-h*.47}L${x} ${y-h*.68}L${x+h*.21} ${y-h*.47} M${x-h*.14} ${y}L${x} ${y-h*.38}L${x+h*.14} ${y}`,c,h*.075)
}
lesson('k',17,'C2',['成长与动作发展','Growth and motor development'],{
 hook:['同龄的两位新队员，接球经验相差很大。你会如何设计让两人都能参与的练习？','Two new teammates are the same age but have very different catching experience. How can a game include both?'],
 key:['动作发展（motor development）受成熟与经验共同影响，活动难度应考虑参与者当前的能力。','Maturation and experience shape motor development. Match activity demands to the participant’s current abilities.'],
 frames:[
  [['生命历程','Life stages'],['生长（growth）可以用身高等身体指标描述。从婴幼儿、儿童到青春期，再到成年和老年，动作控制也会变化。年龄相同，成熟进度可能不同。','Height is one measure of growth. Motor control also changes across infancy, childhood, adolescence, adulthood and later life. People of the same age can mature at different rates.']],
  [['能力来源','Influences'],['动作发展（motor development）包括平衡、移动和操控物体的能力变化。遗传和营养影响生长，练习机会、设施和同伴支持也影响技能发展。','Motor development includes changes in balance, movement and object control. Heredity and nutrition influence growth. Access to practice, facilities and supportive peers also shapes how skills develop.']],
  [['调整游戏','Adapt a game'],['设计接球游戏时，先确定任务要求（task demands）。初学者可用较大软球和较短距离，动作熟练后加入方向选择。为听障参与者提供视觉开始信号。','Identify the task demands. Beginners might start with a large soft ball and a short pass. Add direction choices as skill develops. A visible start signal can make play accessible to deaf participants.']]
 ],
 art:(i,en)=>{
  const t=loc(en)
  if(i===0)return svg(title(t('人生阶段示意图','Stages across the lifespan'))+
   many(5,j=>person(59+100*j,179,[57,89,121,130,123][j],[blue,green,orange,purple,navy][j])+
    text(59+100*j,215,[t('幼儿','Toddler'),t('儿童','Child'),t('青少年','Teen'),t('成年','Adult'),t('老年','Older adult')][j],navy,15))+
   caption(t('年龄相同，发展进度也可能不同','Same age, different developmental paths')))
  if(i===1)return svg(title(t('哪些因素会影响动作能力？','What shapes movement skills?'))+
   circle(260,140,65,mint)+person(260,187,100,green)+
   [t('遗传','Heredity'),t('营养','Nutrition'),t('练习机会','Practice'),t('同伴支持','Peer support')].map((s,j)=>{
    const x=j%2?430:90,y=j<2?87:191
    return rect(x-66,y-24,132,48,j<2?sky:sand,14)+text(x,y+5,s,navy,16)+arrow(x<260?161:359,y,x<260?196:324,y<140?117:163,navy,2)
   }).join('')+caption(t('生理与环境共同作用','Biology and environment interact')))
  return svg(title(t('一个目标，两种难度','One goal, two levels of challenge'))+person(88,192,117,green)+
   circle(135,130,19,sand,orange,2)+arrow(160,130,211,130,green)+person(258,192,117,green)+
   circle(302,130,11,sand,orange,2)+arrow(323,130,408,89,orange)+arrow(323,130,408,171,orange)+
   circle(438,80,20,'none',orange,3)+circle(438,180,20,'none',orange,3)+
   text(153,226,t('固定方向','Fixed direction'),green)+text(383,226,t('两个方向','Two directions'),orange)+
   caption(t('调整球的大小、距离与选择数量','Change ball size, distance or choices')))
 },
 cards:[
  ['生长','Growth','身体尺寸等可测量的变化。','Measurable changes in physical size.'],
  ['成熟','Maturation','身体系统逐步走向成熟的过程，个体进度不同。','Biological development toward maturity, with individual variation in timing.'],
  ['动作发展','Motor development','一生中动作控制和技能的变化。','Changes in motor control and skills across life.']
 ],
 quiz:[
  [['哪项直接记录身体生长？','Which measurement directly tracks physical growth?'],options('一年内身高变化|Height change over a year','接球次数|Catches made','平衡时间|Time balancing','传球准确率|Passing accuracy'),['区分身体尺寸和动作表现。','Distinguish size from performance.'],['身高直接描述身体尺寸。其余三项测量任务表现。','Height measures body size. The others measure task performance.']],
  [['同龄队员接球能力不同，最合理的下一步是什么？','Two same-age players catch differently. What is the most reasonable next step?'],options('了解练习经历与当前表现|Check experience and current performance','只按生日分配难度|Use birth dates alone','仅按身高分组|Group solely by height','断定差异来自遗传|Attribute the gap entirely to genes'),['哪些资料与眼前的动作直接相关？','Which information directly relates to this skill?'],['经验与当前表现有助于选择难度。年龄或身高无法单独预测接球水平。','Experience and observed performance guide task selection. Age or height alone cannot determine skill.']],
  [['接球比赛以哨声开始。怎样让听障学生获得相同的起步信息并保留接球目标？','A catching game starts with a whistle. How can a deaf player get the same start information while keeping the catching task?'],options('同时举起全场可见的旗子|Raise a visible flag at the same time','延长哨声|Use a longer whistle','先让别人开始|Let others start first','取消接球改成跑步|Replace catching with running'),['只改变阻碍参与的那一环。','Change the barrier to participation.'],['同步视觉信号让开始时间清楚，接球任务本身保持不变。','A simultaneous visual signal makes the start accessible while preserving the catching task.']]
 ]
})


lesson('k',18,'C2',['技能学习与反馈','Skill learning and feedback'],{
 hook:['羽毛球新手每次发球都要默念动作顺序。熟练队员却能边发球边观察对手，练习改变了什么？','A badminton beginner recites each step of a serve. An experienced player can watch the opponent while serving. What has practice changed?'],
 key:['随着动作逐渐自动化，反馈（feedback）可以从理解步骤转向调整细节和迁移技能。','As movement becomes more automatic, feedback can shift from understanding the steps to refining technique and transferring skills.'],
 frames:[
  [['认知阶段','Cognitive'],['在认知阶段（cognitive stage），学习者用大量注意力理解动作顺序。学低发球时，观察示范，再聚焦一个提示，例如让球贴近网带飞过。','In the cognitive stage, understanding the steps takes considerable attention. A learner watching a low serve might focus on one cue, such as sending the shuttle just above the net.']],
  [['联结阶段','Associative'],['联结阶段（associative stage）重在把步骤连贯起来。教练说“球落点长了半米”是结果反馈，说“触球时拍面上仰”是动作反馈。','The associative stage links movements more smoothly. “It landed half a metre long” gives knowledge of results. “The racket face tilted upward at contact” gives knowledge of performance.']],
  [['自动与迁移','Transfer'],['动作进入自动化阶段（autonomous stage）后，选手能把更多注意力放到对手身上。换学网球时，预判经验可能迁移，但不同器材和规则要求重新调整。','During the autonomous stage, attention can shift to the opponent. Anticipation may transfer to tennis, though different equipment and rules mean some movements must be adjusted.']]
 ],
 art:(i,en)=>{
  const t=loc(en)
  const net=line(257,111,257,209,navy,5)+line(246,111,268,111,white,4)
  const racket=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})">`+
   line(0,4,0,60,navy,6)+`<ellipse cx="0" cy="-8" rx="21" ry="29" fill="${mint}" stroke="${green}" stroke-width="3"/>`+
   many(3,j=>line(j*10-10,-30,j*10-10,13,green,1)+line(-16,j*12-21,16,j*12-21,green,1))+'</g>'
  if(i===0)return svg(title(t('一次只关注一个提示','One cue at a time'))+rail(35,210,448)+net+racket(100,146,37)+
   path('M120 124 Q300 37 402 206',orange,3,'none','6 5')+circle(253,93,6,orange)+
   arrow(211,53,243,83,purple,2)+text(135,66,t('过网高度','Net clearance'),purple,16)+caption(t('目标是让球贴网飞过','Aim just over the net')))
  if(i===1)return svg(title(t('两种反馈','Two types of feedback'))+
   rect(22,47,225,185,sky,15)+rect(272,47,225,185,sand,15)+target(134,122,57,blue)+
   circle(213,122,6,orange)+arrow(143,122,201,122,orange,3)+racket(390,115,30)+
   line(391,60,391,162,purple,2,'4 4')+text(134,211,t('结果 · 落点','Result · landing'),blue,16)+
   text(384,211,t('动作 · 拍面','Action · angle'),orange,16)+caption(t('球落在哪？触球时拍面怎样？','Where did it land? How was it hit?')))
  return svg(title(t('把预判经验带到新项目','Transfer anticipation to another game'))+
   racket(92,123,34)+arrow(165,125,336,125,green,4)+
   line(413,150,413,188,navy,9)+`<ellipse cx="413" cy="108" rx="35" ry="46" fill="${sand}" stroke="${orange}" stroke-width="4"/>`+
   many(5,j=>line(389+12*j,77,389+12*j,139,orange,1)+line(386,82+13*j,440,82+13*j,orange,1))+
   text(252,99,t('观察对手','Read the opponent'),green,16)+text(89,222,t('羽毛球','Badminton'))+text(413,222,t('网球','Tennis'))+
   caption(t('沿用观察经验，重新调整动作','Transfer the reading skill, adapt the action')))
 },
 cards:[
  ['结果反馈','Knowledge of results','关于最终效果的信息，例如落点和目标相差多少。','Information about outcomes, such as distance from the target.'],
  ['动作反馈','Knowledge of performance','关于动作过程的信息，例如触球瞬间的拍面方向。','Information about how a movement was performed, such as racket angle.'],
  ['技能迁移','Transfer of learning','已有技能对新任务的影响，可能有帮助，也可能有干扰。','How prior learning helps or interferes with a new task.']
 ],
 quiz:[
  [['学习者要边做边回忆每一步。最符合哪个阶段？','A learner consciously recalls each step. Which stage fits best?'],options('认知阶段|Cognitive','联结阶段|Associative','自动化阶段|Autonomous','技能迁移|Transfer'),['注意力主要放在理解步骤还是微调动作？','Is attention on the sequence or on refining the movement?'],['大量注意力用于理解步骤，符合认知阶段。迁移描述任务间的影响。','Conscious effort to understand the steps suggests the cognitive stage. Transfer describes effects between tasks.']],
  [['哪一句提供动作反馈？','Which statement gives knowledge of performance?'],options('触球时拍面向左|The racket faced left at contact','球落在边线外|The shuttle landed wide','你得了八分|You scored eight points','这局你赢了|You won the game'),['找描述身体或器材如何运动的那句。','Find the description of how the movement was made.'],['拍面朝向描述动作过程。落点、分数和胜负是结果。','Racket orientation describes technique. Landing position, score and victory report outcomes.']],
  [['怎样检验旧技能能否迁移到新的拦截任务？','Which test best examines transfer to a new interception task?'],options('比较随机分组接受相关或无关练习后在新任务的表现|Compare new-task scores after random assignment to related or unrelated practice','只看熟悉任务的进步|Measure only gains on the familiar task','只问喜欢哪个项目|Ask which sport feels more enjoyable','只统计练习次数|Count practice trials only'),['要观察新任务，还要有比较条件。','Measure the new task and include a comparison.'],['在练习量相当时，比较两组在新任务的成绩能检验迁移。旧任务提高只能说明原技能有进步。','With matched practice time, new-task performance can reveal transfer. Better scores on the old task alone show improvement only on that task.']]
 ]
})

})()
