deepen('p1','ice',1,[
 '校报记者拿到的是每天卖出的甜筒数和服务亭发出的舒缓乳份数。两个记录都以“天”为单位，没人核对买甜筒的人后来有没有去领乳液。|The reporter has daily counts of cones sold and lotion handed out. The unit of observation is a day. Nobody checked whether the people buying cones were the people who later requested lotion.',
 '先问这些数字究竟测了什么。领取舒缓乳只是晒伤的替代指标（proxy）。晴天人多，哪怕每个人的行为都没变，两项总数也可能一起上升。|What do those numbers measure? Lotion requests are a proxy for sunburn. On busy sunny days, a larger crowd could push both totals up even if individual behaviour stayed the same.',
 '假设改用每百名游客的领取次数，再比较日照相近的日子。若关联变弱，人流和日照就成了值得追查的解释。若关联仍在，还要考虑户外停留时间等因素。|Suppose we compare requests per hundred visitors on days with similar sunshine. A weaker link would make crowds and weather promising explanations. A remaining link could still reflect other factors such as time outdoors.'
],[
 q('校报能从甜筒和舒缓乳记录中直接得出哪项结论？|Which claim follows directly from the school paper’s cone and lotion records?',[
 '甜筒销量较高的日子，发出的乳液份数往往也多|Days with more cone sales tend to have more lotion requests',
 '买甜筒的人比其他人更常领取乳液|Cone buyers request lotion more often than other visitors',
 '领乳液的人更可能购买草莓甜筒|Lotion users are more likely to buy strawberry cones',
 '每个买甜筒的人在海滩待得更久|Each cone buyer spends longer at the beach'
 ],'先找一条记录代表谁或什么。|Identify what one row of records represents.','记录能比较不同日期的总量。把按天统计的趋势套到某位顾客身上，需要故事中没有的个人资料。|The daily totals allow comparisons across days. Applying that pattern to individual customers would require individual records.'),
 q('假设服务亭把“晒伤程度”定义为当天发出的舒缓乳总瓶数。最值得质疑的是什么？|Suppose the kiosk defines sunburn severity as the number of bottles handed out that day. What is the strongest objection?',[
 '总瓶数可能随客流变，未反映个人严重程度|Bottle counts can follow traffic without capturing severity',
 '计数型变量无法进行统计比较|Count variables cannot be compared statistically',
 '测量越容易重复，效度就越低|More repeatable measurements have lower validity',
 '没有随机分组就不能记录领取数|Counting requests requires random assignment'
 ],'想想两瓶可能由谁领取。|Who might have picked up two bottles?','总量难以区分访客人数和个体严重程度。即使每次都能准确清点，也未必测到了目标概念。|Totals mix visitor numbers with other factors. A perfectly repeatable count can still miss the intended construct.'),
 q('假设海滩周六有 200 人、领乳液 20 次，周日有 500 人、领 40 次。按每百名游客比较，哪天较高？|Suppose the beach had 200 visitors and 20 requests on Saturday, then 500 visitors and 40 requests on Sunday. Which rate was higher per 100 visitors?',[
 '周六高 2 次|Saturday by 2 requests','周日高 2 次|Sunday by 2 requests','周日高 20 次|Sunday by 20 requests','两天相同|The same on both days'
 ],'给两天换成相同的分母。|Give the two days a common denominator.','周六为 10 次，周日为 8 次。原始次数翻倍，但游客人数增长得更快。|The rates are 10 and 8 per hundred. Requests doubled, but attendance grew faster.'),
 q('研究员从一所学校随机抽出 80 人，让他们自己选纸书或电子书。哪项局限仍在？|Researchers randomly sample 80 students from one school and let them choose print or digital books. Which limitation remains?',[
 '两组原有的阅读偏好可能不同|Groups may differ in prior reading preferences','学校里每个人都参与了研究|Everyone at the school took part','随机抽样妨碍比较得分|Random sampling prevents score comparisons','选择书本格式等于随机分配|Choosing a format counts as random allocation'
 ],'分清邀请谁和谁进哪一组。|Separate recruitment from group allocation.','抽样帮助描述学校，但自选格式可能让原有差异影响结果。|Sampling helps represent the school. Self-selection can still introduce group differences.'),
 q('记忆实验中，甲组早晨听音乐，乙组晚上安静学习。哪个调整最能单独检验音乐的影响？|Group A studies with music in the morning and B studies in silence at night. Which change best isolates music?',[
 '同一时段随机分配音乐或安静|Randomly assign music or silence at the same time of day','两组都扩大一倍|Double both group sizes','只公布平均分|Report only the means','两组互换名称|Swap the group labels'
 ],'找出和音乐条件一同变化的因素。|What else varies with the music?','时间与音乐混淆。固定时段并随机分配能减少替代解释，扩大样本不会自动消除混淆。|Time is confounded with music. Holding it fixed and randomizing conditions reduces alternatives. A larger sample alone preserves the confound.'),
 q('研究以编号替代姓名，另存一张受限访问的对应表。哪项伦理描述最准确？|A study replaces names with codes and keeps a restricted linking file. Which ethical description is most precise?',[
 '保护保密性，但仍可重新识别|Confidentiality is protected, but reidentification is possible','完全匿名，无人能追溯身份|Complete anonymity prevents any tracing','已经证明参与者知情同意|Informed consent has been demonstrated','已经完成事后说明|Debriefing has been completed'
 ],'考虑谁还能查到编号对应的人。|Who could still link codes to people?','保留对应表意味着授权者仍能查回身份，保密与匿名有别，编号也不能替代同意。|The key allows authorized linkage. Confidentiality differs from anonymity, and coding cannot substitute for consent.')
])


