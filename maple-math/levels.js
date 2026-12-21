const levels = [
  {
    island: 0, code: 'B1.1–B1.3', title: ['整数与数轴', 'Integers and number lines'],
    topics: [
      ['读写和表示 0 到 1,000,000 的整数', 'Read and show whole numbers from 0 to 1,000,000'],
      ['在横、竖数轴上找正整数、负整数和零', 'Locate positive and negative integers and zero on horizontal and vertical number lines'],
      ['比较整数、小数和分数，混合排序', 'Compare and order integers, decimals and fractions together']
    ]
  },
  {
    island: 0, code: 'B1.4–B1.6', title: ['小数与分数', 'Decimals and fractions'],
    topics: [
      ['读写、比较和排列到千分位的小数', 'Read, write, compare and order decimals to thousandths'],
      ['有限小数和循环小数四舍五入到个位、十分位或百分位', 'Round terminating and repeating decimals to ones, tenths or hundredths'],
      ['用图表示分数与小数的互化', 'Use diagrams to convert between fractions and decimals']
    ]
  },
  {
    island: 0, code: 'B2.1, B2.2, B2.6', title: ['运算与因数', 'Operations and factors'],
    topics: [
      ['用运算性质和运算间的关系解多步应用题', 'Use properties and relationships between operations to solve multi-step problems'],
      ['判断能否被 2、3、4、5、6、8、9、10 整除', 'Test divisibility by 2, 3, 4, 5, 6, 8, 9 and 10'],
      ['用因数树分解合数的质因数', 'Use factor trees to find the prime factors of composite numbers']
    ]
  },
  {
    island: 0, code: 'B2.3', title: ['百分数心算', 'Mental math with percents'],
    topics: [
      ['心算一个非负整数的 1%、5% 和 10%', 'Find 1%, 5% and 10% of a whole number mentally'],
      ['心算 15%、25% 和 50%，说说怎么算', 'Find 15%, 25% and 50% mentally and explain your strategy']
    ]
  },
  {
    island: 0, code: 'B2.4, B2.7, B2.8, B2.11', title: ['整数与小数运算', 'Whole numbers and decimals'],
    topics: [
      ['非负整数和小数的加减与估算', 'Add and subtract whole numbers and decimals, and estimate the results'],
      ['三位数乘一位小数', 'Multiply three-digit whole numbers by decimal tenths'],
      ['三位数除以一位小数，处理余数', 'Divide three-digit whole numbers by decimal tenths and interpret remainders'],
      ['最多三位小数除以 1 到 10 的整数', 'Divide decimals to thousandths by whole numbers from 1 to 10']
    ]
  },
  {
    island: 0, code: 'B2.5, B2.9, B2.10', title: ['分数运算', 'Fraction operations'],
    topics: [
      ['同分母和异分母分数加减', 'Add and subtract fractions with like and unlike denominators'],
      ['非负整数乘真分数', 'Multiply whole numbers by proper fractions'],
      ['非负整数除以真分数', 'Divide whole numbers by proper fractions']
    ]
  },
  {
    island: 0, code: 'B2.12', title: ['比、比率与百分数', 'Ratios, rates and percents'],
    topics: [
      ['用比调配食材', 'Use ratios to adjust a recipe'],
      ['用比率比较每千克的价格', 'Compare rates using prices per kilogram'],
      ['用百分数算折扣', 'Use percents to calculate discounts']
    ]
  },
  {
    island: 1, code: 'C1.1–C1.4', title: ['发现规律', 'Patterns and rules'],
    topics: [
      ['识别重复、递增和递减规律', 'Recognize repeating, growing and shrinking patterns'],
      ['用表格、图像、表达式和方程表示线性递增规律', 'Show linear growing patterns with tables, graphs, expressions and equations'],
      ['找规律，补缺项并说明预测理由', 'Find rules, fill gaps and justify predictions'],
      ['用规律表示非负整数和小数的关系', 'Show relationships between whole numbers and decimals using patterns']
    ]
  },
  {
    island: 1, code: 'C2.1–C2.3', title: ['代数式与方程', 'Expressions and equations'],
    topics: [
      ['用图块把一次单项式相加', 'Use tiles to add monomials of degree one'],
      ['代入非负整数和一位小数求值', 'Evaluate expressions with whole numbers and decimal tenths'],
      ['解含多项的方程并验算', 'Solve equations with multiple terms and check the solutions']
    ]
  },
  {
    island: 1, code: 'C2.4', title: ['两步不等式', 'Two-step inequalities'],
    topics: [
      ['解两步不等式，用到的数是 0 到 100 的整数', 'Solve two-step inequalities with whole numbers up to 100'],
      ['验证解并在数轴上表示', 'Check and graph solutions on a number line']
    ]
  },
  {
    island: 1, code: 'C3.1–C3.2', title: ['积木式编程', 'Block coding'],
    topics: [
      ['用条件语句和其他控制结构编写、运行程序', 'Write and run code with conditional statements and other control structures'],
      ['读懂和修改代码，预测运行结果', 'Read and change code to predict the output'],
      ['比较做法，优化代码效率', 'Compare strategies and make code more efficient']
    ]
  },
  {
    island: 1, code: 'C4', title: ['数学建模小项目', 'Math modelling project'],
    topics: [
      ['为学校运动会确定要解决的问题', 'Choose a problem to solve for school field day'],
      ['选取数据、提出假设并建立模型', 'Select data, make assumptions and build a model'],
      ['分析和预测，检验并改进方案', 'Analyse, predict, test and improve the plan']
    ]
  },
  {
    island: 2, code: 'D1.1–D1.4', title: ['数据与图表', 'Data and graphs'],
    topics: [
      ['区分离散数据和连续数据', 'Tell discrete and continuous data apart'],
      ['收集分类和数值数据，按区间分组', 'Collect qualitative and quantitative data and group numbers into intervals'],
      ['选择并绘制直方图或折线图，说明理由', 'Choose and draw histograms or broken-line graphs and explain your choice'],
      ['用表格和图形制作信息图', 'Create an infographic with tables and graphs']
    ]
  },
  {
    island: 2, code: 'D1.5–D1.6', title: ['统计与读图', 'Statistics and graph sense'],
    topics: [
      ['求极差、平均数、中位数和众数', 'Find the range, mean, median and mode'],
      ['用统计量比较两组或更多数据', 'Use statistics to compare two or more data sets'],
      ['识破误导性图表，用数据支持结论', 'Spot misleading graphs and support conclusions with data']
    ]
  },
  {
    island: 2, code: 'D2.1–D2.2', title: ['概率实验', 'Probability experiments'],
    topics: [
      ['用分数、小数和百分数在概率线上标出概率', 'Mark fractions, decimals and percents on a probability line'],
      ['预测两个独立事件同时发生的概率', 'Predict the probability of two independent events both happening'],
      ['做实验，比较理论概率与实验概率', 'Run trials and compare theoretical and experimental probabilities']
    ]
  },
  {
    island: 3, code: 'E1.1–E1.2', title: ['四边形与三视图', 'Quadrilaterals and 3D views'],
    topics: [
      ['比较四边形的对角线性质', 'Compare the diagonals of quadrilaterals'],
      ['探究旋转对称和轴对称', 'Explore rotational and line symmetry'],
      ['根据俯视图、正视图和侧视图搭立体', 'Build 3D objects from top, front and side views']
    ]
  },
  {
    island: 3, code: 'E1.3–E1.4', title: ['坐标与变换', 'Coordinates and transformations'],
    topics: [
      ['在四个象限读坐标、描点', 'Read and plot coordinates in all four quadrants'],
      ['描述从一点到另一点的平移', 'Describe translations from point to point'],
      ['组合平移、翻转和不超过 360° 的旋转，预测结果', 'Combine translations, reflections and rotations up to 360° and predict the result']
    ]
  },
  {
    island: 3, code: 'E2.1', title: ['公制测量与换算', 'Metric measurement'],
    topics: [
      ['选用公制单位测量长度、面积、质量和容量', 'Choose metric units to measure length, area, mass and capacity'],
      ['解决大、小单位双向换算问题', 'Solve problems by converting between larger and smaller units']
    ]
  },
  {
    island: 3, code: 'E2.2–E2.3', title: ['角的测量与关系', 'Angles and their relationships'],
    topics: [
      ['用量角器量角、画角，最大到 360°', 'Measure and draw angles up to 360° with a protractor'],
      ['比较顺时针和逆时针量出的角', 'Compare clockwise and counterclockwise measurements'],
      ['用余角、补角和对顶角求未知角', 'Find missing angles using complementary, supplementary and opposite angles'],
      ['用内角和外角的关系解题', 'Solve problems with interior and exterior angles']
    ]
  },
  {
    island: 3, code: 'E2.4–E2.6', title: ['面积与表面积', 'Area and surface area'],
    topics: [
      ['梯形面积', 'Area of a trapezoid'],
      ['剪拼求菱形和筝形的面积', 'Rearrange pieces to find the areas of rhombuses and kites'],
      ['拆分组合多边形求面积', 'Split composite polygons to find their areas'],
      ['制作棱柱和棱锥的展开图', 'Make nets of prisms and pyramids'],
      ['把各个面的面积相加求表面积', 'Add the areas of faces to find surface area']
    ]
  },
  {
    island: 4, code: 'F1.1–F1.3', title: ['付款与理财目标', 'Payments and money goals'],
    topics: [
      ['比较不同付款方式的优缺点', 'Compare the pros and cons of payment methods'],
      ['制订赚钱和储蓄目标，列出行动步骤', 'Set earning and saving goals and plan steps to reach them'],
      ['找出有助于或阻碍实现目标的因素', 'Identify what helps or hinders progress towards a goal']
    ]
  },
  {
    island: 4, code: 'F1.4–F1.5', title: ['利率与资金往来', 'Interest and sharing money'],
    topics: [
      ['理解利率的含义', 'Explain what an interest rate means'],
      ['比较不同金融机构的账户和贷款利率及费用', 'Compare account and loan rates and fees at different financial institutions'],
      ['通过交易、借出、借入和捐赠分配资源', 'Share resources by trading, lending, borrowing and donating']
    ]
  }
];
