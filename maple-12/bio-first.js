;(function(){
'use strict'
const {svg,text:t,line:l,arrow:a,circle:c,rect:r,path:p,poly}=S
const navy='#18334b',green='#007967',sky='#276bb6',purple='#7347b2',orange='#b8531d',red='#c44151',mint='#b2efda',lav='#e4d7ff',amber='#ffe1ab',ice='#cee9ff',white='#ffffff'
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const tab=(x,y,w,s,bg=mint,col=green)=>r(x-w/2,y-17,w,34,bg,12)+t(x,y+6,s,col)
const token=(x,y,s,bg=mint,col=green,R=20)=>c(x,y,R,bg,col,2)+t(x,y+6,s,col)
const ring=(x,y,n,R,bg,col,offset=0)=>poly(Array.from({length:n},(_,j)=>[x+R*Math.cos(offset+2*Math.PI*j/n),y+R*Math.sin(offset+2*Math.PI*j/n)]),bg,col,2)
const frame=(z,e,zh,en)=>[[z,e],[zh,en]]
const same=x=>[x,x]
const problem=(zh,en,answers,hz,he,wz,we)=>[[zh,en],answers.map(x=>Array.isArray(x)?x:same(x)),[hz,he],[wz,we]]
const lang=en=>(z,e)=>en?e:z
lesson('b',1,'A',['证据能说明什么？','What can evidence tell us?'],{
 hook:['安省两个公园，哪里树荫多，哪里就更凉吗？看看生态学家的模拟数据。','Are shadier parks cooler? Explore an ecologist’s simulated observations from two Ontario parks.'],
 key:['比较时要看分组、变量和不确定性。相关（correlation）本身不能证明因果。','Check groups, variables and uncertainty. Correlation alone cannot establish causation.'],
 frames:[
 frame('找变量','Variables','这组模拟数据用树冠覆盖率（canopy cover）预测地表温度。横轴表示覆盖率，纵轴表示温度。每个点代表一处观测地点。','In this simulated study, canopy cover is the predictor and surface temperature is the response. Each point represents one site, with cover on the horizontal axis.'),
 frame('控制混杂','Confounders','两个公园的地面材料不同。只比较同种地面，就控制了一项混杂因素（confounder）。分组后，两组内部仍呈下降趋势。','The parks have different surfaces. Comparing sites on the same surface controls for one possible confounder. Within each surface group, temperatures still tend to fall as cover rises.'),
 frame('解释证据','Interpretation','生态学家（ecologist）应保留异常点，说明局限。样本中，覆盖率从 20% 增到 60% 时，草地温度低了 4°C，不能推断所有公园都如此。','An ecologist reports unusual observations and limitations. On grass, the 60% site was 4°C cooler than the 20% site. Other parks need not show exactly this difference.')
 ],
 art(i,en){
 const tr=lang(en),X=v=>73+4.8*v,Y=v=>245-14*(v-20)
 const pts=[[10,32],[20,31],[40,30],[60,27],[20,27],[40,26],[60,23],[80,24]]
 return svg(t(260,28,tr('树冠覆盖与地表温度 · 模拟数据','Canopy cover and temperature · Simulated'))+
 many(4,k=>l(73,Y(20+k*4),465,Y(20+k*4),'#c5ddd9',1.4)+t(51,Y(20+k*4)+5,20+k*4,navy,15))+
 l(73,58,73,245)+l(73,245,465,245)+t(39,59,'°C',navy,16)+many(5,k=>t(X(k*20),265,k*20,navy,15))+
 t(267,289,tr('树冠覆盖率 (%)','Canopy cover (%)'),navy,16)+
 (i?c(264,60,6,orange)+t(279,65,tr('铺装','Paved'),orange,15,'start')+c(368,60,6,green)+t(383,65,tr('草地','Grass'),green,15,'start'):'')+
 (i===2?l(X(20),Y(27),X(60),Y(27),green,2,'5 4')+l(X(60),Y(27),X(60),Y(23),green,2,'5 4')+t(X(60)+11,Y(25)+5,'4°C',green,18,'start'):'')+
 pts.map(([x,y],k)=>c(X(x),Y(y),i===2&&[4,6].includes(k)?10:7,i===0?sky:k<4?orange:green,white)).join(''))
 },
 cards:[
 ['响应变量','Response variable','我们想解释的结果，如地表温度。','The measured outcome to explain, such as surface temperature.'],
 ['混杂因素','Confounder','与预测变量相关，也可能影响结果的第三个因素。','A third factor associated with the predictor that may also affect the outcome.'],
 ['对照组','Control group','实验中提供参照的组，和控制不变的变量不同。','The comparison group in an experiment, distinct from a variable held constant.']
 ],
 quiz:[
 problem('图中想解释的响应变量是什么？','Which variable is the response in the graph?', [['地表温度','Surface temperature'],['树冠覆盖率','Canopy cover'],['地面材料','Surface type'],['观测地点数','Number of sites']],'想想研究者想预测哪个量。','Which quantity are the researchers predicting?','温度是预测的结果，覆盖率是预测因素。','Temperature is the outcome. Cover is the predictor.'),
 problem('模拟数据中，草地上树冠覆盖率为 20% 和 60% 的两处，温度分别为 27°C 和 23°C。相差多少？','On grass, temperatures at 20% and 60% canopy cover were 27°C and 23°C. What is the difference?', ['4°C','40°C','23°C','50°C'],'比较同一单位的两个温度。','Compare the two temperatures, in the same units.','27 − 23 = 4°C。40 是覆盖率相差的百分点数。','27 − 23 = 4°C. The canopy cover difference is 40 percentage points.'),
 problem('有人要求删去树荫最浓却略暖的点，让趋势更直。应如何处理？','Someone asks to remove a warmer point at high cover to make the trend look straight. What should the analyst do?', [['核查记录并透明说明处理依据','Check the record and document any decision'],['只要偏离趋势就删除','Remove it because it breaks the trend'],['换成趋势线上的预测值','Replace it with the predicted value'],['由此断定全无关联','Declare there is no association']],'异常值也可能反映真实差异。','An unusual observation might reflect real variation.','不能为了符合预期而删点。若没有明确的记录错误，应保留并解释其影响。','A trend is not a reason to drop a value. Without a documented error, retain it and explain its influence.')
 ]
})
lesson('b',2,'B',['水的极性与酸碱度','Water, polarity and pH'],{
 hook:['清晨，枫叶上挂着一颗颗水珠。分子之间哪一种吸引力帮它们聚到一起？','Dew beads up on a maple leaf. Which attraction helps the water molecules stick together?'],
 key:['水的极性（polarity）让水分子之间能形成氢键，pH 则按对数尺度描述酸碱性。','Water’s polarity allows hydrogen bonds between molecules. pH describes acidity on a logarithmic scale.'],
 frames:[
 frame('分子内','Within water','氧对共享电子吸引得更强，带部分负电，氢带部分正电。水分子的弯曲形状使两条极性共价键（polar covalent bond）的效应不会相互抵消。','Oxygen pulls shared electrons closer and becomes partially negative. Each hydrogen is partially positive. The bent shape of water means the two polar bonds do not cancel out.'),
 frame('分子间','Between waters','一个水分子上的氢与邻近水分子上的氧相互吸引，形成氢键（hydrogen bond）。大量氢键使水具有内聚力，有助于形成水珠。','A partially positive hydrogen attracts the oxygen of a neighbouring molecule. Many of these hydrogen bonds give water cohesion, helping droplets hold together.'),
 frame('读 pH','Reading pH','在稀水溶液中，pH 每降低 1，氢离子浓度约变为 10 倍。缓冲液（buffer）会接受或释放氢离子，减小 pH 的变化。','In dilute solutions, a drop of one pH unit means about ten times the hydrogen ion concentration. A buffer limits pH changes by accepting or releasing hydrogen ions.')
 ],
 art(i,en){
 const tr=lang(en)
 if(i===0)return svg(l(260,98,153,181,sky,19)+l(260,98,367,181,sky,19)+token(260,98,'O',mint,green,48)+token(153,181,'H',ice,sky,31)+token(367,181,'H',ice,sky,31)+t(260,34,'δ−',green,22)+t(101,190,'δ+',sky,21)+t(420,190,'δ+',sky,21)+a(135,110,195,75,orange)+a(385,110,325,75,orange)+tab(260,258,320,tr('共享电子偏向氧','Shared electrons favour O')))
 if(i===1)return svg(t(260,39,tr('虚线表示氢键','A dashed line marks a hydrogen bond'))+
 l(117,129,189,129,sky,10)+l(117,129,97,201,sky,10)+l(328,129,398,109,sky,10)+l(328,129,328,202,sky,10)+l(190,129,328,129,purple,4,'6 7')+
 token(117,129,'O',mint,green,31)+token(189,129,'H',ice,sky)+token(97,201,'H',ice,sky)+token(328,129,'O',mint,green,31)+token(398,109,'H',ice,sky)+token(328,202,'H',ice,sky)+t(189,94,'δ+',sky)+t(328,82,'δ−',green)+t(260,265,tr('实线表示分子内的共价键','Solid lines mark covalent bonds'),sky))
 return svg(t(260,36,tr('等体积中的相对氢离子数','Relative H⁺ counts in equal volumes'))+
 [4,5,6].map((v,k)=>r(35+154*k,65,140,140,ice,16,sky)+many(10**(2-k),j=>c(52+154*k+11.8*(j%10),82+11.8*Math.floor(j/10),4,sky))+t(105+154*k,232,`pH ${v}`)+t(105+154*k,264,`${10**(2-k)}×`,sky,20)).join(''))
 },
 cards:[
 ['极性共价键','Polar covalent bond','两个原子不均等地共享电子。','A bond in which two atoms share electrons unequally.'],
 ['氢键','Hydrogen bond','带部分正电的氢与附近合适的电负性原子间的吸引。','Attraction between a partially positive hydrogen and a suitable nearby electronegative atom.'],
 ['缓冲液','Buffer','能减小酸碱加入时 pH 的变化，不必是中性。','Resists changes in pH when acid or base is added. It need not be neutral.']
 ],
 quiz:[
 problem('水分子内部的 O—H 键是什么？','What type of bond links O and H within a water molecule?', [['极性共价键','Polar covalent'],['氢键','Hydrogen bond'],['离子键','Ionic'],['非极性共价键','Nonpolar covalent']],'看电子是转移还是共享，再看分配是否均等。','Are electrons transferred or shared, and is the sharing equal?','电子共享但偏向氧。水分子之间的吸引才是这里所说的氢键。','Electrons are shared unequally. Hydrogen bonds in this example link neighbouring water molecules.'),
 problem('稀溶液从 pH 7 变到 pH 5，氢离子浓度约如何变化？','A dilute solution changes from pH 7 to pH 5. How does its hydrogen ion concentration change?', [['增至 100 倍','Rises 100-fold'],['增至 2 倍','Doubles'],['降至 1/100','Falls to 1/100'],['增至 10 倍','Rises 10-fold']],'每跨一格，按 10 倍计算。','Each step corresponds to a factor of ten.','pH 降低两格，氢离子浓度约增至 10 × 10 = 100 倍。','Two downward pH steps mean about 10 × 10 = 100 times as much H⁺ per unit volume.'),
 problem('一份缓冲液初始 pH 为 6.2。少量酸进入后，哪项最符合缓冲作用？','A buffer starts at pH 6.2. Which change after a small acid addition best illustrates buffering?', [['接受部分氢离子，pH 略降','It accepts some H⁺ and pH drops slightly'],['释放更多氢离子，pH 骤降','It releases H⁺ and pH drops sharply'],['必然回到 pH 7','It must return to pH 7'],['所有水分子停止电离','All water molecules stop ionizing']],'缓冲的目标是减小变化幅度。','Think about limiting the size of the change.','缓冲体系结合部分新增的氢离子，减小 pH 降幅，无须变成中性。','The buffer binds some of the added H⁺, limiting the drop. Neutral pH is not required.')
 ]
})

lesson('b',3,'B',['生物大分子的结构','Biological molecules'],{
 hook:['枫糖浆、菜籽油和豆腐都能提供能量。为什么细胞却不能直接拿糖链拼出蛋白质？','Maple syrup, canola oil and tofu all provide energy. Why can’t cells simply link sugars together to build proteins?'],
 key:['组成单元（subunit）、连接方式和立体形状一起决定生物分子的功能。','Subunits, their linkages and the resulting three-dimensional shapes determine biological functions.'],
 frames:[
 frame('糖与脂质','Sugars and fats','淀粉由许多葡萄糖相连而成。甘油三酯（triglyceride）由甘油和三条脂肪酸链组成，疏水性很强，适合长期储能。','Starch consists of many glucose units. A triglyceride has three fatty acid chains attached to glycerol. This largely hydrophobic structure stores energy for longer periods.'),
 frame('两种链','Two chains','氨基酸靠肽键（peptide bond）相连，侧链间的相互作用影响蛋白质折叠。核酸却由核苷酸组成，碱基的排列记录遗传信息。','Peptide bonds link amino acids, whose side chains influence protein folding. In contrast, nucleic acids consist of nucleotides. Their base sequences can store genetic information.'),
 frame('拆与合','Split and join','在简化模型里，两个单糖脱水缩合生成二糖和水。水解（hydrolysis）过程消耗水来拆键。例如，麦芽糖水解可得到两个葡萄糖分子。','In a simplified model, joining two sugars by condensation releases water. Hydrolysis uses water to break the linkage. Hydrolysing maltose, for example, yields two glucose molecules.')
 ],
 art(i,en){
 const tr=lang(en)
 if(!i)return svg(t(260,32,tr('淀粉片段 · 重复的糖单元','Starch fragment · repeating sugars'))+
 l(85,85,435,85,green,5)+many(6,j=>ring(85+j*70,85,6,27,mint,green))+
 t(260,157,tr('甘油三酯 · 一份甘油和三条脂肪酸链','Triglyceride · glycerol and three fatty acid chains'))+
 r(101,173,45,103,lav,8,purple)+many(3,k=>p(`M146 ${192+33*k}h20`+many(8,()=>`l15 -10 15 10`),orange,5)))
 if(i===1)return svg(t(260,30,tr('蛋白质 · 氨基酸序列与折叠','Protein · sequence and folding'))+
 l(43,88,208,88,navy,4)+a(237,88,300,88,navy)+p('M335 101L366 65L408 68L384 111L429 119L465 88',navy,4)+
 [green,sky,orange,red,green,purple].map((col,j)=>c(43+33*j,88,15,col)+c(...[[335,101],[366,65],[408,68],[384,111],[429,119],[465,88]][j],15,col)).join('')+
 t(260,175,tr('核酸 · 核苷酸按序连接','Nucleic acid · linked nucleotides'))+
 l(80,225,440,225,navy,4)+['A','T','G','C','C','A'].map((s,k)=>token(80+k*72,225,s,lav,purple,23)).join(''))
 const sugar=x=>ring(x,132,6,41,mint,green)
 return svg(t(260,38,tr('麦芽糖与水','Maltose and water'))+l(65,132,156,132,navy,5)+sugar(65)+sugar(156)+t(214,139,'+')+t(254,139,'H₂O',sky,21)+a(282,132,307,132,orange)+sugar(358)+sugar(459)+t(408,139,'+',navy,16)+
 tab(260,242,330,tr('水解后得到两个葡萄糖','Hydrolysis gives two glucose units')))
 },
 cards:[
 ['多糖','Polysaccharide','由许多单糖相连形成的碳水化合物。','A carbohydrate made of many linked monosaccharides.'],
 ['肽键','Peptide bond','连接相邻氨基酸的共价键。','A covalent bond linking adjacent amino acids in a chain.'],
 ['核苷酸','Nucleotide','包含含氮碱基、五碳糖和磷酸的核酸组成单元。','A nucleic acid building block with a nitrogenous base, a five-carbon sugar and phosphate.']
 ],
 quiz:[
 problem('哪类分子由氨基酸构成？','Which molecules consist of amino acids?', [['蛋白质','Proteins'],['核酸','Nucleic acids'],['多糖','Polysaccharides'],['甘油三酯','Triglycerides']],'找含有肽键的链。','Look for chains with peptide bonds.','多肽链由氨基酸组成，核酸的单元则是核苷酸。','Polypeptide chains consist of amino acids. Nucleic acids instead use nucleotides.'),
 problem('一个甘油分子连接三条脂肪酸链，最符合什么结构？','One glycerol is linked to three fatty acid chains. What does this describe?', [['甘油三酯','A triglyceride'],['核苷酸','A nucleotide'],['麦芽糖','Maltose'],['短肽','A short peptide']],'先认出主干和长链的类型。','Identify the backbone and the types of chains.','甘油三酯含三条脂肪酸链。麦芽糖则由两个糖单元组成。','Triglycerides have three fatty acid chains. Maltose instead contains two sugar units.'),
 problem('一条无分支的五糖链水解为 5 个单糖，消耗几个水分子？','A linear chain of five sugars is hydrolysed into five single sugars. How many water molecules are consumed?', ['4','5','6','10'],'画五个圆，数一数相邻圆之间的连线。','Draw five circles and count the links between neighbours.','五个单元之间有四条糖苷键，每条键水解消耗一个水分子。','Five units have four intervening glycosidic bonds. Each hydrolysis uses one water molecule.')
 ]
})
lesson('b',4,'B',['膜与跨膜运输','Membranes and transport'],{
 hook:['湖边小草的根细胞怎样吸水？为什么水和带电粒子穿过同一层膜时走的路不一样？','How do root cells near a lake absorb water? Why might water and charged particles take different routes through the same membrane?'],
 key:['判断运输方式，要看膜的选择透过性（selective permeability）、梯度和能量来源。','Identify transport by checking membrane permeability, the direction of the gradient and the energy source.'],
 frames:[
 frame('双层结构','Bilayer','磷脂（phospholipid）的亲水头朝向水，疏水尾朝向膜内。小而非极性的氧气能穿过膜内部，带电离子则很难直接通过。','Hydrophilic phospholipid heads face water while hydrophobic tails point inward. Small nonpolar molecules such as oxygen cross the interior more easily than charged ions do.'),
 frame('通道与泵','Channel or pump','离子沿电化学梯度通过通道，属于易化扩散（facilitated diffusion）。图中右侧的泵利用 ATP，把离子逆电化学梯度运回去。','Channels allow facilitated diffusion down an electrochemical gradient. In this simplified model, the pump on the right uses ATP to move ions against that gradient.'),
 frame('渗透','Osmosis','假定两侧压力相同，糖无法过膜。渗透（osmosis）使水从糖稀的一侧净移向糖浓的一侧。水分子仍会双向移动。','Assume equal pressures and a membrane impermeable to sugar. Osmosis causes net water movement towards the side with more dissolved sugar, although single water molecules travel both ways.')
 ],
 art(i,en){
 const tr=lang(en)
 let d=r(25,97,470,104,'#e5f4ee',12)
 for(let k=0;k<17;k++){
  const x=36+k*28
  for(const sign of [1,-1]){
   const y=149-sign*40
   d+=p(`M${x-5} ${y}v${sign*33} M${x+5} ${y}v${sign*18}l4 ${sign*13}`,green,3)+c(x,y,11,mint,green)
  }
 }
 if(!i)return svg(d+t(260,33,tr('亲水头朝外，疏水尾朝内','Heads face water, tails face inward'))+a(165,63,165,228,sky,4)+token(165,62,'O₂',ice,sky)+token(351,63,'K⁺',lav,purple)+l(329,90,373,90,red,5)+t(260,265,tr('氧气可以直接扩散','Oxygen can diffuse directly'),sky))
 const tube=(x,color,fill)=>r(x-39,85,78,128,fill,23,color,3)+r(x-18,83,36,132,white,10)
 if(i===1)return svg(d+t(260,29,tr('离子电化学势高','Higher electrochemical potential'))+
 many(6,k=>token(77+72*k,57,'+',lav,purple,13))+tube(143,sky,ice)+tube(378,orange,amber)+a(143,87,143,217,sky,4)+a(378,218,378,83,orange,4)+token(378,229,'+',lav,purple,12)+tab(286,149,73,'ATP',amber,orange)+t(143,274,tr('通道','Channel'),sky)+t(378,274,tr('主动泵','Active pump'),orange))
 return svg(d+t(257,32,tr('糖较稀','Less sugar'))+tube(260,sky,ice)+a(251,65,251,234,sky,6)+a(271,207,271,94,green,2)+
 many(2,k=>ring(111+k*289,63,6,12,amber,orange))+
 many(8,k=>ring(61+48*k+(k>=4?62:0),230,6,12,amber,orange))+
 t(202,69,'H₂O',sky)+t(260,274,tr('糖较浓 · 水净移入','More sugar · net inflow of water')))
 },
 cards:[
 ['磷脂双层','Phospholipid bilayer','疏水尾相向排列，形成屏障的双层结构。','Two layers with tails facing inward, forming a selective barrier.'],
 ['易化扩散','Facilitated diffusion','依靠膜蛋白顺梯度运输，无需直接消耗 ATP。','Passive movement down a gradient through a membrane protein.'],
 ['主动运输','Active transport','借助能量使物质逆电化学梯度移动。','Uses energy to move a substance against its electrochemical gradient.']
 ],
 quiz:[
 problem('哪种物质最容易直接穿过疏水的膜内部？','Which crosses the hydrophobic membrane core most readily on its own?', ['O₂','Na⁺','Cl⁻',['淀粉','Starch']],'比较大小、电荷和极性。','Compare size, charge and polarity.','氧分子很小而且非极性。钠离子和氯离子都带电，淀粉体积很大。','Oxygen is small and nonpolar. Sodium and chloride ions are charged, and starch is large.'),
 problem('离子通过通道顺电化学梯度移动，这是什么运输？','Ions move down their electrochemical gradient through a channel. Which process is this?', [['易化扩散','Facilitated diffusion'],['主动运输','Active transport'],['渗透','Osmosis'],['胞吞','Endocytosis']],'蛋白质参与不代表一定消耗 ATP。','Protein involvement does not automatically mean ATP use.','通道帮助离子顺梯度扩散，渗透专指水的净移动。','The channel assists passive movement. Osmosis refers specifically to net water movement.'),
 problem('两侧等压，膜只允许水通过。左侧糖浓度是右侧两倍。起初如何变化？','At equal pressures, only water crosses a membrane. Sugar concentration is twice as high on the left. What happens initially?', [['水净移向左侧','Net water flow is leftward'],['水净移向右侧','Net water flow is rightward'],['糖净移向右侧','Net sugar flow is rightward'],['两侧水分子都不动','No water molecules move']],'先排除不能穿膜的分子，再比较浓度。','Rule out molecules that cannot cross, then compare concentrations.','左侧不能过膜的糖更浓，水净移向左侧。仍有一些水分子向右移动。','The left side has more nonpenetrating sugar per volume. Net water flow is leftward, although some molecules move right.')
 ]
})

lesson('b',5,'B',['酶与活化能','Enzymes and activation energy'],{
 hook:['无乳糖牛奶有时喝起来更甜。包装上的乳糖酶在分子层面做了什么？','Lactose-free milk can taste sweeter. What does the lactase listed on the carton do at the molecular level?'],
 key:['酶（enzyme）提供活化能较低的反应途径，不改变总自由能变化或平衡位置。','An enzyme provides a route with a lower activation barrier. It changes neither the overall free energy change nor the equilibrium position.'],
 frames:[
 frame('识别','Recognition','乳糖是底物（substrate）。乳糖酶的活性位点能与它结合，并在结合时略微改变形状。这种相互适应叫诱导契合。','Lactose is the substrate. The active site of lactase binds it and adjusts shape slightly during binding. This adjustment is called induced fit.'),
 frame('降低能垒','Lower barrier','活化能（activation energy）是从反应物到过渡态要跨越的能垒。图中两条路径的起点和终点相同，绿色路径的峰更低。','The activation barrier separates reactants from the transition state. Both routes start and finish at the same levels, but the green route has a lower peak.'),
 frame('产物与去向','Products','乳糖水解形成葡萄糖和半乳糖。产物（products）离开后，酶可再次参与反应。这些单糖的甜味也解释了开头的口感差异。','Hydrolysis splits lactose into glucose and galactose. These products leave the active site and the enzyme can act again. The sweeter sugars help explain the taste difference.')
 ],
 art(i,en){
 const tr=lang(en),enzyme=p('M126 166 Q127 102 200 125 L209 150 Q235 184 260 147 Q288 183 312 149 L321 125 Q398 112 397 183 Q403 248 307 247 H217 Q128 246 126 166Z',green,3,mint)
 if(i===1)return svg(a(52,248,481,248)+a(52,248,52,27)+t(66,32,tr('自由能','Free energy'),navy,16,'start')+
 p('M78 165H129 C185 165 188 46 250 46 S324 212 405 212 H459',purple,4)+p('M78 165H129 C185 165 188 114 250 114 S324 212 405 212 H459',green,4)+
 l(129,165,250,165,navy,1.5,'5 4')+l(127,46,250,46,purple,1.5,'4 5')+a(127,164,127,46,purple,2)+a(250,164,250,119,green,2)+
 t(327,66,tr('无酶','No enzyme'),purple,16,'start')+t(336,126,tr('有酶','Enzyme'),green,16,'start')+t(268,278,tr('反应进程','Reaction progress')))
 return svg(enzyme+t(260,218,tr('乳糖酶','Lactase'),green,21)+
 (i===0?t(260,32,tr('乳糖','Lactose'))+l(232,70,287,70,navy,4)+ring(232,70,6,25,amber,orange)+ring(287,70,6,25,lav,purple)+a(260,98,260,134)+t(111,80,tr('活性位点','Active site'))+a(142,89,216,148,green):
 t(130,37,tr('葡萄糖','Glucose'))+t(390,37,tr('半乳糖','Galactose'))+ring(130,78,6,26,amber,orange)+ring(390,78,6,26,lav,purple)+a(231,138,164,84,orange)+a(289,138,355,84,purple)))
 },
 cards:[
 ['底物','Substrate','与酶结合并在反应中转变的物质。','A reactant that binds an enzyme and is transformed.'],
 ['活性位点','Active site','酶上参与底物结合和催化的区域。','The region involved in binding the substrate and catalysing the reaction.'],
 ['活化能','Activation energy','启动反应要克服的能垒，区别于反应的总能量变化。','The barrier to a reaction, distinct from the overall change in energy.']
 ],
 quiz:[
 problem('在乳糖水解时，哪一个是酶？','Which is the enzyme in lactose hydrolysis?', [['乳糖酶','Lactase'],['乳糖','Lactose'],['葡萄糖','Glucose'],['半乳糖','Galactose']],'找出反应后仍能继续参与催化的物质。','Which can catalyse the reaction again?','乳糖酶是催化剂，乳糖是底物，另外两项是单糖产物。','Lactase catalyses the reaction. Lactose is the substrate and the two monosaccharides are products.'),
 problem('哪个变化能说明酶的催化作用？','Which change illustrates enzyme catalysis?', [['过渡态能垒降低','A lower activation barrier'],['产物自由能降低','Lower product free energy'],['反应物自由能升高','Higher reactant free energy'],['平衡向产物移动','Equilibrium shifts to products']],'观察曲线中间与两端分别发生了什么。','Compare the centre of the curve with its endpoints.','酶改变达到过渡态的途径，反应两端的能级不变。','An enzyme alters the route to the transition state. It leaves the starting and ending energy levels unchanged.'),
 problem('模拟图中起点为 30、峰值为 65、终点为 10，单位均为 kJ/mol。正向活化能垒为多少？','In a model, the start is 30, the peak 65 and the end 10, all in kJ/mol. What is the forward activation barrier?', ['35 kJ/mol','55 kJ/mol','−20 kJ/mol','65 kJ/mol'],'正向反应从哪个能级出发？','Which level is the forward starting point?','65 − 30 = 35。终点减起点得到的 −20 是总自由能变化。','65 − 30 = 35. Subtracting the start from the end gives −20, the overall free energy change.')
 ]
})
lesson('b',6,'C',['ATP 与电子转移','ATP and electron transfer'],{
 hook:['在冰球场上完成一次射门，肌肉用的 ATP 从哪里来？食物中的电子又扮演什么角色？','During a hockey shot, where does the ATP that muscles use come from? What role do electrons from food play?'],
 key:['氧化还原（redox）转移电子，细胞通过能量耦联（coupling）利用释放的自由能做功。','Redox reactions transfer electrons. Cells couple energy-releasing processes to work that requires free energy.'],
 frames:[
 frame('ATP 循环','ATP cycle','ATP 水解生成 ADP 和无机磷酸（Pi），整个过程释放自由能。重新合成 ATP 需要能量。断开化学键本身需要能量。','ATP hydrolysis forms ADP and inorganic phosphate (Pi). The entire reaction releases free energy. Rebuilding ATP costs energy. Breaking a bond by itself requires energy.'),
 frame('电子载体','Carriers','氧化（oxidation）是失去电子，还原是得到电子。细胞分解营养物时，NAD⁺ 能接受电子和质子而还原成 NADH。','Oxidation means losing electrons and reduction means gaining them. As cells break down nutrients, NAD⁺ can accept electrons and a proton to become NADH.'),
 frame('能量耦联','Coupling','在相同条件下，两个真正耦联的反应可把自由能变化（ΔG）相加。若分别为 +12 和 −30 kJ/mol，总和为 −18 kJ/mol，正向在能量上可行。','Add free energy changes for reactions that are actually coupled under the same conditions. A cost of +12 plus a release of −30 kJ/mol gives a favourable net change of −18 kJ/mol.')
 ],
 art(i,en){
 const tr=lang(en)
 if(!i)return svg(tab(260,34,125,'ATP')+r(116,69,120,42,ice,11,sky)+t(176,96,tr('腺苷','Adenosine'))+l(236,90,387,90,navy,4)+many(3,j=>token(267+55*j,90,'P',amber,orange))+
 a(123,123,123,198,green,4)+a(397,198,397,123,purple,4)+t(134,148,tr('水解','Hydrolysis'),green,16,'start')+t(134,176,tr('释放能量','Energy out'),green,16,'start')+
 t(383,148,tr('合成','Synthesis'),purple,16,'end')+t(383,176,tr('吸收能量','Energy in'),purple,16,'end')+
 r(116,213,120,42,ice,11,sky)+t(176,240,tr('腺苷','Adenosine'))+l(236,234,322,234,navy,4)+many(2,j=>token(267+55*j,234,'P',amber,orange))+t(359,240,'+')+token(397,234,'Pi',lav,purple)+t(229,282,'ADP',sky))
 if(i===1)return svg(t(260,39,tr('电子转移','Electron transfer'))+token(98,143,'NAD⁺',ice,sky,51)+token(422,143,'NADH',mint,green,51)+a(161,143,355,143,green,4)+
 token(203,98,'e⁻',lav,purple)+token(258,98,'e⁻',lav,purple)+token(313,98,'H⁺',amber,orange)+a(355,171,161,171,purple,3)+t(260,209,tr('反向为氧化','Oxidation in reverse'),purple)+tab(260,262,360,'NAD⁺ + 2e⁻ + H⁺ → NADH'))
 return svg(t(260,29,tr('模拟自由能变化','Modelled ΔG (kJ/mol)'))+l(45,137,477,137)+t(29,143,'0')+
 [12,-30,-18].map((v,k)=>{const x=113+146*k,col=[purple,orange,green][k];return r(x-41,Math.min(137,137-v*4),82,Math.abs(v)*4,col,4)+t(x,137-v*2+6,v>0?'+'+v:v,white,18)+t(x,284,[tr('做功','Work'),tr('水解','Hydrolysis'),tr('合计','Net')][k],col)}).join(''))
 },
 cards:[
 ['ATP 水解','ATP hydrolysis','整个反应释放可供细胞做功的自由能。','The overall reaction releases free energy that can support cellular work.'],
 ['氧化与还原','Oxidation and reduction','氧化失电子，还原得电子。','Oxidation loses electrons. Reduction gains them.'],
 ['能量耦联','Energy coupling','把释放自由能的过程和需要自由能的过程联系起来。','Linking an energy-releasing process to an energy-requiring one.']
 ],
 quiz:[
 problem('ATP 水解成 ADP 时还生成什么？','What else is produced when ATP is hydrolysed to ADP?', [['无机磷酸','Inorganic phosphate'],['葡萄糖','Glucose'],['NADH','NADH'],['氧气','Oxygen']],'比较两种核苷酸的磷酸基团数。','Compare the phosphate counts in the two nucleotides.','ATP 有三个磷酸基团，ADP 有两个，另一个形成无机磷酸。','ATP has three phosphate groups and ADP has two. Inorganic phosphate is released.'),
 problem('NADH 放出电子成为 NAD⁺，它经历了什么？','NADH donates electrons and becomes NAD⁺. What happened to it?', [['氧化','Oxidation'],['还原','Reduction'],['水解','Hydrolysis'],['磷酸化','Phosphorylation']],'追踪电子的去向。','Track the electrons.','NADH 失去电子而氧化，接受这些电子的物质才被还原。','NADH loses electrons and is oxidized. Its electron acceptor is reduced.'),
 problem('两个反应一比一耦联，ΔG 分别为 +36 和 −30 kJ/mol。总 ΔG 怎样？','Two reactions are coupled one to one with ΔG values of +36 and −30 kJ/mol. What is the net ΔG?', ['+6 kJ/mol','−6 kJ/mol','+66 kJ/mol','−66 kJ/mol'],'保留每一项的正负号再相加。','Keep both signs when adding.','36 − 30 = +6，释放的自由能还不足以抵消所需的能量。','36 − 30 = +6. The energy released is insufficient to offset the cost.')
 ]
})

const mitochondrion=()=>p('M64 144C48 75 149 53 245 58C357 46 473 79 466 169C462 244 361 240 276 222C205 211 83 242 64 144Z',orange,3,'#ffeccc')+
 p('M80 143Q75 85 148 80L175 139Q190 154 193 135L176 78L236 74L252 132Q268 152 273 132L263 74L332 80L348 145Q367 160 370 142L361 85Q444 101 447 159Q443 219 386 213L357 182Q336 163 331 182L344 212L286 206L261 172Q247 156 233 177L243 203L190 202L163 166Q141 150 137 168L149 199Q83 190 80 143Z',orange,3,'#fffdf4')
lesson('b',7,'C',['细胞呼吸的能量账','Cellular respiration'],{
 hook:['一分子葡萄糖含 6 个碳原子。有氧呼吸后，它们去了哪里？氧气又在何处发挥作用？','A glucose molecule contains six carbon atoms. Where do they end up in aerobic respiration, and where does oxygen come in?'],
 key:['追踪碳、电子和质子梯度（proton gradient），就能把呼吸的各阶段串起来。','Follow carbon, electrons and the proton gradient to connect the stages of respiration.'],
 frames:[
 frame('糖酵解','Glycolysis','糖酵解（glycolysis）在细胞质基质中进行。一分子六碳葡萄糖变成两个三碳丙酮酸，净得 2 ATP 和 2 NADH。这一步不直接消耗氧。','In the cytosol, glycolysis converts one six-carbon glucose into two three-carbon pyruvates. It yields a net two ATP and two NADH without using oxygen directly.'),
 frame('碳的去向','Carbon balance','在线粒体基质中，两个丙酮酸转为乙酰辅酶 A 时放出 2 CO₂。柠檬酸循环（Krebs cycle）两次再净释放 4 CO₂，合计 6 个碳。','In the mitochondrial matrix, conversion of two pyruvates to acetyl-CoA releases two CO₂. Two turns of the Krebs cycle release four more CO₂, balancing the six-carbon input.'),
 frame('电子传递链','Electron transport','电子传递链利用电子转移释放的能量，把质子泵过内膜。质子经 ATP 合酶（ATP synthase）返回基质，带动 ATP 合成。氧在链末端接受电子并形成水。','Electron transfer powers proton pumping across the inner membrane. Protons flow back into the matrix through ATP synthase, supporting ATP production. Oxygen is the final electron acceptor and forms water.')
 ],
 art(i,en){
 const tr=lang(en)
 if(!i)return svg(t(260,32,tr('细胞质基质 · 每个圆代表一个碳','Cytosol · one circle per carbon'))+
 many(6,j=>token(140+48*j,78,'C',mint,green,18))+a(233,106,150,160,sky)+a(287,106,370,160,sky)+
 many(6,j=>token(100+48*j+(j>=3?80:0),191,'C',ice,sky,18))+t(148,234,tr('丙酮酸','Pyruvate'))+t(372,234,tr('丙酮酸','Pyruvate'))+t(260,277,tr('净得 2 ATP 和 2 NADH','Net gain of 2 ATP and 2 NADH'),green))
 if(i===1)return svg(mitochondrion()+t(260,29,tr('线粒体内 · 每个葡萄糖','Mitochondrion · per glucose'))+
 tab(140,106,90,'2 × 3C',white,navy)+a(137,126,125,229,green)+a(187,106,211,106,orange)+tab(260,106,91,'2 × 2C',white,navy)+a(309,106,334,106,orange)+
 p('M346 140A40 40 0 1 1 405 181',purple,4)+a(406,181,387,187,purple)+t(382,151,'× 2',purple,19)+a(381,192,390,229,green)+tab(123,255,137,'2 CO₂')+tab(390,255,137,'4 CO₂')+t(260,261,'+',green,23))
 return svg(t(260,31,tr('膜间隙 · 质子较多','Intermembrane space · more H⁺'))+
 many(9,j=>token(50+52*j,67,'H⁺',lav,purple,15))+r(25,105,470,41,amber,10,orange)+
 [89,190,291].map(x=>r(x-21,94,42,64,ice,12,sky)+a(x,181,x,79,sky,3)).join('')+
 a(56,125,323,125,navy,3)+t(346,132,'e⁻',navy)+r(391,94,61,84,mint,15,green)+c(421,176,38,mint,green)+a(421,81,421,203,purple,4)+
 t(177,213,'O₂ + 4e⁻ + 4H⁺ → 2H₂O',sky)+t(422,237,'ATP',green,21)+t(260,277,tr('基质 · 质子经合酶返回','Matrix · H⁺ returns through ATP synthase')))
 },
 cards:[
 ['糖酵解','Glycolysis','葡萄糖变为两个丙酮酸的过程，发生在细胞质基质。','Cytosolic conversion of glucose into two pyruvates.'],
 ['柠檬酸循环','Krebs cycle','氧化乙酰基，产生二氧化碳及还原型电子载体。','Oxidizes acetyl groups, yielding carbon dioxide and reduced electron carriers.'],
 ['化学渗透','Chemiosmosis','利用质子顺电化学梯度跨膜流动所释放的能量合成 ATP。','ATP production driven by proton flow down an electrochemical gradient.']
 ],
 quiz:[
 problem('从一分子葡萄糖开始，仅糖酵解净得多少 ATP？','What is the net ATP yield of glycolysis alone per glucose?', ['2','4','6','0'],'净值要扣除前期投入。','A net yield subtracts the initial investment.','糖酵解产生 4 ATP，消耗 2 ATP，净得 2 ATP。','Glycolysis produces four ATP but invests two, leaving a net two.'),
 problem('有氧呼吸的电子传递链末端，氧气有什么作用？','What is the role of oxygen at the end of the aerobic electron transport chain?', [['接受电子并形成水','Accepts electrons and forms water'],['提供糖中的碳','Supplies carbon for sugars'],['直接裂解葡萄糖','Splits glucose directly'],['把 ATP 水解为 ADP','Hydrolyses ATP to ADP']],'沿着图中的电子箭头走到末端。','Trace the electron arrow to its endpoint.','氧接受电子并与质子形成水，碳则来自有机物。','Oxygen accepts electrons and combines with protons to form water. Organic molecules supply the carbon.'),
 problem('两分子葡萄糖完全氧化，丙酮酸转化和柠檬酸循环合计释放几个 CO₂？','For two fully oxidized glucose molecules, how many CO₂ molecules come from pyruvate conversion and the Krebs cycle combined?', ['12','6','8','4'],'先算每个葡萄糖的两笔碳支出。','First add the two contributions for one glucose.','每个葡萄糖对应 2 + 4 = 6 个 CO₂，两个就是 12 个。8 遗漏了丙酮酸转化。','Each glucose accounts for 2 + 4 = 6 CO₂, so two give 12. Eight would omit pyruvate conversion.')
 ]
})
const chloroplast=()=>`<ellipse cx="260" cy="147" rx="229" ry="99" fill="#d7f9ce" stroke="${green}" stroke-width="3"/><ellipse cx="260" cy="147" rx="217" ry="88" fill="#efffed" stroke="${green}" stroke-width="1.5"/>`+
 many(5,j=>r(108,102+17*j,108,18,j%2?'#56bf90':mint,9,green))
lesson('b',8,'C',['光合作用与碳固定','Photosynthesis and carbon fixation'],{
 hook:['枫树每年都能增加木材。树干新增的碳，主要来自空气、土壤还是阳光？','A maple tree adds wood every year. Does most of the new carbon in its trunk come from air, soil or sunshine?'],
 key:['光反应（light reactions）提供 ATP 和 NADPH，卡尔文循环利用它们把二氧化碳中的碳转入有机物。','Light reactions supply ATP and NADPH. The Calvin cycle uses them to incorporate carbon from CO₂ into organic molecules.'],
 frames:[
 frame('光反应','Light reactions','叶绿体的类囊体膜（thylakoid membrane）上，色素吸收光能。水分解提供电子并释放氧气，电子流与质子梯度帮助产生 NADPH 和 ATP。','Pigments in the chloroplast’s thylakoid membranes absorb light. Splitting water provides electrons and releases oxygen. Electron flow and a proton gradient help produce NADPH and ATP.'),
 frame('固定碳','Carbon fixation','在叶绿体基质中，卡尔文循环（Calvin cycle）利用 ATP 和 NADPH 进行碳固定和还原，并再生碳受体。净固定 3 个 CO₂ 可输出一个三碳糖磷酸 G3P。','In the stroma, the Calvin cycle uses ATP and NADPH to incorporate and reduce carbon and regenerate the carbon acceptor. Three CO₂ yield one net three-carbon G3P.'),
 frame('物质与能量','Trace the inputs','追踪原子可以避免混淆。木材里的碳来自 CO₂，释放的 O₂ 来自水。光（light）提供能量，不能提供构成树干的碳原子。','Following atoms clarifies the inputs. Carbon in wood comes from CO₂, while the oxygen gas released comes from water. Light provides energy but does not supply carbon atoms.')
 ],
 art(i,en){
 const tr=lang(en)
 if(i===2)return svg(c(98,57,26,amber,orange)+many(8,k=>{const m=k*Math.PI/4;return l(98+34*Math.cos(m),57+34*Math.sin(m),98+42*Math.cos(m),57+42*Math.sin(m),orange,3)})+
 p('M184 215Q177 76 368 64Q359 219 184 215Z',green,3,mint)+l(158,237,343,85,green,4)+p('M220 186L222 130M252 159L311 158M286 131L290 95',green,2)+
 a(138,75,198,121,orange)+a(90,166,172,166,sky)+t(62,171,'CO₂',sky,21)+a(249,255,249,215,sky)+t(249,282,'H₂O',sky,21)+a(368,124,438,124,green)+t(463,130,'O₂',green,21)+a(332,192,421,235,orange)+t(427,263,tr('有机物','Organics'),orange))
 const cycle=p('M318 188A56 56 0 1 1 390 186',green,5)+a(390,186,372,196,green,4)
 if(!i)return svg(chloroplast()+c(102,46,22,amber,orange)+a(120,58,148,93,orange,4)+a(57,153,104,153,sky)+t(61,130,'H₂O',sky)+a(146,195,146,242,green)+t(146,269,'O₂',green,21)+a(225,120,293,120,green)+a(225,170,293,170,green)+tab(354,120,112,'ATP',amber,orange)+tab(354,170,112,'NADPH',lav,purple)+t(341,270,tr('类囊体膜上的光反应','Light reactions on membranes'),green,16))
 return svg(chloroplast()+cycle+t(354,143,tr('碳固定','Carbon'),green)+t(354,165,tr('与还原','fixation'),green)+a(354,41,354,80,sky)+t(354,30,'3 CO₂',sky,20)+a(220,145,285,145,green)+tab(166,144,154,'ATP + NADPH',white,green)+a(354,208,354,245,orange)+t(354,272,'G3P · 3C',orange,21)+t(137,271,tr('叶绿体基质','Stroma'),green))
 },
 cards:[
 ['类囊体','Thylakoid','叶绿体中的扁囊，膜上有光反应相关的蛋白质。','A flattened sac containing light-reaction proteins in its membrane.'],
 ['叶绿体基质','Stroma','围绕类囊体的液体区域，是卡尔文循环的场所。','Fluid surrounding thylakoids where the Calvin cycle takes place.'],
 ['碳固定','Carbon fixation','把无机碳引入有机分子的过程。','Incorporating inorganic carbon into organic molecules.']
 ],
 quiz:[
 problem('光合作用释放的氧气直接来自哪种分子？','Which molecule directly supplies the oxygen gas released during photosynthesis?', [['水','Water'],['二氧化碳','Carbon dioxide'],['葡萄糖','Glucose'],['叶绿素','Chlorophyll']],'哪个分子分解释放电子？','What is split to supply electrons?','水在光反应中分解产生氧气。二氧化碳为糖提供碳。','Water splitting releases oxygen in light reactions. CO₂ supplies carbon for sugars.'),
 problem('光反应为卡尔文循环提供哪一对物质？','Which pair do the light reactions supply to the Calvin cycle?', ['ATP + NADPH','ADP + NADP⁺','ATP + O₂','G3P + CO₂'],'找出可用能量和还原力的载体。','Look for the carriers of usable energy and reducing power.','ATP 供能，NADPH 提供还原力。ADP 和 NADP⁺ 可返回光反应。','ATP supplies energy and NADPH supplies reducing power. ADP and NADP⁺ can return to the light reactions.'),
 problem('卡尔文循环净输出 4 个 G3P，对应固定多少个 CO₂？','How many CO₂ molecules are fixed for a net output of four G3P molecules?', ['12','4','6','24'],'每个 G3P 含几个碳？每个 CO₂ 呢？','Count carbon atoms in each G3P and in each CO₂.','4 个三碳分子共有 12 个碳。每个 CO₂ 提供一个碳。','Four three-carbon molecules contain twelve carbons. Each CO₂ supplies one.')
 ]
})

lesson('b',9,'C',['发酵与生态系统能量流','Fermentation and energy flow'],{
 hook:['一片枫叶的糖，最后可能成为松鼠奔跑时的能量来源。糖里的碳和能量会一起循环吗？','Sugars from a maple leaf can eventually fuel a squirrel’s run. Do carbon and energy cycle through the forest in the same way?'],
 key:['发酵（fermentation）回收 NAD⁺。在生态系统尺度上，物质能循环，能量在传递中逐渐以热量散出。','Fermentation regenerates NAD⁺. Across ecosystems, matter cycles while some energy dissipates as heat at each transfer.'],
 frames:[
 frame('回收 NAD⁺','Recycle NAD⁺','乳酸发酵（lactate fermentation）中，丙酮酸接受来自 NADH 的电子形成乳酸根，同时再生 NAD⁺。糖酵解需要 NAD⁺，才能持续供给少量 ATP。','In lactate fermentation, pyruvate accepts electrons from NADH, forming lactate and regenerating NAD⁺. Glycolysis needs this NAD⁺ to continue providing a small amount of ATP.'),
 frame('比较收益','Compare yield','酵母的酒精发酵产生乙醇和 CO₂。两种发酵都只靠糖酵解净得 2 ATP。典型真核细胞有氧呼吸（aerobic respiration）每个葡萄糖约得 30–32 ATP，实际会变。','Alcoholic fermentation in yeast produces ethanol and CO₂. Both fermentation routes rely on glycolysis for two net ATP. Typical aerobic yields in eukaryotes are about 30–32 ATP per glucose, with variation.'),
 frame('森林能量账','Forest budget','模拟食物链（food chain）中，植物和初级消费者新增生物量分别储能 1,000 和 120 kJ，效率为 12%。其余可留在残体里，或经呼吸散热。','In a model food chain, new plant biomass stores 1,000 kJ and new primary consumer biomass stores 120 kJ. Transfer efficiency is 12%. Other energy can remain in detritus or dissipate as heat.')
 ],
 art(i,en){
 const tr=lang(en)
 if(!i)return svg(tab(260,41,202,tr('糖酵解','Glycolysis'))+a(145,53,90,122,sky)+a(90,173,148,230,sky)+tab(90,148,126,'NADH',ice,sky)+
 tab(260,249,216,tr('乳酸发酵','Lactate fermentation'),lav,purple)+a(372,235,430,174,green)+tab(430,148,118,'NAD⁺')+a(430,123,373,52,green)+
 t(260,113,tr('丙酮酸','Pyruvate'))+a(260,125,260,172,purple)+t(260,196,tr('乳酸根','Lactate'),purple))
 if(i===1)return svg(t(260,36,tr('每个葡萄糖净得 ATP · 示例','Net ATP per glucose · model'))+
 [2,2,30].map((v,k)=>{const y=84+58*k;return t(151,y+5,[tr('乳酸发酵','Lactate route'),tr('酒精发酵','Alcohol route'),tr('有氧呼吸','Aerobic')][k],navy,16,'end')+
 r(163,y-14,9*v,28,[purple,orange,green][k],4)+t(175+v*9,y+6,v,navy,18,'start')}).join('')+
 l(163,57,163,229,navy,2)+t(260,269,tr('发酵两项均包括糖酵解','Both fermentation yields include glycolysis'),green,16))
 return svg(t(260,36,tr('模拟食物链 · 生物量新增储能','Model food chain · new biomass energy'))+
 r(51,63,418,68,'#cdeee2',11,green)+t(260,104,tr('植物 1,000 kJ','Plants 1,000 kJ'),green,21)+
 a(76,136,76,181,green)+a(282,136,282,181,orange)+r(51,191,50.16,25,green,5)+r(101.16,191,367.84,25,amber,5)+
 t(83,242,'120 kJ',green)+t(293,242,'880 kJ',orange)+t(83,269,tr('消费者','Consumers'),green,15)+t(293,269,tr('未传给这一级的能量','Not transferred to this level'),orange,15))
 },
 cards:[
 ['发酵','Fermentation','利用有机分子接受电子以再生 NAD⁺，不依赖电子传递链。','Regenerates NAD⁺ using an organic electron acceptor without an electron transport chain.'],
 ['乳酸根','Lactate','丙酮酸接受电子后形成的三碳产物。','A three-carbon product formed when pyruvate is reduced.'],
 ['营养级传递效率','Trophic transfer efficiency','较高营养级新增生物量能量占前一级新增生物量能量的比例。','Fraction of new biomass energy at one level stored in new biomass at the next.']
 ],
 quiz:[
 problem('乳酸发酵再生哪种糖酵解所需的载体？','Which carrier needed by glycolysis is regenerated by lactate fermentation?', ['NAD⁺','NADH','NADPH','O₂'],'想想哪一个能够继续接受电子。','Which one can accept electrons again?','NADH 交出电子后变回 NAD⁺，糖酵解才能继续。','NADH donates electrons and becomes NAD⁺ again, allowing glycolysis to continue.'),
 problem('乳酸发酵和酒精发酵有什么共同点？','What do lactate and alcoholic fermentation have in common?', [['都能再生 NAD⁺','Both regenerate NAD⁺'],['都释放二氧化碳','Both release CO₂'],['都产生乙醇','Both produce ethanol'],['都以氧气为最终电子受体','Both use oxygen as the final electron acceptor']],'比较的是功能，不是最终产物。','Compare their redox role rather than their end products.','两者都再生 NAD⁺。乳酸发酵保留丙酮酸的三个碳，不像酒精发酵那样释放 CO₂。','Both recycle NAD⁺. Lactate retains all three pyruvate carbons, unlike alcoholic fermentation, which releases CO₂.'),
 problem('模拟草地上，草和食草动物新增生物量分别储存 800 和 96 kJ。传递效率是多少？','In a model meadow, new grass and herbivore biomass store 800 and 96 kJ respectively. What is the transfer efficiency?', ['12%','88%','8.33%','96%'],'用接收端的储能除以来源端的储能。','Divide the energy stored at the receiving level by the energy at the source.','96 ÷ 800 × 100% = 12%。88% 是未转入食草动物新增生物量的比例。','96 ÷ 800 × 100% = 12%. The remaining 88% did not enter new herbivore biomass.')
 ]
})

})()