deepen('p2','phone',2,[
 '碧娅发了速写，收到一串红心，又收到一条具体邀请。把铅笔盒放进书包是准备参加的行为，周五坐到长椅上才是实际参加。两个指标回答的问题不同。|Bea’s sketch earned hearts and a specific invitation. Packing her pencil case signals preparation. Joining the group on Friday shows attendance. Those indicators answer different questions.',
 '如果想研究归属感（belonging），先说明怎样测量。点赞数记录的是别人点了几次，出席次数记录的是她做了什么，询问她感到多受接纳才更贴近主观体验。|To study belonging, define how to measure it. Likes count other people’s clicks. Attendance records Bea’s behaviour. Asking how accepted she feels targets the subjective experience more directly.',
 '假设两组学生的平均归属感同为 6 分，一组都接近 6，另一组有人报 2 分、有人报 10 分。写 AAQ 时要说出谁的评分更分散，也要说明均值掩盖了哪些差异。|Suppose two groups both average 6 on a belonging scale. One clusters near 6 while the other includes scores of 2 and 10. In an AAQ, identify the more variable group and explain what the means conceal.'
],[
 q('要研究碧娅在画画小组里的归属感，哪项操作性定义最贴切？|Which operational definition best targets Bea’s sense of belonging in the sketch group?',[
 '她对“同伴接纳我”的认同评分|Her agreement rating for “My peers accept me”','速写下红心的总数|Total hearts on the sketch','铅笔盒里画笔的数量|Pencils in her case','邀请里出现的单词数|Number of words in the invitation'
 ],'谁最能报告她内心的感受？|Who can report her own experience?','接纳感评分直接询问目标体验。红心能反映互动量，但不能确定碧娅有何感受。|The rating asks about acceptance directly. Hearts indicate engagement but do not reveal how Bea felt.'),
 q('假设碧娅五幅速写的点赞数是 4、5、5、6、40。哪项最能描述常见水平，并说明理由？|Suppose Bea’s five sketches earn 4, 5, 5, 6 and 40 likes. Which best describes a typical count and why?',[
 '中位数 5，受极端值影响较小|Median 5, less sensitive to the extreme','平均数 12，因为它是出现最多的值|Mean 12, the most frequent value','极差 36，因为它描述中心|Range 36, a measure of centre','众数 40，因为它是最大值|Mode 40, the largest number'
 ],'比较最高点赞数与其余四次。|Compare the largest count with the other four.','排序后中间是 5。平均数确实是 12，却被 40 拉高。众数看频率，不能只看数值大小。|The middle count is 5. The mean is indeed 12, pulled up by 40. Frequency determines the mode.'),
 q('假设碧娅所在画社的受邀者平均给归属感打 8 分，未受邀者打 6 分，邀请由朋友发出。怎样写结果最严谨？|Suppose invited sketch club members average 8 for belonging versus 6 for others. Friends chose whom to invite. Which report is strongest?',[
 '受邀者均分高 2 分，原有友谊也可能有影响|Invitees averaged 2 points higher. Prior friendships may contribute','邀请让每个学生提高 2 分|Invitations raised each student’s rating by 2','未受邀组的评分一定更分散|Non-invitees’ scores must vary more','均分相差 2 分足以证明统计显著|A two-point gap establishes significance'
 ],'谁决定发邀请？有没有同一人的前后评分？|Who chose invitees? Do we have before-and-after ratings?','两组平均相差 2 分。朋友的选择可能造成原有差异，也没有个人变化数据。|The means differ by 2. Friends may have selected already connected peers, and no individual changes were measured.'),
 q('甲班 10 人均分 90，乙班 30 人均分 70。合班后 40 人均分是多少？|Ten students average 90 and another 30 average 70. What is the combined mean?',[
 '75|75','80|80','85|85','77.5|77.5'
 ],'先求每班总分。|Calculate each class total.','总分为 900 + 2100 = 3000，除以 40 得 75。直接平均两个均值会给人数较少的班过高权重。|The total is 3,000. Dividing by 40 gives 75. Averaging the two means equally would overweight the smaller class.'),
 q('两次测验的平均分与标准差分别是 60、5 和 80、10。小林分别考 70 和 90。哪次相对表现更突出？|Two tests have means of 60 and 80 and standard deviations of 5 and 10, respectively. Lin scores 70 and 90. Which relative performance is stronger?',[
 '第一次，高出均值两个标准差|First, two standard deviations above the mean','第二次，高出均值两个标准差|Second, two standard deviations above the mean','相同，都高出均值 10 分|Equal, both 10 points above average','无法比较，必须知道满分|Impossible without the maximum marks'
 ],'把高出的分数换成各自的标准差单位。|Express each gap in standard deviation units.','第一次为 10 ÷ 5 = 2，第二次为 10 ÷ 10 = 1。相同的原始差值在不同分布中含义不同。|The standardized gaps are 2 and 1. The same raw gap has a different meaning in each distribution.'),
 q('一份调查中，课外活动时间与孤独感的相关系数是 −0.62，与睡眠时长的是 +0.24。哪项正确？|In a survey, activity time correlates −0.62 with loneliness and +0.24 with sleep duration. Which is correct?',[
 '活动时间与孤独感的线性关联更强|Activity time has the stronger linear link with loneliness','正相关总比负相关强|A positive correlation is always stronger','活动时间解释了 62% 的孤独感差异|Activity time explains 62% of variation in loneliness','活动时间增加必定改善睡眠|More activity necessarily improves sleep'
 ],'把方向和强度分开考虑。|Separate strength from direction.','比较绝对值，0.62 大于 0.24。负号表示方向，相关系数本身不是解释变异的百分比。|The magnitudes are 0.62 and 0.24. The sign gives direction. A correlation itself is not a percentage of variance explained.')
])


