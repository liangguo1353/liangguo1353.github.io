;(()=>{
'use strict'
const {svg,text:t,line:l,arrow:a,circle:c,rect:r,path:p,poly}=S
const ink='#18334b',vio='#6c40a7',pale='#ece3ff',teal='#007768',mint='#cff4e9',rust='#ac461b',sun='#ffdfb2',grey='#668096',grid='#bfcee2',white='#fff'
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const badge=(x,y,w,s,bg=pale,color=vio)=>r(x-w/2,y-18,w,36,bg,12)+t(x,y+6,s,color)
const person=(x,y,color)=>c(x,y-9,6,color)+p('M'+(x-10)+' '+(y+11)+'q0 -14 10 -14t10 14Z',color,1,color)
const fmt=(z,e)=>[z,e]
const ask=(z,e,opts,hz,he,wz,we)=>[fmt(z,e),opts,fmt(hz,he),fmt(wz,we)]
const frame=(z,e,zh,en)=>[[z,e],[zh,en]]
const chart=(x,y,w,h)=>l(x,y,x+w,y,ink,2)+l(x,y,x,y-h,ink,2)
const col=(x,y,w,h,color)=>r(x-w/2,y-h,w,h,color,2)
const header=title=>t(260,34,title,ink,20)
const word=(x,y,s,color=ink)=>t(x,y,s,color,18)
const axis=()=>times(6,j=>l(85,222-j*30,456,222-j*30,grid,1,'4 6')+t(60,228-j*30,j*2,grey,15))
const people=(x,y,color)=>times(6,j=>person(x+j%3*32,y+Math.floor(j/3)*36,color))


lesson('p',1,'Methods',['相关与因果','Correlation and causation'],{
hook:['多伦多一所高中发现，常去图书馆的学生阅读分数较高。多加几次自习就能让分数上升吗？','Students who visit a Toronto school library more often score higher in reading. Would extra visits raise scores?'],
key:['相关（correlation）描述两个变量怎样一起变化。要推断因果，得看研究怎样设计。','Correlation describes how variables move together. Causal claims depend on the design of the study.'],
frames:[
frame('观察关联','Spot a link','每个点代表一位学生。到馆次数越多，分数往往越高，这是正相关（positive correlation）。阅读兴趣也可能同时影响两者。','Each dot represents a student. Frequent visitors tend to score higher, a positive correlation. A third variable, such as interest in reading, might explain both.'),
frame('定义变量','Define variables','把“阅读表现”的操作性定义（operational definition）定为十分钟内答对的题数。实验里操纵的是额外自习次数，测量的是答对题数。','Define reading performance as the number of correct answers in ten minutes. This operational definition makes it measurable. The experiment varies extra visits and measures correct answers.'),
frame('分组检验','Assign groups','随机抽样决定邀请谁。取得知情同意并保护隐私后，随机分配（random assignment）决定谁多自习两次，有助于平衡原有差异。','Random sampling concerns who is invited. With informed consent and privacy protections, randomly assign participants to two extra sessions or none. Random assignment helps balance pre-existing differences.')
],
art(i,en){
 const v=(z,e)=>en?e:z
 if(!i)return svg(header(v('模拟数据 · 每周到馆次数','Simulated weekly visits'))+
 axis()+chart(85,222,371,161)+times(6,j=>t(106+66*j,246,j,grey,16))+
 [[0,2],[0,5],[1,4],[1,6],[2,5],[2,3],[3,6],[3,8],[4,9],[4,6],[5,9],[5,8]].map(([x,y])=>c(106+x*66,222-y*15,6,vio)).join('')+
 l(106,171,436,93,teal,3,'6 7')+t(98,55,v('分数','Score'),grey,15)+t(266,275,v('到馆次数','Visits'),ink))
 if(i===1)return svg(header(v('两组用同一张阅读测验','Use the same reading test'))+
 c(116,141,65,white,vio,4)+times(12,j=>l(116+Math.cos(j*Math.PI/6)*53,141+Math.sin(j*Math.PI/6)*53,116+Math.cos(j*Math.PI/6)*59,141+Math.sin(j*Math.PI/6)*59,grey,2))+
 p('M116 141L155 118A45 45 0 0 0 116 96Z',vio,2,pale)+l(116,141,155,118,vio,3)+c(116,141,4,vio)+
 a(206,140,263,140,teal)+r(290,66,168,152,white,15,grid)+times(5,j=>r(311,80+j*27,17,17,j===2?sun:mint,4)+p(j===2?'M315 139l9 9m-9 0l9 -9':`M315 ${89+j*27}l4 4l6 -9`,j===2?rust:teal,2)+l(344,89+j*27,432,89+j*27,grid,4))+
 badge(116,258,150,v('限时 10 分钟','10 minutes'))+badge(373,258,185,v('计答对题数','Count correct'),mint,teal))
 return svg(header(v('随机分配 · 模拟实验','Random assignment · model'))+
 r(19,83,170,120,pale,16)+times(12,j=>person(37+(j%6)*27,120+Math.floor(j/6)*37,vio))+
 a(199,137,290,82,teal)+a(199,150,290,204,rust)+r(304,50,170,80,mint)+people(358,72,teal)+r(304,165,170,80,sun)+people(358,187,rust)+
 t(101,230,v('12 位参与者','12 participants'))+t(390,151,v('额外 2 次','2 extra visits'),teal)+t(390,268,v('无额外自习','No extra visits'),rust))
},
cards:[
['混淆变量','Confounding variable','随自变量系统变化、也可能影响结果的其他因素。','Another factor that varies systematically with the independent variable and might explain the result.'],
['随机抽样','Random sampling','从目标人群中随机选人，有助于提高代表性。','Chance selection from the target population supports representativeness.'],
['随机分配','Random assignment','随机决定参与者进入哪个实验组，降低组间原有差异的影响。','Assigning participants to conditions by chance reduces systematic differences between groups.']
],
quiz:[
ask('哪项是“专注”的操作性定义？','Which is an operational definition of attention?',[
 ['五分钟内漏掉的目标数','Number of missed targets in five minutes'],['保持清醒的能力','The ability to stay alert'],['认真听讲的状态','A state of careful listening'],['学习时投入的程度','Level of engagement while studying']
],'另一位研究者能照着它直接计分吗？','Could another researcher score it directly?','固定时间和计分规则让“专注”可以测量。“投入程度”仍需要明确的量尺。','A time window and a scoring rule make attention measurable. Engagement still needs a specified measure.'),
ask('学生自行决定是否去自习。自习组成绩较好，哪种说法最稳妥？','Students choose whether to attend study sessions. Attendees score higher. Which claim is defensible?',[
 ['两者相关，可能还有自选偏差','There is an association and possible self-selection bias'],['额外自习一定提高了成绩','Extra study sessions caused the gain'],['高分一定使人去自习','Higher scores caused attendance'],['自选分组排除了动机差异','Self-selection eliminated motivation differences']
],'分组前两组的动机会一样吗？','Might motivation differ before the sessions?','自选者可能原本动机就强。没有控制这种差异，不能据此断定因果方向。','More motivated students might choose to attend. Without controlling for that difference, the association cannot establish causality.'),
ask('一所学校的志愿者被随机分到两种阅读法，其他条件相同。研究设计的主要优点是什么？','Volunteers at one school are randomly assigned to two reading methods under otherwise identical conditions. What does this strengthen?',[
 ['在该样本内比较方法的因果效应','Causal comparison of methods within the sample'],['对全国学生的代表性','Representation of all students nationwide'],['保证两组起点完全相同','A guarantee of identical starting scores'],['免除取得知情同意的必要','An exemption from informed consent']
],'仔细区分谁来参加和参加后如何分组。','Separate recruitment from group allocation.','随机分组减少系统性差异，但志愿者仍来自同一所学校。推广到全国还需代表性证据。','Random allocation reduces systematic differences. A volunteer sample from one school still has limited generalizability.')
]
})


lesson('p',2,'Methods',['看懂数据与 AAQ','Data and the AAQ'],{
hook:['两组学生平均都记住了四个词，成绩真的一样吗？先画出每个人的分数，再写文章分析题。','Two groups each recalled four words on average. Did they perform alike? Plot individual scores before writing an Article Analysis Question response.'],
key:['文章分析题（AAQ）要把统计量放回研究情境，说明结果支持什么，又不能说明什么。','For an Article Analysis Question, explain the statistic in context and identify what the evidence can and cannot support.'],
frames:[
frame('中心位置','Centre','模拟得分为 2、3、3、4、8，平均数是 4，中位数（median）是排在中间的 3。高分把均值往右拉，众数仍是 3。','The simulated scores are 2, 3, 3, 4 and 8. The mean is 4 and the median, the middle value, is 3. The high score pulls the mean rightward. The mode is 3.'),
frame('离散程度','Spread','模拟 A 组为 3、4、5，B 组为 1、4、7，均值都是 4。B 组的数离均值更远，标准差（standard deviation）更大。','Simulated group A scores 3, 4 and 5. Group B scores 1, 4 and 7. Both means are 4, but B has a larger standard deviation because its scores spread farther from the mean.'),
frame('写出证据','Use evidence','模拟研究里，自测组平均回忆 7 词，重读组 5 词。AAQ 可写“自测组平均多记 2 词，支持自测优势的假设”。差值本身不能证明统计显著（significance）。','In a simulated study, self-testers recalled 7 words on average versus 5 for rereaders. The 2-word advantage supports the prediction that self-testing helps recall. The difference alone cannot establish statistical significance.')
],
art(i,en){
 const v=(z,e)=>en?e:z
 const axisX=y=>l(78,y,474,y,grid,2)+times(9,n=>l(95+n*45,y,95+n*45,y+6,grey,2)+t(95+n*45,y+26,n,ink,16))
 if(!i)return svg(header(v('模拟得分 · 点图','Simulated scores · dot plot'))+axisX(196)+
 [2,3,3,4,8].map((n,j)=>c(95+n*45,j===2?151:178,11,n===8?rust:vio)).join('')+
 badge(149,78,148,v('中位数 3','Median 3'))+a(187,99,226,134,vio)+badge(361,78,144,v('平均数 4','Mean 4'),mint,teal)+a(330,99,278,155,teal)+
 t(262,267,v('每个点代表一位学生','One dot per student'),grey))
 if(i===1)return svg(header(v('均值相同，分布不同 · 模拟','Same mean, different spread · model'))+
 l(275,55,275,242,vio,2,'4 5')+[[3,4,5],[1,4,7]].map((data,j)=>{
 const y=110+106*j,color=j?teal:vio
 return axisX(y)+word(43,y-10,j?'B':'A',color)+l(95+data[0]*45,y-17,95+data[2]*45,y-17,color,3)+data.map(n=>c(95+n*45,y-17,10,color)).join('')
 }).join('')+t(260,275,v('B 组的标准差更大','B has the larger standard deviation'),teal))
 return svg(header(v('平均回忆词数 · 模拟研究','Mean words recalled · simulation'))+axis()+chart(85,222,371,158)+
 col(180,222,77,75,teal)+col(358,222,77,105,vio)+t(180,137,5,teal,20)+t(358,105,7,vio,20)+
 l(222,147,303,147,rust,2,'4 4')+l(251,117,305,117,rust,2,'4 4')+a(268,147,268,118,rust)+t(262,98,'+2',rust,20)+
 word(180,252,v('重读','Reread'))+word(358,252,v('自测','Self-test')))
},
cards:[
['离群值','Outlier','远离多数观测的值，常对均值影响较大。','A value far from most observations. It can strongly affect the mean.'],
['效应量','Effect size','衡量组间差异或关联有多大，可用原单位或标准化单位表示。','A measure of the magnitude of a difference or association, in raw or standardized units.'],
['统计显著性','Statistical significance','在零假设和模型假定下，观测结果达到预设的罕见程度，不等于效应很大。','The result meets a threshold for being unusual under a null model. It need not be large.']
],
quiz:[
ask('模拟分数 1、4、4、5、11 的中位数是多少？','What is the median of simulated scores 1, 4, 4, 5, 11?',[
 ['4','4'],['5','5'],['10','10'],['11','11']
],'排序后找到中间的位置。','Find the middle position in the ordered list.','第三个数是 4。均值才是 25 除以 5 得到的 5。','The third score is 4. Dividing 25 by 5 gives the mean of 5.'),
ask('两组模拟测验均分都是 70。甲组标准差 4，乙组 12。可以得出什么？','Two simulated groups both average 70. Group A has a standard deviation of 4 and B of 12. What follows?',[
 ['乙组成绩更分散','B has more variable scores'],['乙组平均分更高','B has a higher mean'],['甲组人数更少','A has fewer students'],['两组最高分相同','The two groups have the same maximum']
],'这个统计量衡量位置还是分散程度？','Does this statistic describe location or spread?','乙组标准差大，成绩整体更分散。标准差不能单独告诉你人数或最高分。','The larger standard deviation indicates more spread in B. It tells us neither sample size nor the highest score.'),
ask('模拟调查中，听歌组平均记住 6 词，安静组 8 词，学生自行选择环境。哪句适合 AAQ？','In a mock survey, students choose music or silence. The music group recalls 6 words on average and the quiet group 8. Which AAQ sentence is justified?',[
 ['安静组平均多记 2 词，与预测一致','The quiet group averaged 2 more words, consistent with the prediction favouring silence'],['每个学生都多记了 2 词','Every student recalled 2 more words'],['差 2 词证明统计显著','The two-word gap proves statistical significance'],['安静使记忆力必然提高','Silence necessarily improves memory']
],'区分组平均、个体和因果。','Distinguish a group average from an individual or causal claim.','把 8 − 6 和回忆任务联系起来即可。自选分组限制因果解释，单凭均值也看不出显著性。','The means show a 2-word difference. Self-selection limits causal inference, and means alone do not show significance.')
]
})


lesson('p',3,'U1',['神经元怎样传递信号','How neurons signal'],{
hook:['冰球场边的哨声越来越响。神经元会把每个电脉冲放大，还是改变发放的节奏？','A whistle gets louder at the rink. Does a neuron enlarge its electrical spikes or change how often it fires?'],
key:['单个动作电位（action potential）遵循全或无原则，刺激强度可以通过发放频率来编码。','Each action potential follows the all-or-none principle. Firing rate can help encode stimulus intensity.'],
frames:[
frame('整合输入','Integrate','树突（dendrites）接收信号。兴奋性与抑制性输入在神经元内整合，轴突起始处达到阈值时就会触发动作电位。','Dendrites receive signals. A neuron integrates excitatory and inhibitory inputs. When the beginning of its axon reaches threshold, an action potential starts.'),
frame('传导脉冲','Fire','每次放电后有不应期（refractory period），限制了发放频率。同一神经元受到更强刺激时，可能在相同时间内发放更多次，脉冲高度大致相同。','A refractory period after each spike limits firing rate. With stronger stimulation, the same neuron may fire more often in the same time window, with roughly equal spike heights.'),
frame('跨越突触','Cross the gap','在化学突触（synapse），递质从末梢释放，结合下一细胞的受体。有些递质由释放端再摄取，帮助结束这次信号。','At a chemical synapse, the terminal releases neurotransmitters, which bind to receptors on the next cell. Some are taken back into the releasing neuron through reuptake, helping end the signal.')
],
art(i,en){
 const v=(z,e)=>en?e:z
 if(!i)return svg(header(v('信号从左向右传递','A signal travels left to right'))+
 p('M135 150L83 92L61 61M83 92L44 98M135 150L47 143M68 145L40 168M135 150L84 204L44 199M84 204L62 233M135 150H405L448 108M407 150L452 150M405 150L448 196',vio,8)+
 c(136,150,39,pale,vio,4)+c(132,149,17,vio)+
 times(4,j=>r(197+53*j,134,41,32,mint,14,teal,2))+[108,150,196].map(y=>c(450,y,8,vio)).join('')+
 t(75,269,v('树突','Dendrites'),vio)+t(274,225,v('轴突','Axon'),teal)+a(210,193,350,193,teal)+
 t(280,75,v('髓鞘','Myelin'),teal)+l(281,84,272,125,teal)+t(437,235,v('末梢','Terminals'),vio))
 if(i===1)return svg(header(v('相同时间内的放电示意','Spikes in equal time intervals'))+
 [2,5].map((n,j)=>{
 const y=132+110*j
 return l(126,y,475,y,grid)+l(126,y-21,475,y-21,rust,1.8,'5 5')+
 word(70,y-27,j?v('较强','Stronger'):v('较弱','Weaker'),j?teal:vio)+
 p('M126 '+y+times(n,k=>` H${148+k*325/n}l5 -21l6 -42l8 72l12 -9`)+'H475',j?teal:vio,3.5)+t(495,y-54,v('阈值','Threshold'),rust,14,'end')
 }).join('')+t(290,278,v('时间 →','Time →'),grey))
 return svg(header(v('化学突触放大图','Chemical synapse · enlarged'))+
 p('M84 54V74Q84 125 161 125H355Q431 125 431 74V54',vio,3,pale)+p('M84 263V231Q84 210 117 210H399Q431 210 431 231V263',teal,3,mint)+
 times(3,j=>c(141+j*64,87,21,white,vio)+c(136+j*64,84,5,rust)+c(148+j*64,92,5,rust))+
 times(3,j=>p(`M${134+j*67} 194v7q12 20 24 0v-7`,teal,5)+c(146+j*67,193-j*21,6,rust))+
 a(179,133,179,178,rust)+a(350,181,350,112,vio)+c(350,193,6,rust)+t(368,92,v('再摄取','Reuptake'),vio)+
 t(99,161,v('释放','Release'),rust)+t(260,244,v('下一细胞的受体','Receptors on the next cell'),teal))
},
cards:[
['阈值','Threshold','足以启动动作电位的膜电位水平。','The membrane potential needed to trigger an action potential.'],
['髓鞘','Myelin sheath','包裹部分轴突的绝缘层，让信号传导更快。','An insulating covering on parts of an axon that speeds conduction.'],
['再摄取','Reuptake','释放递质的细胞把特定递质从突触间隙重新吸收。','The releasing cell takes certain transmitters back from the synaptic gap.']
],
quiz:[
ask('在典型神经元中，哪个结构主要接收来自其他神经元的输入？','In a typical neuron, which structures mainly receive inputs from other neurons?',[
 ['树突','Dendrites'],['轴突末梢','Axon terminals'],['髓鞘','Myelin sheaths'],['突触小泡','Synaptic vesicles']
],'沿图从信号接收端开始找。','Trace the diagram from the receiving side.','树突接收输入，轴突末梢则通常向下一个细胞传递信息。','Dendrites receive inputs. Axon terminals typically send signals to another cell.'),
ask('模拟记录里，同一个神经元每秒从发放 4 次变成 12 次。哪项符合全或无原则？','In a model, one neuron goes from 4 to 12 spikes per second. Which fits the all-or-none principle?',[
 ['发放频率改变，单次幅度相近','The rate changes but spike size stays similar'],['每个脉冲变为三倍高','Each spike triples in height'],['神经元不再需要达到阈值','The neuron no longer needs to reach threshold'],['发放后不再有不应期','The refractory period disappears']
],'次数和幅度是两个不同的量。','Number and amplitude are different measures.','发放次数变为三倍。全或无描述的是每次动作电位，不是每秒的次数。','The firing rate triples. All-or-none describes each spike, not the number of spikes per second.'),
ask('模型中的递质被释放后，一部分回到了原来的末梢。这个过程叫什么？','In a model, some released transmitter returns to the original terminal. What is this process?',[
 ['再摄取','Reuptake'],['感官换能','Sensory transduction'],['去极化','Depolarization'],['受体结合','Receptor binding']
],'留意递质回到了哪一个细胞。','Which cell takes the transmitter back?','递质被释放端收回属于再摄取。受体结合描述的是递质与受体相连。','Return to the releasing terminal is reuptake. Receptor binding means attaching to a receptor.')
]
})


lesson('p',4,'U1',['大脑、身体与经验','Brain, body and experience'],{
hook:['守门员看球、判断方向、抬起手套，赛后心跳慢下来。哪些系统一起完成了这次扑救？','A goalie tracks the puck, chooses a direction and raises a glove. After play, the heartbeat slows. Which systems were at work?'],
key:['中枢与外周神经系统（CNS 与 PNS）协作，把感觉、判断、动作和身体调节连在一起。','The central and peripheral nervous systems coordinate sensation, decisions, movements and bodily regulation.'],
frames:[
frame('脑区合作','Brain regions','侧视图中，枕叶（occipital lobe）处理视觉信息，额叶参与计划和随意运动，小脑协调动作与平衡。扑球依赖多个脑区组成的网络。','In this side view, the occipital lobe processes vision. The frontal lobe contributes to planning and voluntary movement. The cerebellum supports coordination and balance. A save depends on a network.'),
frame('神经分工','Body control','脑和脊髓构成中枢。外周的躯体系统控制随意抬手，自主神经系统（autonomic system）调节心脏。交感活动加快心跳，副交感活动使其放慢。','The brain and spinal cord form the central nervous system. Peripheral somatic nerves direct a voluntary glove lift. Autonomic signals regulate the heart, with sympathetic activity speeding it up and parasympathetic activity slowing it.'),
frame('练习与发展','Experience','双胞胎可能继承相近的特征，训练经验却不同。神经可塑性（plasticity）允许脑网络随经验改变，所以某次扑救的表现不能只归因于基因。','Twins may inherit similar traits but have different training histories. Neural plasticity allows networks to change with experience. A single save cannot tell us how much was due to genes.')
],
art(i,en){
 const v=(z,e)=>en?e:z
 if(!i)return svg(header(v('左侧视图 · 面朝左','Left side · facing left'))+
 p('M247 173Q259 211 261 251L288 252L274 181Z',grey,2,'#d7e1f0')+
 p('M270 165Q364 133 373 194Q344 246 279 221Z',rust,3,sun)+
 times(4,j=>p(`M${289+j*3} ${191+j*7}q32 8 60 -8`,rust,1.8))+
 p('M129 195Q91 151 137 105Q177 51 265 62Q357 59 389 131Q425 195 350 190Q300 183 269 205Q217 239 185 192Z',grey,3,'#dbe6f5')+
 p('M129 195Q91 151 137 105Q177 51 245 62L224 110L229 151Q175 155 185 192Z',vio,2,pale)+
 p('M345 180Q344 144 369 101Q423 150 389 182Q378 196 345 180Z',teal,2,mint)+
 p('M151 146Q134 133 160 119Q199 121 190 92M202 184Q241 155 294 164M262 82Q234 137 274 124Q290 113 307 139M298 91Q323 88 334 111',grey,2.5)+
 t(59,108,v('额叶','Frontal'),vio)+l(82,119,144,136,vio)+t(443,75,v('枕叶','Occipital'),teal)+l(439,86,378,140,teal)+
 t(403,257,v('小脑','Cerebellum'),rust)+l(386,237,343,215,rust))
 if(i===1)return svg(header(v('中枢指挥，外周连接','Central control, peripheral links'))+
 badge(260,78,206,v('脑和脊髓','Brain + spinal cord'))+a(220,101,132,133,vio)+a(300,101,388,133,vio)+
 badge(130,159,174,v('躯体神经','Somatic'),mint,teal)+badge(390,159,180,v('自主神经','Autonomic'),sun,rust)+
 a(130,182,130,214,teal)+a(390,182,390,214,rust)+
 p('M72 249L126 249L169 215',teal,13)+c(126,249,8,white,teal)+c(172,212,10,teal)+
 p('M390 254C347 232 370 200 390 226C410 200 433 232 390 254Z',rust,2,'#ff9e92')+
 t(130,280,v('抬手套','Lift the glove'),teal)+t(390,280,v('调节心跳','Regulate heart rate'),rust))
 const net=(x,weight)=>[[0,152],[72,93],[72,152],[72,211],[144,152]].map(([dx,y],j)=>j>0&&j<4?l(x,152,x+dx,y,teal,weight[j-1])+l(x+dx,y,x+144,152,teal,weight[j-1]):'').join('')+[[0,152],[72,93],[72,152],[72,211],[144,152]].map(([dx,y])=>c(x+dx,y,12,pale,vio,3)).join('')
 return svg(header(v('连接强度变化示意','Model of changing connections'))+net(38,[3,3,3])+net(338,[1,8,2])+a(215,152,305,152,vio)+t(260,126,v('经验','Experience'),vio)+t(260,270,v('线条越粗，代表连接越强','Thicker lines represent stronger connections'),teal))
},
cards:[
['小脑','Cerebellum','参与动作协调、平衡和运动学习。','Supports coordination, balance and motor learning.'],
['交感与副交感','Sympathetic vs. parasympathetic','自主系统的两个分支。前者常动员能量，后者常支持恢复。','Two autonomic branches. One often mobilizes resources, the other supports recovery.'],
['神经可塑性','Neural plasticity','神经系统随经验等因素改变连接和功能的能力。','The nervous system’s ability to change its connections and functions with experience.']
],
quiz:[
ask('守门员分析冰球的视觉轮廓，哪一脑叶最直接参与早期皮层视觉加工？','Which lobe is most directly involved in early cortical processing of the puck’s outline?',[
 ['枕叶','Occipital'],['额叶','Frontal'],['顶叶','Parietal'],['颞叶','Temporal']
],'回想图中大脑后方的区域。','Think of the region at the back of the brain.','初级视觉皮层位于枕叶。额叶参与选择动作。','The primary visual cortex lies in the occipital lobe. The frontal lobe contributes to choosing an action.'),
ask('赛后心率逐渐放慢，哪一分支最直接产生这种减速作用？','After play, which branch directly acts to slow the heart?',[
 ['副交感神经','Parasympathetic'],['交感神经','Sympathetic'],['躯体运动神经','Somatic motor'],['视觉感觉神经','Visual sensory']
],'这是自动调节还是随意动作？','Is this automatic regulation or a voluntary action?','副交感活动能使心率下降。躯体运动神经主要控制骨骼肌。','Parasympathetic activity can slow the heart. Somatic motor nerves primarily control skeletal muscle.'),
ask('同卵双胞胎中，练习较多的一人接球更准。哪种结论最合适？','One identical twin practises more and catches more accurately. What is a reasonable interpretation?',[
 ['结果与经验影响技能相符，但不能单独证明因果','The result fits an influence of experience but cannot prove causation alone'],['基因不影响任何技能','Genes never affect skill'],['练习是二人唯一的差异','Practice is their only difference'],['神经连接一生不变','Neural connections never change']
],'这一对双胞胎的其他经历都控制好了吗？','Were all other experiences controlled?','差异与可塑性相容，但一个观察案例无法排除其他环境差异。','The difference is consistent with plasticity. One observation cannot rule out other environmental differences.')
]
})


lesson('p',5,'U1',['睡眠节律与阶段','Sleep rhythms and stages'],{
hook:['越接近天亮，梦的故事似乎越长。睡眠是一整晚都处在同一种状态吗？','Dreams can feel longer toward morning. Does the brain stay in one state all night?'],
key:['昼夜节律（circadian rhythm）调节睡醒时机，一夜里又有多个睡眠周期。','Circadian rhythms help time sleep and waking. Multiple sleep cycles unfold within a night.'],
frames:[
frame('生物钟','Body clock','接近 24 小时的昼夜节律受光照同步。下丘脑中的视交叉上核（SCN）接收光照信息，帮助协调褪黑素分泌的时间。','Light synchronizes a roughly 24-hour rhythm. The suprachiasmatic nucleus (SCN) in the hypothalamus receives light information and helps coordinate the timing of melatonin release.'),
frame('进入深睡','NREM','非快速眼动睡眠（NREM）分为三期。N1 时刚入睡，N2 可见短促的睡眠纺锤波，N3 时脑电图中明显出现高幅慢波。','Non-REM sleep has three stages. N1 marks the transition into sleep. N2 features brief bursts called sleep spindles. N3 features prominent slow, high-amplitude brain waves.'),
frame('周期交替','REM cycles','快速眼动睡眠（REM）时脑活动较活跃，多数骨骼肌张力很低。图中后段 REM 较长，可以解释清晨梦境，但其他阶段也可能做梦。','REM sleep combines active brain patterns with reduced muscle tone. Longer REM periods late in the night help explain morning dreams. Dreams can also occur outside REM.')
],
art(i,en){
 const v=(z,e)=>en?e:z
 if(!i)return svg(header(v('24 小时节律示意','A 24-hour rhythm'))+
 p('M62 149A83 83 0 0 1 228 149Z',sun,1,sun)+p('M62 149A83 83 0 0 0 228 149Z',pale,1,pale)+c(145,149,83,'none',vio,3)+
 c(145,106,18,'#e5872c')+c(145,189,21,vio)+c(155,183,18,pale)+t(145,60,'12:00')+t(145,260,'00:00')+
 a(250,148,295,148,vio)+badge(398,81,147,v('光照','Light'),sun,rust)+a(398,105,398,124,vio)+badge(398,149,147,'SCN')+a(398,173,398,195,vio)+badge(398,221,175,v('身体节律','Body rhythms'),mint,teal))
 if(i===1)return svg(header(v('脑电活动示意','Illustrative EEG patterns'))+times(3,j=>{
 const y=87+j*74
 return t(54,y+6,'N'+(j+1),vio)+l(87,y,466,y,grid,1)+p(times(381,k=>{
 const spindle=Math.exp(-(((k-170)/42)**2))
 return (k?'L':'M')+(87+k)+' '+(y+(j===2?26*Math.sin(k/14):j===1?6*Math.sin(k/5)+22*spindle*Math.sin(k):9*Math.sin(k/4)+4*Math.cos(k/1.9))).toString()
 }),j===1?teal:vio,2)
 })+t(274,284,v('横向是时间','Time →'),grey))
 const rows=['REM','N1','N2','N3'],seq=[[1,1],[2,3],[3,5],[2,2],[0,1],[2,3],[3,4],[2,3],[0,2],[2,4],[3,2],[2,3],[0,3],[2,5],[1,1],[2,2],[0,4]]
 let x=83
 return svg(header(v('一夜四个周期 · 示意','Four illustrative cycles'))+rows.map((name,j)=>t(45,79+j*51,name,j?vio:teal)+l(83,73+j*51,471,73+j*51,grid,1)).join('')+
 seq.map(([phase,n],j)=>{const y=73+51*phase,body=l(x,y,x+n*8,y,phase?vio:teal,phase?5:10)+(j<seq.length-1?l(x+n*8,y,x+n*8,73+51*seq[j+1][0],vio,2):'');x+=n*8;return body}).join('')+
 t(93,269,v('入睡','Asleep'))+t(445,269,v('清晨','Morning')))
},
cards:[
 ['昼夜节律','Circadian rhythm','大约 24 小时重复一次的生理节律。','A biological rhythm that repeats roughly every 24 hours.'],
 ['睡眠纺锤波','Sleep spindle','短暂的快速脑波，是识别 N2 的线索。','A brief burst of fast brain activity characteristic of N2.'],
 ['快速眼动反弹','REM rebound','REM 被压缩后，随后睡眠中 REM 增加的倾向。','An increase in REM sleep after a period of reduced REM.']
],
quiz:[
ask('哪项描述接近一天的规律？','Which term refers to a roughly daily pattern?',[
 ['昼夜节律','Circadian rhythm'],['睡眠纺锤波','Sleep spindle'],['不应期','Refractory period'],['快速眼动反弹','REM rebound']
],'注意题目中的时间尺度。','Focus on the time scale.','昼夜节律约 24 小时。纺锤波只持续很短时间。','A circadian rhythm lasts roughly 24 hours. A spindle is a brief burst.'),
ask('某段睡眠脑电图出现明显的高幅慢波。最符合哪个阶段？','A sleep recording shows prominent high-amplitude slow waves. Which stage best fits?',[
 ['N3','N3'],['N1','N1'],['N2','N2'],['REM','REM']
],'观察图中波峰间隔最大的那一行。','Look for the widest gaps between peaks.','N3 的标志是慢波。睡眠纺锤波则提示 N2。','Slow waves characterize N3. Sleep spindles suggest N2.'),
ask('接近清晨时，脑电活动较活跃，眼球快速运动，骨骼肌张力很低。最合理的判断是？','Near dawn, a recording shows active brain waves, rapid eye movements and low skeletal muscle tone. What is most likely?',[
 ['处在 REM 期','The person is in REM'],['已完全清醒','The person is fully awake'],['处在深睡 N3 期','The person is in deep N3 sleep'],['仅凭这些就能确定梦的内容','These signs reveal the exact dream']
],'综合眼动、脑电与肌肉三条线索。','Combine evidence from the eyes, brain and muscles.','这组特征符合 REM。仅凭脑活动活跃就判定清醒会忽略肌肉和眼动证据。','These clues jointly indicate REM. Relying on active brain waves alone ignores the muscle and eye evidence.')
]
})


lesson('p',6,'U1',['感觉与阈值','Sensation and thresholds'],{
hook:['演出开始前能听见同伴低语，音乐响起后就听不清了。察觉声音和察觉音量变化有什么区别？','A whisper is audible before the concert. How does detecting a sound differ from noticing a change in its intensity?'],
key:['绝对阈限（absolute threshold）看能否察觉刺激，差别阈限看能否察觉变化。','An absolute threshold concerns detection. A difference threshold concerns detecting a change.'],
frames:[
frame('感觉换能','Transduction','声波使耳蜗中的结构振动，毛细胞把机械变化转成电信号。视觉中，视网膜的感光细胞也会换能（transduction），把光转为神经系统能处理的信号。','Cochlear hair cells convert mechanical changes from sound into electrical signals. Retinal photoreceptors do the same with light. This conversion of physical energy into biological signals is transduction.'),
frame('察觉刺激','Detection','模拟听觉实验中，强度为 3 时，十次里有五次听到。达到 50% 察觉率的刺激强度，就是这里的绝对阈限（absolute threshold）。','In this simulated hearing task, a sound at intensity 3 is heard on five out of ten trials. The intensity detected half the time marks the absolute threshold.'),
frame('比较差异','Difference','韦伯定律（Weber’s law）预测，刚能分辨的差异约为原刺激的固定比例。假设比例为 5%，拿 100 g 要加 5 g，拿 200 g 就要加 10 g。','Weber’s law predicts that the smallest noticeable change is approximately a constant fraction of the starting stimulus. At a hypothetical 5%, a 100 g load needs 5 g more, while 200 g needs 10 g more.')
],
art(i,en){
 const v=(z,e)=>en?e:z
 if(i===0)return svg(header(v('声音怎样变成信号','From sound to signal'))+
 p(times(103,k=>(k?'L':'M')+(32+k)+' '+(145+24*Math.sin(k/6))),vio,3)+a(141,145,181,145,vio)+
 p('M196 161C194 66 315 65 316 150C321 222 222 232 220 161C219 108 284 111 284 152C284 180 247 185 248 159',teal,13)+
 a(329,145,365,145,teal)+p('M365 145h18l8 -50l8 65l8 -15h18l8 -50l8 65l9 -15h32',rust,3)+
 t(81,232,v('声波','Sound wave'),vio)+t(257,232,v('耳蜗','Cochlea'),teal)+t(424,232,v('神经信号','Neural signal'),rust))
 if(i===1)return svg(header(v('察觉率 · 模拟数据','Detection rate · simulation'))+chart(78,231,396,160)+
 [0,50,100].map((v,j)=>t(46,237-j*80,v+'%',grey,15)).join('')+
 [0,2,5,8,10].map((n,j)=>col(121+74*j,231,40,16*n,j===2?teal:vio)+t(121+74*j,251,j+1)).join('')+
 l(78,151,474,151,rust,2,'5 5')+t(260,281,v('相对强度','Relative intensity')))
 return svg(header(v('模拟差别阈限 · 5%','Hypothetical threshold · 5%'))+[100,200].map((n,j)=>{
 const y=75+89*j,w=n*1.6
 return r(93,y,w,43,pale,1,vio)+r(93+w,y,w*.05,43,sun,1,rust)+t(93+w/2,y+28,n+' g',vio)+t(93+w+38,y+28,'+'+n*.05+' g',rust,16)
 }).join('')+t(260,266,'5 / 100 = 10 / 200 = 0.05',teal,21))
},
cards:[
 ['感觉换能','Transduction','感受器把刺激能量转化成生物电信号。','Receptors convert stimulus energy into electrical signals.'],
 ['差别阈限','Just noticeable difference','有一半机会能辨别出的最小刺激差异。','The smallest change detected half the time.'],
 ['感觉适应','Sensory adaptation','持续不变的刺激可能使感觉敏感度下降。','Sensitivity can decrease during constant stimulation.']
],
quiz:[
ask('视网膜感光细胞把光转成电信号，这是什么过程？','Photoreceptors convert light into electrical signals. Which process is this?',[
 ['换能','Transduction'],['知觉恒常性','Perceptual constancy'],['再摄取','Reuptake'],['选择性注意','Selective attention']
],'输入与输出的能量形式发生了什么变化？','Compare the form of the input and output.','换能改变信号形式。选择性注意关系到优先处理哪些信息。','Transduction changes the signal’s form. Selective attention prioritizes some information.'),
ask('模拟测试中，强度 1 至 4 的察觉率依次为 10%、30%、50%、90%。绝对阈限在哪一级？','In a simulation, detection at levels 1–4 is 10%, 30%, 50% and 90%. Which level marks the absolute threshold?',[
 ['3','3'],['1','1'],['2','2'],['4','4']
],'找出一半的试次都能察觉的强度。','Look for detection on half of the trials.','第 3 级对应 50%。偶尔察觉的第 1 级不符合定义。','Level 3 gives 50% detection. Occasional detection at level 1 does not meet the criterion.'),
ask('加 8 g 刚好能察觉 200 g 的变化。按韦伯定律，500 g 约须加多少？','An 8 g change is just noticeable at 200 g. Under Weber’s law, what change would be noticeable at 500 g?',[
 ['20 g','20 g'],['8 g','8 g'],['12 g','12 g'],['40 g','40 g']
],'先把 8 除以 200，得到比例。','First divide 8 by 200 to find the fraction.','8 ÷ 200 = 4%，500 × 4% = 20 g。保持的是比例。','8 divided by 200 is 4%. Four percent of 500 g is 20 g. The fraction stays constant.')
]
})


lesson('p',7,'U2',['知觉与注意','Perception and attention'],{
hook:['看台上有数百人，你却能找到穿紫衣的朋友。大脑怎样把零散线索组织成有意义的画面？','You pick out a friend in purple among hundreds of fans. How does the brain organize scattered clues into a meaningful scene?'],
key:['知觉（perception）整合感觉输入与已有经验，注意则决定哪些信息优先得到处理。','Perception combines sensory information with prior experience. Attention prioritizes parts of that information.'],
frames:[
frame('组织线索','Closure','图上只有几段线，你却可能看见完整的正方形。格式塔的闭合原则（closure）描述了大脑把缺失边缘补成一个整体的倾向。','The figure contains disconnected lines, yet you may see a complete square. The Gestalt principle of closure describes our tendency to fill gaps and perceive a whole shape.'),
frame('聚焦目标','Attention','带着“找紫衣”的目标看人群，是自上而下加工（top-down processing）。选择性注意让你集中看目标，也可能让你错过显眼却无关的事。','Looking for purple uses a goal to guide processing from the top down. Selective attention helps you focus, but you may overlook a visible, unexpected event.'),
frame('判断远近','Depth','看两条平行跑道边线，远处似乎靠拢。这是线性透视（linear perspective）。即使只用一只眼看图，也能据此判断哪一端更远。','Parallel track edges appear to converge in the distance. Linear perspective provides a depth cue available even to one eye. The narrowing end of the drawing looks farther away.')
],
art(i,en){
 const v=(z,e)=>en?e:z
 if(!i)return svg(header(v('你看到几个完整的形状？','What shape do you see?'))+
 times(4,j=>`<g transform="rotate(${j*90} 260 153)">${p('M180 124V73H231',vio,9)}</g>`)+t(260,277,v('四个角，八段线','Four corners, eight segments'),teal))
 if(i===1)return svg(header(v('找一位穿紫衣的观众','Find the fan in purple'))+
 times(4,j=>times(10,k=>j===2&&k===2?'':person(50+k*46,80+j*45,j===1&&k===7?vio:[teal,grey,rust][(j*3+k+j*k)%3])))+
 poly([[135,154],[139,164],[150,164],[141,171],[144,182],[135,175],[126,182],[129,171],[120,164],[131,164]],'#e4a11c')+
 t(260,272,v('你也注意到小星星了吗？','Did you also notice the star?'),vio))
 return svg(header(v('单眼线索 · 线性透视','Monocular cue · perspective'))+l(35,84,485,84,grid,2)+c(260,84,4,vio)+poly([[233,105],[287,105],[475,252],[45,252]],sun,rust)+
 times(3,j=>l(246.5+j*13.5,105,152.5+j*107.5,252,white,3))+l(233,105,260,84,vio,2,'4 4')+l(287,105,260,84,vio,2,'4 4')+
 t(260,69,v('消失点','Vanishing point'),vio)+t(260,278,v('近处','Near'),rust))
},
cards:[
 ['自下而上加工','Bottom-up processing','从颜色、边缘等感官特征逐步形成知觉。','Constructing a percept from sensory details such as colour and edges.'],
 ['非注意盲视','Inattentional blindness','注意集中在别处时，没看见意外出现的可见目标。','Missing a visible, unexpected object while attention is focused elsewhere.'],
 ['双眼视差','Retinal disparity','两眼接收到的图像有差异，能帮助判断深度。','Differences between the two eyes’ images provide a cue to depth.']
],
quiz:[
ask('断开的圆弧看起来像一个完整的圆，体现什么原则？','Separated arcs look like a complete circle. Which principle applies?',[
 ['闭合','Closure'],['相似','Similarity'],['接近','Proximity'],['双眼视差','Retinal disparity']
],'看一看缺口是怎样处理的。','What happened to the gaps?','补全缺口形成整体体现闭合。接近原则利用元素间的距离分组。','Completing gaps illustrates closure. Proximity groups elements by distance.'),
ask('一名学生忙着数传球次数，没注意到意外走进场地的吉祥物。最符合什么现象？','A student counts passes and misses a mascot unexpectedly walking onto the court. Which phenomenon fits?',[
 ['非注意盲视','Inattentional blindness'],['感觉适应','Sensory adaptation'],['知觉恒常性','Perceptual constancy'],['后摄干扰','Retroactive interference']
],'目标看得见，但当时的任务是什么？','The mascot was visible. What occupied attention?','数传球占用了注意，导致意外目标被忽略。这里没有持续刺激导致敏感度下降的证据。','Attention to passes left an unexpected event unnoticed. There is no evidence of reduced sensitivity to a constant stimulus.'),
ask('单眼看一幅画，平行铁轨逐渐靠拢，让你感到远近。直接依据是什么？','With one eye, you see depth in a picture of converging rails. What is the direct cue?',[
 ['线性透视','Linear perspective'],['双眼视差','Retinal disparity'],['双眼会聚','Convergence of the eyes'],['闭合原则','Closure']
],'这条线索是否需要比较两只眼接收的图像？','Does this cue require two retinal images?','平行线在图像中趋向一点形成透视。双眼视差则需要两眼的不同图像。','Parallel lines appear to meet in perspective. Retinal disparity would require two different views.')
]
})


lesson('p',8,'U2',['决策与智力测验','Decisions and intelligence tests'],{
hook:['辩论队想用一张限时推理卷选队员。快速答对图形题，就能预测谁最会辩论吗？','The debate team considers a timed reasoning test for selection. Do quick pattern answers predict debate performance?'],
key:['解题策略影响表现。判断测验好不好，要区分信度（reliability）和效度（validity）。','Problem-solving strategies affect performance. Evaluate a test by distinguishing reliability from validity.'],
frames:[
frame('选择策略','Strategies','算法（algorithm）按明确步骤检查可能性。启发法（heuristic）用经验缩小范围，往往更快，却可能漏掉正确选项。','An algorithm follows defined steps to check possibilities. A heuristic uses a shortcut to narrow the search. It often saves time but may overlook the correct option.'),
frame('识别偏差','Bias','上周的一场精彩胜利特别容易想起，队长便高估了这种胜利的频率。可得性启发法（availability heuristic）用回忆的容易程度估计可能性。','Last week’s memorable win comes to mind easily, so the captain overestimates how often the team wins that way. The availability heuristic judges likelihood by ease of recall.'),
frame('审视测量','Test quality','标准化智力测验使用统一程序和常模。若推理卷重测结果稳定，说明信度较好。要证明预测效度（predictive validity），还得看它能否预测后续辩论表现。','Standardized intelligence tests use consistent procedures and norms. Stable reasoning scores indicate test–retest reliability. Predictive validity for team selection requires evidence that scores forecast later debate performance.')
],
art(i,en){
 const v=(z,e)=>en?e:z
 if(!i)return svg(header(v('寻找隐藏的星星','Find the hidden star'))+times(2,j=>t(260,74+j*110,j?v('捷径 · 只查偶数格','Shortcut · even slots only'):v('逐格检查','Search in order'),j?rust:vio)+
 times(6,k=>{const x=70+k*76,y=116+j*110,hit=!j||k%2
 return r(x-29,y-24,58,48,hit?(j?sun:pale):white,9,hit?(j?rust:vio):grid)+t(x,y+7,k===4?'★':k+1,k===4?teal:ink,21)})))
 if(i===1)return svg(header(v('十场比赛 · 模拟记录','Ten matches · simulation'))+times(10,j=>{
 const x=80+(j%5)*90,y=98+Math.floor(j/5)*75
 return c(x,y,29,j===9?sun:pale,j===9?rust:vio)+t(x,y+7,j===9?'★':j+1,j===9?rust:vio,19)
 })+t(260,239,v('最难忘的一场只占十分之一','One vivid match out of ten'),rust)+t(260,271,'1 / 10 = 10%',teal,20))
 return svg(header(v('靶心代表测量目标','The target represents the intended skill'))+
 [129,391].map((x,j)=>[83,56,29].map((size,k)=>c(x,141,size,[white,pale,mint][k],grid)).join('')+
 [[-6,-8],[-10,6],[11,8],[10,-8],[0,0]].map(([dx,dy])=>c(x+dx-(j?0:41),141+dy-(j?0:29),4.6,j?teal:vio)).join('')+
 t(x,256,j?v('稳定且接近目标','Consistent and on target'):v('稳定但偏离目标','Consistent but off target'),j?teal:vio,16)).join(''))
},
cards:[
 ['确认偏差','Confirmation bias','偏向寻找或重视支持原观点的信息。','Favouring information that supports an existing belief.'],
 ['信度','Reliability','在可比的条件下，测量结果的一致性。','Consistency of measurements under comparable conditions.'],
 ['效度','Validity','证据对某种分数解释或用途的支持程度。','How well evidence supports an interpretation or use of scores.']
],
quiz:[
ask('只检查最可能藏有答案的三个位置，可能漏掉答案。这是哪种策略？','Checking only the three likeliest places might miss an answer. Which strategy is this?',[
 ['启发法','Heuristic'],['穷举算法','Exhaustive algorithm'],['标准化','Standardization'],['随机分配','Random assignment']
],'这种方法保证检查所有可能性吗？','Does the method cover all possibilities?','经验捷径节省时间，却未检查每个位置。穷举会覆盖所有可能性。','A shortcut saves time but skips possibilities. Exhaustive search covers every option.'),
ask('看到一次罕见的翻盘后，你因画面太鲜明而高估翻盘概率。这是哪种判断方式？','After a vivid comeback, you overestimate comeback odds because that scene is easy to recall. Which shortcut fits?',[
 ['可得性启发法','Availability heuristic'],['确认偏差','Confirmation bias'],['算法','Algorithm'],['功能固着','Functional fixedness']
],'注意记忆浮现的速度。','Notice how easily the example comes to mind.','容易想起被当成经常发生。确认偏差还需有偏向原有信念的证据。','Ease of recall substitutes for frequency. Confirmation bias would involve favouring an existing belief.'),
ask('测验两次分数高度一致，却几乎不能预测赛季表现。该怎样评价它的选拔用途？','Scores are highly consistent across two tests but barely predict season performance. How does the test fare for selection?',[
 ['重测信度高，预测效度弱','High test–retest reliability, weak predictive validity'],['重测信度低，预测效度高','Low reliability, high predictive validity'],['两者都高','Both are high'],['两者都低','Both are low']
],'先看两次测验之间，再看测验与比赛之间。','Compare scores across tests, then compare scores with performance.','重测稳定回答信度问题，预测表现差说明缺乏这种用途所需的预测效度。','Stable repeats indicate reliability. Poor prediction weakens the case for using the test to select players.')
]
})


lesson('p',9,'U2',['记忆与遗忘','Memory and forgetting'],{
hook:['昨天的单词看着眼熟，今天默写却想不起来。是没记住，还是缺少合适的线索？','Yesterday’s words look familiar, yet you cannot write them from memory. Was the trace lost, or are the right cues missing?'],
key:['编码、储存与提取（retrieval）各有作用。认得一个词，不代表能独立回忆它。','Encoding, storage and retrieval play different roles. Recognizing a word does not guarantee unaided recall.'],
frames:[
frame('意义编码','Encode','工作记忆（working memory）暂时保留并加工信息。学 maple 时，把单词和秋天见过的枫叶联系起来，能比只看字母大小做更深入的语义编码。','Working memory holds and manipulates information temporarily. Connecting “maple” to leaves you saw in autumn uses deeper semantic encoding than noticing whether the word is capitalized.'),
frame('巩固与提取','Retrieve','巩固（consolidation）让新记忆逐渐稳定。合上书写出单词需要回忆，从四个词中选出学过的词则能依靠再认。分散安排主动提取有助于长期记忆。','Consolidation helps new memories stabilize. Writing a word from memory requires recall. Picking it from four choices allows recognition. Spacing retrieval practice across sessions promotes long-term retention.'),
frame('区分干扰','Interference','换了储物柜，旧号码妨碍记新号码，属于前摄干扰（proactive interference）。反过来，新号码让你想不起旧号码，就是后摄干扰。','After a locker change, the old code can disrupt recall of the new code. That is proactive interference. If the new code disrupts recall of the old one, the interference is retroactive.')
],
art(i,en){
 const v=(z,e)=>en?e:z
 if(!i)return svg(header(v('从字形到意义','From form to meaning'))+
 badge(102,147,143,'MAPLE')+a(186,147,252,147,vio)+
 poly([[362,65],[378,103],[398,91],[391,130],[429,115],[424,137],[447,148],[404,180],[411,197],[365,189],[318,197],[325,180],[281,148],[306,136],[299,115],[339,130],[330,91],[350,103]],'#faac68',rust)+
 p('M362 105V227M362 174L318 145M362 174L406 145',rust,3)+t(104,250,v('字母形式','Letter case'),vio)+t(362,250,v('记忆中的秋天','An autumn memory'),rust))
 if(i===1)return svg(header(v('提取时有多少线索？','How many cues are available?'))+
 t(91,103,v('回忆','Recall'),vio)+r(184,65,292,63,white,11,vio)+t(330,105,'_  _  _  _  _',vio,22)+
 t(91,199,v('再认','Recognition'),teal)+['cedar','maple','birch','spruce'].map((s,k)=>badge(258+k%2*144,175+Math.floor(k/2)*51,129,s,k===1?mint:pale,k===1?teal:vio)).join(''))
 return svg(header(v('箭头指向受干扰的记忆','Arrow points to the disrupted memory'))+
 times(2,j=>{const y=99+j*116
 return badge(109,y,147,v('旧号码','Old code'),pale,vio)+badge(411,y,147,v('新号码','New code'),mint,teal)+
 a(j?321:199,y,j?199:321,y,rust,4)+t(260,y+43,j?v('后摄干扰','Retroactive'):v('前摄干扰','Proactive'),rust)
 }))
},
cards:[
 ['语义记忆','Semantic memory','储存事实与意义，例如枫树是一种树。','Memory for facts and meanings, such as knowing a maple is a tree.'],
 ['情景记忆','Episodic memory','关于个人经历的记忆，例如上次去看枫叶。','Memory for personal events, such as your last trip to see fall colours.'],
 ['提取练习','Retrieval practice','尝试从记忆中主动取出信息，再用反馈纠正。','Actively bringing information to mind and checking it against feedback.']
],
quiz:[
ask('哪种方式最能体现语义编码？','Which activity best illustrates semantic encoding?',[
 ['用新词讲自己的经历','Use the new word to tell a personal story'],['数单词里的字母','Count its letters'],['看字母是否大写','Check its capitalization'],['判断是否押韵','Decide whether two words rhyme']
],'哪项需要思考词义？','Which activity requires meaning?','把词用于自己的故事需要加工意义。判断押韵主要加工声音。','Using the word in a story requires its meaning. Rhyming focuses on sound.'),
ask('学生看选项能认出答案，没有选项却写不出来。这最能体现什么区别？','A student identifies an answer among options but cannot produce it unaided. Which distinction fits?',[
 ['再认与回忆','Recognition and recall'],['前摄与后摄干扰','Proactive and retroactive interference'],['绝对与差别阈限','Absolute and difference thresholds'],['随机抽样与分配','Random sampling and assignment']
],'选项提供了什么帮助？','What do answer choices provide?','选项提供再认线索。独立回忆需要自己产生答案。','Choices provide recognition cues. Unaided recall requires generating the response.'),
ask('更换储物柜后，老师问上个月的旧号码，你却只想起新号码。哪种机制最符合？','After changing lockers, you are asked for last month’s code. Only the new code comes to mind. Which mechanism best fits?',[
 ['后摄干扰','Retroactive interference'],['前摄干扰','Proactive interference'],['感觉适应','Sensory adaptation'],['分散练习','Spaced practice']
],'先判断目标记忆较早还是较晚。','Identify whether the target memory is older or newer.','新的记忆妨碍提取旧的记忆，属于后摄干扰。旧的挡住新的才是前摄干扰。','New learning disrupts retrieval of older material. Proactive interference runs in the opposite direction.')
]
})

})()
