;(()=>{
'use strict'
const {svg,text:t,line:l,arrow:a,circle:c,rect:r,path:p,poly}=S
const ink='#18334B',sea='#007b69',blue='#2d65ad',purple='#7044af',orange='#b84e18',mint='#c8f3e3',lilac='#e8e0ff',peach='#ffe3c6',sky='#d6ebff',grey='#b8ced7',white='#fff'
const many=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
const pick=en=>(zh,eng)=>en?eng:zh
const caption=s=>t(260,277,s,ink,17)
const pill=(x,y,w,str,fill=mint,color=sea)=>r(x-w/2,y-18,w,36,fill,18)+t(x,y+6,str,color,16)
const same=s=>[s,s]
const ladder=(x,y,col1,col2,tag=false)=>{
 const pairs=['AT','CG','TA','GC']
 return l(x-48,y-17,x-48,y+131,col1,8)+l(x+48,y-17,x+48,y+131,col2,8)+
 many(4,j=>{
  const Y=y+38*j,[left,right]=pairs[j]
  return l(x-48,Y,x-28,Y,col1,5)+l(x+48,Y,x+28,Y,col2,5)+l(x-8,Y,x+8,Y,grey,3,'3 4')+
  r(x-39,Y-14,30,28,col1,8)+r(x+9,Y-14,30,28,col2,8)+t(x-24,Y+6,left,white)+t(x+24,Y+6,right,white)
 })+(tag?t(x-48,y-31,'5′',blue)+t(x+48,y-31,'3′',blue)+t(x-48,y+157,'3′',blue)+t(x+48,y+157,'5′',blue):'')
}
lesson('b',10,'D',['DNA 结构与复制','DNA structure and replication'],{
 hook:['枫树长出新叶时，新细胞怎样得到与原来相同的遗传信息？','When a maple grows a new leaf, how do new cells inherit the same genetic information?'],
 key:['互补配对（complementary pairing）让每条旧链都能充当模板。','Complementary pairing lets either original strand serve as a template.'],
 frames:[
  [['双链','Two strands'],['把 DNA 双螺旋想成扭转的梯子。糖和磷酸组成两侧骨架，方向相反。横档靠碱基配对（base pairing）相连，A 配 T，C 配 G。','Picture DNA as a twisted ladder. Its sugar–phosphate backbones run in opposite directions. The rungs form through base pairing, with A opposite T and C opposite G.']],
  [['半保留','One old strand'],['复制时两条旧链分开。DNA 聚合酶依据模板合成互补链。每份新 DNA 都保留一条旧链，这叫半保留复制（semiconservative replication）。','The two original strands separate. DNA polymerase builds a complementary strand using each template. Each daughter molecule contains one original strand and one new strand, a pattern called semiconservative replication.']],
  [['比例推理','Base ratios'],['假设双链 DNA 全部碱基（bases）中 A 占 30%，那么 T 也占 30%。剩下的 40% 由 G 和 C 平分，各占 20%。单看一条链时没有这个保证。','Suppose A accounts for 30% of all bases in double-stranded DNA. T also makes up 30%, leaving 20% each for G and C. A single strand need not show these equalities.']]
 ],
 art(i,en){
  const tr=pick(en)
  if(!i)return svg(ladder(260,90,blue,blue,true)+pill(89,98,122,tr('糖磷酸骨架','Backbone'),sky,blue)+l(150,98,208,98,blue)+
   pill(426,168,116,tr('碱基对','Base pair'))+l(320,166,368,166,sea)+r(216,149,88,34,'none',8,sea,2)+caption(tr('两端的 5′ 和 3′ 显示两条链方向相反','The 5′ and 3′ ends show opposite orientations.')))
  if(i===1)return svg(pill(158,38,142,tr('旧链','Original'),sky,blue)+pill(362,38,142,tr('新链','New'),mint,sea)+ladder(158,92,blue,sea)+ladder(362,92,sea,blue)+caption(tr('两份双链 DNA，各含一条旧链','Two DNA molecules, each with one original strand.')))
  return svg(t(260,50,tr('示例 · 双链 DNA 的碱基组成','Example · Bases across both strands'))+
   many(4,j=>{const x=[60,180,300,380][j],w=[120,120,80,80][j],col=[blue,sea,purple,orange][j];return r(x,87,w,87,col,0)+t(x+w/2,122,'ATGC'[j],white,22)+t(x+w/2,152,w/4+'%',white)})+
   t(180,211,'A = T',blue,21)+t(380,211,'G = C',purple,21)+caption('100% − 2 × 30% = 40%'))
 },
 cards:[
 ['核苷酸','Nucleotide','DNA 的组成单位，含脱氧核糖、磷酸和碱基。','A DNA building block containing deoxyribose, phosphate and a base.'],
 ['反向平行','Antiparallel','两条链的 5′ 到 3′ 方向彼此相反。','The two strands run in opposite 5′ to 3′ directions.'],
 ['半保留复制','Semiconservative replication','每个子代分子各有一条原链、一条新链。','Each daughter molecule has one parental and one new strand.']
 ],
 quiz:[
 [['DNA 中，鸟嘌呤 G 的配对碱基是？','Which DNA base pairs with guanine (G)?'],[same('C'),same('A'),same('T'),same('U')],['先想想 A 的搭档。','Recall the partner of A first.'],['G 与 C 互补，A 与 T 互补。U 通常出现在 RNA 中。','G pairs with C and A pairs with T. U is normally found in RNA.']],
 [['一个双链 DNA 分子刚复制一次，两个子代分子各有几条原链？','After one round of replication, how many original strands does each daughter DNA molecule have?'],[same('1'),same('0'),same('2'),same('4')],['追踪图中的蓝色链。','Trace the blue strands.'],['两条原链分开后各自保留在一个子代分子中，各有一条新链与它配对。','Each original strand ends up in a different daughter, paired with a newly made strand.']],
 [['双链 DNA 共 1,000 个碱基，其中 C 有 180 个。A 有几个？','A double-stranded DNA molecule contains 1,000 bases, including 180 C bases. How many are A?'],[same('320'),same('410'),same('180'),same('640')],['先扣除所有 G 和 C，再分配其余碱基。','Account for G and C before dividing the rest.'],['G 和 C 共 360 个，余下 640 个由 A 和 T 平分，A 有 320 个。','G and C total 360. A and T share the remaining 640 equally, giving 320 A bases.']]
 ]
})
const chain=(count,x,y,dx)=>many(count,j=>(j?l(x+dx*(j-1),y,x+dx*j,y,ink,4):'')+c(x+dx*j,y,15,[purple,sea,blue,orange][j%4]))
lesson('b',11,'D',['从基因到蛋白质','From genes to proteins'],{
 hook:['同一棵枫树的细胞既需要光合作用相关的蛋白质，也需要其他酶。细胞怎样读取不同基因？','A maple needs proteins for photosynthesis and many other tasks. How do its cells read different genes?'],
 key:['转录（transcription）把信息写成 RNA，翻译（translation）把密码子读成氨基酸序列。','Transcription copies information into RNA. Translation reads codons to build a chain of amino acids.'],
 frames:[
  [['转录','Transcription'],['在枫树细胞核内，RNA 聚合酶沿 DNA 模板生成 RNA。经过加工的信使 RNA（mRNA）带着信息离开细胞核。DNA 模板留在原处。','In a maple cell nucleus, RNA polymerase uses a DNA template to produce RNA. Processed messenger RNA (mRNA) carries information out of the nucleus. The DNA template stays behind.']],
  [['翻译','Translation'],['核糖体每次读取 mRNA 上三个碱基组成的密码子（codon）。带有互补反密码子的 tRNA 送来对应的氨基酸，核糖体把它们连成多肽。','A ribosome reads messenger RNA in three-base groups called codons. A transfer RNA with a complementary anticodon delivers its amino acid. The ribosome links amino acids into a polypeptide.']],
  [['读到终点','Stopping'],['假设从起始密码子到终止密码子（stop codon）一共有五组。起始组也编码氨基酸，终止组只发出结束信号，所以得到一条含四个氨基酸的短链。','Suppose a coding region contains five codons from start through stop. The start codon contributes an amino acid. The stop codon ends translation, so this short chain contains four amino acids.']]
 ],
 art(i,en){
  const tr=pick(en)
  if(!i)return svg(r(31,38,458,205,mint,66,sea,3)+c(161,141,87,lilac,purple,3)+t(161,87,tr('细胞核','Nucleus'),purple)+
   p('M102 127Q130 98 161 127T220 127M102 127Q130 156 161 127T220 127',blue,4)+t(161,109,'DNA',blue,14)+
   p('M110 164Q124 150 138 164T166 164T194 164T222 164',sea,4)+a(232,164,315,164,sea,3)+
   p('M331 165Q344 151 357 165T383 165T409 165T435 165',sea,4)+t(382,138,'mRNA',sea)+caption(tr('DNA 留在核内，mRNA 将信息带出','DNA stays inside. The mRNA carries a copy out.')))
  const n=i===1?4:5
  return svg((i===1?r(153,107,115,117,lilac,45,purple,3)+t(211,211,tr('核糖体','Ribosome'),purple,15)+p('M210 153V82',sea,5)+t(251,102,'tRNA',sea,15)+chain(3,120,67,45):chain(4,94,83,82))+
   l(45,171,475,171,ink,4)+many(n,j=>{
    const x=62+j*82,stop=j===4
    return r(x,151,66,40,stop?peach:sky,8,stop?orange:blue,1.5)+
     (stop?t(x+33,177,tr('终止','Stop'),orange,16):many(3,k=>r(x+7+18*k,159,14,24,[blue,sea,purple][k],4)))+
     (i===2&&j<4?a(x+33,146,x+33,107,grey,2):'')
   })+(i===1?t(351,134,tr('密码子','Codon'),blue,16)+t(372,213,'mRNA',ink,16):t(423,125,'×',orange,30))+
   caption(i===1?tr('三个碱基一组，核糖体依次读取','A ribosome reads one triplet at a time.'):tr('示例 · 5 组密码子，4 个氨基酸','Example · 5 codons, 4 amino acids')))
 },
 cards:[
 ['转录','Transcription','根据 DNA 信息生成 RNA。','Making an RNA copy of information in DNA.'],
 ['翻译','Translation','核糖体读取 mRNA 合成多肽。','Reading an mRNA message to make a polypeptide.'],
 ['反密码子','Anticodon','tRNA 上与 mRNA 密码子互补的三个碱基。','Three bases on a tRNA that pair with an mRNA codon.']
 ],
 quiz:[
 [['哪个分子将核内基因的信息带到细胞质中的核糖体？','What carries a nuclear gene’s message to a ribosome in the cytoplasm?'],[same('mRNA'),same('tRNA'),same('DNA'),same('ATP')],['关注哪一种 RNA 提供可供读取的指令。','Which RNA provides the instructions being read?'],['mRNA 携带信息。tRNA 负责运送氨基酸。','mRNA carries the message. tRNA delivers amino acids.']],
 [['一个分子的一端带氨基酸，另一端有反密码子。它有什么作用？','A molecule carries an amino acid and has an anticodon. What does it do?'],[['为翻译递送氨基酸','Delivers amino acids during translation'],['复制染色体','Copies chromosomes'],['发出终止信号','Signals a stop codon'],['合成信使 RNA','Synthesizes messenger RNA']],['辨认反密码子在哪一步与另一种 RNA 配对。','When does an anticodon pair with another RNA?'],['这是 tRNA，借助反密码子识别 mRNA 的密码子，参与翻译。','This is tRNA. During translation its anticodon pairs with a codon on mRNA.']],
 [['一个区段从起始到唯一的终止密码子共 90 个碱基。刚合成的多肽含几个氨基酸？','A region from start through its only stop codon contains 90 bases. How many amino acids are in the newly made chain?'],[same('29'),same('30'),same('28'),same('89')],['先算有几组三联体，再想哪些组不编码氨基酸。','Count triplets first. Which triplets do not add an amino acid?'],['90 ÷ 3 得 30 组。只扣除终止的一组，起始组仍计入。','There are 30 codons. Subtract only the stop codon, since the start contributes an amino acid.']]
 ]
})
lesson('b',12,'D',['遗传差异与选择权','Variation, expression and consent'],{
 hook:['为什么叶片和根部有许多相同基因，功能却不一样？一份基因报告又能告诉我们多少？','Leaf and root cells share many genes. Why do they work differently? What can a genetic report actually tell us?'],
 key:['序列变异（variation）、表达量和环境都可能影响表型（phenotype）。','Sequence variation, gene expression and the environment can all influence a phenotype.'],
 frames:[
  [['序列变异','Variation'],['突变（mutation）会改变 DNA 序列。由于多个密码子可以指向同一种氨基酸，有些碱基变化不改变氨基酸序列。也有变化会影响蛋白质的结构与功能。','A mutation changes a DNA sequence. Several codons can specify the same amino acid, so a base change can leave a protein sequence unchanged. Other changes can affect protein structure and function.']],
  [['表达调节','Regulation'],['基因调控（gene regulation）会影响某种产物生成的多少。叶片和根部的细胞拥有许多相同基因，但与光合作用有关的某些基因在绿叶中更活跃。','Gene regulation affects how much of a product a cell makes. Leaf and root cells share many genes, yet some genes involved in photosynthesis are more active in green leaves.']],
  [['知情选择','Consent'],['假设研究者想把一项研究的遗传数据用于新项目。知情同意（informed consent）涉及数据用途和分享范围。还要考虑信息可能揭示亲属的特征。','Imagine researchers want to reuse genetic data in a different project. Informed consent covers intended uses and sharing. Researchers also need to consider what the information could reveal about relatives.']]
 ],
 art(i,en){
  const tr=pick(en)
  if(!i)return svg(t(260,38,tr('同义变化示意','A synonymous change'))+many(2,j=>{
   const y=95+j*100
   return many(9,k=>r(35+k*13+Math.floor(k/3)*8,y-21,11,42,j===1&&k===5?orange:[blue,purple,sea][k%3],3))+a(185,y,259,y,grey)+chain(3,306,y,61)
  })+t(107,245,tr('一个碱基不同','One base differs'),orange,16)+t(369,245,tr('氨基酸序列相同','Same amino acids'),sea,16))
  if(i===1)return svg(t(260,39,tr('某光合基因的相对表达量 · 示意','Illustrative levels of a photosynthesis gene'),ink,16)+
   p('M65 122Q37 71 130 61Q127 138 65 122Z',sea,3,mint)+l(51,135,111,82,sea,3)+
   p('M95 162Q102 196 77 239M93 188L63 207M97 180L124 208M90 214L107 239M79 196L70 181',orange,4)+
   r(159,82,298,32,sea,7)+r(159,183,37,32,orange,7)+l(157,65,157,231,ink)+
   t(167,141,tr('叶','Leaf'),sea,16,'start')+t(167,241,tr('根','Root'),orange,16,'start')+caption(tr('条形长短表示相对表达量','Bar length shows relative expression.')))
  return svg(pill(260,42,157,tr('遗传数据','Genetic data'),lilac,purple)+l(260,61,260,103,purple,3)+l(119,103,401,103,purple,3)+
   many(3,j=>{const x=119+141*j
    return a(x,103,x,138,purple,3)+c(x,168,26,[sky,mint,peach][j])+t(x,176,['1','2','3'][j],[blue,sea,orange][j],22)+
     t(x,225,[tr('谁能看？','Who sees it?'),tr('做什么？','What use?'),tr('影响谁？','Who else?')][j],ink,16)
   })+caption(tr('用途改变时，重新检查同意范围','Check consent when the proposed use changes.')))
 },
 cards:[
 ['同义突变','Synonymous mutation','密码子改变，编码的氨基酸保持相同。','A codon changes but still specifies the same amino acid.'],
 ['基因表达','Gene expression','细胞把遗传信息用于生成 RNA 或蛋白质。','Using genetic information to make RNA or protein.'],
 ['知情同意','Informed consent','了解研究用途和风险后，自愿决定是否参与。','A voluntary decision based on understanding the purpose and risks.']
 ],
 quiz:[
 [['某密码子改变了，但它编码的氨基酸没有变。这叫什么？','A codon changes but specifies the same amino acid. What is this called?'],[['同义突变','Synonymous mutation'],['移码突变','Frameshift mutation'],['无义突变','Nonsense mutation'],['错义突变','Missense mutation']],['比较改变前后的氨基酸。','Compare the amino acids before and after.'],['同义突变保留了原来的氨基酸，错义突变则会换成另一种。','A synonymous change preserves the amino acid. A missense change substitutes a different one.']],
 [['两种细胞的某基因序列相同，信使 RNA 含量却不同。哪项最合理？','Two cell types have the same gene sequence but different amounts of its mRNA. Which explanation fits?'],[['基因表达受不同调节','Gene expression differs'],['该基因在其中一类中缺失','One type lacks the gene'],['必定发生了移码突变','A frameshift must have occurred'],['两者遗传密码完全不同','They use entirely different genetic codes']],['分清“拥有某基因”和“读出多少信息”。','Distinguish having a gene from the amount of message made.'],['表达调节可以改变 RNA 的含量。序列相同这个条件不支持基因缺失。','Regulation can change RNA abundance. Identical sequences do not support the claim that one cell type lacks the gene.']],
 [['志愿者只同意研究项目甲使用数据。项目乙想复用数据，哪项最尊重参与者？','Volunteers agreed only to project A. Project B wants to reuse their data. Which choice best respects the volunteers?'],[['说明新用途并征求新的同意','Explain the new use and seek fresh consent'],['删掉姓名后任意公开','Remove names and publish freely'],['默认同意未来所有项目','Assume consent for future studies'],['只请原研究者批准','Ask only the original researcher']],['看看原先同意的范围。','Check what the original consent covered.'],['新项目超出了原范围。删除姓名也未必能消除遗传数据被重新识别的风险。','The new use falls outside the original agreement. Removing names alone may not prevent re-identification.']]
 ]
})
lesson('b',13,'E',['稳态与负反馈','Homeostasis and negative feedback'],{
 hook:['午餐后血糖升高，随后又往平时的范围回落。是谁在调节这条曲线？','Blood glucose rises after lunch and later returns towards its usual range. What shapes that curve?'],
 key:['负反馈（negative feedback）通过抵消最初的变化，使内环境保持相对稳定。','Negative feedback counters the original change, helping maintain a relatively stable internal environment.'],
 frames:[
  [['偏离范围','A change'],['稳态（homeostasis）允许一定波动。食物中的糖类消化后，葡萄糖被吸收进入血液。胰岛中的细胞能感受血糖变化，并改变激素释放量。','Homeostasis allows fluctuations. After carbohydrates are digested, glucose enters the blood. Cells in the pancreatic islets respond to changing glucose levels by adjusting their hormone release.']],
  [['升高之后','When high'],['血糖上升会促进胰岛 β 细胞释放胰岛素（insulin）。肌肉等组织摄取更多葡萄糖，肝脏也增加糖原储存。随着血糖回落，原先的刺激减弱。','Rising glucose stimulates pancreatic beta cells to release insulin. Muscle takes up more glucose and the liver stores more glycogen. As blood glucose falls back, the original stimulus weakens.']],
  [['降低之后','When low'],['两餐之间血糖偏低时，胰岛 α 细胞可释放胰高血糖素（glucagon），促进肝脏释放葡萄糖。两种激素的作用方向相反，却都能减小偏差。','Between meals, lower glucose can trigger pancreatic alpha cells to release glucagon, which promotes glucose release by the liver. The hormones act in opposite directions, yet both reduce deviations.']]
 ],
 art(i,en){
  const tr=pick(en),low=i===2,col=low?purple:orange
  const trace=low?'M65 157C130 155 151 158 198 204S303 210 343 170S406 163 462 162':'M65 157C104 157 152 157 182 98S264 54 309 111S392 157 462 157'
  return svg(t(260,33,tr('血糖变化 · 示意','Blood glucose · schematic'))+r(63,139,403,38,mint,0)+l(63,50,63,246,ink)+l(63,246,466,246,ink)+t(114,200,tr('调节范围','Usual range'),sea,14)+l(114,184,114,174,sea,2)+
   p(trace,blue,4)+c(i===0?182:low?240:223,i===0?98:low?226:62,6,col)+
   (i===0?pill(343,78,135,tr('餐后升高','After lunch'),peach,orange):low?pill(270,85,180,tr('胰高血糖素','Glucagon'),lilac,purple)+a(349,193,349,128,purple):pill(293,212,148,tr('胰岛素','Insulin'),peach,orange)+a(352,108,352,168,orange))+
   t(465,270,tr('时间 →','Time →'),ink,15,'end'))
 },
 cards:[
 ['稳态','Homeostasis','通过调节让内部条件维持在一定范围。','Regulation that keeps internal conditions within a range.'],
 ['胰岛素','Insulin','促进特定组织摄取葡萄糖并促进能量储存。','Promotes glucose uptake in certain tissues and energy storage.'],
 ['胰高血糖素','Glucagon','促使肝脏向血液释放葡萄糖的激素。','A hormone that promotes glucose release from the liver into blood.']
 ],
 quiz:[
 [['稳态曲线最可能呈现哪种特点？','Which pattern best illustrates homeostasis?'],[['在调节范围附近波动','Fluctuating around a regulated range'],['任何时刻都保持零值','Staying at zero at all times'],['每次扰动后偏差都加大','Departing further after each disturbance'],['完全追随外界变化','Tracking all external changes exactly']],['想想午餐前后的曲线。','Picture the trace around lunchtime.'],['稳态是一种动态平衡。正常的扰动会带来短暂变化。','Homeostasis is dynamic. Ordinary disturbances can cause temporary changes.']],
 [['哪种变化最符合餐后胰岛素作用增强？','Which change fits stronger insulin action after a meal?'],[['肌肉摄取更多葡萄糖','Greater glucose uptake by muscles'],['肝脏增加葡萄糖输出','More glucose released by the liver'],['肌肉减少葡萄糖摄取','Less glucose uptake by muscles'],['肝脏加速分解糖原','More glycogen breakdown in the liver']],['追踪血液中多余葡萄糖的去向。','Trace where extra blood glucose could go.'],['胰岛素帮助肌肉摄取葡萄糖。肝脏增加葡萄糖输出更符合胰高血糖素的作用。','Insulin promotes glucose uptake by muscle. Increased liver glucose output fits glucagon action.']],
 [['血糖下降后，某激素使血糖回升，随后其分泌减少。为何这是负反馈？','Glucose falls, a hormone raises it, and the hormone’s release then declines. Why is this negative feedback?'],[['反应减小了最初的偏差','The response reduces the original deviation'],['所有激素都会让血糖下降','All hormones lower glucose'],['只要浓度升高就是负反馈','Any increase is negative feedback'],['激素会永久停止分泌','Hormone release stops permanently']],['比较反应方向和最初变化的方向。','Compare the response with the original change.'],['最初是下降，反应是回升，方向相反。反馈的正负由对偏差的作用决定。','The initial fall is opposed by a rise. The feedback sign depends on how the response affects the deviation.']]
 ]
})
lesson('b',14,'E',['神经信号的传递','Neural signalling'],{
 hook:['接住垒球时，眼睛和手臂如何在极短的时间内交换信息？','When you catch a softball, how do your eyes and arm muscles communicate so quickly?'],
 key:['神经元沿轴突传递动作电位（action potential），在化学突触处用递质传信。','Neurons carry action potentials along axons and use neurotransmitters to signal across chemical synapses.'],
 frames:[
  [['达到阈值','Threshold'],['静息时，神经元膜内相对膜外带负电。多个输入叠加，若轴突起始段达到阈值（threshold），便触发一次完整的动作电位。','At rest, a neuron’s interior is negative relative to the outside. Inputs add together. If the axon’s initial segment reaches threshold, a full action potential is triggered.']],
  [['电位变化','Voltage'],['在典型轴突中，钠离子内流引起去极化（depolarization）。随后钠通道失活，钾离子外流使电位回落。刺激更强常表现为放电更频繁。','In a typical axon, sodium ions enter during depolarization. Sodium channels then inactivate and potassium leaves, bringing the voltage back down. A stronger stimulus often increases firing frequency.']],
  [['跨过突触','Synapse'],['信号到达末梢后，神经递质（neurotransmitter）释放到突触间隙，与下一细胞的受体结合。受体类型决定它对下一次放电起促进还是抑制作用。','At a chemical synapse, the terminal releases neurotransmitter into the gap. It binds receptors on the next cell. The receptor type helps determine whether firing becomes more or less likely.']]
 ],
 art(i,en){
  const tr=pick(en)
  if(i<2)return svg(t(260,37,tr('膜电位随时间变化 · 示意','Membrane voltage over time · schematic'),ink,16)+
   l(45,59,45,240,ink)+l(45,240,475,240,ink)+l(45,167,475,167,orange,2,'6 5')+t(467,157,tr('阈值','Threshold'),orange,15,'end')+
   p('M50 204H100Q125 204 145 185L170 167C196 145 200 63 232 63S259 222 309 222Q340 222 358 204H466',grey,5)+
   (i===0?p('M50 204H100Q125 204 145 185L170 167',sea,5)+c(170,167,7,orange)+t(111,95,tr('触发点','Trigger'),orange)+a(114,105,161,157,orange):
    p('M170 167C196 145 200 63 232 63',sea,5)+p('M232 63C264 63 259 222 309 222Q340 222 358 204H466',purple,5)+
    t(113,117,tr('Na⁺ 内流','Na⁺ enters'),sea,17)+a(167,140,191,86,sea)+t(355,89,tr('K⁺ 外流','K⁺ leaves'),purple)+a(288,98,301,138,purple))+
   t(467,267,tr('时间 →','Time →'),ink,15,'end'))
  return svg(p('M164 28V46C164 78 102 69 102 110Q102 135 140 135H380Q418 135 418 110C418 69 356 78 356 46V28',blue,3,sky)+
   t(260,59,tr('轴突末梢','Axon terminal'),blue)+many(4,j=>c(157+68*j,101,20,white,blue,2)+many(3,k=>c(148+68*j+k*9,100+(k%2)*5,3,purple)))+
   many(8,j=>c(140+35*j,150+(j%3)*14,5,purple))+a(93,141,93,201,purple)+
   r(81,210,358,64,mint,23,sea)+many(5,j=>p('M'+(121+j*64)+' 196v18h23v-18',sea,6)+c(132+j*64,206,5,purple))+
   t(260,253,tr('下一细胞的受体','Receptors on the next cell'),sea))
 },
 cards:[
 ['阈值','Threshold','触发动作电位所需达到的临界电位。','The critical voltage that triggers an action potential.'],
 ['去极化','Depolarization','膜内相对膜外的电位向较正的方向移动。','A shift of the membrane voltage towards more positive values.'],
 ['突触','Synapse','一个神经元向另一细胞传递信息的连接处。','A junction where a neuron communicates with another cell.']
 ],
 quiz:[
 [['典型轴突动作电位快速上升时，主要是哪种离子运动？','What mainly drives the rapid rising phase of a typical axon’s action potential?'],[['Na⁺ 内流','Na⁺ enters'],['K⁺ 外流','K⁺ leaves'],['Na⁺ 外流','Na⁺ leaves'],['Cl⁻ 内流','Cl⁻ enters']],['哪种运动能让细胞内迅速变得更正？','Which movement rapidly makes the inside more positive?'],['正电荷随 Na⁺ 进入。K⁺ 外流主要使电位回落。','Na⁺ brings positive charge in. K⁺ leaving mainly drives the falling phase.']],
 [['同一轴突受到更强的持续刺激，最可能出现什么变化？','What typically changes under stronger sustained stimulation of the same axon?'],[['单位时间放电次数增加','More spikes per unit time'],['每个尖峰都加倍高','Each spike doubles in height'],['动作电位变成连续直线','Spikes become a flat line'],['每次放电只完成一半','Each spike is half-complete']],['考虑全或无的特点。','Recall the all-or-none property.'],['动作电位一旦触发便完整发生。刺激强度常由放电频率表达。','Once triggered, a spike runs its course. Firing frequency often carries information about stimulus strength.']],
 [['某递质使甲细胞更容易放电，却使乙细胞更难放电。哪项可以解释这个差别？','One transmitter makes cell A more likely to fire and cell B less likely. What could explain this?'],[['两种细胞的受体类型不同','The cells have different receptor types'],['所有受体作用相同','Every receptor has the same effect'],['递质只能引起兴奋','Transmitters can only excite'],['乙细胞没有任何受体','Cell B has no receptors at all']],['看看接收信号的一方。','Consider the receiving cells.'],['不同受体会引发不同的细胞反应。完全没有受体很难解释乙细胞对递质的直接反应。','Receptors can trigger different responses. No receptors would not explain a direct response in B.']]
 ]
})
lesson('b',15,'E',['肾单位与水分平衡','Nephrons and water balance'],{
 hook:['校队比赛后，流汗带走了水分。肾脏怎样改变排出的水量？','A school team loses water through sweat. How can the kidneys change how much water leaves in urine?'],
 key:['肾单位（nephron）形成滤液，肾小管和集合管再调节哪些物质回到血液。','Nephrons form filtrate. Tubules and collecting ducts adjust what returns to the blood.'],
 frames:[
  [['过滤','Filtration'],['血液经过肾小球（glomerulus）时，压力推动水和小分子进入肾小囊。血细胞和大部分蛋白质留在血液里。此时的滤液与最终尿液成分不同。','In the glomerulus, pressure moves water and small solutes into a capsule. Blood cells and most proteins stay in the circulation. The filtrate is different from final urine.']],
  [['重吸收','Reabsorption'],['肾小管中的水、葡萄糖和离子可经重吸收（reabsorption）回到血液。一些物质也能从血液分泌到小管内。区分两者，先看移动方向。','Water, glucose and ions can return from a tubule to the blood by reabsorption. Secretion moves certain substances from blood into the tubule. The direction distinguishes these processes.']],
  [['水分调节','Water control'],['若失水使血浆渗透压升高，抗利尿激素（ADH）释放通常增加。集合管对水的通透性上升，更多水被重吸收，尿量下降，尿液更浓。','When water loss raises plasma osmolarity, antidiuretic hormone (ADH) release usually increases. Collecting ducts become more permeable to water, so more returns to blood. Urine volume falls and concentration rises.']]
 ],
 art(i,en){
  const tr=pick(en)
  if(!i)return svg(p('M224 56C348 56 325 190 235 192C122 194 100 88 183 56',blue,12)+p('M235 192V230H419',blue,11)+
   p('M189 29V91C177 210 94 67 224 85S228 178 202 132S302 75 249 134S224 99 224 40',orange,13)+a(241,141,251,176,sea)+l(260,168,352,116,sea,1.5,'4 5')+
   t(412,97,tr('水和','Water and'),sea,16)+t(412,120,tr('小分子','small solutes'),sea,16)+
   t(78,148,tr('肾小球','Glomerulus'),orange,15)+l(112,137,162,113,orange,1.5,'4 4')+t(335,260,tr('滤液流向小管','Filtrate enters tubule'),blue,16)+a(262,230,385,230,white,3))
  const active=i===2
  return svg(t(260,36,active?tr('ADH 增加时','When ADH rises'):tr('运输方向','Transport directions'))+
   r(44,65,133,175,sky,25,blue)+r(346,65,130,175,peach,25,orange)+t(111,100,active?tr('集合管','Duct'):tr('肾小管','Tubule'),blue)+t(411,100,tr('血液','Blood'),orange)+
   many(active?3:2,j=>{
    const y=active?121+40*j:132+71*j
    return active||j===0?a(130,y,383,y,sea,3)+t(260,y-9,active?'H₂O':tr('重吸收','Reabsorption'),sea,16):a(388,y,130,y,purple,3)+t(260,y-9,tr('分泌','Secretion'),purple,16)
   })+caption(active?tr('水回到血液，尿量减少','More water returns to blood. Less urine forms.'):tr('观察箭头的起点和终点','Follow each arrow from origin to destination.')))
 },
 cards:[
 ['肾小球滤液','Glomerular filtrate','从肾小球进入肾小囊的液体。','Fluid passing from the glomerulus into the capsule.'],
 ['肾小管分泌','Tubular secretion','某些物质从血液进入肾小管。','Movement of certain substances from blood into the tubule.'],
 ['抗利尿激素','ADH','能提高集合管水通透性的激素。','A hormone that increases collecting duct permeability to water.']
 ],
 quiz:[
 [['哪一项通常很少通过健康肾小球的过滤屏障？','Which normally crosses a healthy filtration barrier least readily?'],[['红细胞','Red blood cells'],['水','Water'],['葡萄糖','Glucose'],['钠离子','Sodium ions']],['比较细胞与小分子的大小。','Compare whole cells with small solutes.'],['完整的红细胞通常被挡住。葡萄糖能通过，之后可被重吸收。','Intact red blood cells are normally retained. Glucose can pass and be reabsorbed later.']],
 [['某离子从肾小管液回到血液。这个过程叫什么？','An ion moves from tubular fluid back to blood. Which process is this?'],[['重吸收','Reabsorption'],['肾小管分泌','Tubular secretion'],['肾小球过滤','Glomerular filtration'],['排泄出体外','Excretion from the body']],['看它最后到了哪里。','Focus on the destination.'],['回到血液是重吸收，分泌的方向与之相反。','Reabsorption returns material to the blood. Secretion moves it in the opposite direction.']],
 [['其他条件相同，集合管对水的通透性升高，尿液会如何变化？','With other conditions unchanged, what happens when collecting ducts become more permeable to water?'],[['尿量减少，浓度升高','Less volume, higher concentration'],['尿量增加，浓度升高','More volume, higher concentration'],['尿量减少，浓度降低','Less volume, lower concentration'],['尿量增加，浓度降低','More volume, lower concentration']],['想想水离开集合管后，管中剩下的液体。','Picture the fluid left behind as water exits the duct.'],['更多水返回血液，尿液剩下的水更少，同量溶质分布在更小体积中。','More water returns to blood. The remaining solutes occupy a smaller volume, increasing concentration.']]
 ]
})
const goose=(x,y)=>p('M'+(x-12)+' '+(y-3)+'q8 -1 12 6q4 -7 12 -6',blue,3)
lesson('b',16,'F',['种群数量与结构','Population size and structure'],{
 hook:['安大略湖边两片湿地的雁群数量不同。哪片更拥挤？除了总数，还需要什么信息？','Two wetlands on Lake Ontario contain different numbers of geese. Which is more crowded? What else do we need to know?'],
 key:['种群密度（population density）看单位面积，种群数量变化还要把迁入和迁出算进去。','Density measures individuals per unit area. Population change also accounts for movement across boundaries.'],
 frames:[
  [['密度','Density'],['假设湿地甲有 8 只雁，占地 2 公顷。乙有 12 只，占地 6 公顷。密度（density）分别为每公顷 4 只和 2 只。甲的总数更小，密度却更大。','Suppose wetland A has 8 geese on 2 hectares and B has 12 on 6 hectares. A has 4 per hectare and B has 2. A has fewer birds but greater density.']],
  [['数量变化','Net change'],['假想一群 80 只的雁，一年内出生 24 只，死亡 9 只，迁入（immigration）7 只，迁出 12 只。净增加量为 24 − 9 + 7 − 12 = 10 只。','Imagine 80 geese with 24 births, 9 deaths, 7 arrivals and 12 departures over one year. Net change is 24 − 9 + 7 − 12 = 10 geese.']],
  [['年龄结构','Age structure'],['两个假想种群各有 100 只雁。甲的幼鸟占 40%，乙只有 10%。年龄结构（age structure）有助于推测未来变化，还需要各年龄段的存活率和繁殖率。','Two hypothetical populations each contain 100 geese. Young birds make up 40% of A and 10% of B. Predicting growth also requires age-specific survival and reproductive rates.']]
 ],
 art(i,en){
  const tr=pick(en)
  if(!i)return svg(t(260,33,tr('模拟湿地 · 每格 1 公顷','Model wetlands · 1 hectare per square'))+
   many(2,k=>{const x=k?209:49,n=k?3:1
    return many(2*n,j=>{
     const X=x+85*(j%n),Y=54+85*Math.floor(j/n)
     return r(X,Y,85,85,sky,0,blue,1.5)+many(k?2:4,m=>goose(X+(k?42:23+39*(m%2)),Y+24+36*(k?m:Math.floor(m/2))))
    })
   })+t(91,259,'A · 4 / ha',blue)+t(337,259,'B · 2 / ha',blue))
  if(i===1)return svg(c(260,145,74,mint,sea,3)+t(260,153,'80 → 90',sea,25)+
   many(4,j=>{const y=j%2?196:97,x=j<2?84:436
    return t(x,y-12,[tr('出生','Births'),tr('迁入','Arrivals'),tr('死亡','Deaths'),tr('迁出','Departures')][j],ink,16)+t(x,y+16,['+24','+7','−9','−12'][j],j<2?sea:orange,20)+
     (j<2?a(126,y,192,y,sea):a(328,y,394,y,orange))
   })+caption(tr('模拟数据 · 净变化 +10','Model data · Net change +10')))
  return svg(pill(148,45,131,tr('幼鸟','Juvenile'),mint,sea)+pill(371,45,131,tr('成鸟','Adult'),lilac,purple)+
   many(2,j=>{const y=89+j*85,w=j?40:160
    return t(39,y+34,j?'B':'A')+r(70,y,w,53,sea,0)+r(70+w,y,400-w,53,purple,0)+t(70+w/2,y+34,w/4,white)+t(270+w/2,y+34,100-w/4,white)
   })+caption(tr('模拟数据 · 两群各 100 只','Model data · 100 geese per population')))
 },
 cards:[
 ['种群','Population','一定时空范围内同一物种的个体集合。','Individuals of one species in a defined place at a given time.'],
 ['密度','Density','每单位面积或体积内的个体数。','The number of individuals per unit area or volume.'],
 ['净迁移','Net migration','迁入数量减去迁出数量。','Immigration minus emigration.']
 ],
 quiz:[
 [['一片假想湿地有 45 只雁，面积 9 公顷。每公顷平均几只？','A model wetland has 45 geese across 9 hectares. What is the density per hectare?'],[same('5'),same('36'),same('0.2'),same('405')],['检查单位中谁在分母。','Which quantity belongs in the denominator?'],['个体数除以面积，45 ÷ 9 = 5 只／公顷。','Divide individuals by area. 45 ÷ 9 gives 5 geese per hectare.']],
 [['假设初始有 80 只，出生 16 只、死亡 7 只、迁入 2 只、迁出 11 只。期末有几只？','A model starts with 80 birds. There are 16 births, 7 deaths, 2 arrivals and 11 departures. How many remain?'],[same('80'),same('89'),same('98'),same('71')],['分别计算自然增长和净迁移。','Separate natural increase from net migration.'],['自然增长 9 只，净迁移为 −9 只，两项抵消，总数不变。','Natural increase is 9 and net migration is −9. They cancel, leaving 80.']],
 [['甲乙总数相同，甲的幼鸟比例更大。哪项推论最稳妥？','A and B have equal totals. A has a larger proportion of juveniles. Which conclusion is best supported?'],[['甲幼鸟更多，未来增长仍有不确定性','A has more juveniles, but growth is uncertain'],['甲的增长一定更快','A must grow faster'],['甲的成鸟更多','A has more adults'],['两群未来增长一定相同','Both must grow at the same rate']],['年龄结构有没有提供幼鸟的存活率？','Does age structure tell us survival rates?'],['总数相等时，幼鸟占比更高意味着幼鸟更多。存活、繁殖和迁移仍会影响未来数量。','The larger share means more juveniles at equal totals. Survival, reproduction and migration still affect future size.']]
 ]
})
lesson('b',17,'F',['增长曲线与承载力','Growth and carrying capacity'],{
 hook:['假如一座湖岛上的鹿群先迅速扩大，后来增长放慢，哪种模型更贴近这段变化？','Imagine a deer population on a lake island grows rapidly, then slows down. Which model best captures that pattern?'],
 key:['逻辑斯蒂增长（logistic growth）模型中，种群越接近承载力 K，人均增长率越接近零。','In the logistic model, per capita growth approaches zero as population size approaches carrying capacity K.'],
 frames:[
  [['指数增长','Exponential'],['指数增长（exponential growth）假设人均净增长率恒定。假设每年翻倍，从 10 只开始，接下来是 20、40、80 只。每年的增加量在变大。','Exponential growth assumes a constant per capita rate. Imagine annual doubling from 10 deer to 20, 40 and 80. The number added each year gets larger.']],
  [['资源限制','Limits'],['在逻辑斯蒂模型中，资源有限。环境承载力（carrying capacity）K 是特定条件下可维持的种群规模。接近 K 时，增长变慢，曲线逐渐变平。','The logistic model accounts for resource limits. Carrying capacity K is the population size that conditions can sustain. Growth slows near K, making the curve flatten.']],
  [['比较增量','Compare gains'],['连续模型的瞬时增长率（growth rate）为 rN(1 − N/K)。若 r = 0.2/年、K = 100，N 为 50 时每年约增 5 只，N 为 90 时只有 1.8 只。','Instantaneous growth is rN(1 − N/K). In a model with r = 0.2 per year and K = 100, growth is 5 deer per year at N = 50 but only 1.8 at N = 90.']]
 ],
 art(i,en){
  const tr=pick(en)
  if(i===2)return svg(t(260,37,tr('模拟瞬时增长率 · 只/年','Model growth rate · deer per year'))+
   l(73,232,464,232,ink)+l(73,232,73,59,ink)+
   p('M73 232Q268.5 -76 464 232',sea,4)+many(3,j=>{
    const x=73+3.91*[10,50,90][j],y=j===1?78:176.56
    return l(x,y,x,232,grey,2,'5 6')+c(x,y,6,purple)+t(x,y-13,j===1?'5':'1.8',purple)+t(x,257,'N = '+[10,50,90][j],ink,15)
   }))
  const exp=i===0
  const Y=j=>226-1.65*(exp?10*2**(3*j/60):100/(1+9*Math.exp(-j/8)))
  return svg(t(260,35,tr('模拟种群数量 N','Model population size N'))+l(66,226,66,51,ink)+l(66,226,465,226,ink)+
   (exp?'':l(66,61,454,61,orange,2,'6 5')+t(122,54,'K = 100',orange,15))+
   p('M'+Array.from({length:61},(_,j)=>(66+j*6.3)+' '+Y(j)).join('L'),exp?blue:sea,4)+
   (exp?many(4,j=>c(66+126*j,Y(20*j),5,blue)+t(66+126*j,Y(20*j)-13,10*2**j,blue)+t(66+126*j,251,j,ink,15)):t(43,67,'100',ink,15))+
   t(42,231,'0',ink,15)+caption(exp?tr('年份','Year'):tr('时间 →','Time →')))
 },
 cards:[
 ['人均增长率','Per capita growth rate','单位时间内平均每个个体贡献的净变化。','Net change per individual per unit of time.'],
 ['环境承载力','Carrying capacity','给定环境条件下可维持的种群规模，可随条件变化。','Population size sustainable under given conditions. It can change.'],
 ['密度制约','Density dependence','某因素的个体平均影响随种群密度而变。','The per capita effect of a factor depends on population density.']
 ],
 quiz:[
 [['模拟种群数量依次为 3、6、12、24，时间间隔相同。哪种模型吻合？','A model population has sizes 3, 6, 12 and 24 at equal intervals. What fits the pattern?'],[['指数增长','Exponential growth'],['等量增长','Constant absolute gain'],['数量平衡','Constant size'],['线性下降','Linear decline']],['比较相邻两项的比和差。','Compare successive ratios and differences.'],['每次乘 2，但增加量是 3、6、12，增长比例固定。','The ratio remains 2 while the gains are 3, 6 and 12. The proportional increase is constant.']],
 [['在标准逻辑斯蒂模型中，当 N = K 时，什么量为零？','In the standard logistic model, what is zero when N = K?'],[['种群净增长率','Net population growth rate'],['种群数量','Population size'],['出生数量一定为零','All births'],['每个个体的资源需求','Resource needs per individual']],['看看公式中的 1 − N/K。','Consider the factor 1 − N/K.'],['该因子为零，使净增长为零。出生和死亡仍然可以同时发生。','The factor becomes zero, so net growth is zero. Births and deaths can still occur.']],
 [['连续模型中 K = 200，r = 0.1/年，N = 100。瞬时净增长率是多少只/年？','For K = 200, r = 0.1 per year and N = 100, what is the instantaneous net gain per year in the continuous model?'],[same('5'),same('10'),same('20'),same('0.05')],['先算 rN，再乘剩余比例 1 − N/K。','Find rN, then multiply by the remaining fraction 1 − N/K.'],['0.1 × 100 × (1 − 100/200) = 5。只算 rN 会忽略资源限制。','0.1 × 100 × (1 − 100/200) = 5. Using rN alone would ignore resource limits.']]
 ]
})
lesson('b',18,'F',['食物网与环境影响','Food webs and human impact'],{
 hook:['安省一座小镇计划沿河扩建。湿地里的动物如何相互影响？人口增长会怎样改变资源需求？','An Ontario town plans to expand along a river. How do wetland species affect one another, and how does population growth change demand for resources?'],
 key:['评估生态足迹（ecological footprint），要同时考虑人口、人均消耗和技术的影响。','To assess an ecological footprint, consider population, consumption per person and the effects of technology together.'],
 frames:[
  [['食物网','Food web'],['食物网（food web）的箭头从食物指向消费者。假设苍鹭捕食鱼和蛙，而鱼和蛙都吃昆虫。蛙减少后，鱼面临的食物竞争和捕食压力都可能改变。','Food web arrows point from food to consumer. Imagine herons eat fish and frogs, both of which eat insects. Fewer frogs could alter competition for food and predation pressure on fish.']],
  [['栖息地','Habitat'],['新路可能使连续湿地变成孤立小块，称为栖息地破碎化（fragmentation）。生态通道可能改善连通性。评估它的效果需要比较动物实际通过的情况。','A road can divide continuous habitat into isolated patches, a process called fragmentation. A wildlife crossing may improve connectivity. Evidence about actual animal movement helps evaluate its effectiveness.']],
  [['总消耗','Total use'],['假设小镇人口（population）增长 20%，节水技术让人均用水下降 10%。总用水量变为原来的 1.2 × 0.9 = 1.08 倍，仍增加了 8%。用水量只反映部分环境影响。','Suppose population grows 20% while technology cuts water use per person by 10%. Total use becomes 1.2 × 0.9 = 1.08 times the original, an 8% rise. Water use reflects just one aspect of environmental impact.']]
 ],
 art(i,en){
  const tr=pick(en)
  if(!i)return svg(pill(260,46,124,tr('苍鹭','Heron'),peach,orange)+pill(125,145,112,tr('鱼','Fish'),sky,blue)+pill(395,145,112,tr('蛙','Frog'))+
   pill(260,244,132,tr('昆虫','Insects'),lilac,purple)+a(149,122,226,71,sea)+a(371,122,294,71,sea)+a(226,221,149,169,sea)+a(294,221,371,169,sea)+
   t(260,151,tr('能量流向','Energy flow'),ink,15))
  if(i===1)return svg(r(45,55,430,176,sky,38)+p('M50 85Q123 35 186 81T302 79T465 88V195Q398 221 330 184T213 184T56 203Z',sea,2,mint)+
   r(229,36,62,217,ink,4)+l(260,40,260,250,white,3,'9 9')+r(205,118,110,46,mint,8,sea)+a(156,141,349,141,sea,4)+
   many(6,j=>{const x=[87,127,177,342,371,421][j],y=[124,171,104,102,181,135][j];return c(x,y,11,sea)+c(x-4,y-4,7,'#409f6d')})+
   t(260,280,tr('道路分隔湿地，通道重新连通两侧','A wildlife crossing reconnects the wetland.'),ink,16))
  return svg(t(260,37,tr('用水量指数 · 模拟数据','Water consumption index · model data'))+
   many(2,j=>{const y=74+83*j,w=300+24*j
    return t(69,y+30,j?tr('之后','After'):tr('之前','Before'),ink,16)+r(114,y,w,47,j?blue:sea,7)+t(114+w-55,y+31,j?'108':'100',white,20)
   })+l(414,63,414,220,orange,2,'5 6')+caption('100 × 1.20 × 0.90 = 108'))
 },
 cards:[
 ['竞争','Competition','生物争用同一种有限资源，双方都会付出代价。','Organisms share a limited resource, causing a cost to both.'],
 ['栖息地破碎化','Habitat fragmentation','大片连续栖息地被分成较小的片区。','The division of continuous habitat into smaller patches.'],
 ['生态足迹','Ecological footprint','支持资源消费并吸纳相关废物所需的生物生产性面积指标。','An estimate of the productive area needed to support consumption and absorb associated waste.']
 ],
 quiz:[
 [['在食物网中，昆虫指向蛙的箭头通常表示什么？','What does an arrow from an insect to a frog usually represent in a food web?'],[['蛙吃昆虫，能量传向蛙','The frog eats the insect and gains energy'],['昆虫吃蛙','The insect eats the frog'],['蛙与昆虫争夺相同食物','They compete for the same food'],['两者数量始终相等','Their population sizes are equal']],['箭头追踪能量的去向。','Follow the direction of energy transfer.'],['能量随食物传给消费者，箭头尖端指向蛙。竞争关系不能由这条箭头单独推出。','Energy flows to the consumer, here the frog. The arrow alone does not establish competition.']],
 [['要评估一条生态通道是否改善动物通行，哪组证据最直接？','Which evidence most directly tests whether a crossing improves animal movement?'],[['比较通道建设前后及相似对照地点的通过次数','Crossing counts before and after, plus a matched site'],['只看施工预算','Construction budget alone'],['只看小镇人口','Town population alone'],['只看竣工后的航拍图','An aerial photo after completion']],['区分通道是否存在和动物是否使用它。','Separate the presence of a crossing from its use.'],['通过次数直接反映通行，相似地点有助于识别共同变化。航拍图只能显示结构。','Movement counts measure actual use. A matched site helps assess background changes. An aerial photograph shows only the structure.']],
 [['假设人口增加 25%，人均资源消耗减少 20%。总消耗怎么变？','Suppose population rises 25% while resource use per person falls 20%. What happens to total use?'],[['保持原水平','Unchanged'],['增加 5%','Up 5%'],['减少 5%','Down 5%'],['增加 25%','Up 25%']],['总消耗等于人口乘人均消耗，分别写出两个倍数。','Total use equals population times per capita use. Find both multipliers.'],['1.25 × 0.80 = 1。两个百分数分别作用于不同因素，不能直接相减。','1.25 × 0.80 = 1. The changes act on different factors, so subtracting the percentages would be misleading.']]
 ]
})
})()