deepen('p3','knee',2,[
 '埃文的鞋在他决定踢腿之前就动了。轻敲髌腱使股四头肌短暂拉长，肌梭（muscle spindle）把拉伸转成感觉输入。先找出刺激和感受器，才能追踪后面的信号。|Evan’s shoe moves before he decides to kick. The tap briefly stretches his quadriceps. Muscle spindles convert that stretch into sensory input. Following the signal starts with identifying the stimulus and receptor.',
 '传入神经元在脊髓直接兴奋支配股四头肌的运动神经元。另一个分支通过抑制性中间神经元减少腘绳肌的驱动。同一条感觉消息可以同时促动伸膝、减轻屈膝阻力。|A sensory neuron directly excites a quadriceps motor neuron in the spinal cord. A branch recruits an inhibitory interneuron that reduces drive to the hamstrings. One input helps extend the knee while reducing opposing force.',
 '假设埃文第二次故意模仿第一脚。两次小腿的运动轨迹可以相近，启动路径却不同。感觉信息能上传到脑，让他察觉第一脚，但察觉动作不等于大脑事先决定了它。|Suppose Evan deliberately imitates the first kick. The trajectories could look alike even though the initiating pathways differ. Information can reach his brain and make him aware of the first kick without a prior conscious decision.'
],[
 q('埃文第一脚的反射回路中，哪种细胞把拉伸信息带入脊髓？|In Evan’s first kick, which cells carry stretch information into the spinal cord?',[
 '感觉神经元|Sensory neurons','运动神经元|Motor neurons','股四头肌纤维|Quadriceps muscle fibres','抑制性中间神经元|Inhibitory interneurons'
 ],'沿感受器到中枢的方向追踪。|Trace the route from receptor to central nervous system.','传入的感觉神经元把消息送到脊髓，传出的运动神经元才把指令送往肌肉。|Afferent sensory neurons bring information into the cord. Efferent motor neurons carry commands to muscles.'),
 q('埃文伸膝时，另一条分支让腘绳肌收到的运动信号减少。这样有什么作用？|As Evan’s knee extends, another branch reduces motor signals to his hamstrings. What does this achieve?',[
 '减少屈膝肌对伸膝的抵抗|It reduces resistance from knee flexors','让股四头肌停止收缩|It stops quadriceps contraction','阻断感觉信息到达脑部|It blocks sensory input to the brain','使两组肌肉都最大程度收缩|It maximizes contraction of both groups'
 ],'两组肌肉分别让膝盖朝哪个方向动？|Which way does each muscle group move the knee?','腘绳肌能屈膝，减少其运动驱动会减轻伸膝时的阻力。这种协调称为交互抑制。|Hamstrings flex the knee. Reducing their activation limits opposition to extension. This coordination is reciprocal inhibition.'),
 q('埃文能感觉到鞋向前甩，又说自己没下令。哪一机制让这两件事同时成立？|Evan feels the kick but says he never ordered it. How can both be true?',[
 '脊髓可启动动作，感觉消息也能上传|The spinal cord can initiate the movement while sensory signals ascend','必须先意识到敲击，脊髓才开始工作|Awareness must precede spinal activity','反射只由肌肉完成，无需神经信号|Muscle alone produces the reflex without neural signals','只要有感觉，动作就属于随意运动|Awareness makes every movement voluntary'
 ],'把动作的启动和感受分成两条路径。|Separate initiation from awareness.','快速反射不需等待有意识决定。感觉信息上传允许埃文察觉运动，两条通路可以并行。|The reflex can begin without a conscious decision. Ascending information allows awareness alongside the spinal response.'),
 q('某神经元受到更强的持续输入后，单位时间发放次数增加。哪项也符合全或无原则？|A neuron fires more often during stronger sustained input. Which observation also fits the all-or-none principle?',[
 '单次动作电位的幅度近似不变|Individual action potentials keep roughly the same amplitude','单次脉冲幅度与刺激成正比|Spike amplitude increases in proportion to the stimulus','未达阈值也能发出半个动作电位|A subthreshold input produces half a spike','更强输入使绝对不应期消失|Stronger input eliminates the absolute refractory period'
 ],'把脉冲数量和单次脉冲高度分开。|Separate spike count from spike height.','同一神经元可以改变发放频率。阈下的局部电位变化不等于缩小的动作电位。|A neuron can change its firing rate. A graded subthreshold response is not a miniature action potential.'),
 q('某细胞同时接收兴奋和抑制输入，最终未达到发放阈值。能得出什么结论？|A cell receives excitatory and inhibitory inputs but fails to reach firing threshold. What follows?',[
 '整合后的输入不足以触发动作电位|The integrated input was insufficient to trigger a spike','没有任何递质结合受体|No transmitter bound to a receptor','每个抑制输入都强于每个兴奋输入|Every inhibitory input outweighed every excitatory input','轴突一定失去了髓鞘|The axon must have lost its myelin'
 ],'最终电位能否还原每个输入的大小？|Does the final voltage reveal each individual input?','是否发放取决于输入在时间和空间上的整合。未发放并不排除细胞收到了兴奋信号。|Firing depends on integration across time and space. A cell can receive excitation without firing.'),
 q('在突触模型中，部分信号分子从间隙返回释放它们的细胞。这个过程最直接改变什么？|In a synapse model, some signalling molecules return to the cell that released them. What changes directly?',[
 '间隙中可与受体结合的递质减少|Less transmitter remains available in the gap','轴突上每个脉冲的幅度增大|Every axonal spike grows taller','接收端的树突转变成轴突|Receiving dendrites turn into axons','脉冲沿原轴突反向传回|Spikes reverse direction along the original axon'
 ],'追踪分子所在的位置。|Track where the molecules go.','再摄取移走突触间隙中的部分递质，影响化学信号持续时间。轴突传导是另一层过程。|Reuptake removes transmitter from the gap and affects signalling duration. Axonal conduction is a separate process.')
])


