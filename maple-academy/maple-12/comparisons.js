'use strict'
// Preserve the position of each older set so its locally stored drafts still match.
function comparison(subject,title,refs,context,questions){
 writing[subject].push({
  title:paired(title),refs,
  intro:paired('对照两段原文。每次作答先引用一处细节，再说明它怎样支持你的判断。|Read the excerpts together. In each response, cite a detail and explain how it supports your claim.'),
  materials:[paired(context)],
  parts:questions.map(([question,answer])=>[paired(question),paired(answer)])
 })
}
comparison('p','谁得到了奖励？|Who got the reward?',[['cat',2],['skate',6]],
 '米洛一叫就得到早餐，里奥一喂猫便能让叫声停止。利芙看了朋友的滑板视频，还没获得过喝彩。|Milo gets food after meowing. Feeding him stops the noise for Leo. Liv watches a friend skate and has yet to earn any cheers herself.',[
 ['A · 指出米洛和里奥各自的行为、后果与变化。为什么同一个早晨能出现两种强化？|A · Identify the behaviour, consequence and change for both Milo and Leo. How can two types of reinforcement occur on one morning?',
 '米洛叫，食物出现，后来叫得更勤，符合正强化。里奥起床喂猫，噪声消失，后来更快起床，符合负强化。正、负指增加或移除刺激，两种行为都得到加强。|Milo meows, food arrives and meowing increases. That fits positive reinforcement. Leo gets up to feed Milo, the noise stops and he gets up sooner next time. That fits negative reinforcement. Adding or removing a stimulus can each strengthen behaviour.'],
 ['B · 朋友得到的喝彩为何可能改变利芙的意愿？这能证明她已掌握豚跳吗？|B · Why might a cheer for someone else change Liv’s motivation? Does it demonstrate mastery of the ollie?',
 '她目睹榜样得到肯定，预期尝试也可能带来好结果。这是替代性强化。愿意试和能协调动作是两个不同的指标，须再看她独立完成的表现。|Liv sees a model rewarded and may expect a similar benefit. This is vicarious reinforcement. Willingness and coordination are different outcomes. We need to observe independent attempts.'],
 ['C · 设计一个对照，分开“看到动作”和“听到喝彩”的影响。给出可测量的因变量。|C · Design a comparison to isolate the cheering from the demonstration. Give a measurable dependent variable.',
 '将同意参与的学生随机分到两组，看相同动作视频，只让一组听到喝彩。两组看完后都可自愿选择是否观看练习教程。比较选择教程的比例，这衡量继续学习的意愿，不能直接衡量动作质量。|Randomly assign consenting students to the same video with or without cheering. Offer both groups an optional tutorial and compare the proportions choosing it. The outcome measures willingness to keep learning, not motor quality.']
])
comparison('p','注意与记忆|Attention and recall',[['party',2],['photo',2]],
 '聚会中你转头听自己的名字。集市后，乔问阿米尔是否记得当时戴过红围巾。照片只拍到了刚进场时的两人。|At the party you turn toward your name. After the fair, Jo asks Amir whether he remembers wearing red. The photograph captures the pair only as they enter the fair.',[
 ['A · 两人都答不准细节，信息可能分别在哪一步出了问题？|A · Both people miss a detail. At what stage might each error arise?',
 '注意力转向名字，玛雅的后半句话可能没充分编码。阿米尔则在提取时可能受问题暗示，重建了围巾颜色。单靠错误结果无法确定发生机制。|After attention shifts, Maya’s words may be poorly encoded. During retrieval, a leading question may shape how Amir reconstructs the colour. Errors alone cannot identify a mechanism.'],
 ['B · 给出照片能排除和不能排除的各一种说法。|B · Give one claim the photo rules out and one it leaves open.',
 '在照片可靠、颜色清楚的前提下，可排除阿米尔进场时戴着那条红围巾。两人后来是否交换围巾，单张照片没有记录。|Assuming the photo is authentic and colours are clear, it rules out Amir wearing that red scarf on entry. The two could still have swapped scarves later.'],
 ['C · 假设随机分组后，暗示组 30 人中 18 人误报红色，中性组 30 人中 6 人误报。计算差距并说明推断范围。|C · Suppose 18 of 30 randomly assigned to a leading question and 6 of 30 given a neutral question incorrectly report red. Calculate the gap and qualify the inference.',
 '误报率为 60% 和 20%，相差 40 个百分点。若其余条件一致，随机分组支持用提问方式解释组间差异。还需评估抽样波动，不能由此认定某个人的错误必由暗示造成。|The rates are 60% and 20%, a gap of 40 percentage points. With other factors held constant, random assignment supports a question-wording effect. Sampling uncertainty remains, and the result cannot explain every individual error.']
])
comparison('b','计数与分母|Counts and denominators',[['bird',1],['apples',6]],
 '同一时刻最多见到 3 只山雀。食堂周一供餐 100 份，剩 20 个苹果，周二供餐 200 份，剩 25 个。每餐配一个苹果。|At most three chickadees were visible together. The cafeteria had 20 apples left from 100 meals on Monday and 25 from 200 on Tuesday. Each meal included one apple.',[
 ['A · 琼的 12 道记号能说明多少只不同的鸟到访？写出可支持的上下限和假设。|A · Bound the number of distinct visitors represented by June’s 12 marks. State your assumptions.',
 '假定每次落下都只记一次，且三只同时出现的鸟均在记录内。不同个体最少 3 只，最多 12 只。重复来访也会增加记号，周围没来取食的鸟不在估计内。|Assume each landing was recorded once and all three birds seen together were counted. Between 3 and 12 distinct birds made the visits. Repeat visits inflate marks, and birds that never visited are outside this estimate.'],
 ['B · 计算两天的浪费率和变化量，拟一个保留两方面事实的标题。|B · Calculate both waste rates and the change. Write a headline that captures both findings.',
 '周一 20/100 = 20%，周二 25/200 = 12.5%。标题可以是“每餐苹果浪费率降了 7.5 个百分点，全天多剩 5 个”。|Monday was 20/100 = 20%. Tuesday was 25/200 = 12.5%. A suitable headline is “Apple waste per meal falls by 7.5 percentage points as five more apples go unused overall.”'],
 ['C · 若下一周要比较两台喂鸟器的使用频率，应记录什么？这个方法仍回答不了什么？|C · How would you compare use of two feeders next week? What question would remain unanswered?',
 '在相同时段按同一规则记到访次数，同时记录观察分钟数，换算每小时到访次数。还应控制饲料等差异。这个频率不能区分一只鸟多次到访和多只鸟各来一次。|Count visits using one rule at matched times. Record observation minutes and compare visits per hour, keeping feed comparable. A rate still cannot separate repeat visits from visits by different birds.']
])
comparison('b','水清就好吗？|What does clear water tell us?',[['creek',1],['mussel',7]],
 '溪流中，阴影处漂叶移动更快。另一个故事中，斑马贻贝滤食浮游植物，水变得清澈。两个观察来自不同水域。|In the creek a leaf travels faster in the shade. In a separate lake, zebra mussels filter phytoplankton and water becomes clearer. These are different sites.',[
 ['A · 用两条可能的路径解释枫树下的高溶氧。说明为什么现有资料不足以分清两者。|A · Explain two possible routes to higher dissolved oxygen under the maple. Why are they hard to separate?',
 '遮阴可能降低水温，使水在平衡时能容纳更多氧。另一可能是急流增加水气交换，在水中氧未饱和时加快补氧。两处温度与流况一起变化，漂叶也不能直接测出气体交换量。|Shade can cool water and raise its equilibrium oxygen solubility. Turbulence can increase gas exchange and add oxygen to undersaturated water. Flow and temperature differ together, and leaf speed does not measure gas exchange directly.'],
 ['B · 假设沿浮游植物这条路径的可用能量从 100 降为 60 单位，每一级传递 10%，经两级到幼鱼的能量怎样变？|B · Suppose energy available on the phytoplankton pathway drops from 100 to 60 units and each transfer passes on 10%. What reaches young fish after two steps?',
 '原来 100 × 0.1² = 1，后来 60 × 0.1² = 0.6，减少 40%。10% 是题设的简化比例，其他食物来源和实际传递效率都会影响幼鱼获得的总能量。|The initial value is 100 × 0.1² = 1. The new value is 60 × 0.1² = 0.6, down 40%. The 10% factor is a model assumption. Other diets and actual efficiencies affect total intake.'],
 ['C · 为“水更清，生态状况就更好”写一段评语。提出两个能检验这个判断的指标。|C · Evaluate the claim that clearer water means better ecological conditions. Propose two indicators.',
 '水的透明度提高，可能同时发生食物网改变。可以在相近季节比较浮游动物密度和黄鲈幼鱼存活率。若两项都下降，就要重新审视用透明度代表生态健康的做法。|Clarity may increase while the food web changes. Compare zooplankton density and juvenile perch survival in matched seasons. Declines in both would challenge the use of clarity alone as a measure of ecological health.']
])