deepen('p4','skate',1,[
 '利芙第十二次看视频才发现，后脚点板尾在前脚滑动之前。她要先分辨画面中极短的时间差，再把两只脚的动作排出顺序，最后把看到的动作换成自己的运动计划。|On the twelfth replay Liv spots the back foot snapping the tail before the front foot slides. She must detect a brief visual difference, order the movements and translate what she sees into a motor plan.',
 '视觉皮层处理板尾和脚的位置变化，额叶网络参与安排动作，小脑利用感觉反馈协调时间和力度。描述某脑区对一项任务的贡献，比把整个豚跳归给一个脑区更准确。|Visual cortex processes shifts in foot and board position. Frontal networks help plan the movement. The cerebellum uses feedback to coordinate timing and force. Describing each contribution avoids attributing the entire trick to one brain region.',
 '假设利芙能把视频截图按顺序排好，却还不能稳定落地。排序测的是她能否识别动作顺序，落地还要协调重心和肌肉活动。两项任务得分不同，不足以断言哪个脑区受损。|Suppose Liv can put video stills in order but cannot land consistently. Sorting tests sequence recognition. Landing also requires coordinated balance and muscle activity. Different task scores alone cannot establish damage to any brain region.'
],[
 q('利芙在重播中分辨板尾轮廓，哪个脑叶最直接参与早期视觉皮层加工？|As Liv distinguishes the board’s outline in the replay, which lobe most directly supports early cortical visual processing?',[
 '枕叶|Occipital lobe','额叶|Frontal lobe','顶叶|Parietal lobe','颞叶|Temporal lobe'
 ],'区分看见轮廓和制定动作计划。|Separate seeing an outline from planning a movement.','初级视觉皮层位于枕叶。额叶参与随后组织随意动作，两个环节都重要。|Primary visual cortex is in the occipital lobe. Frontal networks contribute to planning the voluntary response.'),
 q('利芙看清脚的先后顺序后，怎样理解她仍需练习落地？|Liv sees the foot sequence. Why might she still need practice to land?',[
 '动作顺序知识与协调执行可以分开发展|Sequence knowledge and coordinated execution can develop separately','观察必须以成功落地为前提|Observation requires a successful landing first','视觉皮层能独自执行整套动作|Visual cortex alone executes the trick','听到欢呼就会自动形成完整的动作技能|Hearing cheers automatically creates a complete motor skill'
 ],'考虑看录像与亲自平衡身体各需要什么。|Compare watching a clip with balancing the body.','她可以通过观察获得顺序信息。动作时机和姿势控制还依赖运动网络与反馈，动机也不能替代协调。|Observation can reveal sequence information. Timing and posture also depend on motor networks and feedback. Motivation alone cannot supply coordination.'),
 q('假设利芙根据上次落地偏向一侧的反馈，在下一次调整动作时机。哪个结构尤其参与这种协调？|Suppose Liv uses feedback from an off-centre landing to adjust her next movement’s timing. Which structure is especially involved?',[
 '小脑|Cerebellum','视交叉上核|Suprachiasmatic nucleus','初级听觉皮层|Primary auditory cortex','视网膜|Retina'
 ],'找出利用反馈修正动作的一环。|Focus on using feedback to correct movement.','小脑对时机、平衡与运动误差调整有重要作用。视网膜能提供视觉输入，但不独自整合这些调整。|The cerebellum contributes to timing, balance and motor error correction. The retina supplies visual input but does not coordinate those adjustments.'),
 q('辩手主动举手，同时心率加快。哪一对外周通路分别最直接参与这两种变化？|A debater voluntarily raises a hand while heart rate increases. Which peripheral pathways most directly support those changes, respectively?',[
 '躯体运动与交感神经|Somatic motor and sympathetic','交感与躯体运动神经|Sympathetic and somatic motor','副交感与感觉传入神经|Parasympathetic and sensory afferent','感觉传入与副交感神经|Sensory afferent and parasympathetic'
 ],'先判断每个效应器是哪种肌肉。|Identify the type of muscle at each target.','随意举手由躯体运动通路驱动骨骼肌，交感活动可使心率上升。两项活动可以同时出现。|Somatic motor signals activate skeletal muscle. Sympathetic activity can raise heart rate at the same time.'),
 q('模拟追踪研究发现，练琴时间越多，某些动作网络的变化越大。没有随机分配练习时间。最稳妥的解释是？|A simulated longitudinal study links more piano practice to larger motor network changes. Practice time was not randomized. Which interpretation is sound?',[
 '结果符合可塑性，也可能受原有动机影响|The findings fit plasticity but prior motivation could contribute','练琴必然是唯一原因|Practice must be the sole cause','任何脑网络变化都能证明遗传效应|Any network change proves a genetic effect','观察了同一批人就排除了全部混淆|Following the same people rules out all confounds'
 ],'想想什么因素会影响谁愿意多练。|What might influence who practises more?','纵向观察记录了变化，但练习量由个人选择。动机或其他经历可能同时影响练习和表现。|Repeated observations capture change but leave practice self-selected. Motivation or other experiences may influence both practice and performance.'),
 q('同卵双胞胎在不同家庭长大，某种能力的相似度高于同样分开成长的异卵双胞胎。这更支持哪一判断？|Identical twins raised apart resemble each other more on a skill than fraternal twins also raised apart. What does this support?',[
 '遗传差异可能对能力差异有贡献|Genetic variation may contribute to skill differences','任何个体的能力都已完全固定|Each individual’s ability is permanently fixed','家庭和学习经历不会产生影响|Family and learning experiences have no influence','可据此直接算出个人技能中遗传的百分比|The genetic percentage of a person’s skill can be read off directly'
 ],'群体间的相似程度能说明多少个人命运？|How much can group resemblance tell us about one person’s future?','相似度模式与遗传影响相符，但环境也会塑造表现。群体差异不能直接拆成一个人的遗传和经验份额。|The pattern fits a genetic contribution, while experience can also shape performance. Group variation does not partition one individual’s ability into genetic and experiential shares.')
])


deepen('p5','alarm',1,[
 '西奥半夜想整理厨房，七点却拿书去关闹钟。第一个细节提示他何时清醒，第二个细节描述刚醒来的行为。两条线索都没有直接告诉我们昨晚他实际睡了多久。|Theo wants to reorganize the kitchen at midnight and tries to silence the alarm with a book at seven. One clue concerns timing, the other waking behaviour. Neither directly measures how long he slept.',
 '昼夜节律（circadian rhythm）帮助安排睡醒时机，清醒时积累的睡眠压力也会影响困意。青春期的节律可能后移，早课却把起床时间固定了，因而可能压缩睡眠窗口。|Circadian rhythm helps time sleep and waking. Sleep pressure also builds during waking hours. A later rhythm in adolescence combined with a fixed school wake time can shorten the window available for sleep.',
 '假设西奥周末入睡和醒来都比平时晚两小时，总睡眠时长可以完全不变。若只有入睡推迟，醒来时间不变，时长才会缩短。比较资料时把时刻与时长分开列。|Suppose Theo falls asleep and wakes two hours later on weekends. Duration could stay unchanged. If only sleep onset shifts later, the same wake time shortens sleep. Record clock times separately from durations.'
],[
 q('西奥拿书关闹钟的情节，为什么不足以证明他没有学习动力？|Why is Theo’s attempt to switch off the alarm with a book weak evidence for poor academic motivation?',[
 '刚醒时的表现可能受睡眠和节律影响|Sleep and circadian timing can influence waking behaviour','早晨的行为只能由基因决定|Morning behaviour is determined entirely by genes','一次失误足以测量长期人格|A single error measures enduring personality','学习动力只能从就寝时间判断|Only bedtime can reveal motivation'
 ],'想一想相同行为还能由哪些暂时状态引起。|Consider temporary states that could produce the same behaviour.','刚醒时的短暂迟钝和睡眠时间都可能影响行为。要判断长期动机还需跨情境的证据。|Temporary grogginess and sleep timing could affect behaviour. Inferring lasting motivation requires evidence from more than one situation.'),
 q('假设西奥第一晚从 23 时连续睡到次日 7 时，第二晚从 1 时睡到 9 时。哪项变化可直接确认？|Suppose Theo sleeps continuously from 11 p.m. to 7 a.m., then from 1 a.m. to 9 a.m. What changed directly?',[
 '睡眠时段后移两小时，时长相同|Sleep shifted two hours later with equal duration','第二晚少睡两小时|The second night was two hours shorter','第二晚快速眼动期翻倍|REM sleep doubled on the second night','生物钟一定已永久改变|The biological clock permanently shifted'
 ],'分别算出跨过午夜和没跨过午夜的时长。|Calculate the hours in each interval.','每次都是八小时。睡眠时段的变化不能直接证明内在节律永久改变，也不能推出睡眠分期。|Both intervals last eight hours. Clock times alone do not establish a permanent circadian change or identify sleep stages.'),
 q('假设西奥在固定 7 时起床的五天里，越晚入睡，早课漏听的提示越多。哪项是合理推断？|Suppose Theo wakes at 7 on five days. Later sleep onset goes with more missed cues in class. Which inference is warranted?',[
 '时长随入睡时间改变，两种影响难以分开|Duration varies with onset, so the two influences are hard to separate','记录已证明晚睡的独立因果效应|The record proves an independent causal effect of late onset','观察五天可代表所有青少年|Five days represent all adolescents','记录能排除当天压力的影响|The record rules out daily stress'
 ],'固定一个端点后，另一个端点移动会怎样？|What happens to an interval when only one endpoint moves?','起床不变时，入睡越晚，睡眠窗口越短。两者共同变化，难以把漏听独立归因于某一个。|Later onset with a fixed wake time shortens the sleep window. The data cannot separate timing and duration as explanations for missed cues.'),
 q('记录甲出现睡眠纺锤波，记录乙出现大量高幅慢波。最可能分别属于哪两个阶段？|Record A contains sleep spindles. B shows prominent high-amplitude slow waves. Which stages fit, respectively?',[
 'N2 和 N3|N2 and N3','N3 和 N2|N3 and N2','REM 和 N1|REM and N1','N1 和 REM|N1 and REM'
 ],'区分短暂的快速波群和持续的慢波。|Distinguish a short fast burst from sustained slow waves.','纺锤波是 N2 的标志，大量高幅慢波则提示 N3。脑电波幅大不等于频率高。|Spindles mark N2 and prominent slow waves point to N3. Large amplitude does not mean high frequency.'),
 q('模拟记录中，前半夜 REM 占 30 分钟，后半夜占 70 分钟。总睡眠 400 分钟，REM 占多少？|A simulated record shows 30 minutes of REM early and 70 later. Total sleep is 400 minutes. What fraction is REM?',[
 '25%|25%','17.5%|17.5%','40%|40%','70%|70%'
 ],'分子需要包括哪些时间段？|Which intervals belong in the numerator?','两段合计 100 分钟，除以 400 得 25%。17.5% 只计入了后半夜。|Both periods total 100 minutes. Dividing by 400 gives 25%. The 17.5% option counts only the later period.'),
 q('某睡眠片段脑电活动接近清醒，眼球快速运动，多数骨骼肌张力很低。哪一判断最严谨？|A sleep segment shows wake-like brain activity, rapid eye movements and low skeletal muscle tone. Which judgment is most defensible?',[
 '符合 REM，不能从中读出具体梦境|It fits REM, but the dream content remains unknown','脑电活跃足以确定已经醒来|Active brain waves alone establish waking','肌张力低足以确定处于 N3|Low muscle tone alone proves N3','所有梦都只会在这个阶段发生|All dreaming is confined to this stage'
 ],'将分期证据和主观体验分开。|Separate evidence for sleep stage from subjective experience.','三个指标组合支持 REM，但它们不能显示梦的细节，其他阶段也可能出现梦。|The combined markers support REM. They cannot reveal dream content, and dreams can also occur in other stages.')
])


deepen('p6','cinema',2,[
 '刚从刺眼的人行道走进影厅，你能看到出口标志，朋友身边的座位却过了一会儿才显现。想判断是灯光变了还是眼睛适应了，得先确认座位附近的亮度是否稳定。|You enter from a bright sidewalk and see the exit sign before the seat beside your friend. To tell whether the lighting changed or your eyes adapted, first check whether illumination near the seat stayed steady.',
 '视锥细胞（cones）在较亮环境下有助于辨色和看清细节，视杆细胞（rods）在暗光下更敏感。暗适应逐渐提高微光敏感度，所以辨出外套轮廓可以早于认出颜色。|Cones support colour and detail in brighter conditions. Rods are more sensitive in dim light. During dark adaptation, sensitivity to faint light increases. You might distinguish a coat’s outline before identifying its colour.',
 '假设测量刚进场和稍后能在一半试次中察觉的最弱亮点。稍后的阈限越低，说明越微弱的光也能被发现。单次猜对亮点在哪里还不足以判断阈限。|Suppose we compare the faintest light detected on half the trials at entry and later. A lower threshold later means dimmer light is detectable. One successful guess cannot establish a threshold.'
],[
 q('电影预告播放时，空座位逐渐显现。哪项信息最能帮助排除“座位被银幕照亮了”的解释？|As the trailers play, the empty seat appears. Which evidence best addresses the possibility that the screen simply lit up the seat?',[
 '座位反射到眼前的光强保持稳定|Light reaching the eyes from the seat stayed constant','出口标志一直亮着|The exit sign stayed on','朋友始终坐在同一位置|The friend stayed in place','预告片换了背景音乐|The trailer music changed'
 ],'确定哪一个物理刺激直接对应座位。|Which physical stimulus comes from the seat itself?','控制座位反射光的变化，才能削弱照明变化的解释。出口标志不一定与座位同步变亮。|Stable reflected light weakens the changing-light explanation. The sign’s brightness need not track the seat’s illumination.'),
 q('影厅里先看见外套的形状，仍辨不出颜色。哪项解释最贴切？|In the cinema, a coat’s shape appears before its colour is clear. Which explanation fits best?',[
 '暗光下视杆细胞能支持亮暗分辨|Rods can support light–dark discrimination in dim light','视杆细胞主要负责精细辨色|Rods primarily distinguish fine colour differences','视锥细胞只会在漆黑时反应|Cones respond only in complete darkness','外套轮廓意味着颜色一定已被辨认|Detecting an outline implies colour identification'
 ],'辨别亮暗和分辨色调各需要什么？|Compare distinguishing brightness with identifying hue.','外套和座椅的亮暗对比可由暗光视觉支持。视杆细胞本身不能提供正常辨色需要的多类颜色信号。|Dim-light vision can reveal contrast between coat and seat. Rods alone cannot provide the different colour signals needed for normal colour vision.'),
 q('假设影厅里亮点强度为 2、4、6 单位时，稍后分别有 2、5、9 次被察觉，每级测 10 次。绝对阈限估计是多少？|Suppose a cinema light at intensities 2, 4 and 6 is detected on 2, 5 and 9 of 10 trials respectively. Estimate the absolute threshold.',[
 '4 单位|4 units','2 单位|2 units','5 单位|5 units','6 单位|6 units'
 ],'先找符合标准的试次比例，再读取对应强度。|Find the criterion proportion, then read its intensity.','5 次除以 10 次等于 50%，对应强度是 4。次数和光强使用不同单位。|Five detections in ten trials give 50%, corresponding to intensity 4. Detection count and intensity are different quantities.'),
 q('较弱声响转成神经系统能处理的电信号，这与“认出声音来自小提琴”分别属于什么？|A faint sound becomes an electrical signal, then a listener identifies a violin. Which processes occur in that order?',[
 '感觉换能和知觉|Transduction and perception','知觉和感觉换能|Perception and transduction','感觉适应和再摄取|Sensory adaptation and reuptake','选择性注意和暗适应|Selective attention and dark adaptation'
 ],'先分清转换能量与赋予意义。|Distinguish energy conversion from interpretation.','换能让感受器把刺激转成生物信号。将声音解释为小提琴涉及知觉。|Transduction converts physical stimulation into biological signals. Recognizing the instrument is perceptual interpretation.'),
 q('重量为 300 g 时，刚能察觉的增加量约为 9 g。若符合韦伯定律，700 g 时预计约为多少？|At 300 g, an extra 9 g is just noticeable. Under Weber’s law, what increase is expected at 700 g?',[
 '21 g|21 g','9 g|9 g','12 g|12 g','27 g|27 g'
 ],'先求变化量占原重量的比例。|Express the increase as a fraction of the original weight.','9 ÷ 300 = 0.03，700 × 0.03 = 21 g。这个近似规律保持相对差异。|The fraction is 9 ÷ 300 = 0.03. Multiplying 700 by 0.03 gives 21 g. The approximation preserves a relative difference.'),
 q('模拟监测中，信号和噪声不变。漏报代价提高后，命中和误报都增加。哪种解释最直接？|In a simulation, signal and noise are unchanged. Raising the cost of a miss increases both hits and false alarms. Which explanation fits best?',[
 '报告有信号的判定标准放宽|A more liberal criterion for reporting a signal','感觉辨别力必然提高|Sensory sensitivity necessarily improved','背景噪声强度必然下降|Background noise must have fallen','绝对阈限必定变成零|The absolute threshold must be zero'
 ],'同时考察信号出现和没出现时的回答。|Compare responses with and without a signal.','更愿意说“有”会同时增加命中和误报。这种模式本身不能证明感觉系统更敏锐。|A greater willingness to say yes increases both hits and false alarms. The pattern alone does not prove improved sensitivity.')
])