comparison('k','落地与旋转|Landing and spinning',[['4B',2],['4C',2]],
 '沿用两篇故事的简化数值。60 kg 的滑手竖直速度从向下 2 m/s 变为零，分别用时 0.10 s、0.20 s。花滑选手转动惯量从 4 变为 2 kg·m²，初始角速度 3 rad/s，外力矩忽略。|Use the stories’ models. A 60 kg skater stops a downward motion of 2 m/s over 0.10 s or 0.20 s. A figure skater reduces her moment of inertia from 4 to 2 kg·m², starting at 3 rad/s with negligible external torque.',[
 ['A · 向上为正。求两次落地的竖直合冲量和平均合力。|A · Take upward as positive. Find vertical net impulse and average net force for both landings.',
 '两次均为 60 × (0 − (−2)) = +120 N·s。平均合力依次为 +1,200 N、+600 N。速度变化相同，延长减速时间能减小所需的平均合力。|Both yield 60 × (0 − (−2)) = +120 N·s. Average net forces are +1,200 N and +600 N. Spreading the same velocity change over more time reduces average net force.'],
 ['B · 取 g = 9.8 m/s²，忽略其他竖直力。滑板对滑手的平均支持力在第二次是第一次的一半吗？|B · Use g = 9.8 m/s² and neglect other vertical forces. Is the board’s average upward force on the rider half as large in the second landing?',
 '重力大小 588 N。滑板对滑手的平均支持力等于向上的平均合力加上重力大小，分别为 1,788 N 和 1,188 N。减半的是平均合力。|Weight is 588 N. Add it to each upward net force to obtain 1,788 N and 1,188 N. Only the average net force halves.'],
 ['C · 求收臂后角速度。指出为什么落地和旋转不能都套用动量守恒。|C · Calculate angular speed after the arms move in. Why can’t we assume momentum conservation for both skaters?',
 '旋转时外力矩可忽略，角动量约为 4 × 3 = 12 kg·m²/s，收臂后角速度约为 12 ÷ 2 = 6 rad/s。落地时，滑手受到非零竖直合冲量，竖直动量发生改变。|Negligible external torque keeps angular momentum near 4 × 3 = 12 kg·m²/s, so angular speed becomes 12 ÷ 2 = 6 rad/s. A nonzero vertical net impulse changes the landing skater’s vertical momentum.']
])
comparison('k','提示消失以后|When cues disappear',[['5B',1],['5C',6]],
 '模拟追踪显示，尼科两天后无提示发球命中 5/10，换到另一侧命中 3/10。丹妮在 20 次射门前都按跑位预测方向，其中 14 次猜对。|In a simulated follow-up, Niko hits 5/10 serves without a cue two days later and 3/10 after changing sides. Dani predicts direction from a run before 20 shots and is correct 14 times.',[
 ['A · 周五连续八次成功能说明什么？区分延迟保持测试和迁移测试。|A · What do Friday’s eight successes show? Distinguish a delayed retention test from a transfer test.',
 '八次成功说明在当时的提示下表现出色。隔两天在同一侧无提示发球更能检验保持，换侧则检验能否迁移到新条件。连续八次的片段没有交代全部尝试，不能直接算作当天 100% 的命中率。|The streak shows good performance with a cue. Serving later from the same side without help tests retention. Switching sides tests transfer. The streak omits other attempts and does not establish a 100% daily rate.'],
 ['B · 计算丹妮的预测正确率。为什么不能据此给她颁发“反应最快”奖？|B · Compute Dani’s prediction accuracy. Why can’t she be declared the fastest reactor?',
 '14/20 = 70%。她在球动之前就已移动，属于提前利用线索。要比较反应时，应在相同条件下使用难以预测的刺激，测量刺激出现至启动动作的时间。|14/20 = 70%. She moved before the ball, using an anticipatory cue. To compare reaction times, measure the delay from an unpredictable stimulus to movement onset under matched conditions.'],
 ['C · 若 20 次射门中有 15 次向左，比较丹妮与“每次猜左”策略。提出一个更公平的评估方法。|C · If 15 of the 20 shots go left, compare Dani with always guessing left. Propose a fairer assessment.',
 '每次猜左可达 75%，比丹妮高 5 个百分点。可用左右均衡、随机排序的新片段，比较看得见跑位与看不见跑位时的预测正确率。这样更能分辨线索本身的价值。|Always guessing left gives 75%, five percentage points above Dani. Use new clips with balanced directions in random order. Compare accuracy with and without the run visible to isolate its predictive value.']
])