deepen('p7','party',2,[
 '玛雅的购物车故事还没讲完，你就转头找叫你的人。这里有两件事要解释，为什么旁边的声音会突然抓住你，以及为什么你会漏听原来那句话的结尾。|You turn toward your name before Maya finishes the runaway shopping cart story. Two questions matter. Why did another voice capture attention, and why did the end of Maya’s sentence slip away?',
 '鸡尾酒会效应（cocktail party effect）描述了在嘈杂环境中追踪一个声音、又可能被个人相关信息吸引的现象。能察觉自己的名字，不等于逐字理解所有背景对话。|The cocktail party effect describes how people can follow one voice amid noise yet sometimes notice personally relevant information elsewhere. Catching your own name does not establish that you understood every background conversation.',
 '假设名字总比其他词响亮，音量和个人意义就混在了一起。让同一声音以相近音量读出熟悉与陌生名字，比较察觉率，才更容易判断个人意义的作用。|Suppose the name is always louder than other words. Loudness and personal relevance are then confounded. Comparing detection of familiar and unfamiliar names spoken by the same voice at similar volumes better isolates relevance.'
],[
 q('听玛雅讲购物车的事时，旁人的谈话变得模糊。哪项机制最直接解释这种优先加工？|While listening to Maya’s shopping cart story, other conversations blur. What best explains this prioritization?',[
 '选择性注意|Selective attention','视网膜换能|Retinal transduction','后摄干扰|Retroactive interference','知觉恒常性|Perceptual constancy'
 ],'声音还在，哪些内容得到更多加工？|The sounds remain. Which information receives more processing?','注意资源集中在玛雅的话上。其他声音变得不突出，并不表示耳朵停止接收它们。|Attention prioritizes Maya’s speech. Less prominent sounds may still reach the ears.'),
 q('有人没听见聚会上自己的名字。这个细节会削弱哪一种主张？|Some partygoers miss their own names. Which claim does this observation weaken?',[
 '个人相关信息必然进入意识|Personally relevant information always reaches awareness','注意可以集中于某一声音|Attention can favour one voice','不同听众的察觉率可能不同|Listeners may differ in detection','背景声音有时能引发转移|Background sounds can sometimes shift attention'
 ],'留意选项中对所有人都成立的说法。|Look for a claim that must hold for everyone.','一次真实的漏听就能挑战“必然”一词，却不排除名字有时会吸引注意。|A genuine miss challenges an absolute guarantee. It leaves open the possibility that names sometimes capture attention.'),
 q('假设重现玛雅的派对场景，40 人中有 14 人报告听见自己的名字。哪种解释最严谨？|Suppose 14 of 40 listeners report hearing their own names in a recreation of Maya’s party. Which interpretation is justified?',[
 '该情境下报告率为 35%|The report rate here was 35%','35% 的背景词都被理解|35% of all background words were understood','其余 65% 没有听觉输入|The other 65% received no auditory input','每个人下次都有相同的 35% 概率|Every listener has the same 35% chance next time'
 ],'分母是人、单词，还是同一人的试次？|Does the denominator count people, words or repeated trials?','14 ÷ 40 = 35%，描述这批人的报告。未报告不能直接证明没有任何感觉加工。|The ratio 14 ÷ 40 describes reports in this group. Failure to report does not rule out all sensory processing.'),
 q('观看传球视频时，学生忙着计数，没发现突然出现的陌生人。哪个术语最精确？|A student counts passes and misses an unexpected person entering the video. Which term is most precise?',[
 '非注意盲视|Inattentional blindness','变化盲视|Change blindness','感觉适应|Sensory adaptation','双眼视差|Retinal disparity'
 ],'题目强调意外目标出现，还是两幅场景的差别？|Is the key event an unexpected object or a difference between two views?','专注计数使意外目标未被察觉。变化盲视常用来描述没有发现两次呈现间的改变。|Attention to counting leaves an unexpected object unnoticed. Change blindness typically concerns missing a difference across views.'),
 q('同一个模糊符号放在 A 与 C 中间被读成 B，放在 12 与 14 之间被读成 13。哪项解释更好？|An identical ambiguous mark looks like B between A and C but 13 between 12 and 14. What best explains the difference?',[
 '语境引导自上而下加工|Context guides top-down processing','符号本身的亮度发生改变|The mark itself changes brightness','双眼视差给出远近线索|Retinal disparity supplies depth cues','绝对阈限使两个符号都不可见|Absolute threshold makes both marks invisible'
 ],'决定读法的是符号内部还是周围的信息？|Does the interpretation depend on the mark itself or its surroundings?','预期的字母或数字序列影响解释，说明已有知识能改变对相同局部输入的知觉。|Expectations about letters or numbers alter interpretation of the same local input. This shows top-down influence.'),
 q('用一只眼看照片仍能判断铁轨向远处延伸。哪项线索足以支持这一判断？|A viewer sees depth in a railway photo with one eye. Which cue is available?',[
 '两条轨道在画面中逐渐靠拢|The rails appear to meet in the distance','两眼图像位置略有不同|The eyes receive slightly different images','两眼同时向内转动|Both eyes rotate inward together','左右耳接收声音的时间不同|Sound reaches each ear at a different time'
 ],'想想一幅平面图中能保留哪些线索。|Which cues can be preserved on a flat image?','线性透视是一种单眼线索。双眼视差需要两眼分别获得的图像。|Linear perspective is monocular. Retinal disparity requires separate views from two eyes.')
])


deepen('p8','ketchup',1,[
 '本一低头就看见鲜红的污渍。走到纸巾盒的短短几步里，他还得猜十二位同学有多少人会记得这件事。对他很显眼的线索，对忙着看比赛消息的人可能并不显眼。|Ben sees the red stain each time he looks down. On the short walk to the napkins he estimates how many of twelve classmates will remember it. A striking cue for Ben may barely register for someone following hockey news.',
 '聚光灯效应（spotlight effect）指高估别人对自己的关注。若本因为那一幕很容易想起，就以为这种事故很常见，判断才涉及以回忆难易估计频率的可得性启发法。|The spotlight effect involves overestimating how much others notice you. If Ben instead judged how common spills were by how readily this scene came to mind, he would be using the availability heuristic.',
 '假设请本预测能说出污渍颜色的人数，再单独问同学看到了什么。比较时要让预测与测验都指向同一细节。看见过却后来忘掉的人，也会影响我们对结果的解释。|Suppose Ben predicts how many students can name the stain’s colour. Then ask classmates individually what they saw. Prediction and assessment should target the same detail. Someone who noticed but later forgot would complicate interpretation.'
],[
 q('本担心整个食堂都会记住球衣污渍。这种担忧最直接涉及对什么的估计？|Ben fears the entire cafeteria will remember his stained shirt. What is he estimating most directly?',[
 '别人对自己外表的注意程度|Others’ attention to his appearance','酱包破裂的总体频率|The overall frequency of torn packets','自己手部动作的准确度|The precision of his hand movements','衣服颜色的视觉阈限|The visual threshold for shirt colour'
 ],'区分“多少人看我”和“事故有多常见”。|Separate how many noticed me from how often this happens.','本担心的是别人看见并记得他。如果他高估了这类关注，就符合聚光灯效应。|His concern is how many people noticed and remembered him. Overestimating such attention would fit the spotlight effect.'),
 q('假设本预测 12 人里有 9 人记得污渍，实际有 3 人能描述。预测比例高出多少个百分点？|Suppose Ben predicts that 9 of 12 classmates will remember the stain, but 3 describe it. By how many percentage points did his estimate exceed the observed rate?',[
 '50 个百分点|50 percentage points','6 个百分点|6 percentage points','25 个百分点|25 percentage points','75 个百分点|75 percentage points'
 ],'两次都以同一桌人数作分母。|Use the table size as the denominator both times.','9 ÷ 12 为 75%，3 ÷ 12 为 25%。相减得 50 个百分点，6 则是人数差。|The rates are 75% and 25%. Their difference is 50 percentage points. Six is the difference in people.'),
 q('假设本只记下那些看向球衣的同学，忽略专心聊冰球的人，再说大家都在看他。哪种偏差最直接影响了取证？|Suppose Ben records only classmates looking at his shirt, ignores those discussing hockey and concludes everyone noticed. Which bias most directly affects his evidence gathering?',[
 '确认偏差|Confirmation bias','后见之明偏差|Hindsight bias','功能固着|Functional fixedness','随机抽样误差|Random sampling error'
 ],'他如何处理与原先担忧不一致的观察？|How does he handle observations that conflict with his worry?','他只保留支持原观点的线索。聚光灯效应描述估计的方向，确认偏差解释了这里选择证据的方式。|He retains only supporting observations. The spotlight effect describes the direction of his estimate. Confirmation bias explains this selective use of evidence.'),
 q('昨晚新闻反复播出一次罕见事故。今天学生因为画面容易回想，就高估这类事故的频率。是哪种策略？|Repeated news footage makes a rare accident easy to recall. Students then overestimate its frequency. Which strategy fits?',[
 '可得性启发法|Availability heuristic','代表性启发法|Representativeness heuristic','穷举算法|Exhaustive algorithm','发散思维|Divergent thinking'
 ],'判断依据是容易想起还是像某个典型？|Is the judgment based on ease of recall or resemblance to a prototype?','用回忆的容易程度代替真实频率，属于可得性启发法。代表性启发法依赖相似程度。|Ease of recall substitutes for frequency in availability judgments. Representativeness depends on resemblance.'),
 q('两次空间推理测验得分相关为 0.91，与日后机械设计表现相关为 0.05。对选拔设计学员而言，哪项最合理？|Spatial reasoning scores correlate 0.91 across two sittings but 0.05 with later mechanical design performance. What does this suggest for selection?',[
 '重测信度高，预测效度证据弱|High test–retest reliability, weak predictive validity evidence','重测信度低，预测效度高|Low test–retest reliability, high predictive validity','两项相关都说明测验无法重复|Both correlations indicate poor repeatability','结果足以证明选拔完全公平|The results establish complete fairness'
 ],'分别找出两次比较使用的变量。|Identify the variables compared in each correlation.','重复得分高度一致，但与未来表现的线性关系很弱。稳定性不能保证选拔用途有效。|Repeated scores align closely, but the linear link with future performance is weak. Stability does not guarantee suitability for selection.'),
 q('一名学生的推理测验成绩处于同龄常模第 85 百分位。怎样向家长解释最准确？|A reasoning score is at the 85th percentile in an age-based norm group. What does this mean?',[
 '成绩达到或超过约 85% 的同龄常模成员|The score meets or exceeds roughly 85% of age peers in the norm group','学生答对了 85% 的题目|The student answered 85% of items correctly','学生的智力固定为 85 分|The student has a fixed intelligence score of 85','未来成功的概率是 85%|The chance of future success is 85%'
 ],'常模把成绩与什么进行比较？|What is the reference for a norm-based ranking?','百分位描述相对于参照群体的位置，不能直接推出答对题目的比例或未来成功概率。|Percentile rank gives relative standing in a reference group. It does not report accuracy or a probability of success.')
])


deepen('p9','photo',1,[
 '乔提起红围巾，阿米尔眼前马上有了画面。照片只证明入场那一刻，他戴蓝围巾，乔戴红围巾。先把亲眼经历、后来听到的话和过去冬天的经历分开记录。|Jo mentions a red scarf and Amir immediately pictures it. The entrance photo documents one moment when Amir wore blue and Jo wore red. Separate what he saw, what he later heard and what he experienced last winter.',
 '如果乔的措辞改变了他对集市的回忆，属于误导信息效应（misinformation effect）。如果他回忆的确实是去年借围巾的经历，却把日期安到了今年，问题在于来源监控。|If Jo’s wording altered his memory of the fair, that would illustrate the misinformation effect. If the image accurately represents borrowing the scarf last winter but he dates it to this year, the error concerns source monitoring.',
 '假设另一位同学在听到乔的问题之前，已经写下阿米尔入场时的围巾颜色。带时间的独立记录有助于判断先后，若大家先讨论再作证，彼此相同的说法就未必是独立证据。|Suppose another student wrote down Amir’s scarf colour at entry before hearing Jo’s question. That independent, dated record helps reconstruct the sequence. Matching accounts after a group discussion may share the same source.'
],[
 q('为什么乔问“还记得你的红围巾吗”比问“你的围巾是什么颜色”更容易影响阿米尔的报告？|Why might Jo’s question about “your red scarf” influence Amir’s report more than asking “What colour was your scarf?”',[
 '前一句把尚未核实的颜色带进了提问|The first question supplies an unverified colour','前一句消除了所有事后信息|The first question removes post-event information','后一句已经指定了蓝色|The second question specifies blue','后一句迫使他从两个选项里选|The second question forces a choice between two colours'
 ],'在回答之前，哪一条信息已经出现了？|What detail has already appeared before the answer?','“红色”是一条事后暗示，可能进入重建的回忆。问题有误导性不代表已经证明记忆改变。|Red is a post-event suggestion that could enter reconstructed recall. A leading question alone does not prove that memory changed.'),
 q('阿米尔确实在去年冬天借过红围巾。假设他准确记得借围巾的经过，却认定发生在今年集市，最可能是什么错误？|Amir borrowed the scarf last winter. Suppose he recalls the borrowing accurately but places it at this year’s fair. What error best fits?',[
 '来源监控错误|Source-monitoring error','感觉换能失败|Failure of sensory transduction','语义记忆完全丧失|Complete loss of semantic memory','无法形成任何新记忆|Inability to form any new memories'
 ],'区分经历本身和它所属的时间情境。|Separate an experience from the time and context attached to it.','经历的细节可以真实，却被归到错误场合。这个例子并未证明学习新信息的能力消失。|The details can be genuine while their context is misattributed. Nothing here establishes a general inability to learn.'),
 q('集市入口的照片能为阿米尔的围巾争议提供哪一项最直接的证据？|What does the entrance photo most directly establish in Amir’s scarf dispute?',[
 '拍照时阿米尔戴着蓝围巾|Amir wore blue when the photo was taken','阿米尔当天从未戴过红围巾|Amir never wore red that day','乔的提问必然改变了记忆|Jo’s question necessarily changed the memory','去年借围巾的事没有发生|Last winter’s borrowing never happened'
 ],'为照片能覆盖的时间画出边界。|Mark the time interval actually covered by the image.','单张照片能核对入场瞬间的颜色。它不能排除后来换过围巾，也无法说明回忆为何改变。|A single image checks colour at entry. It cannot exclude a later change of scarf or establish why a memory changed.'),
 q('学生先学法语词表，再学西班牙语词表。回忆第二张表时，第一张表的词频繁闯入。最符合什么机制？|Students study French words, then Spanish words. During Spanish recall, French words intrude. Which mechanism best fits?',[
 '前摄干扰|Proactive interference','后摄干扰|Retroactive interference','间隔效应|Spacing effect','近因效应|Recency effect'
 ],'先找出要提取的材料是早学还是晚学。|Was the target material learned earlier or later?','旧材料阻碍新材料的提取，属于前摄干扰。后摄干扰的方向相反。|Earlier learning disrupts retrieval of newer material. Retroactive interference runs in the opposite direction.'),
 q('模拟研究中，随机两组先观看同一段没有碎玻璃的视频。事后提问暗示有碎玻璃的一组，50 人中 18 人报告看见，中性组 50 人中 6 人报告看见。哪项最贴切？|In a simulation, two randomly assigned groups watch the same clip without broken glass. Following suggestive or neutral questions, 18 of 50 versus 6 of 50 report glass. What follows?',[
 '暗示组错误报告率高 24 个百分点|The suggestive group’s false report rate was 24 percentage points higher','暗示组错误报告率高 12 个百分点|The false report rate was 12 percentage points higher','两组都准确回忆了碎玻璃|Both groups accurately recalled glass','每个错误报告者的原始记忆一定都被抹去|All false reporters must have lost the original memory'
 ],'把两组人数都换成百分比再比较。|Convert both counts to percentages before comparing.','36% 减 12% 等于 24 个百分点。结果支持措辞影响报告，但不能断定原始记忆已被抹去。|The gap is 36% minus 12%, or 24 percentage points. Wording influenced reports, but erasure of the original memory is not established.'),
 q('一组学生能从四个选项中认出学过的词，却在自由回忆时写不出。哪项解释最有根据？|Students recognize studied words among four choices but cannot produce them in free recall. Which interpretation is best supported?',[
 '外在线索可能帮助提取已储存的信息|External cues may facilitate retrieval of stored information','所有词从未被编码|None of the words were ever encoded','自由回忆一定比再认有更多提示|Free recall always supplies more cues than recognition','出现差异足以证明发生了后摄干扰|The difference proves retroactive interference'
 ],'比较两种任务提供的信息量。|Compare the information supplied by the two tasks.','选项能提供再认线索。提取困难不等于从未学过，也没有证据显示后来学习的材料造成干扰。|Answer choices provide recognition cues. Retrieval difficulty does not establish failure to encode, and no later interfering material was identified.')
])
