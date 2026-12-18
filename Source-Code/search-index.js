window.SFINCS_SEARCH_INDEX = [
 {
  "title": "运行与电场求根 · saveMatlabOutput",
  "url": "parameters.html#field-saveMatlabOutput",
  "text": "general saveMatlabOutput logical .false. 导出 MATLAB 可读的矩阵与向量，适合小规模调试。 readInput.F90 · 第 23 行"
 },
 {
  "title": "运行与电场求根 · MatlabOutputFilename",
  "url": "parameters.html#field-MatlabOutputFilename",
  "text": "general MatlabOutputFilename character(len=200) \"sfincsMatrices\" MATLAB 输出文件的名称前缀。 readInput.F90 · 第 23 行"
 },
 {
  "title": "运行与电场求根 · outputFilename",
  "url": "parameters.html#field-outputFilename",
  "text": "general outputFilename character(len=200) \"sfincsOutput.h5\" HDF5 结果文件名。每次计算使用单独目录以免覆盖。 readInput.F90 · 第 24 行"
 },
 {
  "title": "运行与电场求根 · solveSystem",
  "url": "parameters.html#field-solveSystem",
  "text": "general solveSystem logical .true. 是否求解离散系统。关闭时只用于检查构造过程。 readInput.F90 · 第 24 行"
 },
 {
  "title": "运行与电场求根 · RHSMode",
  "url": "parameters.html#field-RHSMode",
  "text": "general RHSMode integer 1 1 求单个驱动响应，2 求单物种 3×3 输运矩阵，3 求单能 2×2 矩阵，4 和 5 分别计算固定电场与双极电场下的伴随灵敏度。 readInput.F90 · 第 24 行"
 },
 {
  "title": "运行与电场求根 · saveMatricesAndVectorsInBinary",
  "url": "parameters.html#field-saveMatricesAndVectorsInBinary",
  "text": "general saveMatricesAndVectorsInBinary logical .false. 按 PETSc 二进制格式导出矩阵与向量。 readInput.F90 · 第 25 行"
 },
 {
  "title": "运行与电场求根 · binaryOutputFilename",
  "url": "parameters.html#field-binaryOutputFilename",
  "text": "general binaryOutputFilename character(len=200) \"sfincsBinary\" 二进制文件名前缀。 readInput.F90 · 第 25 行"
 },
 {
  "title": "运行与电场求根 · ambipolarSolve",
  "url": "parameters.html#field-ambipolarSolve",
  "text": "general ambipolarSolve logical .false. 搜索使各动理学物种电荷加权径向粒子通量之和为零的径向电场。 readInput.F90 · 第 26 行"
 },
 {
  "title": "运行与电场求根 · NEr_ambipolarSolve",
  "url": "parameters.html#field-NEr_ambipolarSolve",
  "text": "general NEr_ambipolarSolve integer 20 双极求根的电场试算次数上限。 readInput.F90 · 第 27 行"
 },
 {
  "title": "运行与电场求根 · Er_search_tolerance_dx",
  "url": "parameters.html#field-Er_search_tolerance_dx",
  "text": "general Er_search_tolerance_dx real 1.d-8 SFINCS-lyh 的牛顿类方法用此值检测小步长。达到步长阈值仍须复核电流，Brent 法不用此值。 readInput.F90 · 第 27 行"
 },
 {
  "title": "运行与电场求根 · Er_search_tolerance_f",
  "url": "parameters.html#field-Er_search_tolerance_f",
  "text": "general Er_search_tolerance_f real 1.d-10 归一化径向电流残差的绝对容差。SFINCS-lyh 的 Brent 法只在电流满足此阈值时接受根。 readInput.F90 · 第 27 行"
 },
 {
  "title": "运行与电场求根 · ambipolarSolveOption",
  "url": "parameters.html#field-ambipolarSolveOption",
  "text": "general ambipolarSolveOption integer 2 1 用牛顿与二分混合法，2 用 Brent 法，3 用牛顿法。默认 2。1 和 3 需要伴随导数及 Boozer 坐标，要求 magneticDriftScheme=0。 readInput.F90 · 第 27 行"
 },
 {
  "title": "运行与电场求根 · Er_min",
  "url": "parameters.html#field-Er_min",
  "text": "general Er_min real -100 归一化电场初始下端点，Brent 法在未括住根时可向外扩展。 readInput.F90 · 第 27 行"
 },
 {
  "title": "运行与电场求根 · Er_max",
  "url": "parameters.html#field-Er_max",
  "text": "general Er_max real 100 归一化电场初始上端点，Brent 法在未括住根时可向外扩展。 readInput.F90 · 第 28 行"
 },
 {
  "title": "磁场几何 · GHat",
  "url": "parameters.html#field-GHat",
  "text": "geometryParameters GHat real 3.7481d+0 Boozer 坐标下磁场的归一化环向协变分量。 readInput.F90 · 第 31 行"
 },
 {
  "title": "磁场几何 · IHat",
  "url": "parameters.html#field-IHat",
  "text": "geometryParameters IHat real 0.0 Boozer 坐标下磁场的归一化极向协变分量。 readInput.F90 · 第 31 行"
 },
 {
  "title": "磁场几何 · iota",
  "url": "parameters.html#field-iota",
  "text": "geometryParameters iota real 0.4542d+0 旋转变换 ι，即安全因子 q 的倒数。 readInput.F90 · 第 31 行"
 },
 {
  "title": "磁场几何 · epsilon_t",
  "url": "parameters.html#field-epsilon_t",
  "text": "geometryParameters epsilon_t real -0.07053d+0 解析磁场模型中 cos θ 项的相对幅值。 readInput.F90 · 第 31 行"
 },
 {
  "title": "磁场几何 · epsilon_h",
  "url": "parameters.html#field-epsilon_h",
  "text": "geometryParameters epsilon_h real 0.05067d+0 解析模型中螺旋余弦项的相对幅值。 readInput.F90 · 第 31 行"
 },
 {
  "title": "磁场几何 · helicity_l",
  "url": "parameters.html#field-helicity_l",
  "text": "geometryParameters helicity_l integer 2 螺旋余弦项的极向模数。 readInput.F90 · 第 32 行"
 },
 {
  "title": "磁场几何 · helicity_n",
  "url": "parameters.html#field-helicity_n",
  "text": "geometryParameters helicity_n integer 10 螺旋余弦项的带符号环向模数。符号决定螺旋方向，场周期数取正值。 readInput.F90 · 第 32 行"
 },
 {
  "title": "磁场几何 · B0OverBBar",
  "url": "parameters.html#field-B0OverBBar",
  "text": "geometryParameters B0OverBBar real 1.0 参考磁场 B₀ 与归一化磁场之比。 readInput.F90 · 第 32 行"
 },
 {
  "title": "磁场几何 · geometryScheme",
  "url": "parameters.html#field-geometryScheme",
  "text": "geometryParameters geometryScheme integer 1 磁几何来源。1 用解析场，2 至 4 用内置构型，5 读取 VMEC wout，11 至 13 使用 Boozer 数据。 readInput.F90 · 第 32 行"
 },
 {
  "title": "磁场几何 · epsilon_antisymm",
  "url": "parameters.html#field-epsilon_antisymm",
  "text": "geometryParameters epsilon_antisymm real 0.0 解析模型中反对称正弦项的相对幅值。 readInput.F90 · 第 33 行"
 },
 {
  "title": "磁场几何 · helicity_antisymm_l",
  "url": "parameters.html#field-helicity_antisymm_l",
  "text": "geometryParameters helicity_antisymm_l integer 1 反对称正弦项的极向模数。 readInput.F90 · 第 33 行"
 },
 {
  "title": "磁场几何 · helicity_antisymm_n",
  "url": "parameters.html#field-helicity_antisymm_n",
  "text": "geometryParameters helicity_antisymm_n integer 0 反对称正弦项的带符号环向模数。两项螺旋谐波都存在时，场周期数取两个环向模数绝对值的最大公约数。 readInput.F90 · 第 33 行"
 },
 {
  "title": "磁场几何 · equilibriumFile",
  "url": "parameters.html#field-equilibriumFile",
  "text": "geometryParameters equilibriumFile character(len=200) \"\" 平衡文件路径，须匹配所选几何格式。 readInput.F90 · 第 34 行"
 },
 {
  "title": "磁场几何 · min_Bmn_to_load",
  "url": "parameters.html#field-min_Bmn_to_load",
  "text": "geometryParameters min_Bmn_to_load real 0.0 磁谱筛选阈值。VMEC 比较相对 B₀₀ 的幅值，.bc 文件比较场强系数的绝对值。提高阈值可能同时丢弃关联的形状谐波。 readInput.F90 · 第 34 行"
 },
 {
  "title": "磁场几何 · psiAHat",
  "url": "parameters.html#field-psiAHat",
  "text": "geometryParameters psiAHat real 0.15596d+0 边界环向磁通除以 2π 后的归一化值，保留方向符号。 readInput.F90 · 第 35 行"
 },
 {
  "title": "磁场几何 · inputRadialCoordinate",
  "url": "parameters.html#field-inputRadialCoordinate",
  "text": "geometryParameters inputRadialCoordinate integer 3 选择目标磁面的坐标。0 用 ψ̂，1 用 ψN，2 用 r̂，3 用 rN。 readInput.F90 · 第 35 行"
 },
 {
  "title": "磁场几何 · inputRadialCoordinateForGradients",
  "url": "parameters.html#field-inputRadialCoordinateForGradients",
  "text": "geometryParameters inputRadialCoordinateForGradients integer 4 梯度坐标采用 0 至 3 的同一映射。取 4 时输入对 r̂ 的密度、温度导数和 Er。 readInput.F90 · 第 35 行"
 },
 {
  "title": "磁场几何 · aHat",
  "url": "parameters.html#field-aHat",
  "text": "geometryParameters aHat real 0.5585d+0 有效小半径除以参考长度。VMEC 模式由平衡给出。 readInput.F90 · 第 35 行"
 },
 {
  "title": "磁场几何 · psiHat_wish",
  "url": "parameters.html#field-psiHat_wish",
  "text": "geometryParameters psiHat_wish real -1 请求的归一化环向磁通坐标 ψ̂，选项 0。 readInput.F90 · 第 36 行"
 },
 {
  "title": "磁场几何 · psiN_wish",
  "url": "parameters.html#field-psiN_wish",
  "text": "geometryParameters psiN_wish real 0.25 请求的磁通分数 ψN = ψ̂/ψ̂a，选项 1。 readInput.F90 · 第 36 行"
 },
 {
  "title": "磁场几何 · rHat_wish",
  "url": "parameters.html#field-rHat_wish",
  "text": "geometryParameters rHat_wish real -1 请求的归一化半径 r̂ = â·√ψN，选项 2。 readInput.F90 · 第 36 行"
 },
 {
  "title": "磁场几何 · rN_wish",
  "url": "parameters.html#field-rN_wish",
  "text": "geometryParameters rN_wish real 0.5 请求的相对半径 rN = √ψN，选项 3。 readInput.F90 · 第 36 行"
 },
 {
  "title": "磁场几何 · VMECRadialOption",
  "url": "parameters.html#field-VMECRadialOption",
  "text": "geometryParameters VMECRadialOption integer 1 VMEC 中 0 插值到目标面，1 取最近半网格面，2 取最近全网格面。读取 .bc 时，0 按磁通插值，1 取最近的已存磁面。 readInput.F90 · 第 37 行"
 },
 {
  "title": "磁场几何 · VMEC_Nyquist_option",
  "url": "parameters.html#field-VMEC_Nyquist_option",
  "text": "geometryParameters VMEC_Nyquist_option integer 1 取 1 时跳过 VMEC 普通谱范围外的 Nyquist 模。 readInput.F90 · 第 37 行"
 },
 {
  "title": "磁场几何 · rippleScale",
  "url": "parameters.html#field-rippleScale",
  "text": "geometryParameters rippleScale real 1 非轴对称或偏离准对称的谐波缩放系数。1 保持原幅值。 readInput.F90 · 第 37 行"
 },
 {
  "title": "磁场几何 · EParallelHatSpec_bcdatFile",
  "url": "parameters.html#field-EParallelHatSpec_bcdatFile",
  "text": "geometryParameters EParallelHatSpec_bcdatFile character(len=200) \"\" 按物种指定平行电场时使用的 bcdat 数据文件。 readInput.F90 · 第 37 行"
 },
 {
  "title": "磁场几何 · Nperiods",
  "url": "parameters.html#field-Nperiods",
  "text": "geometryParameters Nperiods integer 0 整个环向包含的场周期数。读取 VMEC 时由 nfp 确定。 readInput.F90 · 第 37 行"
 },
 {
  "title": "磁场几何 · boozer_bmnc",
  "url": "parameters.html#field-boozer_bmnc",
  "text": "geometryParameters boozer_bmnc real[2D] 无显式初值 Boozer 场强余弦谱，按极向和环向模数索引。使用时须明确给出完整数组。 readInput.F90 · 第 38 行"
 },
 {
  "title": "磁场几何 · boozer_bmns",
  "url": "parameters.html#field-boozer_bmns",
  "text": "geometryParameters boozer_bmns real[2D] 无显式初值 Boozer 场强正弦谱，按极向和环向模数索引。使用时须明确给出完整数组。 readInput.F90 · 第 38 行"
 },
 {
  "title": "物种与剖面 · mHats",
  "url": "parameters.html#field-mHats",
  "text": "speciesParameters mHats real[1D] [1] 各动理学物种的质量除以参考质量。 readInput.F90 · 第 40 行"
 },
 {
  "title": "物种与剖面 · Zs",
  "url": "parameters.html#field-Zs",
  "text": "speciesParameters Zs real[1D] [1] 各动理学物种的带符号电荷数，电子为 −1。 readInput.F90 · 第 40 行"
 },
 {
  "title": "物种与剖面 · nHats",
  "url": "parameters.html#field-nHats",
  "text": "speciesParameters nHats real[1D] [1] 各动理学物种的归一化输入密度。存在 Φ₁ 时，该值是零阶 Boltzmann 因子的系数，与局域总密度的磁面平均须分开。 readInput.F90 · 第 40 行"
 },
 {
  "title": "物种与剖面 · THats",
  "url": "parameters.html#field-THats",
  "text": "speciesParameters THats real[1D] [1] 各动理学物种的温度除以参考温度。 readInput.F90 · 第 40 行"
 },
 {
  "title": "物种与剖面 · dNHatdpsiHats",
  "url": "parameters.html#field-dNHatdpsiHats",
  "text": "speciesParameters dNHatdpsiHats real[1D] [0] 各动理学物种归一化密度对 ψ̂ 的导数。 readInput.F90 · 第 41 行"
 },
 {
  "title": "物种与剖面 · dTHatdpsiHats",
  "url": "parameters.html#field-dTHatdpsiHats",
  "text": "speciesParameters dTHatdpsiHats real[1D] [0] 各动理学物种归一化温度对 ψ̂ 的导数。 readInput.F90 · 第 41 行"
 },
 {
  "title": "物种与剖面 · dNHatdpsiNs",
  "url": "parameters.html#field-dNHatdpsiNs",
  "text": "speciesParameters dNHatdpsiNs real[1D] [0] 各动理学物种归一化密度对 ψN 的导数。 readInput.F90 · 第 42 行"
 },
 {
  "title": "物种与剖面 · dTHatdpsiNs",
  "url": "parameters.html#field-dTHatdpsiNs",
  "text": "speciesParameters dTHatdpsiNs real[1D] [0] 各动理学物种归一化温度对 ψN 的导数。 readInput.F90 · 第 42 行"
 },
 {
  "title": "物种与剖面 · dNHatdrHats",
  "url": "parameters.html#field-dNHatdrHats",
  "text": "speciesParameters dNHatdrHats real[1D] [0] 各动理学物种归一化密度对 r̂ 的导数。 readInput.F90 · 第 43 行"
 },
 {
  "title": "物种与剖面 · dTHatdrHats",
  "url": "parameters.html#field-dTHatdrHats",
  "text": "speciesParameters dTHatdrHats real[1D] [0] 各动理学物种归一化温度对 r̂ 的导数。 readInput.F90 · 第 43 行"
 },
 {
  "title": "物种与剖面 · dNHatdrNs",
  "url": "parameters.html#field-dNHatdrNs",
  "text": "speciesParameters dNHatdrNs real[1D] [0] 各动理学物种归一化密度对 rN 的导数。 readInput.F90 · 第 48 行"
 },
 {
  "title": "物种与剖面 · dTHatdrNs",
  "url": "parameters.html#field-dTHatdrNs",
  "text": "speciesParameters dTHatdrNs real[1D] [0] 各动理学物种归一化温度对 rN 的导数。 readInput.F90 · 第 48 行"
 },
 {
  "title": "物种与剖面 · adiabaticZ",
  "url": "parameters.html#field-adiabaticZ",
  "text": "speciesParameters adiabaticZ real -1.0 绝热物种的带符号电荷数。 readInput.F90 · 第 49 行"
 },
 {
  "title": "物种与剖面 · adiabaticMHat",
  "url": "parameters.html#field-adiabaticMHat",
  "text": "speciesParameters adiabaticMHat real 5.446170214d-4 绝热物种的归一化质量。 readInput.F90 · 第 49 行"
 },
 {
  "title": "物种与剖面 · adiabaticNHat",
  "url": "parameters.html#field-adiabaticNHat",
  "text": "speciesParameters adiabaticNHat real 1.0 绝热物种的归一化磁面平均密度。 readInput.F90 · 第 50 行"
 },
 {
  "title": "物种与剖面 · adiabaticTHat",
  "url": "parameters.html#field-adiabaticTHat",
  "text": "speciesParameters adiabaticTHat real 1.0 绝热物种的归一化温度。 readInput.F90 · 第 50 行"
 },
 {
  "title": "物种与剖面 · withAdiabatic",
  "url": "parameters.html#field-withAdiabatic",
  "text": "speciesParameters withAdiabatic logical .false. 在准中性条件中加入绝热响应物种。 readInput.F90 · 第 51 行"
 },
 {
  "title": "物种与剖面 · NBIspecZ",
  "url": "parameters.html#field-NBIspecZ",
  "text": "speciesParameters NBIspecZ real 1.0 中性束注入产生的快离子的电荷数。 readInput.F90 · 第 54 行"
 },
 {
  "title": "物种与剖面 · NBIspecNHat",
  "url": "parameters.html#field-NBIspecNHat",
  "text": "speciesParameters NBIspecNHat real 0.0 快离子的归一化磁面平均密度。 readInput.F90 · 第 54 行"
 },
 {
  "title": "物种与剖面 · withNBIspec",
  "url": "parameters.html#field-withNBIspec",
  "text": "speciesParameters withNBIspec logical .false. 在准中性条件中计入中性束注入快离子的贡献。 readInput.F90 · 第 54 行"
 },
 {
  "title": "物理模型 · Delta",
  "url": "parameters.html#field-Delta",
  "text": "physicsParameters Delta real 4.5694d-3 参考回旋半径与参考长度之比。参考热速度取 √(2T̄/m̄)。 readInput.F90 · 第 57 行"
 },
 {
  "title": "物理模型 · alpha",
  "url": "parameters.html#field-alpha",
  "text": "physicsParameters alpha real 1.0 电势能尺度与热能尺度之比 eΦ̄/T̄。 readInput.F90 · 第 57 行"
 },
 {
  "title": "物理模型 · nu_n",
  "url": "parameters.html#field-nu_n",
  "text": "physicsParameters nu_n real 8.330d-3 归一化碰撞频率尺度，与选用的密度、温度和库仑对数一致。 readInput.F90 · 第 57 行"
 },
 {
  "title": "物理模型 · EParallelHat",
  "url": "parameters.html#field-EParallelHat",
  "text": "physicsParameters EParallelHat real 0 归一化感应平行电场驱动。非零时电流含感应贡献。 readInput.F90 · 第 57 行"
 },
 {
  "title": "物理模型 · EParallelHatSpec",
  "url": "parameters.html#field-EParallelHatSpec",
  "text": "physicsParameters EParallelHatSpec real[1D] 0 按物种指定的平行电场驱动。 readInput.F90 · 第 57 行"
 },
 {
  "title": "物理模型 · collisionOperator",
  "url": "parameters.html#field-collisionOperator",
  "text": "physicsParameters collisionOperator integer 0 0 为完整线性化 Fokker–Planck 算子，1 仅保留俯仰角散射。 readInput.F90 · 第 58 行"
 },
 {
  "title": "物理模型 · constraintScheme",
  "url": "parameters.html#field-constraintScheme",
  "text": "physicsParameters constraintScheme integer -1 消除动理学算子零空间的约束。−1 根据碰撞算子自动选择。 readInput.F90 · 第 58 行"
 },
 {
  "title": "物理模型 · includeXDotTerm",
  "url": "parameters.html#field-includeXDotTerm",
  "text": "physicsParameters includeXDotTerm logical .true. 保留速率方向的平流项。 readInput.F90 · 第 58 行"
 },
 {
  "title": "物理模型 · includeElectricFieldTermInXiDot",
  "url": "parameters.html#field-includeElectricFieldTermInXiDot",
  "text": "physicsParameters includeElectricFieldTermInXiDot logical .true. 保留径向电场对俯仰角变化率的贡献。 readInput.F90 · 第 59 行"
 },
 {
  "title": "物理模型 · useDKESExBDrift",
  "url": "parameters.html#field-useDKESExBDrift",
  "text": "physicsParameters useDKESExBDrift logical .false. 使用 DKES 无压缩 E×B 漂移近似。 readInput.F90 · 第 59 行"
 },
 {
  "title": "物理模型 · include_fDivVE_term",
  "url": "parameters.html#field-include_fDivVE_term",
  "text": "physicsParameters include_fDivVE_term logical .false. 上游已弃用，保留参数名以兼容历史输入。 readInput.F90 · 第 59 行"
 },
 {
  "title": "物理模型 · dPhiHatdpsiHat",
  "url": "parameters.html#field-dPhiHatdpsiHat",
  "text": "physicsParameters dPhiHatdpsiHat real 0 归一化磁面电势对 ψ̂ 的导数。 readInput.F90 · 第 60 行"
 },
 {
  "title": "物理模型 · dPhiHatdpsiN",
  "url": "parameters.html#field-dPhiHatdpsiN",
  "text": "physicsParameters dPhiHatdpsiN real 0 归一化磁面电势对 ψN 的导数。 readInput.F90 · 第 60 行"
 },
 {
  "title": "物理模型 · dPhiHatdrHat",
  "url": "parameters.html#field-dPhiHatdrHat",
  "text": "physicsParameters dPhiHatdrHat real 0 归一化磁面电势对 r̂ 的导数。 readInput.F90 · 第 60 行"
 },
 {
  "title": "物理模型 · dPhiHatdrN",
  "url": "parameters.html#field-dPhiHatdrN",
  "text": "physicsParameters dPhiHatdrN real 0 归一化磁面电势对 rN 的导数。 readInput.F90 · 第 60 行"
 },
 {
  "title": "物理模型 · Er",
  "url": "parameters.html#field-Er",
  "text": "physicsParameters Er real 0 归一化径向电场 −dΦ̂/dr̂。直接输入时梯度坐标取 4。 readInput.F90 · 第 60 行"
 },
 {
  "title": "物理模型 · includeTemperatureEquilibrationTerm",
  "url": "parameters.html#field-includeTemperatureEquilibrationTerm",
  "text": "physicsParameters includeTemperatureEquilibrationTerm logical .false. 在驱动中计入不同温度 Maxwell 分布之间的碰撞热交换。 readInput.F90 · 第 62 行"
 },
 {
  "title": "物理模型 · includePhi1",
  "url": "parameters.html#field-includePhi1",
  "text": "physicsParameters includePhi1 logical .false. 考虑面内静电势起伏 Φ₁。可联立求解准中性方程或读取外部场。 readInput.F90 · 第 62 行"
 },
 {
  "title": "物理模型 · includePhi1InCollisionOperator",
  "url": "parameters.html#field-includePhi1InCollisionOperator",
  "text": "physicsParameters includePhi1InCollisionOperator logical .false. 计入自洽 Φ₁ 引起的密度变化对碰撞算子的影响。读入外部 Φ₁ 时须关闭。 readInput.F90 · 第 62 行"
 },
 {
  "title": "物理模型 · nuPrime",
  "url": "parameters.html#field-nuPrime",
  "text": "physicsParameters nuPrime real 1 单能模式的无量纲碰撞率。 readInput.F90 · 第 70 行"
 },
 {
  "title": "物理模型 · EStar",
  "url": "parameters.html#field-EStar",
  "text": "physicsParameters EStar real 0 单能模式的无量纲径向电场参数。 readInput.F90 · 第 70 行"
 },
 {
  "title": "物理模型 · magneticDriftScheme",
  "url": "parameters.html#field-magneticDriftScheme",
  "text": "physicsParameters magneticDriftScheme integer 0 选择切向磁漂移模型，0 时关闭该项。 readInput.F90 · 第 70 行"
 },
 {
  "title": "物理模型 · includePhi1InKineticEquation",
  "url": "parameters.html#field-includePhi1InKineticEquation",
  "text": "physicsParameters includePhi1InKineticEquation logical .true. 在动理学方程中保留 Φ₁ 项，需要开启 includePhi1。 readInput.F90 · 第 70 行"
 },
 {
  "title": "物理模型 · quasineutralityOption",
  "url": "parameters.html#field-quasineutralityOption",
  "text": "physicsParameters quasineutralityOption integer 1 选择准中性方程。选项 2 采用 EUTERPE 形式并需要绝热物种。 readInput.F90 · 第 71 行"
 },
 {
  "title": "物理模型 · Krook",
  "url": "parameters.html#field-Krook",
  "text": "physicsParameters Krook real 0 碰撞项中的附加 Krook 系数，0 时关闭。 readInput.F90 · 第 71 行"
 },
 {
  "title": "物理模型 · externalPhi1Filename",
  "url": "parameters.html#field-externalPhi1Filename",
  "text": "physicsParameters externalPhi1Filename character(len=200) \"externalPhi1.h5\" 外部面内电势的 HDF5 文件路径。Phi1Hat 的 h5py 轴序为 Nzeta × Ntheta × NIterations，程序读取最后一条记录。 readInput.F90 · 第 71 行"
 },
 {
  "title": "物理模型 · readExternalPhi1",
  "url": "parameters.html#field-readExternalPhi1",
  "text": "physicsParameters readExternalPhi1 logical .false. 启用 includePhi1 时从文件读取 Φ₁，跳过自洽求解。外部角网格与计算网格不同时，按源网格周期作线性插值。 readInput.F90 · 第 71 行"
 },
 {
  "title": "分辨率与容差 · forceOddNthetaAndNzeta",
  "url": "parameters.html#field-forceOddNthetaAndNzeta",
  "text": "resolutionParameters forceOddNthetaAndNzeta logical .true. 将偶数角向网格点数增加 1。实际值以输出为准。 readInput.F90 · 第 73 行"
 },
 {
  "title": "分辨率与容差 · Ntheta",
  "url": "parameters.html#field-Ntheta",
  "text": "resolutionParameters Ntheta integer 15 一个极向周期内的角网格点数。 readInput.F90 · 第 74 行"
 },
 {
  "title": "分辨率与容差 · Nzeta",
  "url": "parameters.html#field-Nzeta",
  "text": "resolutionParameters Nzeta integer 15 一个场周期内的环向角网格点数。 readInput.F90 · 第 75 行"
 },
 {
  "title": "分辨率与容差 · Nxi",
  "url": "parameters.html#field-Nxi",
  "text": "resolutionParameters Nxi integer 16 分布函数的参考 Legendre 模数个数。统一截断时至少为 3，以保留二阶驱动。按速率截断时查 Nxi_for_x。 readInput.F90 · 第 76 行"
 },
 {
  "title": "分辨率与容差 · NL",
  "url": "parameters.html#field-NL",
  "text": "resolutionParameters NL integer 4 表示 Rosenbluth 势的 Legendre 模数个数。 readInput.F90 · 第 77 行"
 },
 {
  "title": "分辨率与容差 · Nx",
  "url": "parameters.html#field-Nx",
  "text": "resolutionParameters Nx integer 5 表示分布函数的速率网格点数。单能模式只用一个速率。 readInput.F90 · 第 78 行"
 },
 {
  "title": "分辨率与容差 · xMax",
  "url": "parameters.html#field-xMax",
  "text": "resolutionParameters xMax real 5.0 适用的有限速率域上限，速率按物种热速度归一化。 readInput.F90 · 第 79 行"
 },
 {
  "title": "分辨率与容差 · solverTolerance",
  "url": "parameters.html#field-solverTolerance",
  "text": "resolutionParameters solverTolerance real 1d-6 求解器容差。线性求解还复核未经预条件处理的残差。角度与速度离散误差需另做逐级加密检查。 readInput.F90 · 第 80 行"
 },
 {
  "title": "分辨率与容差 · NxPotentialsPerVth",
  "url": "parameters.html#field-NxPotentialsPerVth",
  "text": "resolutionParameters NxPotentialsPerVth real 40.0 独立 Rosenbluth 势网格每个热速度区间的点数。 readInput.F90 · 第 81 行"
 },
 {
  "title": "差分与线性代数 · useIterativeLinearSolver",
  "url": "parameters.html#field-useIterativeLinearSolver",
  "text": "otherNumericalParameters useIterativeLinearSolver logical .true. 开启时使用迭代线性求解，关闭时请求直接求解。 readInput.F90 · 第 84 行"
 },
 {
  "title": "差分与线性代数 · thetaDerivativeScheme",
  "url": "parameters.html#field-thetaDerivativeScheme",
  "text": "otherNumericalParameters thetaDerivativeScheme integer 2 极向导数。0 为谱配置，1 和 2 分别为三点与五点中心差分。 readInput.F90 · 第 84 行"
 },
 {
  "title": "差分与线性代数 · zetaDerivativeScheme",
  "url": "parameters.html#field-zetaDerivativeScheme",
  "text": "otherNumericalParameters zetaDerivativeScheme integer 2 环向导数。0 为谱配置，1 和 2 分别为三点与五点中心差分。 readInput.F90 · 第 84 行"
 },
 {
  "title": "差分与线性代数 · ExBDerivativeSchemeTheta",
  "url": "parameters.html#field-ExBDerivativeSchemeTheta",
  "text": "otherNumericalParameters ExBDerivativeSchemeTheta integer 0 E×B 漂移项的极向导数离散方案。 readInput.F90 · 第 85 行"
 },
 {
  "title": "差分与线性代数 · ExBDerivativeSchemeZeta",
  "url": "parameters.html#field-ExBDerivativeSchemeZeta",
  "text": "otherNumericalParameters ExBDerivativeSchemeZeta integer 0 E×B 漂移项的环向导数离散方案。 readInput.F90 · 第 85 行"
 },
 {
  "title": "差分与线性代数 · xDotDerivativeScheme",
  "url": "parameters.html#field-xDotDerivativeScheme",
  "text": "otherNumericalParameters xDotDerivativeScheme integer 0 电场驱动的速率平流项的导数。0 沿用碰撞项的导数矩阵，11 用低阶三对角差分。 readInput.F90 · 第 86 行"
 },
 {
  "title": "差分与线性代数 · xGridScheme",
  "url": "parameters.html#field-xGridScheme",
  "text": "otherNumericalParameters xGridScheme integer 5 选择分布函数的速率节点和插值方案。 readInput.F90 · 第 86 行"
 },
 {
  "title": "差分与线性代数 · whichParallelSolverToFactorPreconditioner",
  "url": "parameters.html#field-whichParallelSolverToFactorPreconditioner",
  "text": "otherNumericalParameters whichParallelSolverToFactorPreconditioner integer 1 预条件矩阵的并行分解后端。1 优先 MUMPS，2 请求 SuperLU_DIST，受 PETSc 构建选项限制。 readInput.F90 · 第 86 行"
 },
 {
  "title": "差分与线性代数 · PETSCPreallocationStrategy",
  "url": "parameters.html#field-PETSCPreallocationStrategy",
  "text": "otherNumericalParameters PETSCPreallocationStrategy integer 1 PETSc 稀疏矩阵的非零元预分配策略。 readInput.F90 · 第 87 行"
 },
 {
  "title": "差分与线性代数 · xPotentialsGridScheme",
  "url": "parameters.html#field-xPotentialsGridScheme",
  "text": "otherNumericalParameters xPotentialsGridScheme integer 2 选择 Rosenbluth 势的速率离散方案。 readInput.F90 · 第 87 行"
 },
 {
  "title": "差分与线性代数 · xGrid_k",
  "url": "parameters.html#field-xGrid_k",
  "text": "otherNumericalParameters xGrid_k real 0 速率正交多项式权函数 xᵏ exp(−x²) 的指数。多速率网格方案 1、5 要求 k 有限且大于 −1，方案 2、6 取 0。分布函数的指数因子仍为 exp(−x²)。 readInput.F90 · 第 87 行"
 },
 {
  "title": "差分与线性代数 · magneticDriftDerivativeScheme",
  "url": "parameters.html#field-magneticDriftDerivativeScheme",
  "text": "otherNumericalParameters magneticDriftDerivativeScheme integer 3 切向磁漂移的角向导数离散方案。 readInput.F90 · 第 87 行"
 },
 {
  "title": "差分与线性代数 · Nxi_for_x_option",
  "url": "parameters.html#field-Nxi_for_x_option",
  "text": "otherNumericalParameters Nxi_for_x_option integer 1 选择各速率点的 Legendre 模数。0 统一截断，1 和 2 分别线性和二次增加，3 允许超过 Nxi。 readInput.F90 · 第 88 行"
 },
 {
  "title": "预条件矩阵 · preconditioner_x",
  "url": "parameters.html#field-preconditioner_x",
  "text": "preconditionerOptions preconditioner_x integer 1 预条件矩阵在速率方向的简化方案。 readInput.F90 · 第 90 行"
 },
 {
  "title": "预条件矩阵 · preconditioner_x_min_L",
  "url": "parameters.html#field-preconditioner_x_min_L",
  "text": "preconditionerOptions preconditioner_x_min_L integer 0 启用速率方向预条件近似的最低 Legendre 阶数。 readInput.F90 · 第 90 行"
 },
 {
  "title": "预条件矩阵 · preconditioner_zeta",
  "url": "parameters.html#field-preconditioner_zeta",
  "text": "preconditionerOptions preconditioner_zeta integer 0 预条件矩阵在环向角方向的简化方案。 readInput.F90 · 第 90 行"
 },
 {
  "title": "预条件矩阵 · preconditioner_theta",
  "url": "parameters.html#field-preconditioner_theta",
  "text": "preconditionerOptions preconditioner_theta integer 0 预条件矩阵在极向角方向的简化方案。 readInput.F90 · 第 91 行"
 },
 {
  "title": "预条件矩阵 · preconditioner_xi",
  "url": "parameters.html#field-preconditioner_xi",
  "text": "preconditionerOptions preconditioner_xi integer 1 预条件矩阵中不同俯仰角模之间的耦合近似。 readInput.F90 · 第 91 行"
 },
 {
  "title": "预条件矩阵 · preconditioner_species",
  "url": "parameters.html#field-preconditioner_species",
  "text": "preconditionerOptions preconditioner_species integer 1 预条件矩阵中不同物种之间的碰撞耦合近似。 readInput.F90 · 第 91 行"
 },
 {
  "title": "预条件矩阵 · reusePreconditioner",
  "url": "parameters.html#field-reusePreconditioner",
  "text": "preconditionerOptions reusePreconditioner logical .true. 牛顿迭代间复用预条件矩阵。 readInput.F90 · 第 91 行"
 },
 {
  "title": "预条件矩阵 · preconditioner_theta_min_L",
  "url": "parameters.html#field-preconditioner_theta_min_L",
  "text": "preconditionerOptions preconditioner_theta_min_L integer 0 启用极向预条件近似的最低 Legendre 阶数。 readInput.F90 · 第 92 行"
 },
 {
  "title": "预条件矩阵 · preconditioner_zeta_min_L",
  "url": "parameters.html#field-preconditioner_zeta_min_L",
  "text": "preconditionerOptions preconditioner_zeta_min_L integer 0 启用环向预条件近似的最低 Legendre 阶数。 readInput.F90 · 第 92 行"
 },
 {
  "title": "预条件矩阵 · preconditioner_magnetic_drifts_max_L",
  "url": "parameters.html#field-preconditioner_magnetic_drifts_max_L",
  "text": "preconditionerOptions preconditioner_magnetic_drifts_max_L integer 2 预条件矩阵保留磁漂移项的最高 Legendre 阶数。 readInput.F90 · 第 92 行"
 },
 {
  "title": "分布函数导出 · export_full_f",
  "url": "parameters.html#field-export_full_f",
  "text": "export_f export_full_f logical .false. 导出总分布函数 f。 readInput.F90 · 第 94 行"
 },
 {
  "title": "分布函数导出 · export_delta_f",
  "url": "parameters.html#field-export_delta_f",
  "text": "export_f export_delta_f logical .false. 导出扣除最低阶 Maxwell 分布后的 δf。 readInput.F90 · 第 94 行"
 },
 {
  "title": "分布函数导出 · export_f_theta",
  "url": "parameters.html#field-export_f_theta",
  "text": "export_f export_f_theta real[1D] [0] 分布函数导出的极向角 θ坐标。 readInput.F90 · 第 94 行"
 },
 {
  "title": "分布函数导出 · export_f_zeta",
  "url": "parameters.html#field-export_f_zeta",
  "text": "export_f export_f_zeta real[1D] [0] 分布函数导出的环向角 ζ坐标。 readInput.F90 · 第 94 行"
 },
 {
  "title": "分布函数导出 · export_f_x",
  "url": "parameters.html#field-export_f_x",
  "text": "export_f export_f_x real[1D] [1] 分布函数导出的归一化速率 x坐标。 readInput.F90 · 第 94 行"
 },
 {
  "title": "分布函数导出 · export_f_xi",
  "url": "parameters.html#field-export_f_xi",
  "text": "export_f export_f_xi real[1D] [0] 分布函数导出的俯仰角余弦 ξ坐标。 readInput.F90 · 第 94 行"
 },
 {
  "title": "分布函数导出 · export_f_theta_option",
  "url": "parameters.html#field-export_f_theta_option",
  "text": "export_f export_f_theta_option integer 2 分布函数导出时选择极向角 θ网格的方式。 readInput.F90 · 第 95 行"
 },
 {
  "title": "分布函数导出 · export_f_zeta_option",
  "url": "parameters.html#field-export_f_zeta_option",
  "text": "export_f export_f_zeta_option integer 2 分布函数导出时选择环向角 ζ网格的方式。 readInput.F90 · 第 95 行"
 },
 {
  "title": "分布函数导出 · export_f_xi_option",
  "url": "parameters.html#field-export_f_xi_option",
  "text": "export_f export_f_xi_option integer 1 0 保留 Legendre 系数，1 将其重建到 export_f_xi 指定的俯仰角余弦节点。 readInput.F90 · 第 95 行"
 },
 {
  "title": "分布函数导出 · export_f_x_option",
  "url": "parameters.html#field-export_f_x_option",
  "text": "export_f export_f_x_option integer 0 分布函数导出时选择归一化速率 x网格的方式。 readInput.F90 · 第 95 行"
 },
 {
  "title": "伴随诊断 · adjointBootstrapOption",
  "url": "parameters.html#field-adjointBootstrapOption",
  "text": "adjointOptions adjointBootstrapOption logical .false. 计算自举电流的伴随灵敏度。 readInput.F90 · 第 97 行"
 },
 {
  "title": "伴随诊断 · adjointRadialCurrentOption",
  "url": "parameters.html#field-adjointRadialCurrentOption",
  "text": "adjointOptions adjointRadialCurrentOption logical .false. 计算径向电流的伴随灵敏度。 readInput.F90 · 第 97 行"
 },
 {
  "title": "伴随诊断 · adjointTotalHeatFluxOption",
  "url": "parameters.html#field-adjointTotalHeatFluxOption",
  "text": "adjointOptions adjointTotalHeatFluxOption logical .false. 计算所有物种总能量通量的伴随灵敏度。 readInput.F90 · 第 98 行"
 },
 {
  "title": "伴随诊断 · adjointHeatFluxOption",
  "url": "parameters.html#field-adjointHeatFluxOption",
  "text": "adjointOptions adjointHeatFluxOption logical[1D] 全 .false. 按物种选择能量通量灵敏度。 readInput.F90 · 第 98 行"
 },
 {
  "title": "伴随诊断 · adjointParticleFluxOption",
  "url": "parameters.html#field-adjointParticleFluxOption",
  "text": "adjointOptions adjointParticleFluxOption logical[1D] 全 .false. 按物种选择粒子通量灵敏度。 readInput.F90 · 第 98 行"
 },
 {
  "title": "伴随诊断 · nMinAdjoint",
  "url": "parameters.html#field-nMinAdjoint",
  "text": "adjointOptions nMinAdjoint integer 0 伴随计算采用的最低环向模数。 readInput.F90 · 第 99 行"
 },
 {
  "title": "伴随诊断 · mMinAdjoint",
  "url": "parameters.html#field-mMinAdjoint",
  "text": "adjointOptions mMinAdjoint integer 0 伴随计算采用的最低极向模数。 readInput.F90 · 第 99 行"
 },
 {
  "title": "伴随诊断 · nMaxAdjoint",
  "url": "parameters.html#field-nMaxAdjoint",
  "text": "adjointOptions nMaxAdjoint integer 0 伴随计算采用的最高环向模数。 readInput.F90 · 第 100 行"
 },
 {
  "title": "伴随诊断 · mMaxAdjoint",
  "url": "parameters.html#field-mMaxAdjoint",
  "text": "adjointOptions mMaxAdjoint integer 0 伴随计算采用的最高极向模数。 readInput.F90 · 第 100 行"
 },
 {
  "title": "伴随诊断 · adjointParallelFlowOption",
  "url": "parameters.html#field-adjointParallelFlowOption",
  "text": "adjointOptions adjointParallelFlowOption logical[1D] 全 .false. 按物种选择平行流灵敏度。 readInput.F90 · 第 100 行"
 },
 {
  "title": "伴随诊断 · discreteAdjointOption",
  "url": "parameters.html#field-discreteAdjointOption",
  "text": "adjointOptions discreteAdjointOption logical .true. 选择离散伴随或连续伴随形式。 readInput.F90 · 第 100 行"
 },
 {
  "title": "伴随诊断 · debugAdjoint",
  "url": "parameters.html#field-debugAdjoint",
  "text": "adjointOptions debugAdjoint logical .false. 用有限差分对照伴随灵敏度。 readInput.F90 · 第 101 行"
 },
 {
  "title": "伴随诊断 · deltaLambda",
  "url": "parameters.html#field-deltaLambda",
  "text": "adjointOptions deltaLambda real 1.d-4 伴随调试中施加的参数扰动步长。 readInput.F90 · 第 101 行"
 },
 {
  "title": "运行与状态 · RHSMode",
  "url": "outputs.html#field-RHSMode",
  "text": "运行与状态 RHSMode 整数 标量 1 求单个驱动响应，2 求单物种 3×3 输运矩阵，3 求单能 2×2 矩阵，4 和 5 分别计算固定电场与双极电场下的伴随灵敏度。 writeHDF5Output.F90 · 第 180 行"
 },
 {
  "title": "运行与状态 · integerToRepresentTrue",
  "url": "outputs.html#field-integerToRepresentTrue",
  "text": "运行与状态 integerToRepresentTrue 整数 标量 表示真值的整数。读取逻辑量时显式比较。 writeHDF5Output.F90 · 第 413 行"
 },
 {
  "title": "运行与状态 · integerToRepresentFalse",
  "url": "outputs.html#field-integerToRepresentFalse",
  "text": "运行与状态 integerToRepresentFalse 整数 标量 表示假值的整数。该值可能非零。 writeHDF5Output.F90 · 第 415 行"
 },
 {
  "title": "运行与状态 · NIterations",
  "url": "outputs.html#field-NIterations",
  "text": "运行与状态 NIterations 整数 标量 输出中已写入的诊断迭代数。与线性求解器迭代次数分开记录。 writeHDF5Output.F90 · 第 421 行"
 },
 {
  "title": "运行与状态 · elapsed time (s)",
  "url": "outputs.html#field-elapsed-time--s-",
  "text": "运行与状态 elapsed time (s) float64 Niter 写入该次诊断时记录的耗时，单位为秒。 writeHDF5Output.F90 · 第 776 行"
 },
 {
  "title": "运行与状态 · finished",
  "url": "outputs.html#field-finished",
  "text": "运行与状态 finished 整数 标量 程序结束标志。还需核对求解状态、双极性残差和网格收敛。 writeHDF5Output.F90 · 第 1168 行"
 },
 {
  "title": "运行与状态 · didNonlinearCalculationConverge",
  "url": "outputs.html#field-didNonlinearCalculationConverge",
  "text": "运行与状态 didNonlinearCalculationConverge 整数 标量 自洽 Φ₁ 的非线性求解是否收敛。 writeHDF5Output.F90 · 第 1174 行"
 },
 {
  "title": "运行与状态 · input.namelist",
  "url": "outputs.html#field-input-namelist",
  "text": "运行与状态 input.namelist 字符串 1 记录输入文本。长文件可能截断，归档时保留原始输入。 writeHDF5Output.F90 · 第 1301 行"
 },
 {
  "title": "物种与梯度 · Nspecies",
  "url": "outputs.html#field-Nspecies",
  "text": "物种与梯度 Nspecies 整数 标量 动理学物种数。与 Zs、nHats、THats 的排列顺序对应。 writeHDF5Output.F90 · 第 182 行"
 },
 {
  "title": "物种与梯度 · Zs",
  "url": "outputs.html#field-Zs",
  "text": "物种与梯度 Zs float64 Nspecies 各动理学物种的带符号电荷数，电子为 −1。 writeHDF5Output.F90 · 第 314 行"
 },
 {
  "title": "物种与梯度 · mHats",
  "url": "outputs.html#field-mHats",
  "text": "物种与梯度 mHats float64 Nspecies 各动理学物种的质量除以参考质量。 writeHDF5Output.F90 · 第 315 行"
 },
 {
  "title": "物种与梯度 · THats",
  "url": "outputs.html#field-THats",
  "text": "物种与梯度 THats float64 Nspecies 各动理学物种的温度除以参考温度。 writeHDF5Output.F90 · 第 316 行"
 },
 {
  "title": "物种与梯度 · nHats",
  "url": "outputs.html#field-nHats",
  "text": "物种与梯度 nHats float64 Nspecies 各动理学物种的归一化输入密度。存在 Φ₁ 时，该值是零阶 Boltzmann 因子的系数，与局域总密度的磁面平均须分开。 writeHDF5Output.F90 · 第 317 行"
 },
 {
  "title": "物种与梯度 · withAdiabatic",
  "url": "outputs.html#field-withAdiabatic",
  "text": "物种与梯度 withAdiabatic 逻辑整数 标量 在准中性条件中加入绝热响应物种。 writeHDF5Output.F90 · 第 321 行"
 },
 {
  "title": "物种与梯度 · adiabaticZ",
  "url": "outputs.html#field-adiabaticZ",
  "text": "物种与梯度 adiabaticZ float64 标量 绝热物种的带符号电荷数。 writeHDF5Output.F90 · 第 323 行"
 },
 {
  "title": "物种与梯度 · adiabaticMHat",
  "url": "outputs.html#field-adiabaticMHat",
  "text": "物种与梯度 adiabaticMHat float64 标量 绝热物种的归一化质量。 writeHDF5Output.F90 · 第 324 行"
 },
 {
  "title": "物种与梯度 · adiabaticNHat",
  "url": "outputs.html#field-adiabaticNHat",
  "text": "物种与梯度 adiabaticNHat float64 标量 绝热物种的归一化磁面平均密度。 writeHDF5Output.F90 · 第 325 行"
 },
 {
  "title": "物种与梯度 · adiabaticTHat",
  "url": "outputs.html#field-adiabaticTHat",
  "text": "物种与梯度 adiabaticTHat float64 标量 绝热物种的归一化温度。 writeHDF5Output.F90 · 第 326 行"
 },
 {
  "title": "物种与梯度 · withNBIspec",
  "url": "outputs.html#field-withNBIspec",
  "text": "物种与梯度 withNBIspec 逻辑整数 标量 在准中性条件中计入中性束注入快离子的贡献。 writeHDF5Output.F90 · 第 331 行"
 },
 {
  "title": "物种与梯度 · NBIspecZ",
  "url": "outputs.html#field-NBIspecZ",
  "text": "物种与梯度 NBIspecZ float64 标量 中性束注入产生的快离子的电荷数。 writeHDF5Output.F90 · 第 333 行"
 },
 {
  "title": "物种与梯度 · NBIspecNHat",
  "url": "outputs.html#field-NBIspecNHat",
  "text": "物种与梯度 NBIspecNHat float64 标量 快离子的归一化磁面平均密度。 writeHDF5Output.F90 · 第 334 行"
 },
 {
  "title": "物种与梯度 · dTHatdpsiHat",
  "url": "outputs.html#field-dTHatdpsiHat",
  "text": "物种与梯度 dTHatdpsiHat float64 Nspecies 各动理学物种归一化温度对 ψ̂ 的导数。 writeHDF5Output.F90 · 第 368 行"
 },
 {
  "title": "物种与梯度 · dTHatdpsiN",
  "url": "outputs.html#field-dTHatdpsiN",
  "text": "物种与梯度 dTHatdpsiN float64 Nspecies 各动理学物种归一化温度对 ψN 的导数。 writeHDF5Output.F90 · 第 369 行"
 },
 {
  "title": "物种与梯度 · dTHatdrHat",
  "url": "outputs.html#field-dTHatdrHat",
  "text": "物种与梯度 dTHatdrHat float64 Nspecies 各动理学物种归一化温度对 r̂ 的导数。 writeHDF5Output.F90 · 第 370 行"
 },
 {
  "title": "物种与梯度 · dTHatdrN",
  "url": "outputs.html#field-dTHatdrN",
  "text": "物种与梯度 dTHatdrN float64 Nspecies 各动理学物种归一化温度对 rN 的导数。 writeHDF5Output.F90 · 第 371 行"
 },
 {
  "title": "物种与梯度 · dnHatdpsiHat",
  "url": "outputs.html#field-dnHatdpsiHat",
  "text": "物种与梯度 dnHatdpsiHat float64 Nspecies 各动理学物种归一化密度对 ψ̂ 的导数。 writeHDF5Output.F90 · 第 373 行"
 },
 {
  "title": "物种与梯度 · dnHatdpsiN",
  "url": "outputs.html#field-dnHatdpsiN",
  "text": "物种与梯度 dnHatdpsiN float64 Nspecies 各动理学物种归一化密度对 ψN 的导数。 writeHDF5Output.F90 · 第 374 行"
 },
 {
  "title": "物种与梯度 · dnHatdrHat",
  "url": "outputs.html#field-dnHatdrHat",
  "text": "物种与梯度 dnHatdrHat float64 Nspecies 各动理学物种归一化密度对 r̂ 的导数。 writeHDF5Output.F90 · 第 375 行"
 },
 {
  "title": "物种与梯度 · dnHatdrN",
  "url": "outputs.html#field-dnHatdrN",
  "text": "物种与梯度 dnHatdrN float64 Nspecies 各动理学物种归一化密度对 rN 的导数。 writeHDF5Output.F90 · 第 376 行"
 },
 {
  "title": "网格与数值 · Ntheta",
  "url": "outputs.html#field-Ntheta",
  "text": "网格与数值 Ntheta 整数 标量 一个极向周期内的角网格点数。 writeHDF5Output.F90 · 第 183 行"
 },
 {
  "title": "网格与数值 · Nzeta",
  "url": "outputs.html#field-Nzeta",
  "text": "网格与数值 Nzeta 整数 标量 一个场周期内的环向角网格点数。 writeHDF5Output.F90 · 第 184 行"
 },
 {
  "title": "网格与数值 · Nxi",
  "url": "outputs.html#field-Nxi",
  "text": "网格与数值 Nxi 整数 标量 分布函数的参考 Legendre 模数个数。统一截断时至少为 3，以保留二阶驱动。按速率截断时查 Nxi_for_x。 writeHDF5Output.F90 · 第 185 行"
 },
 {
  "title": "网格与数值 · NL",
  "url": "outputs.html#field-NL",
  "text": "网格与数值 NL 整数 标量 表示 Rosenbluth 势的 Legendre 模数个数。 writeHDF5Output.F90 · 第 187 行"
 },
 {
  "title": "网格与数值 · Nx",
  "url": "outputs.html#field-Nx",
  "text": "网格与数值 Nx 整数 标量 表示分布函数的速率网格点数。单能模式只用一个速率。 writeHDF5Output.F90 · 第 189 行"
 },
 {
  "title": "网格与数值 · NxPotentialsPerVth",
  "url": "outputs.html#field-NxPotentialsPerVth",
  "text": "网格与数值 NxPotentialsPerVth float64 标量 独立 Rosenbluth 势网格每个热速度区间的点数。 writeHDF5Output.F90 · 第 190 行"
 },
 {
  "title": "网格与数值 · xMax",
  "url": "outputs.html#field-xMax",
  "text": "网格与数值 xMax float64 标量 适用的有限速率域上限，速率按物种热速度归一化。 writeHDF5Output.F90 · 第 191 行"
 },
 {
  "title": "网格与数值 · solverTolerance",
  "url": "outputs.html#field-solverTolerance",
  "text": "网格与数值 solverTolerance float64 标量 求解器容差。线性求解还复核未经预条件处理的残差。角度与速度离散误差需另做逐级加密检查。 writeHDF5Output.F90 · 第 192 行"
 },
 {
  "title": "网格与数值 · theta",
  "url": "outputs.html#field-theta",
  "text": "网格与数值 theta float64 Ntheta 极向角网格，单位为弧度。 writeHDF5Output.F90 · 第 193 行"
 },
 {
  "title": "网格与数值 · zeta",
  "url": "outputs.html#field-zeta",
  "text": "网格与数值 zeta float64 Nzeta 一个场周期内的环向角网格，单位为弧度。 writeHDF5Output.F90 · 第 195 行"
 },
 {
  "title": "网格与数值 · x",
  "url": "outputs.html#field-x",
  "text": "网格与数值 x float64 Nx 按各物种热速度归一化的速率节点。 writeHDF5Output.F90 · 第 197 行"
 },
 {
  "title": "网格与数值 · Nxi_for_x",
  "url": "outputs.html#field-Nxi_for_x",
  "text": "网格与数值 Nxi_for_x 整数 Nx 各速率节点实际保留的 Legendre 模数个数。 writeHDF5Output.F90 · 第 199 行"
 },
 {
  "title": "网格与数值 · thetaDerivativeScheme",
  "url": "outputs.html#field-thetaDerivativeScheme",
  "text": "网格与数值 thetaDerivativeScheme 整数 标量 极向导数。0 为谱配置，1 和 2 分别为三点与五点中心差分。 writeHDF5Output.F90 · 第 208 行"
 },
 {
  "title": "网格与数值 · zetaDerivativeScheme",
  "url": "outputs.html#field-zetaDerivativeScheme",
  "text": "网格与数值 zetaDerivativeScheme 整数 标量 环向导数。0 为谱配置，1 和 2 分别为三点与五点中心差分。 writeHDF5Output.F90 · 第 209 行"
 },
 {
  "title": "网格与数值 · ExBDerivativeSchemeTheta",
  "url": "outputs.html#field-ExBDerivativeSchemeTheta",
  "text": "网格与数值 ExBDerivativeSchemeTheta 整数 标量 E×B 漂移项的极向导数离散方案。 writeHDF5Output.F90 · 第 210 行"
 },
 {
  "title": "网格与数值 · ExBDerivativeSchemeZeta",
  "url": "outputs.html#field-ExBDerivativeSchemeZeta",
  "text": "网格与数值 ExBDerivativeSchemeZeta 整数 标量 E×B 漂移项的环向导数离散方案。 writeHDF5Output.F90 · 第 211 行"
 },
 {
  "title": "网格与数值 · magneticDriftDerivativeScheme",
  "url": "outputs.html#field-magneticDriftDerivativeScheme",
  "text": "网格与数值 magneticDriftDerivativeScheme 整数 标量 切向磁漂移的角向导数离散方案。 writeHDF5Output.F90 · 第 212 行"
 },
 {
  "title": "网格与数值 · xGridScheme",
  "url": "outputs.html#field-xGridScheme",
  "text": "网格与数值 xGridScheme 整数 标量 选择分布函数的速率节点和插值方案。 writeHDF5Output.F90 · 第 213 行"
 },
 {
  "title": "网格与数值 · xGrid_k",
  "url": "outputs.html#field-xGrid_k",
  "text": "网格与数值 xGrid_k float64 标量 速率正交多项式权函数 xᵏ exp(−x²) 的指数。多速率网格方案 1、5 要求 k 有限且大于 −1，方案 2、6 取 0。分布函数的指数因子仍为 exp(−x²)。 writeHDF5Output.F90 · 第 214 行"
 },
 {
  "title": "网格与数值 · xPotentialsGridScheme",
  "url": "outputs.html#field-xPotentialsGridScheme",
  "text": "网格与数值 xPotentialsGridScheme 整数 标量 选择 Rosenbluth 势的速率离散方案。 writeHDF5Output.F90 · 第 215 行"
 },
 {
  "title": "网格与数值 · pointAtX0",
  "url": "outputs.html#field-pointAtX0",
  "text": "网格与数值 pointAtX0 逻辑整数 标量 速率网格是否包含原点。 writeHDF5Output.F90 · 第 216 行"
 },
 {
  "title": "网格与数值 · Nxi_for_x_option",
  "url": "outputs.html#field-Nxi_for_x_option",
  "text": "网格与数值 Nxi_for_x_option 整数 标量 选择各速率点的 Legendre 模数。0 统一截断，1 和 2 分别线性和二次增加，3 允许超过 Nxi。 writeHDF5Output.F90 · 第 217 行"
 },
 {
  "title": "网格与数值 · preconditioner_species",
  "url": "outputs.html#field-preconditioner_species",
  "text": "网格与数值 preconditioner_species 整数 标量 预条件矩阵中不同物种之间的碰撞耦合近似。 writeHDF5Output.F90 · 第 218 行"
 },
 {
  "title": "网格与数值 · preconditioner_x",
  "url": "outputs.html#field-preconditioner_x",
  "text": "网格与数值 preconditioner_x 整数 标量 预条件矩阵在速率方向的简化方案。 writeHDF5Output.F90 · 第 219 行"
 },
 {
  "title": "网格与数值 · preconditioner_x_min_L",
  "url": "outputs.html#field-preconditioner_x_min_L",
  "text": "网格与数值 preconditioner_x_min_L 整数 标量 启用速率方向预条件近似的最低 Legendre 阶数。 writeHDF5Output.F90 · 第 220 行"
 },
 {
  "title": "网格与数值 · preconditioner_xi",
  "url": "outputs.html#field-preconditioner_xi",
  "text": "网格与数值 preconditioner_xi 整数 标量 预条件矩阵中不同俯仰角模之间的耦合近似。 writeHDF5Output.F90 · 第 221 行"
 },
 {
  "title": "网格与数值 · preconditioner_theta",
  "url": "outputs.html#field-preconditioner_theta",
  "text": "网格与数值 preconditioner_theta 整数 标量 预条件矩阵在极向角方向的简化方案。 writeHDF5Output.F90 · 第 222 行"
 },
 {
  "title": "网格与数值 · preconditioner_zeta",
  "url": "outputs.html#field-preconditioner_zeta",
  "text": "网格与数值 preconditioner_zeta 整数 标量 预条件矩阵在环向角方向的简化方案。 writeHDF5Output.F90 · 第 223 行"
 },
 {
  "title": "网格与数值 · preconditioner_magnetic_drifts_max_L",
  "url": "outputs.html#field-preconditioner_magnetic_drifts_max_L",
  "text": "网格与数值 preconditioner_magnetic_drifts_max_L 整数 标量 预条件矩阵保留磁漂移项的最高 Legendre 阶数。 writeHDF5Output.F90 · 第 224 行"
 },
 {
  "title": "网格与数值 · reusePreconditioner",
  "url": "outputs.html#field-reusePreconditioner",
  "text": "网格与数值 reusePreconditioner 逻辑整数 标量 牛顿迭代间复用预条件矩阵。 writeHDF5Output.F90 · 第 225 行"
 },
 {
  "title": "网格与数值 · useIterativeLinearSolver",
  "url": "outputs.html#field-useIterativeLinearSolver",
  "text": "网格与数值 useIterativeLinearSolver 逻辑整数 标量 开启时使用迭代线性求解，关闭时请求直接求解。 writeHDF5Output.F90 · 第 420 行"
 },
 {
  "title": "几何与坐标 · geometryScheme",
  "url": "outputs.html#field-geometryScheme",
  "text": "几何与坐标 geometryScheme 整数 标量 磁几何来源。1 用解析场，2 至 4 用内置构型，5 读取 VMEC wout，11 至 13 使用 Boozer 数据。 writeHDF5Output.F90 · 第 201 行"
 },
 {
  "title": "几何与坐标 · uHatAvailable",
  "url": "outputs.html#field-uHatAvailable",
  "text": "几何与坐标 uHatAvailable 逻辑整数 标量 Boozer 几何辅助量 uHat 在整个角网格上是否有限。VMEC 分支取假。 writeHDF5Output.F90 · 第 204 行"
 },
 {
  "title": "几何与坐标 · DHat",
  "url": "outputs.html#field-DHat",
  "text": "几何与坐标 DHat float64 Nzeta × Ntheta 坐标逆雅可比 ∇ψ̂·(∇θ×∇ζ)，保留坐标取向。 writeHDF5Output.F90 · 第 229 行"
 },
 {
  "title": "几何与坐标 · BHat",
  "url": "outputs.html#field-BHat",
  "text": "几何与坐标 BHat float64 Nzeta × Ntheta 归一化磁场强度 |B|/B̄。 writeHDF5Output.F90 · 第 231 行"
 },
 {
  "title": "几何与坐标 · dBHatdpsiHat",
  "url": "outputs.html#field-dBHatdpsiHat",
  "text": "几何与坐标 dBHatdpsiHat float64 Nzeta × Ntheta 场强对 ψ̂ 的偏导数。 writeHDF5Output.F90 · 第 233 行"
 },
 {
  "title": "几何与坐标 · dBHatdtheta",
  "url": "outputs.html#field-dBHatdtheta",
  "text": "几何与坐标 dBHatdtheta float64 Nzeta × Ntheta 场强对 θ 的偏导数。 writeHDF5Output.F90 · 第 234 行"
 },
 {
  "title": "几何与坐标 · dBHatdzeta",
  "url": "outputs.html#field-dBHatdzeta",
  "text": "几何与坐标 dBHatdzeta float64 Nzeta × Ntheta 场强对 ζ 的偏导数。 writeHDF5Output.F90 · 第 235 行"
 },
 {
  "title": "几何与坐标 · BDotCurlB",
  "url": "outputs.html#field-BDotCurlB",
  "text": "几何与坐标 BDotCurlB float64 Nzeta × Ntheta 磁场与其旋度的点积，以 B̄²/R̄ 归一化。 writeHDF5Output.F90 · 第 236 行"
 },
 {
  "title": "几何与坐标 · uHat",
  "url": "outputs.html#field-uHat",
  "text": "几何与坐标 uHat float64 Nzeta × Ntheta 用于新经典环向黏滞诊断的几何辅助量。读取前检查 uHatAvailable。 writeHDF5Output.F90 · 第 238 行"
 },
 {
  "title": "几何与坐标 · BHat_sub_psi",
  "url": "outputs.html#field-BHat_sub_psi",
  "text": "几何与坐标 BHat_sub_psi float64 Nzeta × Ntheta 磁场的ψ̂方向协变分量。 writeHDF5Output.F90 · 第 241 行"
 },
 {
  "title": "几何与坐标 · dBHat_sub_psi_dtheta",
  "url": "outputs.html#field-dBHat_sub_psi_dtheta",
  "text": "几何与坐标 dBHat_sub_psi_dtheta float64 Nzeta × Ntheta 磁场的ψ̂方向协变分量对 θ 的偏导数。 writeHDF5Output.F90 · 第 243 行"
 },
 {
  "title": "几何与坐标 · dBHat_sub_psi_dzeta",
  "url": "outputs.html#field-dBHat_sub_psi_dzeta",
  "text": "几何与坐标 dBHat_sub_psi_dzeta float64 Nzeta × Ntheta 磁场的ψ̂方向协变分量对 ζ 的偏导数。 writeHDF5Output.F90 · 第 244 行"
 },
 {
  "title": "几何与坐标 · BHat_sub_theta",
  "url": "outputs.html#field-BHat_sub_theta",
  "text": "几何与坐标 BHat_sub_theta float64 Nzeta × Ntheta 磁场的θ方向协变分量。 writeHDF5Output.F90 · 第 246 行"
 },
 {
  "title": "几何与坐标 · dBHat_sub_theta_dpsiHat",
  "url": "outputs.html#field-dBHat_sub_theta_dpsiHat",
  "text": "几何与坐标 dBHat_sub_theta_dpsiHat float64 Nzeta × Ntheta 磁场的θ方向协变分量对 ψ̂ 的偏导数。 writeHDF5Output.F90 · 第 248 行"
 },
 {
  "title": "几何与坐标 · dBHat_sub_theta_dzeta",
  "url": "outputs.html#field-dBHat_sub_theta_dzeta",
  "text": "几何与坐标 dBHat_sub_theta_dzeta float64 Nzeta × Ntheta 磁场的θ方向协变分量对 ζ 的偏导数。 writeHDF5Output.F90 · 第 249 行"
 },
 {
  "title": "几何与坐标 · BHat_sub_zeta",
  "url": "outputs.html#field-BHat_sub_zeta",
  "text": "几何与坐标 BHat_sub_zeta float64 Nzeta × Ntheta 磁场的ζ方向协变分量。 writeHDF5Output.F90 · 第 251 行"
 },
 {
  "title": "几何与坐标 · dBHat_sub_zeta_dpsiHat",
  "url": "outputs.html#field-dBHat_sub_zeta_dpsiHat",
  "text": "几何与坐标 dBHat_sub_zeta_dpsiHat float64 Nzeta × Ntheta 磁场的ζ方向协变分量对 ψ̂ 的偏导数。 writeHDF5Output.F90 · 第 253 行"
 },
 {
  "title": "几何与坐标 · dBHat_sub_zeta_dtheta",
  "url": "outputs.html#field-dBHat_sub_zeta_dtheta",
  "text": "几何与坐标 dBHat_sub_zeta_dtheta float64 Nzeta × Ntheta 磁场的ζ方向协变分量对 θ 的偏导数。 writeHDF5Output.F90 · 第 254 行"
 },
 {
  "title": "几何与坐标 · BHat_sup_theta",
  "url": "outputs.html#field-BHat_sup_theta",
  "text": "几何与坐标 BHat_sup_theta float64 Nzeta × Ntheta 磁场的θ方向逆变分量。 writeHDF5Output.F90 · 第 256 行"
 },
 {
  "title": "几何与坐标 · dBHat_sup_theta_dpsiHat",
  "url": "outputs.html#field-dBHat_sup_theta_dpsiHat",
  "text": "几何与坐标 dBHat_sup_theta_dpsiHat float64 Nzeta × Ntheta 磁场的θ方向逆变分量对 ψ̂ 的偏导数。 writeHDF5Output.F90 · 第 258 行"
 },
 {
  "title": "几何与坐标 · dBHat_sup_theta_dzeta",
  "url": "outputs.html#field-dBHat_sup_theta_dzeta",
  "text": "几何与坐标 dBHat_sup_theta_dzeta float64 Nzeta × Ntheta 磁场的θ方向逆变分量对 ζ 的偏导数。 writeHDF5Output.F90 · 第 259 行"
 },
 {
  "title": "几何与坐标 · BHat_sup_zeta",
  "url": "outputs.html#field-BHat_sup_zeta",
  "text": "几何与坐标 BHat_sup_zeta float64 Nzeta × Ntheta 磁场的ζ方向逆变分量。 writeHDF5Output.F90 · 第 261 行"
 },
 {
  "title": "几何与坐标 · dBHat_sup_zeta_dpsiHat",
  "url": "outputs.html#field-dBHat_sup_zeta_dpsiHat",
  "text": "几何与坐标 dBHat_sup_zeta_dpsiHat float64 Nzeta × Ntheta 磁场的ζ方向逆变分量对 ψ̂ 的偏导数。 writeHDF5Output.F90 · 第 263 行"
 },
 {
  "title": "几何与坐标 · dBHat_sup_zeta_dtheta",
  "url": "outputs.html#field-dBHat_sup_zeta_dtheta",
  "text": "几何与坐标 dBHat_sup_zeta_dtheta float64 Nzeta × Ntheta 磁场的ζ方向逆变分量对 θ 的偏导数。 writeHDF5Output.F90 · 第 264 行"
 },
 {
  "title": "几何与坐标 · gpsiHatpsiHat",
  "url": "outputs.html#field-gpsiHatpsiHat",
  "text": "几何与坐标 gpsiHatpsiHat float64 Nzeta × Ntheta 归一化逆变度规分量 |∇ψ̂|²。由 VMEC 平衡或含磁面形状的 .bc 数据计算。 writeHDF5Output.F90 · 第 266 行"
 },
 {
  "title": "几何与坐标 · B0OverBBar",
  "url": "outputs.html#field-B0OverBBar",
  "text": "几何与坐标 B0OverBBar float64 标量 参考磁场 B₀ 与归一化磁场之比。 writeHDF5Output.F90 · 第 268 行"
 },
 {
  "title": "几何与坐标 · inputRadialCoordinate",
  "url": "outputs.html#field-inputRadialCoordinate",
  "text": "几何与坐标 inputRadialCoordinate 整数 标量 选择目标磁面的坐标。0 用 ψ̂，1 用 ψN，2 用 r̂，3 用 rN。 writeHDF5Output.F90 · 第 270 行"
 },
 {
  "title": "几何与坐标 · inputRadialCoordinateForGradients",
  "url": "outputs.html#field-inputRadialCoordinateForGradients",
  "text": "几何与坐标 inputRadialCoordinateForGradients 整数 标量 梯度坐标采用 0 至 3 的同一映射。取 4 时输入对 r̂ 的密度、温度导数和 Er。 writeHDF5Output.F90 · 第 271 行"
 },
 {
  "title": "几何与坐标 · psiHat",
  "url": "outputs.html#field-psiHat",
  "text": "几何与坐标 psiHat float64 标量 实际磁面的归一化环向磁通坐标 ψ̂。 writeHDF5Output.F90 · 第 273 行"
 },
 {
  "title": "几何与坐标 · psiN",
  "url": "outputs.html#field-psiN",
  "text": "几何与坐标 psiN float64 标量 实际磁面的磁通分数 ψN = ψ̂/ψ̂a。 writeHDF5Output.F90 · 第 274 行"
 },
 {
  "title": "几何与坐标 · rHat",
  "url": "outputs.html#field-rHat",
  "text": "几何与坐标 rHat float64 标量 实际归一化半径 r̂ = â·rN。 writeHDF5Output.F90 · 第 275 行"
 },
 {
  "title": "几何与坐标 · rN",
  "url": "outputs.html#field-rN",
  "text": "几何与坐标 rN float64 标量 实际相对半径 rN = √ψN。 writeHDF5Output.F90 · 第 276 行"
 },
 {
  "title": "几何与坐标 · aHat",
  "url": "outputs.html#field-aHat",
  "text": "几何与坐标 aHat float64 标量 有效小半径除以参考长度。VMEC 模式由平衡给出。 writeHDF5Output.F90 · 第 278 行"
 },
 {
  "title": "几何与坐标 · psiAHat",
  "url": "outputs.html#field-psiAHat",
  "text": "几何与坐标 psiAHat float64 标量 边界环向磁通除以 2π 后的归一化值，保留方向符号。 writeHDF5Output.F90 · 第 279 行"
 },
 {
  "title": "几何与坐标 · GHat",
  "url": "outputs.html#field-GHat",
  "text": "几何与坐标 GHat float64 标量 Boozer 坐标下磁场的归一化环向协变分量。 writeHDF5Output.F90 · 第 280 行"
 },
 {
  "title": "几何与坐标 · IHat",
  "url": "outputs.html#field-IHat",
  "text": "几何与坐标 IHat float64 标量 Boozer 坐标下磁场的归一化极向协变分量。 writeHDF5Output.F90 · 第 281 行"
 },
 {
  "title": "几何与坐标 · iota",
  "url": "outputs.html#field-iota",
  "text": "几何与坐标 iota float64 标量 旋转变换 ι，即安全因子 q 的倒数。 writeHDF5Output.F90 · 第 282 行"
 },
 {
  "title": "几何与坐标 · diotadpsiHat",
  "url": "outputs.html#field-diotadpsiHat",
  "text": "几何与坐标 diotadpsiHat float64 标量 旋转变换对 ψ̂ 的导数，仅部分几何与漂移模型使用。 writeHDF5Output.F90 · 第 283 行"
 },
 {
  "title": "几何与坐标 · coordinateSystem",
  "url": "outputs.html#field-coordinateSystem",
  "text": "几何与坐标 coordinateSystem 整数 标量 磁面角坐标系。1 为 Boozer，2 为 VMEC。 writeHDF5Output.F90 · 第 284 行"
 },
 {
  "title": "几何与坐标 · force0RadialCurrentInEquilibrium",
  "url": "outputs.html#field-force0RadialCurrentInEquilibrium",
  "text": "几何与坐标 force0RadialCurrentInEquilibrium 逻辑整数 标量 是否对背景平衡采用零径向电流条件。 writeHDF5Output.F90 · 第 286 行"
 },
 {
  "title": "几何与坐标 · epsilon_t",
  "url": "outputs.html#field-epsilon_t",
  "text": "几何与坐标 epsilon_t float64 标量 解析磁场模型中 cos θ 项的相对幅值。 writeHDF5Output.F90 · 第 292 行"
 },
 {
  "title": "几何与坐标 · epsilon_h",
  "url": "outputs.html#field-epsilon_h",
  "text": "几何与坐标 epsilon_h float64 标量 解析模型中螺旋余弦项的相对幅值。 writeHDF5Output.F90 · 第 293 行"
 },
 {
  "title": "几何与坐标 · epsilon_antisymm",
  "url": "outputs.html#field-epsilon_antisymm",
  "text": "几何与坐标 epsilon_antisymm float64 标量 解析模型中反对称正弦项的相对幅值。 writeHDF5Output.F90 · 第 294 行"
 },
 {
  "title": "几何与坐标 · helicity_n",
  "url": "outputs.html#field-helicity_n",
  "text": "几何与坐标 helicity_n 整数 标量 螺旋余弦项的带符号环向模数。符号决定螺旋方向，场周期数取正值。 writeHDF5Output.F90 · 第 295 行"
 },
 {
  "title": "几何与坐标 · helicity_l",
  "url": "outputs.html#field-helicity_l",
  "text": "几何与坐标 helicity_l 整数 标量 螺旋余弦项的极向模数。 writeHDF5Output.F90 · 第 296 行"
 },
 {
  "title": "几何与坐标 · helicity_antisymm_n",
  "url": "outputs.html#field-helicity_antisymm_n",
  "text": "几何与坐标 helicity_antisymm_n 整数 标量 反对称正弦项的带符号环向模数。两项螺旋谐波都存在时，场周期数取两个环向模数绝对值的最大公约数。 writeHDF5Output.F90 · 第 297 行"
 },
 {
  "title": "几何与坐标 · helicity_antisymm_l",
  "url": "outputs.html#field-helicity_antisymm_l",
  "text": "几何与坐标 helicity_antisymm_l 整数 标量 反对称正弦项的极向模数。 writeHDF5Output.F90 · 第 298 行"
 },
 {
  "title": "几何与坐标 · rippleScale",
  "url": "outputs.html#field-rippleScale",
  "text": "几何与坐标 rippleScale float64 标量 非轴对称或偏离准对称的谐波缩放系数。1 保持原幅值。 writeHDF5Output.F90 · 第 301 行"
 },
 {
  "title": "几何与坐标 · NPeriods",
  "url": "outputs.html#field-NPeriods",
  "text": "几何与坐标 NPeriods 整数 标量 整个环向包含的场周期数。读取 VMEC 时由 nfp 确定。 writeHDF5Output.F90 · 第 302 行"
 },
 {
  "title": "几何与坐标 · VPrimeHat",
  "url": "outputs.html#field-VPrimeHat",
  "text": "几何与坐标 VPrimeHat float64 标量 角向求积权重除以 DHat 后求和，带有坐标方向符号。 writeHDF5Output.F90 · 第 417 行"
 },
 {
  "title": "几何与坐标 · FSABHat2",
  "url": "outputs.html#field-FSABHat2",
  "text": "几何与坐标 FSABHat2 float64 标量 归一化磁场强度平方的磁面平均。 writeHDF5Output.F90 · 第 418 行"
 },
 {
  "title": "新经典输运 · NTVAvailable",
  "url": "outputs.html#field-NTVAvailable",
  "text": "新经典输运 NTVAvailable 逻辑整数 标量 是否有有限的新经典环向黏滞几何核，且至少一个速率节点保留二阶 Legendre 模。VMEC 分支取假。 writeHDF5Output.F90 · 第 202 行"
 },
 {
  "title": "新经典输运 · particleFluxBeforeSurfaceIntegral_vm0",
  "url": "outputs.html#field-particleFluxBeforeSurfaceIntegral_vm0",
  "text": "新经典输运 particleFluxBeforeSurfaceIntegral_vm0 float64 Nzeta × Ntheta × Nspecies × Niter 磁面积分前的粒子通量被积量，取背景分布的磁漂移贡献。 writeHDF5Output.F90 · 第 582 行"
 },
 {
  "title": "新经典输运 · particleFluxBeforeSurfaceIntegral_vm",
  "url": "outputs.html#field-particleFluxBeforeSurfaceIntegral_vm",
  "text": "新经典输运 particleFluxBeforeSurfaceIntegral_vm float64 Nzeta × Ntheta × Nspecies × Niter 磁面积分前的粒子通量被积量，取总分布的磁漂移贡献。 writeHDF5Output.F90 · 第 585 行"
 },
 {
  "title": "新经典输运 · particleFluxBeforeSurfaceIntegral_vE0",
  "url": "outputs.html#field-particleFluxBeforeSurfaceIntegral_vE0",
  "text": "新经典输运 particleFluxBeforeSurfaceIntegral_vE0 float64 Nzeta × Ntheta × Nspecies × Niter 磁面积分前的粒子通量被积量，取背景分布的 E×B 漂移贡献。 writeHDF5Output.F90 · 第 588 行"
 },
 {
  "title": "新经典输运 · particleFluxBeforeSurfaceIntegral_vE",
  "url": "outputs.html#field-particleFluxBeforeSurfaceIntegral_vE",
  "text": "新经典输运 particleFluxBeforeSurfaceIntegral_vE float64 Nzeta × Ntheta × Nspecies × Niter 磁面积分前的粒子通量被积量，取总分布的 E×B 漂移贡献。 writeHDF5Output.F90 · 第 591 行"
 },
 {
  "title": "新经典输运 · momentumFluxBeforeSurfaceIntegral_vm0",
  "url": "outputs.html#field-momentumFluxBeforeSurfaceIntegral_vm0",
  "text": "新经典输运 momentumFluxBeforeSurfaceIntegral_vm0 float64 Nzeta × Ntheta × Nspecies × Niter 磁面积分前的磁场强度加权的平行动量通量被积量，取背景分布的磁漂移贡献。 writeHDF5Output.F90 · 第 594 行"
 },
 {
  "title": "新经典输运 · momentumFluxBeforeSurfaceIntegral_vm",
  "url": "outputs.html#field-momentumFluxBeforeSurfaceIntegral_vm",
  "text": "新经典输运 momentumFluxBeforeSurfaceIntegral_vm float64 Nzeta × Ntheta × Nspecies × Niter 磁面积分前的磁场强度加权的平行动量通量被积量，取总分布的磁漂移贡献。 writeHDF5Output.F90 · 第 597 行"
 },
 {
  "title": "新经典输运 · momentumFluxBeforeSurfaceIntegral_vE0",
  "url": "outputs.html#field-momentumFluxBeforeSurfaceIntegral_vE0",
  "text": "新经典输运 momentumFluxBeforeSurfaceIntegral_vE0 float64 Nzeta × Ntheta × Nspecies × Niter 磁面积分前的磁场强度加权的平行动量通量被积量，取背景分布的 E×B 漂移贡献。 writeHDF5Output.F90 · 第 600 行"
 },
 {
  "title": "新经典输运 · momentumFluxBeforeSurfaceIntegral_vE",
  "url": "outputs.html#field-momentumFluxBeforeSurfaceIntegral_vE",
  "text": "新经典输运 momentumFluxBeforeSurfaceIntegral_vE float64 Nzeta × Ntheta × Nspecies × Niter 磁面积分前的磁场强度加权的平行动量通量被积量，取总分布的 E×B 漂移贡献。 writeHDF5Output.F90 · 第 603 行"
 },
 {
  "title": "新经典输运 · heatFluxBeforeSurfaceIntegral_vm0",
  "url": "outputs.html#field-heatFluxBeforeSurfaceIntegral_vm0",
  "text": "新经典输运 heatFluxBeforeSurfaceIntegral_vm0 float64 Nzeta × Ntheta × Nspecies × Niter 磁面积分前的能量通量被积量，取背景分布的磁漂移贡献。 writeHDF5Output.F90 · 第 606 行"
 },
 {
  "title": "新经典输运 · heatFluxBeforeSurfaceIntegral_vm",
  "url": "outputs.html#field-heatFluxBeforeSurfaceIntegral_vm",
  "text": "新经典输运 heatFluxBeforeSurfaceIntegral_vm float64 Nzeta × Ntheta × Nspecies × Niter 磁面积分前的能量通量被积量，取总分布的磁漂移贡献。 writeHDF5Output.F90 · 第 609 行"
 },
 {
  "title": "新经典输运 · heatFluxBeforeSurfaceIntegral_vE0",
  "url": "outputs.html#field-heatFluxBeforeSurfaceIntegral_vE0",
  "text": "新经典输运 heatFluxBeforeSurfaceIntegral_vE0 float64 Nzeta × Ntheta × Nspecies × Niter 磁面积分前的能量通量被积量，取背景分布的 E×B 漂移贡献。 writeHDF5Output.F90 · 第 612 行"
 },
 {
  "title": "新经典输运 · heatFluxBeforeSurfaceIntegral_vE",
  "url": "outputs.html#field-heatFluxBeforeSurfaceIntegral_vE",
  "text": "新经典输运 heatFluxBeforeSurfaceIntegral_vE float64 Nzeta × Ntheta × Nspecies × Niter 磁面积分前的能量通量被积量，取总分布的 E×B 漂移贡献。 writeHDF5Output.F90 · 第 615 行"
 },
 {
  "title": "新经典输运 · NTVBeforeSurfaceIntegral",
  "url": "outputs.html#field-NTVBeforeSurfaceIntegral",
  "text": "新经典输运 NTVBeforeSurfaceIntegral float64 Nzeta × Ntheta × Nspecies × Niter 磁面积分前的新经典环向黏滞被积量。NTVAvailable 为假时取 NaN。 writeHDF5Output.F90 · 第 618 行"
 },
 {
  "title": "新经典输运 · particleFlux_vm0_psiHat",
  "url": "outputs.html#field-particleFlux_vm0_psiHat",
  "text": "新经典输运 particleFlux_vm0_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的粒子通量，采用背景分布的磁漂移。 writeHDF5Output.F90 · 第 640 行"
 },
 {
  "title": "新经典输运 · particleFlux_vm0_psiN",
  "url": "outputs.html#field-particleFlux_vm0_psiN",
  "text": "新经典输运 particleFlux_vm0_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的粒子通量，采用背景分布的磁漂移。 writeHDF5Output.F90 · 第 641 行"
 },
 {
  "title": "新经典输运 · particleFlux_vm0_rHat",
  "url": "outputs.html#field-particleFlux_vm0_rHat",
  "text": "新经典输运 particleFlux_vm0_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的粒子通量，采用背景分布的磁漂移。 writeHDF5Output.F90 · 第 642 行"
 },
 {
  "title": "新经典输运 · particleFlux_vm0_rN",
  "url": "outputs.html#field-particleFlux_vm0_rN",
  "text": "新经典输运 particleFlux_vm0_rN float64 Nspecies × Niter 沿 ∇rN 投影的粒子通量，采用背景分布的磁漂移。 writeHDF5Output.F90 · 第 643 行"
 },
 {
  "title": "新经典输运 · particleFlux_vm_psiHat",
  "url": "outputs.html#field-particleFlux_vm_psiHat",
  "text": "新经典输运 particleFlux_vm_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的粒子通量，采用总分布的磁漂移。 writeHDF5Output.F90 · 第 645 行"
 },
 {
  "title": "新经典输运 · particleFlux_vm_psiN",
  "url": "outputs.html#field-particleFlux_vm_psiN",
  "text": "新经典输运 particleFlux_vm_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的粒子通量，采用总分布的磁漂移。 writeHDF5Output.F90 · 第 646 行"
 },
 {
  "title": "新经典输运 · particleFlux_vm_rHat",
  "url": "outputs.html#field-particleFlux_vm_rHat",
  "text": "新经典输运 particleFlux_vm_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的粒子通量，采用总分布的磁漂移。 writeHDF5Output.F90 · 第 647 行"
 },
 {
  "title": "新经典输运 · particleFlux_vm_rN",
  "url": "outputs.html#field-particleFlux_vm_rN",
  "text": "新经典输运 particleFlux_vm_rN float64 Nspecies × Niter 沿 ∇rN 投影的粒子通量，采用总分布的磁漂移。 writeHDF5Output.F90 · 第 648 行"
 },
 {
  "title": "新经典输运 · particleFlux_vm_psiHat_vs_x",
  "url": "outputs.html#field-particleFlux_vm_psiHat_vs_x",
  "text": "新经典输运 particleFlux_vm_psiHat_vs_x float64 Nx × Nspecies × Niter 各速率节点对沿 ∇ψ̂ 投影的粒子通量的加权贡献。 writeHDF5Output.F90 · 第 650 行"
 },
 {
  "title": "新经典输运 · particleFlux_vE0_psiHat",
  "url": "outputs.html#field-particleFlux_vE0_psiHat",
  "text": "新经典输运 particleFlux_vE0_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的粒子通量，采用背景分布的 E×B 漂移。 writeHDF5Output.F90 · 第 653 行"
 },
 {
  "title": "新经典输运 · particleFlux_vE0_psiN",
  "url": "outputs.html#field-particleFlux_vE0_psiN",
  "text": "新经典输运 particleFlux_vE0_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的粒子通量，采用背景分布的 E×B 漂移。 writeHDF5Output.F90 · 第 654 行"
 },
 {
  "title": "新经典输运 · particleFlux_vE0_rHat",
  "url": "outputs.html#field-particleFlux_vE0_rHat",
  "text": "新经典输运 particleFlux_vE0_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的粒子通量，采用背景分布的 E×B 漂移。 writeHDF5Output.F90 · 第 655 行"
 },
 {
  "title": "新经典输运 · particleFlux_vE0_rN",
  "url": "outputs.html#field-particleFlux_vE0_rN",
  "text": "新经典输运 particleFlux_vE0_rN float64 Nspecies × Niter 沿 ∇rN 投影的粒子通量，采用背景分布的 E×B 漂移。 writeHDF5Output.F90 · 第 656 行"
 },
 {
  "title": "新经典输运 · particleFlux_vE_psiHat",
  "url": "outputs.html#field-particleFlux_vE_psiHat",
  "text": "新经典输运 particleFlux_vE_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的粒子通量，采用总分布的 E×B 漂移。 writeHDF5Output.F90 · 第 658 行"
 },
 {
  "title": "新经典输运 · particleFlux_vE_psiN",
  "url": "outputs.html#field-particleFlux_vE_psiN",
  "text": "新经典输运 particleFlux_vE_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的粒子通量，采用总分布的 E×B 漂移。 writeHDF5Output.F90 · 第 659 行"
 },
 {
  "title": "新经典输运 · particleFlux_vE_rHat",
  "url": "outputs.html#field-particleFlux_vE_rHat",
  "text": "新经典输运 particleFlux_vE_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的粒子通量，采用总分布的 E×B 漂移。 writeHDF5Output.F90 · 第 660 行"
 },
 {
  "title": "新经典输运 · particleFlux_vE_rN",
  "url": "outputs.html#field-particleFlux_vE_rN",
  "text": "新经典输运 particleFlux_vE_rN float64 Nspecies × Niter 沿 ∇rN 投影的粒子通量，采用总分布的 E×B 漂移。 writeHDF5Output.F90 · 第 661 行"
 },
 {
  "title": "新经典输运 · particleFlux_vd1_psiHat",
  "url": "outputs.html#field-particleFlux_vd1_psiHat",
  "text": "新经典输运 particleFlux_vd1_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的粒子通量，采用vm 和 vE0 之和。 writeHDF5Output.F90 · 第 663 行"
 },
 {
  "title": "新经典输运 · particleFlux_vd1_psiN",
  "url": "outputs.html#field-particleFlux_vd1_psiN",
  "text": "新经典输运 particleFlux_vd1_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的粒子通量，采用vm 和 vE0 之和。 writeHDF5Output.F90 · 第 664 行"
 },
 {
  "title": "新经典输运 · particleFlux_vd1_rHat",
  "url": "outputs.html#field-particleFlux_vd1_rHat",
  "text": "新经典输运 particleFlux_vd1_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的粒子通量，采用vm 和 vE0 之和。 writeHDF5Output.F90 · 第 665 行"
 },
 {
  "title": "新经典输运 · particleFlux_vd1_rN",
  "url": "outputs.html#field-particleFlux_vd1_rN",
  "text": "新经典输运 particleFlux_vd1_rN float64 Nspecies × Niter 沿 ∇rN 投影的粒子通量，采用vm 和 vE0 之和。 writeHDF5Output.F90 · 第 666 行"
 },
 {
  "title": "新经典输运 · particleFlux_vd_psiHat",
  "url": "outputs.html#field-particleFlux_vd_psiHat",
  "text": "新经典输运 particleFlux_vd_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的粒子通量，采用vm 和 vE 之和。 writeHDF5Output.F90 · 第 668 行"
 },
 {
  "title": "新经典输运 · particleFlux_vd_psiN",
  "url": "outputs.html#field-particleFlux_vd_psiN",
  "text": "新经典输运 particleFlux_vd_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的粒子通量，采用vm 和 vE 之和。 writeHDF5Output.F90 · 第 669 行"
 },
 {
  "title": "新经典输运 · particleFlux_vd_rHat",
  "url": "outputs.html#field-particleFlux_vd_rHat",
  "text": "新经典输运 particleFlux_vd_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的粒子通量，采用vm 和 vE 之和。 writeHDF5Output.F90 · 第 670 行"
 },
 {
  "title": "新经典输运 · particleFlux_vd_rN",
  "url": "outputs.html#field-particleFlux_vd_rN",
  "text": "新经典输运 particleFlux_vd_rN float64 Nspecies × Niter 沿 ∇rN 投影的粒子通量，采用vm 和 vE 之和。 writeHDF5Output.F90 · 第 671 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vm0_psiHat",
  "url": "outputs.html#field-momentumFlux_vm0_psiHat",
  "text": "新经典输运 momentumFlux_vm0_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的磁场强度加权的平行动量通量，采用背景分布的磁漂移。 writeHDF5Output.F90 · 第 682 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vm0_psiN",
  "url": "outputs.html#field-momentumFlux_vm0_psiN",
  "text": "新经典输运 momentumFlux_vm0_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的磁场强度加权的平行动量通量，采用背景分布的磁漂移。 writeHDF5Output.F90 · 第 683 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vm0_rHat",
  "url": "outputs.html#field-momentumFlux_vm0_rHat",
  "text": "新经典输运 momentumFlux_vm0_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的磁场强度加权的平行动量通量，采用背景分布的磁漂移。 writeHDF5Output.F90 · 第 684 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vm0_rN",
  "url": "outputs.html#field-momentumFlux_vm0_rN",
  "text": "新经典输运 momentumFlux_vm0_rN float64 Nspecies × Niter 沿 ∇rN 投影的磁场强度加权的平行动量通量，采用背景分布的磁漂移。 writeHDF5Output.F90 · 第 685 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vm_psiHat",
  "url": "outputs.html#field-momentumFlux_vm_psiHat",
  "text": "新经典输运 momentumFlux_vm_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的磁场强度加权的平行动量通量，采用总分布的磁漂移。 writeHDF5Output.F90 · 第 687 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vm_psiN",
  "url": "outputs.html#field-momentumFlux_vm_psiN",
  "text": "新经典输运 momentumFlux_vm_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的磁场强度加权的平行动量通量，采用总分布的磁漂移。 writeHDF5Output.F90 · 第 688 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vm_rHat",
  "url": "outputs.html#field-momentumFlux_vm_rHat",
  "text": "新经典输运 momentumFlux_vm_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的磁场强度加权的平行动量通量，采用总分布的磁漂移。 writeHDF5Output.F90 · 第 689 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vm_rN",
  "url": "outputs.html#field-momentumFlux_vm_rN",
  "text": "新经典输运 momentumFlux_vm_rN float64 Nspecies × Niter 沿 ∇rN 投影的磁场强度加权的平行动量通量，采用总分布的磁漂移。 writeHDF5Output.F90 · 第 690 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vE0_psiHat",
  "url": "outputs.html#field-momentumFlux_vE0_psiHat",
  "text": "新经典输运 momentumFlux_vE0_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的磁场强度加权的平行动量通量，采用背景分布的 E×B 漂移。 writeHDF5Output.F90 · 第 693 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vE0_psiN",
  "url": "outputs.html#field-momentumFlux_vE0_psiN",
  "text": "新经典输运 momentumFlux_vE0_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的磁场强度加权的平行动量通量，采用背景分布的 E×B 漂移。 writeHDF5Output.F90 · 第 694 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vE0_rHat",
  "url": "outputs.html#field-momentumFlux_vE0_rHat",
  "text": "新经典输运 momentumFlux_vE0_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的磁场强度加权的平行动量通量，采用背景分布的 E×B 漂移。 writeHDF5Output.F90 · 第 695 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vE0_rN",
  "url": "outputs.html#field-momentumFlux_vE0_rN",
  "text": "新经典输运 momentumFlux_vE0_rN float64 Nspecies × Niter 沿 ∇rN 投影的磁场强度加权的平行动量通量，采用背景分布的 E×B 漂移。 writeHDF5Output.F90 · 第 696 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vE_psiHat",
  "url": "outputs.html#field-momentumFlux_vE_psiHat",
  "text": "新经典输运 momentumFlux_vE_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的磁场强度加权的平行动量通量，采用总分布的 E×B 漂移。 writeHDF5Output.F90 · 第 698 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vE_psiN",
  "url": "outputs.html#field-momentumFlux_vE_psiN",
  "text": "新经典输运 momentumFlux_vE_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的磁场强度加权的平行动量通量，采用总分布的 E×B 漂移。 writeHDF5Output.F90 · 第 699 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vE_rHat",
  "url": "outputs.html#field-momentumFlux_vE_rHat",
  "text": "新经典输运 momentumFlux_vE_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的磁场强度加权的平行动量通量，采用总分布的 E×B 漂移。 writeHDF5Output.F90 · 第 700 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vE_rN",
  "url": "outputs.html#field-momentumFlux_vE_rN",
  "text": "新经典输运 momentumFlux_vE_rN float64 Nspecies × Niter 沿 ∇rN 投影的磁场强度加权的平行动量通量，采用总分布的 E×B 漂移。 writeHDF5Output.F90 · 第 701 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vd1_psiHat",
  "url": "outputs.html#field-momentumFlux_vd1_psiHat",
  "text": "新经典输运 momentumFlux_vd1_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的磁场强度加权的平行动量通量，采用vm 和 vE0 之和。 writeHDF5Output.F90 · 第 703 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vd1_psiN",
  "url": "outputs.html#field-momentumFlux_vd1_psiN",
  "text": "新经典输运 momentumFlux_vd1_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的磁场强度加权的平行动量通量，采用vm 和 vE0 之和。 writeHDF5Output.F90 · 第 704 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vd1_rHat",
  "url": "outputs.html#field-momentumFlux_vd1_rHat",
  "text": "新经典输运 momentumFlux_vd1_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的磁场强度加权的平行动量通量，采用vm 和 vE0 之和。 writeHDF5Output.F90 · 第 705 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vd1_rN",
  "url": "outputs.html#field-momentumFlux_vd1_rN",
  "text": "新经典输运 momentumFlux_vd1_rN float64 Nspecies × Niter 沿 ∇rN 投影的磁场强度加权的平行动量通量，采用vm 和 vE0 之和。 writeHDF5Output.F90 · 第 706 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vd_psiHat",
  "url": "outputs.html#field-momentumFlux_vd_psiHat",
  "text": "新经典输运 momentumFlux_vd_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的磁场强度加权的平行动量通量，采用vm 和 vE 之和。 writeHDF5Output.F90 · 第 708 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vd_psiN",
  "url": "outputs.html#field-momentumFlux_vd_psiN",
  "text": "新经典输运 momentumFlux_vd_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的磁场强度加权的平行动量通量，采用vm 和 vE 之和。 writeHDF5Output.F90 · 第 709 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vd_rHat",
  "url": "outputs.html#field-momentumFlux_vd_rHat",
  "text": "新经典输运 momentumFlux_vd_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的磁场强度加权的平行动量通量，采用vm 和 vE 之和。 writeHDF5Output.F90 · 第 710 行"
 },
 {
  "title": "新经典输运 · momentumFlux_vd_rN",
  "url": "outputs.html#field-momentumFlux_vd_rN",
  "text": "新经典输运 momentumFlux_vd_rN float64 Nspecies × Niter 沿 ∇rN 投影的磁场强度加权的平行动量通量，采用vm 和 vE 之和。 writeHDF5Output.F90 · 第 711 行"
 },
 {
  "title": "新经典输运 · heatFlux_vm0_psiHat",
  "url": "outputs.html#field-heatFlux_vm0_psiHat",
  "text": "新经典输运 heatFlux_vm0_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的能量通量，采用背景分布的磁漂移。 writeHDF5Output.F90 · 第 714 行"
 },
 {
  "title": "新经典输运 · heatFlux_vm0_psiN",
  "url": "outputs.html#field-heatFlux_vm0_psiN",
  "text": "新经典输运 heatFlux_vm0_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的能量通量，采用背景分布的磁漂移。 writeHDF5Output.F90 · 第 715 行"
 },
 {
  "title": "新经典输运 · heatFlux_vm0_rHat",
  "url": "outputs.html#field-heatFlux_vm0_rHat",
  "text": "新经典输运 heatFlux_vm0_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的能量通量，采用背景分布的磁漂移。 writeHDF5Output.F90 · 第 716 行"
 },
 {
  "title": "新经典输运 · heatFlux_vm0_rN",
  "url": "outputs.html#field-heatFlux_vm0_rN",
  "text": "新经典输运 heatFlux_vm0_rN float64 Nspecies × Niter 沿 ∇rN 投影的能量通量，采用背景分布的磁漂移。 writeHDF5Output.F90 · 第 717 行"
 },
 {
  "title": "新经典输运 · heatFlux_vm_psiHat",
  "url": "outputs.html#field-heatFlux_vm_psiHat",
  "text": "新经典输运 heatFlux_vm_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的能量通量，采用总分布的磁漂移。 writeHDF5Output.F90 · 第 719 行"
 },
 {
  "title": "新经典输运 · heatFlux_vm_psiN",
  "url": "outputs.html#field-heatFlux_vm_psiN",
  "text": "新经典输运 heatFlux_vm_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的能量通量，采用总分布的磁漂移。 writeHDF5Output.F90 · 第 720 行"
 },
 {
  "title": "新经典输运 · heatFlux_vm_rHat",
  "url": "outputs.html#field-heatFlux_vm_rHat",
  "text": "新经典输运 heatFlux_vm_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的能量通量，采用总分布的磁漂移。 writeHDF5Output.F90 · 第 721 行"
 },
 {
  "title": "新经典输运 · heatFlux_vm_rN",
  "url": "outputs.html#field-heatFlux_vm_rN",
  "text": "新经典输运 heatFlux_vm_rN float64 Nspecies × Niter 沿 ∇rN 投影的能量通量，采用总分布的磁漂移。 writeHDF5Output.F90 · 第 722 行"
 },
 {
  "title": "新经典输运 · heatFlux_vm_psiHat_vs_x",
  "url": "outputs.html#field-heatFlux_vm_psiHat_vs_x",
  "text": "新经典输运 heatFlux_vm_psiHat_vs_x float64 Nx × Nspecies × Niter 各速率节点对沿 ∇ψ̂ 投影的能量通量的加权贡献。 writeHDF5Output.F90 · 第 724 行"
 },
 {
  "title": "新经典输运 · heatFlux_vE0_psiHat",
  "url": "outputs.html#field-heatFlux_vE0_psiHat",
  "text": "新经典输运 heatFlux_vE0_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的能量通量，采用背景分布的 E×B 漂移。 writeHDF5Output.F90 · 第 727 行"
 },
 {
  "title": "新经典输运 · heatFlux_vE0_psiN",
  "url": "outputs.html#field-heatFlux_vE0_psiN",
  "text": "新经典输运 heatFlux_vE0_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的能量通量，采用背景分布的 E×B 漂移。 writeHDF5Output.F90 · 第 728 行"
 },
 {
  "title": "新经典输运 · heatFlux_vE0_rHat",
  "url": "outputs.html#field-heatFlux_vE0_rHat",
  "text": "新经典输运 heatFlux_vE0_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的能量通量，采用背景分布的 E×B 漂移。 writeHDF5Output.F90 · 第 729 行"
 },
 {
  "title": "新经典输运 · heatFlux_vE0_rN",
  "url": "outputs.html#field-heatFlux_vE0_rN",
  "text": "新经典输运 heatFlux_vE0_rN float64 Nspecies × Niter 沿 ∇rN 投影的能量通量，采用背景分布的 E×B 漂移。 writeHDF5Output.F90 · 第 730 行"
 },
 {
  "title": "新经典输运 · heatFlux_vE_psiHat",
  "url": "outputs.html#field-heatFlux_vE_psiHat",
  "text": "新经典输运 heatFlux_vE_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的能量通量，采用总分布的 E×B 漂移。 writeHDF5Output.F90 · 第 732 行"
 },
 {
  "title": "新经典输运 · heatFlux_vE_psiN",
  "url": "outputs.html#field-heatFlux_vE_psiN",
  "text": "新经典输运 heatFlux_vE_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的能量通量，采用总分布的 E×B 漂移。 writeHDF5Output.F90 · 第 733 行"
 },
 {
  "title": "新经典输运 · heatFlux_vE_rHat",
  "url": "outputs.html#field-heatFlux_vE_rHat",
  "text": "新经典输运 heatFlux_vE_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的能量通量，采用总分布的 E×B 漂移。 writeHDF5Output.F90 · 第 734 行"
 },
 {
  "title": "新经典输运 · heatFlux_vE_rN",
  "url": "outputs.html#field-heatFlux_vE_rN",
  "text": "新经典输运 heatFlux_vE_rN float64 Nspecies × Niter 沿 ∇rN 投影的能量通量，采用总分布的 E×B 漂移。 writeHDF5Output.F90 · 第 735 行"
 },
 {
  "title": "新经典输运 · heatFlux_vd1_psiHat",
  "url": "outputs.html#field-heatFlux_vd1_psiHat",
  "text": "新经典输运 heatFlux_vd1_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的能量通量，采用vm 和 vE0 之和。 writeHDF5Output.F90 · 第 737 行"
 },
 {
  "title": "新经典输运 · heatFlux_vd1_psiN",
  "url": "outputs.html#field-heatFlux_vd1_psiN",
  "text": "新经典输运 heatFlux_vd1_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的能量通量，采用vm 和 vE0 之和。 writeHDF5Output.F90 · 第 738 行"
 },
 {
  "title": "新经典输运 · heatFlux_vd1_rHat",
  "url": "outputs.html#field-heatFlux_vd1_rHat",
  "text": "新经典输运 heatFlux_vd1_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的能量通量，采用vm 和 vE0 之和。 writeHDF5Output.F90 · 第 739 行"
 },
 {
  "title": "新经典输运 · heatFlux_vd1_rN",
  "url": "outputs.html#field-heatFlux_vd1_rN",
  "text": "新经典输运 heatFlux_vd1_rN float64 Nspecies × Niter 沿 ∇rN 投影的能量通量，采用vm 和 vE0 之和。 writeHDF5Output.F90 · 第 740 行"
 },
 {
  "title": "新经典输运 · heatFlux_vd_psiHat",
  "url": "outputs.html#field-heatFlux_vd_psiHat",
  "text": "新经典输运 heatFlux_vd_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的能量通量，采用vm 和 vE 之和。 writeHDF5Output.F90 · 第 742 行"
 },
 {
  "title": "新经典输运 · heatFlux_vd_psiN",
  "url": "outputs.html#field-heatFlux_vd_psiN",
  "text": "新经典输运 heatFlux_vd_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的能量通量，采用vm 和 vE 之和。 writeHDF5Output.F90 · 第 743 行"
 },
 {
  "title": "新经典输运 · heatFlux_vd_rHat",
  "url": "outputs.html#field-heatFlux_vd_rHat",
  "text": "新经典输运 heatFlux_vd_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的能量通量，采用vm 和 vE 之和。 writeHDF5Output.F90 · 第 744 行"
 },
 {
  "title": "新经典输运 · heatFlux_vd_rN",
  "url": "outputs.html#field-heatFlux_vd_rN",
  "text": "新经典输运 heatFlux_vd_rN float64 Nspecies × Niter 沿 ∇rN 投影的能量通量，采用vm 和 vE 之和。 writeHDF5Output.F90 · 第 745 行"
 },
 {
  "title": "新经典输运 · heatFlux_withoutPhi1_psiHat",
  "url": "outputs.html#field-heatFlux_withoutPhi1_psiHat",
  "text": "新经典输运 heatFlux_withoutPhi1_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的能量通量，采用vm 加 5/3 倍 vE0。 writeHDF5Output.F90 · 第 747 行"
 },
 {
  "title": "新经典输运 · heatFlux_withoutPhi1_psiN",
  "url": "outputs.html#field-heatFlux_withoutPhi1_psiN",
  "text": "新经典输运 heatFlux_withoutPhi1_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的能量通量，采用vm 加 5/3 倍 vE0。 writeHDF5Output.F90 · 第 748 行"
 },
 {
  "title": "新经典输运 · heatFlux_withoutPhi1_rHat",
  "url": "outputs.html#field-heatFlux_withoutPhi1_rHat",
  "text": "新经典输运 heatFlux_withoutPhi1_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的能量通量，采用vm 加 5/3 倍 vE0。 writeHDF5Output.F90 · 第 749 行"
 },
 {
  "title": "新经典输运 · heatFlux_withoutPhi1_rN",
  "url": "outputs.html#field-heatFlux_withoutPhi1_rN",
  "text": "新经典输运 heatFlux_withoutPhi1_rN float64 Nspecies × Niter 沿 ∇rN 投影的能量通量，采用vm 加 5/3 倍 vE0。 writeHDF5Output.F90 · 第 750 行"
 },
 {
  "title": "新经典输运 · NTV",
  "url": "outputs.html#field-NTV",
  "text": "新经典输运 NTV float64 Nspecies × Niter 各物种的新经典环向黏滞诊断。NTVAvailable 为假时取 NaN。绝对力矩的归一化仍需独立核验。 writeHDF5Output.F90 · 第 753 行"
 },
 {
  "title": "新经典输运 · transportMatrix",
  "url": "outputs.html#field-transportMatrix",
  "text": "新经典输运 transportMatrix float64 3 × 3 或 2 × 2 输运矩阵。RHSMode 取 2 时为 3×3，取 3 时为 2×2。 writeHDF5Output.F90 · 第 850 行"
 },
 {
  "title": "经典输运 · classicalFluxAvailable",
  "url": "outputs.html#field-classicalFluxAvailable",
  "text": "经典输运 classicalFluxAvailable 逻辑整数 标量 径向度规 gpsiHatpsiHat 在整个角网格上是否有限。为假时经典粒子和能量通量均不可用。 writeHDF5Output.F90 · 第 206 行"
 },
 {
  "title": "经典输运 · classicalParticleFluxNoPhi1_psiHat",
  "url": "outputs.html#field-classicalParticleFluxNoPhi1_psiHat",
  "text": "经典输运 classicalParticleFluxNoPhi1_psiHat float64 Nspecies 取 Φ₁ = 0 时沿 ∇ψ̂ 投影的经典粒子通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 350 行"
 },
 {
  "title": "经典输运 · classicalParticleFluxNoPhi1_psiN",
  "url": "outputs.html#field-classicalParticleFluxNoPhi1_psiN",
  "text": "经典输运 classicalParticleFluxNoPhi1_psiN float64 Nspecies 取 Φ₁ = 0 时沿 ∇ψN 投影的经典粒子通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 351 行"
 },
 {
  "title": "经典输运 · classicalParticleFluxNoPhi1_rHat",
  "url": "outputs.html#field-classicalParticleFluxNoPhi1_rHat",
  "text": "经典输运 classicalParticleFluxNoPhi1_rHat float64 Nspecies 取 Φ₁ = 0 时沿 ∇r̂ 投影的经典粒子通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 352 行"
 },
 {
  "title": "经典输运 · classicalParticleFluxNoPhi1_rN",
  "url": "outputs.html#field-classicalParticleFluxNoPhi1_rN",
  "text": "经典输运 classicalParticleFluxNoPhi1_rN float64 Nspecies 取 Φ₁ = 0 时沿 ∇rN 投影的经典粒子通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 353 行"
 },
 {
  "title": "经典输运 · classicalHeatFluxNoPhi1_psiHat",
  "url": "outputs.html#field-classicalHeatFluxNoPhi1_psiHat",
  "text": "经典输运 classicalHeatFluxNoPhi1_psiHat float64 Nspecies 取 Φ₁ = 0 时沿 ∇ψ̂ 投影的经典能量通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 355 行"
 },
 {
  "title": "经典输运 · classicalHeatFluxNoPhi1_psiN",
  "url": "outputs.html#field-classicalHeatFluxNoPhi1_psiN",
  "text": "经典输运 classicalHeatFluxNoPhi1_psiN float64 Nspecies 取 Φ₁ = 0 时沿 ∇ψN 投影的经典能量通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 356 行"
 },
 {
  "title": "经典输运 · classicalHeatFluxNoPhi1_rHat",
  "url": "outputs.html#field-classicalHeatFluxNoPhi1_rHat",
  "text": "经典输运 classicalHeatFluxNoPhi1_rHat float64 Nspecies 取 Φ₁ = 0 时沿 ∇r̂ 投影的经典能量通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 357 行"
 },
 {
  "title": "经典输运 · classicalHeatFluxNoPhi1_rN",
  "url": "outputs.html#field-classicalHeatFluxNoPhi1_rN",
  "text": "经典输运 classicalHeatFluxNoPhi1_rN float64 Nspecies 取 Φ₁ = 0 时沿 ∇rN 投影的经典能量通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 358 行"
 },
 {
  "title": "经典输运 · classicalParticleFlux_psiHat",
  "url": "outputs.html#field-classicalParticleFlux_psiHat",
  "text": "经典输运 classicalParticleFlux_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的经典粒子通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 673 行"
 },
 {
  "title": "经典输运 · classicalParticleFlux_psiN",
  "url": "outputs.html#field-classicalParticleFlux_psiN",
  "text": "经典输运 classicalParticleFlux_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的经典粒子通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 674 行"
 },
 {
  "title": "经典输运 · classicalParticleFlux_rHat",
  "url": "outputs.html#field-classicalParticleFlux_rHat",
  "text": "经典输运 classicalParticleFlux_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的经典粒子通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 675 行"
 },
 {
  "title": "经典输运 · classicalParticleFlux_rN",
  "url": "outputs.html#field-classicalParticleFlux_rN",
  "text": "经典输运 classicalParticleFlux_rN float64 Nspecies × Niter 沿 ∇rN 投影的经典粒子通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 676 行"
 },
 {
  "title": "经典输运 · classicalHeatFlux_psiHat",
  "url": "outputs.html#field-classicalHeatFlux_psiHat",
  "text": "经典输运 classicalHeatFlux_psiHat float64 Nspecies × Niter 沿 ∇ψ̂ 投影的经典能量通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 677 行"
 },
 {
  "title": "经典输运 · classicalHeatFlux_psiN",
  "url": "outputs.html#field-classicalHeatFlux_psiN",
  "text": "经典输运 classicalHeatFlux_psiN float64 Nspecies × Niter 沿 ∇ψN 投影的经典能量通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 678 行"
 },
 {
  "title": "经典输运 · classicalHeatFlux_rHat",
  "url": "outputs.html#field-classicalHeatFlux_rHat",
  "text": "经典输运 classicalHeatFlux_rHat float64 Nspecies × Niter 沿 ∇r̂ 投影的经典能量通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 679 行"
 },
 {
  "title": "经典输运 · classicalHeatFlux_rN",
  "url": "outputs.html#field-classicalHeatFlux_rN",
  "text": "经典输运 classicalHeatFlux_rN float64 Nspecies × Niter 沿 ∇rN 投影的经典能量通量。读取前检查 classicalFluxAvailable。 writeHDF5Output.F90 · 第 680 行"
 },
 {
  "title": "物理与驱动 · constraintScheme",
  "url": "outputs.html#field-constraintScheme",
  "text": "物理与驱动 constraintScheme 整数 标量 消除动理学算子零空间的约束。−1 根据碰撞算子自动选择。 writeHDF5Output.F90 · 第 227 行"
 },
 {
  "title": "物理与驱动 · magneticDriftScheme",
  "url": "outputs.html#field-magneticDriftScheme",
  "text": "物理与驱动 magneticDriftScheme 整数 标量 选择切向磁漂移模型，0 时关闭该项。 writeHDF5Output.F90 · 第 285 行"
 },
 {
  "title": "物理与驱动 · Delta",
  "url": "outputs.html#field-Delta",
  "text": "物理与驱动 Delta float64 标量 参考回旋半径与参考长度之比。参考热速度取 √(2T̄/m̄)。 writeHDF5Output.F90 · 第 303 行"
 },
 {
  "title": "物理与驱动 · alpha",
  "url": "outputs.html#field-alpha",
  "text": "物理与驱动 alpha float64 标量 电势能尺度与热能尺度之比 eΦ̄/T̄。 writeHDF5Output.F90 · 第 306 行"
 },
 {
  "title": "物理与驱动 · nu_n",
  "url": "outputs.html#field-nu_n",
  "text": "物理与驱动 nu_n float64 标量 归一化碰撞频率尺度，与选用的密度、温度和库仑对数一致。 writeHDF5Output.F90 · 第 307 行"
 },
 {
  "title": "物理与驱动 · EParallelHat",
  "url": "outputs.html#field-EParallelHat",
  "text": "物理与驱动 EParallelHat float64 标量 归一化感应平行电场驱动。非零时电流含感应贡献。 writeHDF5Output.F90 · 第 308 行"
 },
 {
  "title": "物理与驱动 · nuPrime",
  "url": "outputs.html#field-nuPrime",
  "text": "物理与驱动 nuPrime float64 标量 单能模式的无量纲碰撞率。 writeHDF5Output.F90 · 第 310 行"
 },
 {
  "title": "物理与驱动 · EStar",
  "url": "outputs.html#field-EStar",
  "text": "物理与驱动 EStar float64 标量 单能模式的无量纲径向电场参数。 writeHDF5Output.F90 · 第 311 行"
 },
 {
  "title": "物理与驱动 · collisionOperator",
  "url": "outputs.html#field-collisionOperator",
  "text": "物理与驱动 collisionOperator 整数 标量 0 为完整线性化 Fokker–Planck 算子，1 仅保留俯仰角散射。 writeHDF5Output.F90 · 第 313 行"
 },
 {
  "title": "物理与驱动 · quasineutralityOption",
  "url": "outputs.html#field-quasineutralityOption",
  "text": "物理与驱动 quasineutralityOption 整数 标量 选择准中性方程。选项 2 采用 EUTERPE 形式并需要绝热物种。 writeHDF5Output.F90 · 第 340 行"
 },
 {
  "title": "物理与驱动 · readExternalPhi1",
  "url": "outputs.html#field-readExternalPhi1",
  "text": "物理与驱动 readExternalPhi1 逻辑整数 标量 启用 includePhi1 时从文件读取 Φ₁，跳过自洽求解。外部角网格与计算网格不同时，按源网格周期作线性插值。 writeHDF5Output.F90 · 第 341 行"
 },
 {
  "title": "物理与驱动 · dPhiHatdpsiHat",
  "url": "outputs.html#field-dPhiHatdpsiHat",
  "text": "物理与驱动 dPhiHatdpsiHat float64 标量 归一化磁面电势对 ψ̂ 的导数。 writeHDF5Output.F90 · 第 361 行"
 },
 {
  "title": "物理与驱动 · dPhiHatdpsiN",
  "url": "outputs.html#field-dPhiHatdpsiN",
  "text": "物理与驱动 dPhiHatdpsiN float64 标量 归一化磁面电势对 ψN 的导数。 writeHDF5Output.F90 · 第 362 行"
 },
 {
  "title": "物理与驱动 · dPhiHatdrHat",
  "url": "outputs.html#field-dPhiHatdrHat",
  "text": "物理与驱动 dPhiHatdrHat float64 标量 归一化磁面电势对 r̂ 的导数。 writeHDF5Output.F90 · 第 363 行"
 },
 {
  "title": "物理与驱动 · dPhiHatdrN",
  "url": "outputs.html#field-dPhiHatdrN",
  "text": "物理与驱动 dPhiHatdrN float64 标量 归一化磁面电势对 rN 的导数。 writeHDF5Output.F90 · 第 364 行"
 },
 {
  "title": "物理与驱动 · Er",
  "url": "outputs.html#field-Er",
  "text": "物理与驱动 Er float64 标量 归一化径向电场 −dΦ̂/dr̂。双极求解时与同次粒子通量配对检查。 writeHDF5Output.F90 · 第 365 行"
 },
 {
  "title": "物理与驱动 · includeTemperatureEquilibrationTerm",
  "url": "outputs.html#field-includeTemperatureEquilibrationTerm",
  "text": "物理与驱动 includeTemperatureEquilibrationTerm 逻辑整数 标量 在驱动中计入不同温度 Maxwell 分布之间的碰撞热交换。 writeHDF5Output.F90 · 第 395 行"
 },
 {
  "title": "物理与驱动 · include_fDivVE_Term",
  "url": "outputs.html#field-include_fDivVE_Term",
  "text": "物理与驱动 include_fDivVE_Term 逻辑整数 标量 上游已弃用，保留参数名以兼容历史输入。 writeHDF5Output.F90 · 第 398 行"
 },
 {
  "title": "物理与驱动 · includeXDotTerm",
  "url": "outputs.html#field-includeXDotTerm",
  "text": "物理与驱动 includeXDotTerm 逻辑整数 标量 保留速率方向的平流项。 writeHDF5Output.F90 · 第 399 行"
 },
 {
  "title": "物理与驱动 · includeElectricFieldTermInXiDot",
  "url": "outputs.html#field-includeElectricFieldTermInXiDot",
  "text": "物理与驱动 includeElectricFieldTermInXiDot 逻辑整数 标量 保留径向电场对俯仰角变化率的贡献。 writeHDF5Output.F90 · 第 400 行"
 },
 {
  "title": "物理与驱动 · useDKESExBDrift",
  "url": "outputs.html#field-useDKESExBDrift",
  "text": "物理与驱动 useDKESExBDrift 逻辑整数 标量 使用 DKES 无压缩 E×B 漂移近似。 writeHDF5Output.F90 · 第 401 行"
 },
 {
  "title": "物理与驱动 · includePhi1",
  "url": "outputs.html#field-includePhi1",
  "text": "物理与驱动 includePhi1 逻辑整数 标量 考虑面内静电势起伏 Φ₁。可联立求解准中性方程或读取外部场。 writeHDF5Output.F90 · 第 402 行"
 },
 {
  "title": "物理与驱动 · includePhi1InKineticEquation",
  "url": "outputs.html#field-includePhi1InKineticEquation",
  "text": "物理与驱动 includePhi1InKineticEquation 逻辑整数 标量 在动理学方程中保留 Φ₁ 项，需要开启 includePhi1。 writeHDF5Output.F90 · 第 408 行"
 },
 {
  "title": "物理与驱动 · includePhi1InCollisionOperator",
  "url": "outputs.html#field-includePhi1InCollisionOperator",
  "text": "物理与驱动 includePhi1InCollisionOperator 逻辑整数 标量 计入自洽 Φ₁ 引起的密度变化对碰撞算子的影响。读入外部 Φ₁ 时须关闭。 writeHDF5Output.F90 · 第 410 行"
 },
 {
  "title": "物理与驱动 · Phi1Hat",
  "url": "outputs.html#field-Phi1Hat",
  "text": "物理与驱动 Phi1Hat float64 Nzeta × Ntheta × Niter 归一化面内电势起伏 Φ₁/Φ̄。 writeHDF5Output.F90 · 第 762 行"
 },
 {
  "title": "物理与驱动 · dPhi1Hatdtheta",
  "url": "outputs.html#field-dPhi1Hatdtheta",
  "text": "物理与驱动 dPhi1Hatdtheta float64 Nzeta × Ntheta × Niter 面内电势起伏对极向角的导数。 writeHDF5Output.F90 · 第 764 行"
 },
 {
  "title": "物理与驱动 · dPhi1Hatdzeta",
  "url": "outputs.html#field-dPhi1Hatdzeta",
  "text": "物理与驱动 dPhi1Hatdzeta float64 Nzeta × Ntheta × Niter 面内电势起伏对环向角的导数。 writeHDF5Output.F90 · 第 767 行"
 },
 {
  "title": "物理与驱动 · lambda",
  "url": "outputs.html#field-lambda",
  "text": "物理与驱动 lambda float64 Niter 自洽求电势时施加零磁面平均约束的拉格朗日乘子。 writeHDF5Output.F90 · 第 771 行"
 },
 {
  "title": "物理与驱动 · sources",
  "url": "outputs.html#field-sources",
  "text": "物理与驱动 sources float64 Nsrc × Nspecies × Niter 消除方程零空间所需的辅助源幅值，源数量随约束方案变化。 writeHDF5Output.F90 · 第 788 行"
 },
 {
  "title": "伴随灵敏度 · adjointHeatFluxOption",
  "url": "outputs.html#field-adjointHeatFluxOption",
  "text": "伴随灵敏度 adjointHeatFluxOption 逻辑整数 Nspecies 按物种选择能量通量灵敏度。 writeHDF5Output.F90 · 第 380 行"
 },
 {
  "title": "伴随灵敏度 · adjointParticleFluxOption",
  "url": "outputs.html#field-adjointParticleFluxOption",
  "text": "伴随灵敏度 adjointParticleFluxOption 逻辑整数 Nspecies 按物种选择粒子通量灵敏度。 writeHDF5Output.F90 · 第 381 行"
 },
 {
  "title": "伴随灵敏度 · adjointParallelFlowOption",
  "url": "outputs.html#field-adjointParallelFlowOption",
  "text": "伴随灵敏度 adjointParallelFlowOption 逻辑整数 Nspecies 按物种选择平行流灵敏度。 writeHDF5Output.F90 · 第 382 行"
 },
 {
  "title": "伴随灵敏度 · discreteAdjointOption",
  "url": "outputs.html#field-discreteAdjointOption",
  "text": "伴随灵敏度 discreteAdjointOption 逻辑整数 标量 选择离散伴随或连续伴随形式。 writeHDF5Output.F90 · 第 383 行"
 },
 {
  "title": "伴随灵敏度 · adjointBootstrapOption",
  "url": "outputs.html#field-adjointBootstrapOption",
  "text": "伴随灵敏度 adjointBootstrapOption 逻辑整数 标量 计算自举电流的伴随灵敏度。 writeHDF5Output.F90 · 第 384 行"
 },
 {
  "title": "伴随灵敏度 · adjointRadialCurrentOption",
  "url": "outputs.html#field-adjointRadialCurrentOption",
  "text": "伴随灵敏度 adjointRadialCurrentOption 逻辑整数 标量 计算径向电流的伴随灵敏度。 writeHDF5Output.F90 · 第 385 行"
 },
 {
  "title": "伴随灵敏度 · adjointTotalHeatFluxOption",
  "url": "outputs.html#field-adjointTotalHeatFluxOption",
  "text": "伴随灵敏度 adjointTotalHeatFluxOption 逻辑整数 标量 计算所有物种总能量通量的伴随灵敏度。 writeHDF5Output.F90 · 第 386 行"
 },
 {
  "title": "伴随灵敏度 · debugAdjoint",
  "url": "outputs.html#field-debugAdjoint",
  "text": "伴随灵敏度 debugAdjoint 逻辑整数 标量 用有限差分对照伴随灵敏度。 writeHDF5Output.F90 · 第 387 行"
 },
 {
  "title": "伴随灵敏度 · nMaxAdjoint",
  "url": "outputs.html#field-nMaxAdjoint",
  "text": "伴随灵敏度 nMaxAdjoint 整数 标量 伴随计算采用的最高环向模数。 writeHDF5Output.F90 · 第 388 行"
 },
 {
  "title": "伴随灵敏度 · mMaxAdjoint",
  "url": "outputs.html#field-mMaxAdjoint",
  "text": "伴随灵敏度 mMaxAdjoint 整数 标量 伴随计算采用的最高极向模数。 writeHDF5Output.F90 · 第 389 行"
 },
 {
  "title": "伴随灵敏度 · ns_sensitivity",
  "url": "outputs.html#field-ns_sensitivity",
  "text": "伴随灵敏度 ns_sensitivity 整数 NModesAdjoint 灵敏度计算所选的环向模数。 writeHDF5Output.F90 · 第 390 行"
 },
 {
  "title": "伴随灵敏度 · ms_sensitivity",
  "url": "outputs.html#field-ms_sensitivity",
  "text": "伴随灵敏度 ms_sensitivity 整数 NModesAdjoint 灵敏度计算所选的极向模数。 writeHDF5Output.F90 · 第 391 行"
 },
 {
  "title": "伴随灵敏度 · NModesAdjoint",
  "url": "outputs.html#field-NModesAdjoint",
  "text": "伴随灵敏度 NModesAdjoint 整数 标量 伴随计算包含的谐波数。 writeHDF5Output.F90 · 第 392 行"
 },
 {
  "title": "伴随灵敏度 · dHeatFluxdLambda",
  "url": "outputs.html#field-dHeatFluxdLambda",
  "text": "伴随灵敏度 dHeatFluxdLambda float64 NModesAdjoint × NLambdas × Nspecies × Niter 能量通量对几何参数的伴随灵敏度。 writeHDF5Output.F90 · 第 793 行"
 },
 {
  "title": "伴随灵敏度 · dParticleFluxdLambda",
  "url": "outputs.html#field-dParticleFluxdLambda",
  "text": "伴随灵敏度 dParticleFluxdLambda float64 NModesAdjoint × NLambdas × Nspecies × Niter 粒子通量对几何参数的伴随灵敏度。 writeHDF5Output.F90 · 第 796 行"
 },
 {
  "title": "伴随灵敏度 · dParallelFlowdLambda",
  "url": "outputs.html#field-dParallelFlowdLambda",
  "text": "伴随灵敏度 dParallelFlowdLambda float64 NModesAdjoint × NLambdas × Nspecies × Niter 平行流对几何参数的伴随灵敏度。 writeHDF5Output.F90 · 第 799 行"
 },
 {
  "title": "伴随灵敏度 · dTotalHeatFluxdLambda",
  "url": "outputs.html#field-dTotalHeatFluxdLambda",
  "text": "伴随灵敏度 dTotalHeatFluxdLambda float64 NModesAdjoint × NLambdas × Niter 总能量通量对几何参数的伴随灵敏度。 writeHDF5Output.F90 · 第 802 行"
 },
 {
  "title": "伴随灵敏度 · dRadialCurrentdLambda",
  "url": "outputs.html#field-dRadialCurrentdLambda",
  "text": "伴随灵敏度 dRadialCurrentdLambda float64 NModesAdjoint × NLambdas × Niter 径向电流对几何参数的伴随灵敏度。 writeHDF5Output.F90 · 第 805 行"
 },
 {
  "title": "伴随灵敏度 · dBootstrapdLambda",
  "url": "outputs.html#field-dBootstrapdLambda",
  "text": "伴随灵敏度 dBootstrapdLambda float64 NModesAdjoint × NLambdas × Niter 自举电流对几何参数的伴随灵敏度。 writeHDF5Output.F90 · 第 808 行"
 },
 {
  "title": "伴随灵敏度 · dPhidPsidLambda",
  "url": "outputs.html#field-dPhidPsidLambda",
  "text": "伴随灵敏度 dPhidPsidLambda float64 NModesAdjoint × NLambdas × Niter 径向电势梯度对几何参数的伴随灵敏度。 writeHDF5Output.F90 · 第 811 行"
 },
 {
  "title": "伴随灵敏度 · dHeatFluxdLambda_finitediff",
  "url": "outputs.html#field-dHeatFluxdLambda_finitediff",
  "text": "伴随灵敏度 dHeatFluxdLambda_finitediff float64 NModesAdjoint × NLambdas × Nspecies × Niter 能量通量对几何参数的有限差分灵敏度。 writeHDF5Output.F90 · 第 814 行"
 },
 {
  "title": "伴随灵敏度 · dParticleFluxdLambda_finitediff",
  "url": "outputs.html#field-dParticleFluxdLambda_finitediff",
  "text": "伴随灵敏度 dParticleFluxdLambda_finitediff float64 NModesAdjoint × NLambdas × Nspecies × Niter 粒子通量对几何参数的有限差分灵敏度。 writeHDF5Output.F90 · 第 815 行"
 },
 {
  "title": "伴随灵敏度 · dParallelFlowdLambda_finitediff",
  "url": "outputs.html#field-dParallelFlowdLambda_finitediff",
  "text": "伴随灵敏度 dParallelFlowdLambda_finitediff float64 NModesAdjoint × NLambdas × Nspecies × Niter 平行流对几何参数的有限差分灵敏度。 writeHDF5Output.F90 · 第 816 行"
 },
 {
  "title": "伴随灵敏度 · dTotalHeatFluxdLambda_finitediff",
  "url": "outputs.html#field-dTotalHeatFluxdLambda_finitediff",
  "text": "伴随灵敏度 dTotalHeatFluxdLambda_finitediff float64 NModesAdjoint × NLambdas × Niter 总能量通量对几何参数的有限差分灵敏度。 writeHDF5Output.F90 · 第 817 行"
 },
 {
  "title": "伴随灵敏度 · dRadialCurrentdLambda_finitediff",
  "url": "outputs.html#field-dRadialCurrentdLambda_finitediff",
  "text": "伴随灵敏度 dRadialCurrentdLambda_finitediff float64 NModesAdjoint × NLambdas × Niter 径向电流对几何参数的有限差分灵敏度。 writeHDF5Output.F90 · 第 818 行"
 },
 {
  "title": "伴随灵敏度 · dBootstrapdLambda_finitediff",
  "url": "outputs.html#field-dBootstrapdLambda_finitediff",
  "text": "伴随灵敏度 dBootstrapdLambda_finitediff float64 NModesAdjoint × NLambdas × Niter 自举电流对几何参数的有限差分灵敏度。 writeHDF5Output.F90 · 第 819 行"
 },
 {
  "title": "伴随灵敏度 · particleFluxPercentError",
  "url": "outputs.html#field-particleFluxPercentError",
  "text": "伴随灵敏度 particleFluxPercentError float64 NModesAdjoint × NLambdas × Nspecies × Niter 粒子通量伴随与有限差分灵敏度的百分比误差。 writeHDF5Output.F90 · 第 820 行"
 },
 {
  "title": "伴随灵敏度 · heatFluxPercentError",
  "url": "outputs.html#field-heatFluxPercentError",
  "text": "伴随灵敏度 heatFluxPercentError float64 NModesAdjoint × NLambdas × Nspecies × Niter 能量通量伴随与有限差分灵敏度的百分比误差。 writeHDF5Output.F90 · 第 821 行"
 },
 {
  "title": "伴随灵敏度 · parallelFlowPercentError",
  "url": "outputs.html#field-parallelFlowPercentError",
  "text": "伴随灵敏度 parallelFlowPercentError float64 NModesAdjoint × NLambdas × Nspecies × Niter 平行流伴随与有限差分灵敏度的百分比误差。 writeHDF5Output.F90 · 第 822 行"
 },
 {
  "title": "伴随灵敏度 · bootstrapPercentError",
  "url": "outputs.html#field-bootstrapPercentError",
  "text": "伴随灵敏度 bootstrapPercentError float64 NModesAdjoint × NLambdas × Niter 自举电流伴随与有限差分灵敏度的百分比误差。 writeHDF5Output.F90 · 第 823 行"
 },
 {
  "title": "伴随灵敏度 · totalHeatFluxPercentError",
  "url": "outputs.html#field-totalHeatFluxPercentError",
  "text": "伴随灵敏度 totalHeatFluxPercentError float64 NModesAdjoint × NLambdas × Niter 总能量通量伴随与有限差分灵敏度的百分比误差。 writeHDF5Output.F90 · 第 824 行"
 },
 {
  "title": "伴随灵敏度 · radialCurrentPercentError",
  "url": "outputs.html#field-radialCurrentPercentError",
  "text": "伴随灵敏度 radialCurrentPercentError float64 NModesAdjoint × NLambdas × Niter 径向电流伴随与有限差分灵敏度的百分比误差。 writeHDF5Output.F90 · 第 825 行"
 },
 {
  "title": "伴随灵敏度 · dPhidPsiPercentError",
  "url": "outputs.html#field-dPhidPsiPercentError",
  "text": "伴随灵敏度 dPhidPsiPercentError float64 NModesAdjoint × NLambdas × Niter 径向电势梯度伴随与有限差分灵敏度的百分比误差。 writeHDF5Output.F90 · 第 827 行"
 },
 {
  "title": "伴随灵敏度 · dPhidPsidLambda_finitediff",
  "url": "outputs.html#field-dPhidPsidLambda_finitediff",
  "text": "伴随灵敏度 dPhidPsidLambda_finitediff float64 NModesAdjoint × NLambdas × Niter 径向电势梯度对几何参数的有限差分灵敏度。 writeHDF5Output.F90 · 第 828 行"
 },
 {
  "title": "分布函数 · export_full_f",
  "url": "outputs.html#field-export_full_f",
  "text": "分布函数 export_full_f 逻辑整数 标量 导出总分布函数 f。 writeHDF5Output.F90 · 第 423 行"
 },
 {
  "title": "分布函数 · export_delta_f",
  "url": "outputs.html#field-export_delta_f",
  "text": "分布函数 export_delta_f 逻辑整数 标量 导出扣除最低阶 Maxwell 分布后的 δf。 writeHDF5Output.F90 · 第 424 行"
 },
 {
  "title": "分布函数 · export_f_theta_option",
  "url": "outputs.html#field-export_f_theta_option",
  "text": "分布函数 export_f_theta_option 整数 标量 分布函数导出时选择极向角 θ网格的方式。 writeHDF5Output.F90 · 第 426 行"
 },
 {
  "title": "分布函数 · export_f_zeta_option",
  "url": "outputs.html#field-export_f_zeta_option",
  "text": "分布函数 export_f_zeta_option 整数 标量 分布函数导出时选择环向角 ζ网格的方式。 writeHDF5Output.F90 · 第 428 行"
 },
 {
  "title": "分布函数 · export_f_xi_option",
  "url": "outputs.html#field-export_f_xi_option",
  "text": "分布函数 export_f_xi_option 整数 标量 0 保留 Legendre 系数，1 将其重建到 export_f_xi 指定的俯仰角余弦节点。 writeHDF5Output.F90 · 第 430 行"
 },
 {
  "title": "分布函数 · export_f_x_option",
  "url": "outputs.html#field-export_f_x_option",
  "text": "分布函数 export_f_x_option 整数 标量 分布函数导出时选择归一化速率 x网格的方式。 writeHDF5Output.F90 · 第 432 行"
 },
 {
  "title": "分布函数 · N_export_f_theta",
  "url": "outputs.html#field-N_export_f_theta",
  "text": "分布函数 N_export_f_theta 整数 标量 导出分布函数时使用的极向角 θ网格长度。 writeHDF5Output.F90 · 第 435 行"
 },
 {
  "title": "分布函数 · N_export_f_zeta",
  "url": "outputs.html#field-N_export_f_zeta",
  "text": "分布函数 N_export_f_zeta 整数 标量 导出分布函数时使用的环向角 ζ网格长度。 writeHDF5Output.F90 · 第 437 行"
 },
 {
  "title": "分布函数 · N_export_f_xi",
  "url": "outputs.html#field-N_export_f_xi",
  "text": "分布函数 N_export_f_xi 整数 标量 导出分布函数时使用的俯仰角余弦 ξ网格长度。 writeHDF5Output.F90 · 第 440 行"
 },
 {
  "title": "分布函数 · N_export_f_x",
  "url": "outputs.html#field-N_export_f_x",
  "text": "分布函数 N_export_f_x 整数 标量 导出分布函数时使用的归一化速率 x网格长度。 writeHDF5Output.F90 · 第 443 行"
 },
 {
  "title": "分布函数 · export_f_theta",
  "url": "outputs.html#field-export_f_theta",
  "text": "分布函数 export_f_theta float64 N_export_f_theta 分布函数导出的极向角 θ坐标。 writeHDF5Output.F90 · 第 446 行"
 },
 {
  "title": "分布函数 · export_f_zeta",
  "url": "outputs.html#field-export_f_zeta",
  "text": "分布函数 export_f_zeta float64 N_export_f_zeta 分布函数导出的环向角 ζ坐标。 writeHDF5Output.F90 · 第 448 行"
 },
 {
  "title": "分布函数 · export_f_xi",
  "url": "outputs.html#field-export_f_xi",
  "text": "分布函数 export_f_xi float64 N_export_f_xi 分布函数导出的俯仰角余弦 ξ坐标。 writeHDF5Output.F90 · 第 451 行"
 },
 {
  "title": "分布函数 · export_f_x",
  "url": "outputs.html#field-export_f_x",
  "text": "分布函数 export_f_x float64 N_export_f_x 分布函数导出的归一化速率 x坐标。 writeHDF5Output.F90 · 第 454 行"
 },
 {
  "title": "分布函数 · full_f",
  "url": "outputs.html#field-full_f",
  "text": "分布函数 full_f float64 Nxᵉ × Nξᵉ × Nζᵉ × Nθᵉ × Nspecies × Niter 在导出网格上的总分布函数，按 n̄/v̄³ 归一化。 writeHDF5Output.F90 · 第 779 行"
 },
 {
  "title": "分布函数 · delta_f",
  "url": "outputs.html#field-delta_f",
  "text": "分布函数 delta_f float64 Nxᵉ × Nξᵉ × Nζᵉ × Nθᵉ × Nspecies × Niter 扣除最低阶 Maxwell 分布后的扰动分布函数，按 n̄/v̄³ 归一化。 writeHDF5Output.F90 · 第 783 行"
 },
 {
  "title": "电流与流体矩 · densityPerturbation",
  "url": "outputs.html#field-densityPerturbation",
  "text": "电流与流体矩 densityPerturbation float64 Nzeta × Ntheta × Nspecies × Niter 分布函数扰动贡献的局域密度矩。 writeHDF5Output.F90 · 第 553 行"
 },
 {
  "title": "电流与流体矩 · totalDensity",
  "url": "outputs.html#field-totalDensity",
  "text": "电流与流体矩 totalDensity float64 Nzeta × Ntheta × Nspecies × Niter 含静电响应与动理学扰动的局域总密度。 writeHDF5Output.F90 · 第 557 行"
 },
 {
  "title": "电流与流体矩 · flow",
  "url": "outputs.html#field-flow",
  "text": "电流与流体矩 flow float64 Nzeta × Ntheta × Nspecies × Niter 平行粒子流密度矩，除以密度后得到平行速度。 writeHDF5Output.F90 · 第 561 行"
 },
 {
  "title": "电流与流体矩 · velocityUsingFSADensity",
  "url": "outputs.html#field-velocityUsingFSADensity",
  "text": "电流与流体矩 velocityUsingFSADensity float64 Nzeta × Ntheta × Nspecies × Niter 平行粒子流除以输入密度 nHats。 writeHDF5Output.F90 · 第 564 行"
 },
 {
  "title": "电流与流体矩 · velocityUsingTotalDensity",
  "url": "outputs.html#field-velocityUsingTotalDensity",
  "text": "电流与流体矩 velocityUsingTotalDensity float64 Nzeta × Ntheta × Nspecies × Niter 平行粒子流除以局域总密度。 writeHDF5Output.F90 · 第 567 行"
 },
 {
  "title": "电流与流体矩 · MachUsingFSAThermalSpeed",
  "url": "outputs.html#field-MachUsingFSAThermalSpeed",
  "text": "电流与流体矩 MachUsingFSAThermalSpeed float64 Nzeta × Ntheta × Nspecies × Niter 用输入密度 nHats 得到的平行速度与热速度之比。 writeHDF5Output.F90 · 第 570 行"
 },
 {
  "title": "电流与流体矩 · pressurePerturbation",
  "url": "outputs.html#field-pressurePerturbation",
  "text": "电流与流体矩 pressurePerturbation float64 Nzeta × Ntheta × Nspecies × Niter 分布函数扰动贡献的局域压强矩。 writeHDF5Output.F90 · 第 573 行"
 },
 {
  "title": "电流与流体矩 · pressureAnisotropy",
  "url": "outputs.html#field-pressureAnisotropy",
  "text": "电流与流体矩 pressureAnisotropy float64 Nzeta × Ntheta × Nspecies × Niter 由分布函数二阶 Legendre 模得到的压强各向异性诊断。 writeHDF5Output.F90 · 第 576 行"
 },
 {
  "title": "电流与流体矩 · totalPressure",
  "url": "outputs.html#field-totalPressure",
  "text": "电流与流体矩 totalPressure float64 Nzeta × Ntheta × Nspecies × Niter 含静电响应与动理学扰动的局域总压强。 writeHDF5Output.F90 · 第 579 行"
 },
 {
  "title": "电流与流体矩 · FSADensityPerturbation",
  "url": "outputs.html#field-FSADensityPerturbation",
  "text": "电流与流体矩 FSADensityPerturbation float64 Nspecies × Niter 密度扰动的磁面平均。 writeHDF5Output.F90 · 第 621 行"
 },
 {
  "title": "电流与流体矩 · FSABFlow",
  "url": "outputs.html#field-FSABFlow",
  "text": "电流与流体矩 FSABFlow float64 Nspecies × Niter 磁场强度与平行粒子流密度乘积的磁面平均。 writeHDF5Output.F90 · 第 624 行"
 },
 {
  "title": "电流与流体矩 · FSABFlow_vs_x",
  "url": "outputs.html#field-FSABFlow_vs_x",
  "text": "电流与流体矩 FSABFlow_vs_x float64 Nx × Nspecies × Niter 各速率节点对 FSABFlow 的加权贡献。 writeHDF5Output.F90 · 第 626 行"
 },
 {
  "title": "电流与流体矩 · FSABVelocityUsingFSADensity",
  "url": "outputs.html#field-FSABVelocityUsingFSADensity",
  "text": "电流与流体矩 FSABVelocityUsingFSADensity float64 Nspecies × Niter 磁场加权平行流的磁面平均除以输入密度 nHats。 writeHDF5Output.F90 · 第 628 行"
 },
 {
  "title": "电流与流体矩 · FSABVelocityUsingFSADensityOverB0",
  "url": "outputs.html#field-FSABVelocityUsingFSADensityOverB0",
  "text": "电流与流体矩 FSABVelocityUsingFSADensityOverB0 float64 Nspecies × Niter FSABVelocityUsingFSADensity 除以归一化参考场 B₀。 writeHDF5Output.F90 · 第 631 行"
 },
 {
  "title": "电流与流体矩 · FSABVelocityUsingFSADensityOverRootFSAB2",
  "url": "outputs.html#field-FSABVelocityUsingFSADensityOverRootFSAB2",
  "text": "电流与流体矩 FSABVelocityUsingFSADensityOverRootFSAB2 float64 Nspecies × Niter FSABVelocityUsingFSADensity 除以磁场均方根。 writeHDF5Output.F90 · 第 634 行"
 },
 {
  "title": "电流与流体矩 · FSAPressurePerturbation",
  "url": "outputs.html#field-FSAPressurePerturbation",
  "text": "电流与流体矩 FSAPressurePerturbation float64 Nspecies × Niter 压强扰动的磁面平均。 writeHDF5Output.F90 · 第 637 行"
 },
 {
  "title": "电流与流体矩 · jHat",
  "url": "outputs.html#field-jHat",
  "text": "电流与流体矩 jHat float64 Nzeta × Ntheta × Niter 局域平行电流密度 j·B/|B|，按 e n̄ v̄ 归一化。 writeHDF5Output.F90 · 第 754 行"
 },
 {
  "title": "电流与流体矩 · FSABjHat",
  "url": "outputs.html#field-FSABjHat",
  "text": "电流与流体矩 FSABjHat float64 Niter 磁面平均 ⟨j·B⟩ 除以 e n̄ v̄ B̄。存在外加感应驱动时含其贡献。 writeHDF5Output.F90 · 第 756 行"
 },
 {
  "title": "电流与流体矩 · FSABjHatOverB0",
  "url": "outputs.html#field-FSABjHatOverB0",
  "text": "电流与流体矩 FSABjHatOverB0 float64 Niter FSABjHat 除以归一化参考场 B₀。 writeHDF5Output.F90 · 第 758 行"
 },
 {
  "title": "电流与流体矩 · FSABjHatOverRootFSAB2",
  "url": "outputs.html#field-FSABjHatOverRootFSAB2",
  "text": "电流与流体矩 FSABjHatOverRootFSAB2 float64 Niter FSABjHat 除以磁场均方根。 writeHDF5Output.F90 · 第 759 行"
 },
 {
  "title": "SFINCS 新经典输运手册",
  "url": "../",
  "text": "在给定的磁面上，密度和温度梯度如何驱动粒子与能量输运？SFINCS 通过求解各物种的漂移动理学方程，算出跨面通量、平行流和电流。对仿星器，还可以调节径向电场，使净径向电流为零。"
 },
 {
  "title": "SFINCS 新经典输运手册 · 模型、输入与结果",
  "url": "../#guide",
  "text": "使用手册 从一个磁面的计算流程出发，选择物理模型和求解模式。 输入平衡与几何 区分 VMEC 的归一化环向磁通与归一化小半径，核对梯度、电场和实际选面。 输入参数索引 按 namelist 组查变量类型、初始值与适用条件。配合 IPO 准备输入文件。 HDF5 输出索引 查找 HDF5 数据集和维度，用 物理量与单位换算 将局部通量转换为穿面粒子数率与功率。"
 },
 {
  "title": "SFINCS 新经典输运手册 · 数值检查与版本",
  "url": "../#validation",
  "text": "双极电场与收敛 分开检查每次线性求解、双极电流残差和逐级加密后的物理量变化。 SFINCS-lyh 改动记录 核对磁面几何、碰撞算符和通量诊断的修正，了解维护版如何复查线性残差与双极解。"
 },
 {
  "title": "SFINCS 新经典输运手册 · 算例",
  "url": "../#cases",
  "text": "W7-X 双极电场 对同一 W7-X 磁面复核电场、归一化电流残差与两种粒子的能量通量。"
 },
 {
  "title": "使用手册",
  "url": "../Source-Code/",
  "text": "本手册针对 SFINCS Fortran v3。一次局部计算用一个平衡、一个磁面和一组局域剖面值。若要得到径向剖面，需要逐面重算，并为各磁面保留独立输入与输出。"
 },
 {
  "title": "使用手册 · 先确定需要的物理量",
  "url": "../Source-Code/#modes",
  "text": "目标 设置 读取结果时的约束 给定电场下的输运 RHSMode=1 ，关闭自动求根 指定电场或电势梯度，读取相应的密度、流和通量矩。 双极电场 RHSMode=1 ，开启 ambipolarSolve 需给出能描述电荷输运的动力学物种。记录初猜、搜索区间和每次试算的求解状态。 输运矩阵 RHSMode=2 单动力学物种，依次求不同驱动的响应。各列代表不同右端项。 单能系数 RHSMode=3 用 nuPrime 与 EStar 指定碰撞率和电场，采用单速率点与俯仰角散射。不能直接当作热分布通量。 几何灵敏度 RHSMode=4 或 5 分别考察固定电场或双极约束下的导数。使用 Boozer 几何，核对伴随方程对碰撞算符、轨道和电场的限制。"
 },
 {
  "title": "使用手册 · 按计算顺序阅读",
  "url": "../Source-Code/#steps",
  "text": "漂移动理学方程 分布函数如何响应梯度，碰撞与轨道模型如何改变输运。 输入平衡与几何 怎样在 VMEC 或 Boozer 平衡中指定磁面，怎样向程序传递梯度。 离散与并行求解 角向网格、速度空间基函数和并行稀疏矩阵的作用。 双极电场与收敛 如何选择电场根、判断求解成功并检查分辨率。 IPO 从运行目录的 input.namelist 到 sfincsOutput.h5 的文件流。 物理量与单位换算 把无量纲诊断量还原为物理量，并和外部输运程序比较。"
 },
 {
  "title": "使用手册 · 方程与算法出处",
  "url": "../Source-Code/#references",
  "text": "Landreman 等在 Physics of Plasmas 21, 042503 (2014) 中比较了轨道模型和碰撞算符，解释了径向电场与约束源项的关系。 Mollén 等对 W7-X 的杂质输运与自举电流 给出多物种碰撞处理与算例。 Paul 等在 伴随新经典输运方法 中讨论了几何灵敏度和双极电场的牛顿迭代。 版本细节可对照 Fortran v3 随附手册 。输入边界以当前实现中的 readInput.F90 和 validateInput.F90 为准。"
 },
 {
  "title": "漂移动理学方程",
  "url": "../Source-Code/physics.html",
  "text": "径向局域近似将磁面编号当作参数。程序保留极向角、环向角、速率和俯仰角四个变量，在每个磁面上求各物种的稳态响应。"
 },
 {
  "title": "漂移动理学方程 · 分布函数与局域近似",
  "url": "../Source-Code/physics.html#distribution",
  "text": "对物种 a ，取温度为能量单位，电荷取 q a = Z a e 。先考虑电势在磁面上为常数的情形。 f a = f M a + f a 1 , f M a = n a π 3 / 2 v t a 3 exp ( − x a 2 ) 速率 x a = v / v t a ，其中 v t a = 2 T a / m a 。不同粒子使用各自的热速率。 俯仰角余弦 ξ = v ∥ / v ，范围为 [ − 1 , 1 ] 。 径向驱动 由输入的背景剖面及其导数确定。忽略扰动分布的跨面耦合后，可以独立求解每个磁面。 该模型要求存在嵌套磁面，典型径向轨道宽度小于剖面变化尺度。磁岛、随机场区、强输运垒附近的有限轨道宽度效应和湍流输运需要另外评估。"
 },
 {
  "title": "漂移动理学方程 · 梯度如何进入方程",
  "url": "../Source-Code/physics.html#equation",
  "text": "取 RHSMode=1 、 includePhi1=.false. ，并关闭感应平行电场和切向磁漂移。记径向磁漂移为 u m a = 𝐯 m a · ∇ r ，则基准方程可写成 ( ℒ a f a 1 ) − C a l i n − S a = − u m a f M a A a A a = n a ′ n a + Z a e T a Φ 0 ′ + ( x a 2 − 3 2 ) T a ′ T a 撇号 表示对同一个径向坐标求导。若用物理小半径 r ，则 Φ 0 ′ = − E r 。电子的 Z a 为负。 轨道算符 ℒ a 含平行运动、面内电漂移、磁镜力与电场引起的速度空间导数。它决定粒子怎样沿轨道采样驱动项。 碰撞项 C a l i n 耦合速度空间和物种。 约束源项 S a 的系数由求解器同时确定，用于满足局域稳态方程的可解性条件。 默认轨道与 DKES 轨道 对默认模型， 𝐛 = 𝐁 / B ， ∇ ∥ B = 𝐛 · ∇ B ，有 ℒ a = ( v ∥ 𝐛 + 𝐯 E 0 ) · ∇ + ξ ˙ ∂ ξ + x ˙ a ∂ x a 𝐯 E 0 = Φ 0 ′ B 2 𝐁 × ∇ r , x ˙ a = − u m a Z a e Φ 0 ′ 2 T a x a ξ ˙ = 1 − ξ 2 2 B ( − v ∇ ∥ B + ξ 𝐯 E 0 · ∇ B ) 轨道 useDKESExBDrift includeXDotTerm includeElectricFieldTermInXiDot 默认 假 真 真 DKES 真 假 假 DKES 选择将面内电漂移分母的局部 B 2 换成磁面平均 ⟨ B 2 ⟩ ，关闭速率导数和俯仰角导数中的电场贡献，保留磁镜力。切向磁漂移由 magneticDriftScheme 另行控制。两种轨道选择均可保留径向磁漂移驱动。"
 },
 {
  "title": "漂移动理学方程 · 碰撞算符与矩约束",
  "url": "../Source-Code/physics.html#collision",
  "text": "完整线性化算符包含试验粒子项和场粒子项。以磁面 Maxwell 分布为背景时， C a l i n = ∑ b ( C a b [ f a 1 , f M b ] + C a b [ f M a , f b 1 ] ) collisionOperator=0 包括俯仰角散射、能量散射和场粒子响应。比较自举电流或多物种摩擦力时，动量交换尤为重要。 collisionOperator=1 仅保留 Lorentz 俯仰角散射。不同速率之间的能量耦合及动量守恒修正不在此模型内。 constraintScheme=-1 按碰撞算符选择约束。完整线性化模型的常用约束令各物种扰动的磁面平均密度矩和能量矩为零。程序报告的约束源强与外部加热功率含义不同。 如需显式加入不同背景温度之间的碰撞热交换，另见 温度均衡碰撞项 的系数和能量矩对照。"
 },
 {
  "title": "漂移动理学方程 · 面内电势与准中性",
  "url": "../Source-Code/physics.html#potential",
  "text": "令 Φ = Φ 0 ( r ) + Φ 1 ( θ , ζ ) 。当 includePhi1 为真且 readExternalPhi1 为假，程序将面内电势作为未知量。完整准中性模型同时求解 λ + ∑ a Z a ∫ ( f a 0 + f a 1 ) d 3 v = 0 , ⟨ Φ 1 ⟩ = 0 零阶分布含 Boltzmann 因子 f a 0 = f M a exp ( − Z a e Φ 1 / T a ) 。此时输入的密度系数与零阶磁面平均密度一般不同。 λ 是约束乘子。使用绝热物种或其他准中性选项时，应同时核对各自的电荷响应。 自洽求解时， includePhi1InCollisionOperator 决定碰撞背景是否包含面内变化。改用 外部电势 时须关闭此选项，并核对平衡、磁面和电势归一化。 同时开启切向磁漂移和面内电势时，程序会提示部分耦合项尚未实现。解释结果时应注明此模型限制。 面内电势产生径向电漂移。求双极电场时需用 总漂移通量 ，并在 外层改变电场 。本版内建求根与 includePhi1 互斥。"
 },
 {
  "title": "输入平衡与几何",
  "url": "../Source-Code/geometry.html",
  "text": "磁面位置、剖面梯度和通量分量各有坐标约定。把一种坐标换成另一种时，梯度和通量的转换因子互为倒数。"
 },
 {
  "title": "输入平衡与几何 · 选择磁场几何",
  "url": "../Source-Code/geometry.html#files",
  "text": "geometryScheme 输入 所用磁面与限制 1 解析谐波和 Boozer 几何参数 按指定的磁场强度谱计算，需使旋转变换、协变分量和尺度一致。 2、3、4 内置简化模型 前两项为 LHD 的两种构型，4 为 W7-X。均固定在 rN=0.5 ，忽略其他选面要求。 5 equilibriumFile 指向 VMEC 的 wout 从平衡文件读取场周期、边界磁通、小半径与傅里叶谱。使用 NetCDF 时构建需启用相应库。 11、12 IPP 格式 .bc 文件 分别用于仿星器对称和非对称的 Boozer 数据。核对谐波截断和实际选面。 13 namelist 中的 Boozer 参数 为直接给定谱的优化计算设计，需要自洽的周期、谐波、旋转变换和协变分量。 VMEC 的选面方式 VMECRadialOption=0 在所请求的归一化磁通处插值。各物理量分别使用其原始整网格或半网格。 VMECRadialOption=1 取最近的半网格面， 2 取最近的整网格面。源程序的初始设置是 1 。 *_wish 表示请求值。将结果与剖面耦合前，检查输出 psiN 、 rN 与剖面的采样面一致。靠近边界时尤其要核对插值和外推。 Boozer 谐波与磁面 解析模型保留环向模数的符号。两项螺旋谐波同时存在时，场周期数取两者环向模数绝对值的最大公约数。例如 −6 和 4 对应两个场周期。 读取 .bc 文件时， VMECRadialOption=0 按磁通插值， 1 选取半径最接近的已存磁面。只有单张磁面时，程序可读取该面的角向信息，但无法从相邻磁面求差分。此时场强、旋转变换和两个协变通量函数的径向导数按零处理，不宜据此推断磁剪切。 min_Bmn_to_load 同时影响关联的形状谐波。比较径向度规或经典输运时，除检查场强谱外，还应检查磁面形状随截断阈值的变化。"
 },
 {
  "title": "输入平衡与几何 · 四种径向坐标",
  "url": "../Source-Code/geometry.html#radius",
  "text": "对 VMEC 的带符号环向磁通 Ψ t ，以边界值 Ψ t , a 归一化。 B ¯ 和 R ¯ 为参考磁场和长度。在读入 VMEC 或 IPP 文件时取 1 T 和 1 m。 ψ ^ = Ψ t 2 π B ¯ R ¯ 2 , s = ψ ^ ψ ^ a , ρ = s , r ^ = a ^ ρ 选项 inputRadialCoordinate 指定位置 inputRadialCoordinateForGradients 指定梯度 0 psiHat_wish dNHatdpsiHats 、 dTHatdpsiHats 、 dPhiHatdpsiHat 1 psiN_wish dNHatdpsiNs 、 dTHatdpsiNs 、 dPhiHatdpsiN 2 rHat_wish dNHatdrHats 、 dTHatdrHats 、 dPhiHatdrHat 3 rN_wish dNHatdrNs 、 dTHatdrNs 、 dPhiHatdrN 4 不可用于位置 密度与温度同选项 2，电场填 Er ，符号与 dPhiHatdrHat 相反。 位置选项与梯度选项可以不同。 rN 以最后闭合磁面为 1。若输运网格只到 ρ = 0.7 ，该外边界传给 SFINCS 的 rN 仍是 0.7。"
 },
 {
  "title": "输入平衡与几何 · 从剖面导数到通量分量",
  "url": "../Source-Code/geometry.html#conversion",
  "text": "记 X ^ 为无量纲密度或温度， κ X = − d ln X / d ρ ，则在 ρ > 0 时 d X ^ d ρ = − X ^ κ X , d X ^ d s = 1 2 ρ d X ^ d ρ , d X ^ d r ^ = 1 a ^ d X ^ d ρ 径向通量含有速度与坐标梯度的点积。将 ∇ s = 2 ρ ∇ ρ 代入后，同一个物理通量满足 F ^ s = 2 ρ F ^ ρ , F ^ r ^ = a ^ F ^ ρ , F ^ ψ ^ = ψ ^ a F ^ s 例如 ρ = 0.25 对应 s = 0.0625 。对 s 的剖面导数是对 ρ 导数的两倍，而 _psiN 通量是 _rN 通量的一半。轴上不能直接除以 2 ρ 。 电场初猜 E ^ r = − d Φ ^ 0 d r ^ , d Φ ^ 0 d ρ = − a ^ E ^ r 选用梯度坐标 3 时，初始电场由 dPhiHatdrN 给出。仅修改 Er 无法改变该输入路径的初猜。选用梯度坐标 4 才直接读取 Er 。"
 },
 {
  "title": "离散与并行求解",
  "url": "../Source-Code/numerics.html",
  "text": "离散化先把一个磁面上的动理学方程变成稀疏线性系统。自洽求解面内电势时，还需反复更新残差和雅可比矩阵。两种路径都需要单独验证网格分辨率。"
 },
 {
  "title": "离散与并行求解 · 四个计算坐标",
  "url": "../Source-Code/numerics.html#grids",
  "text": "变量 输入 离散方式 极向角 θ Ntheta 覆盖一个极向周期，周期边界。 环向角 ζ Nzeta 覆盖一个磁场周期 2 π / N P e r i o d s 。全环积分的求积权重包含场周期数。 俯仰角余弦 ξ Nxi 展开为 Legendre 多项式，不同速率点可保留不同数量的模。 热速率归一化的速率 x Nx 默认 xGridScheme=5 ，采用不含原点的加权多项式网格。 角向微分 thetaDerivativeScheme 与 zetaDerivativeScheme 分别指定周期微分。模式 0 为 Fourier 谱配点，模式 1 与 2 分别用三点、五点差分模板。默认模式 2 对应四阶中心差分。面内电漂移和切向磁漂移有独立的差分选项。 开启 forceOddNthetaAndNzeta 时，偶数角向点数会调成奇数。做分辨率扫描时记录实际输出，避免把相邻两组等效网格算成两次加密。 速度空间 f a 1 ( θ , ζ , x j , ξ ) = ∑ ℓ = 0 L j − 1 f a ℓ ( θ , ζ , x j ) P ℓ ( ξ ) Nxi_for_x_option=0 使各速率点保留同样多的 Legendre 模。径向驱动含二阶项，因此统一截断至少需要 0、1、2 三个模。 选项 1 和 2 使低速处的模数分别随速率线性或二次增加，并为诊断和碰撞项保留必要的最低阶数。 选项 3 允许高速处的模数超过输入的 Nxi 。估算内存时使用实际的 L j 。 NL 控制处理碰撞势的 Legendre 模数。它与分布函数的 Nxi 分工不同。 只计各物种的分布函数，未知量约为 N s p e c i e s N θ N ζ ∑ j L j 。约束源强和面内电势等未知量另计。"
 },
 {
  "title": "离散与并行求解 · 矩阵、预条件与残差",
  "url": "../Source-Code/numerics.html#solver",
  "text": "组装。 indices.F90 将物种、速度空间和角网格映射到向量下标。 preallocateMatrix.F90 预分配稀疏矩阵， populateMatrix.F90 填入轨道、碰撞与约束的耦合项。 线性求解。 默认 PETSc KSP 路径使用 GMRES， solverTolerance 参与设置相对容差。运行时的 PETSc 选项可能覆盖输入设置，比较前保留完整命令。 预条件。 求解一个较简化的矩阵系统可以减少 Krylov 迭代次数。 preconditioner_x 等参数控制预条件矩阵保留多少耦合，完整物理算符仍由动理学模型决定。 非线性求解。 自洽面内电势模式由 SNES 更新未知量。每一步检查线性子问题，结束后另查非线性残差与终止原因。 线性问题的特殊路径 非线性模式用 SNES 监视回调生成迭代诊断。单右端线性模式通常只执行一次 Newton 更新，外层迭代次数到限这一信息本身无法判定线性求解是否成功。 对已求解的线性系统，维护版先检查 KSP 终止原因，再用原矩阵和返回解 复算残差 。日志中 Linear residual check 的 norm 是未经预条件处理的残差二范数， rhs 是右端二范数， limit 是本次验收上限。该检查衡量离散方程的求解误差，仍须另做 网格加密 。"
 },
 {
  "title": "离散与并行求解 · 伴随灵敏度",
  "url": "../Source-Code/numerics.html#adjoint",
  "text": "设离散系统为 A ( λ ) u = b ( λ ) ，目标量为 M ( u , λ ) ，例如某一物种的径向通量。 λ 可代表一个 Boozer 场强谐波。实数离散伴随可写成 A T p = ( ∂ M ∂ u ) T d M d λ = ∂ M ∂ λ + p T ( ∂ b ∂ λ − ∂ A ∂ λ u ) 固定电场。 在相同电场处计算几何变化引起的驱动、算符与诊断显式变化。对同一标量目标，改变几何参数时可以复用伴随解。 双极约束。 设程序使用的电场变量为 y 。若 J ρ ( y , λ ) = 0 且 ∂ y J ρ 非零，还要计入根随几何的变化。 近简并根。 当电流曲线在根附近很平，导数对误差敏感。电流对电场的斜率为零时，下面的隐函数公式失效。 d y d λ = − ∂ λ J ρ ∂ y J ρ , d M d λ | J ρ = 0 = ∂ λ M + ∂ y M d y d λ 公式中的偏导数已包含动理学响应。若 y 取归一化电势对磁通的导数，切换到物理电场时还要换算符号和几何尺度。"
 },
 {
  "title": "离散与并行求解 · MPI 并行与计算成本",
  "url": "../Source-Code/numerics.html#parallel",
  "text": "单个磁面。 PETSc 沿点数较多的角向网格划分任务，MPI 进程数不能超过实际 Ntheta 和 Nzeta 中的较大值。预条件分解或直接求解可由 MUMPS 或 SuperLU_DIST 承担，具体取决于链接的 PETSc 配置。 多个磁面。 固定平衡和剖面后可以独立提交各磁面。若相邻磁面依赖前一面的电场初猜，提交前须先规定如何追踪同一支根。每次任务使用独立目录。 内存与计时。 分开记录矩阵组装、分解、迭代和输出时间，结合峰值内存与迭代次数比较。将解向量汇集到主进程的诊断也可能占用大量内存。 线程和设备。 纯 MPI 对照可先固定每个进程的 BLAS 与 OpenMP 线程为 1，再按核数和内存试验不同组合。这里讨论的是 Fortran、MPI 与 PETSc 路径，未测量 GPU、JAX 或独立 OpenMP 内核的加速比。 相同输入下，先比较不同进程数的电场、各物种通量和残差，再报告耗时。浮点归约顺序可能改变末位数字，近零量同时给出绝对差。"
 },
 {
  "title": "双极电场与收敛",
  "url": "../Source-Code/ambipolar.html",
  "text": "双极性只约束各物种粒子通量的带电荷之和。零净电流仍允许非零粒子输运和能量输运。判断结果可用，需要分别考察线性系统、电场根和网格分辨率。"
 },
 {
  "title": "双极电场与收敛 · 从粒子通量求根",
  "url": "../Source-Code/ambipolar.html#root",
  "text": "电场在哪一步确定 固定电场时， ambipolarSolve=.false. 是默认设置。程序先把给定电场或电势梯度转换成各径向坐标下的导数，再求解漂移动理学方程。由这一次解算出的径向电流可以非零。 打开双极求根后，外层算法选择下一次试算的电场，内层程序在该电场下求分布函数。一次试算按下列顺序进行。 更新电场。 updateEr 设置试探值，并按选定的径向坐标转换电势梯度。 求解各物种分布。 mainSolverLoop 组装轨道、碰撞、约束和驱动项，求解后核查残差。 计算电流。 从同一次求解的粒子通量构造电荷加权和。若电流残差超限，外层算法更新电场，重新完成前两步。 可沿 主程序 、 求根与电场更新 、 动理学求解 和 通量诊断 核对调用顺序。 双极条件 在内建求根支持的无面内电势模式下，程序对每个候选电场重新求解动理学方程。用 particleFlux_vm_rN 计算 J ρ ( E ^ r ) = ∑ a Z a Γ ^ a , ρ ( E ^ r ) = 0 对氢离子和电子， Z i = 1 、 Z e = − 1 ，目标是两者的带符号粒子通量相等。若有多价杂质，也要计入其电荷权重。不能用能量通量替代粒子通量。 ambipolarSolve=.true. 打开内建求根。 Er_min 、 Er_max 是起始搜索区间，初始电场由 梯度坐标 决定。 ambipolarSolveOption=2 采用 Brent 算法，将括区间、插值和二分法结合。这是 VMEC 几何的一般选择。求根器可能扩大起始区间，因此应保留试探记录。 选项 1 混合 Newton 与二分，选项 3 使用 Newton 迭代。两者通过伴随方程求电流导数。维护版要求 Boozer 坐标、关闭切向磁漂移和面内电势、无感应电场、完整线性化碰撞算符及相容的约束。平坦根、接近零的导数和初猜偏离根都会影响稳定性。 自洽或外部给定面内电势时，关闭内建求根。在外层逐点改变电场，检查每一点的求解状态，使用总漂移粒子通量构造双极条件。 多根与同一根支 先在目标区间取一组固定电场，绘出 J ρ ( E ^ r ) 。对每段变号区间分别求根，并检查接近零但未变号的极值点。跨磁面、时间步或分辨率比较时，记录初猜和根的位置，必要时重扫。单次求根不能确定所有根及其物理稳定性。"
 },
 {
  "title": "双极电场与收敛 · 如何复核返回的根",
  "url": "../Source-Code/ambipolar.html#residual",
  "text": "同时报告绝对残差和电荷通量的典型尺度。当尺度非零时再计算相对量。 J * = max a | Z a Γ ^ a , ρ | , η = | J ρ | J * 在每个试探点核查 KSP 终止原因和线性残差。求解失败的点不能用于判断电流变号或插值。 读取最终电场，核对它与各个坐标下的电势导数。使用同一记录中的所有物种通量重算 J ρ 。 Er_search_tolerance_f 对应电流残差， Er_search_tolerance_dx 在维护版的 Newton 类方法中控制电场步长检查。即使电场变化很小，仍需检验实际电流。 当各物种通量都接近零时，以明确的绝对误差尺度为主。若 J * = 0 ，把相对值标为未定义。需要更强证据时，固定返回电场再解一次，并对照全部通量。"
 },
 {
  "title": "双极电场与收敛 · 递增精度与用户验收",
  "url": "../Source-Code/ambipolar.html#convergence",
  "text": "分辨率是算例设置。 一次计算得到有限值、程序正常结束或双极残差很小，都无法单独证明目标物理量已随分辨率收敛。 检查层次 逐次改变 主要比较量 线性与非线性求解 收紧线性容差，必要时收紧非线性容差 终止原因、相对残差、固定网格下的通量变化 角网格 分别增加 Ntheta 、 Nzeta 磁场谱解析度、陷获粒子贡献与电流 速度空间 分别增加 Nx 、 Nxi ，必要时检查 NL 高速粒子权重、陷获与通过边界、各物种通量 电场求根 收紧根容差并复查同一根支 电场、绝对电流残差、相对电流不平衡 综合复查 对敏感方向联合加密 最终报告的电场、热功率、粒子通量或电流矩 区分求解失败和网格误差 同一个网格先复算真实残差，再对不同网格的物理量做比较。少数物种的右端很小时，总残差可能掩盖该物种的误差。可按物种分别归一化并检查修正前后的通量。 扫描 Nx 时固定同一个电场和物理模型，记录 x 与 Nxi_for_x 。节点位置随 Nx 改变。比较能量通量时， heatFlux_vm_psiHat_vs_x 已包含求积权重，先沿速率求和，再与同一径向坐标下的通量核对。按相同速率范围比较带符号的贡献，检查大幅正负相消。逐下标相减会把不同速率混在一起。 对包含切向磁漂移的算例，可用 xDotDerivativeScheme=11 对照默认格式 0。该选项只改变电场引起的速率平流项的导数。即使电子能量通量变平滑，也须复查两种粒子通量和离子能量通量。关闭漂移项或改变碰撞率会改变模型，所得功率不可直接替换原工况结果。 建议每个方向从相同基准开始，至少安排初始、加密、再加密三档。选取代表性磁面和碰撞率，同时比较相邻两档的绝对差和相对差。围绕过零值或近零值，优先使用有物理意义的绝对误差。若根支发生变化，应先定位根，再讨论网格误差。 W7-X 算例 用来检查电场与通量能否对应同一解。报告具体物理预测前，还需针对目标工况和诊断量完成独立的多档加密。"
 },
 {
  "title": "IPO",
  "url": "../Source-Code/io.html",
  "text": "一次计算的最小单元是独立运行目录。目录内保存输入、平衡文件或其可追溯引用、运行命令、标准输出和本次新生成的 HDF5。"
 },
 {
  "title": "IPO · Input · 输入文件",
  "url": "../Source-Code/io.html#input",
  "text": "文件 用途 需要检查的内容 input.namelist 主程序参数 按组序给出，组末保留斜杠和文件末换行。物种顺序在各个数组中一致。 wout_*.nc 或 .bc 外部磁几何 与 geometryScheme 匹配，确保所有 MPI 进程均可读取。 externalPhi1.h5 可选的外部面内电势 仅按指定模式使用。核对网格、归一化和 externalPhi1Filename 。 profiles 可选的外部扫描输入 用于相关扫描工具。单磁面 Fortran 主程序直接从 namelist 接收局域值。 外部面内电势 同时开启 includePhi1 和 readExternalPhi1 时，程序读取 externalPhi1Filename 指定的文件。若需让电势进入动理学方程，还须开启 includePhi1InKineticEquation 。 尺寸。 提供 Ntheta 、 Nzeta 、 NIterations 、 NPeriods 四个整数，以及一维角坐标 theta 、 zeta 。 Phi1Hat 在 h5py 中的轴序为 Nzeta × Ntheta × NIterations 。即使只有一条记录，也应保留末轴。 插值。 程序使用最后一条电势记录。源网格应递增、均匀并覆盖一个周期，环向允许单点。若同时给出周期首尾两点，电势应一致。角网格不同时按源网格周期作线性插值，再在计算网格上求导。 物理条件。 场周期数不同时程序会给出警告。使用者仍需确认角坐标、平衡磁面和参考电势一致，并核实源文件中最后一条记录的求解状态。 namelist 读取顺序 下面列出组序。实际计算时需在各组填写物种、平衡和其他参数，可直接参照 算例输入 。 &general / &geometryParameters / &speciesParameters / &physicsParameters / &resolutionParameters / &otherNumericalParameters / &preconditionerOptions / &export_f / RHSMode=4 或 5 另需在末尾提供 &adjointOptions 组。前八组即便使用初始设置也要按顺序保留。程序根据 Zs 的长度确定动力学物种数，各物种的密度、温度、质量及选用的梯度数组必须与之匹配。"
 },
 {
  "title": "IPO · Process · 构建与运行",
  "url": "../Source-Code/io.html#process",
  "text": "使用现有可执行文件可直接运行。重新构建时，先使 MPI、实数 PETSc、HDF5 Fortran 和 NetCDF Fortran 的编译器与库路径一致。在 fortran/version3 目录下， SFINCS_SYSTEM 选择同名的 makefiles/makefile.* 构建配置。 export SFINCS_SYSTEM=lyh_art make test_make make 维护版的 lyh_art 配置用 mpifort 编译，并从 PETSC_DIR 所指环境查找头文件和共享库。请在构建前设置这一环境变量，确保 PETSc、LAPACK、BLAS 可链接。若本机使用不同编译器、库目录或链接方式，应选择适用的构建配置。以下命令在已准备好输入的独立运行目录中执行，要求 sfincs 已加入可执行文件搜索路径。 export OMP_NUM_THREADS=1 export OPENBLAS_NUM_THREADS=1 mpiexec -n 2 sfincs -ksp_converged_reason > run.log 2>&1 sfincs_init 建立 MPI 通信环境与 PETSc 上下文，读取 namelist。 sfincs_prepare 校验输入、选择求解库、初始化几何和网格，按需读取外部面内电势。 sfincs_run 统一径向导数，计算相关的经典输运量，初始化 HDF5，执行固定电场或双极求根，再结束输出。 sfincs_finalize 释放相关数组，主程序结束 MPI。运行计时和失败诊断应与输入一并归档。"
 },
 {
  "title": "IPO · Output · 接收结果",
  "url": "../Source-Code/io.html#output",
  "text": "默认输出文件为 sfincsOutput.h5 。 outputFilename 可覆盖文件名。运行前使用新目录，避免把旧结果当成这一次的输出。若要保存分布函数或矩阵，先估算磁盘空间。 文件与运行。 检查进程退出码、当前运行日志、线性求解状态，以及文件中 finished 是否等于 integerToRepresentTrue 。本版表示假的整数为 −1，在 Python 中直接转换成布尔值会得到真。 身份。 核对 rN 、 psiN 、 aHat 、几何选项、 Zs 、 mHats 、 nHats 、 THats 、梯度和归一化参数。外部程序应保留提交时的参数副本供比较。 维度。 核对 NIterations 与实际记录列数。单右端问题的最后有效记录表示最终状态。矩阵模式的各列对应不同右端，不能只保留最后一列。 数值。 非线性问题检查 didNonlinearCalculationConverge 及相关残差。对照 可用性标志 检查所需物理量的有限性，并在自动求根时 复算双极性 。 用 Python 复算电流 下例只演示无面内电势、单右端、h5py 维度为「物种 × 记录」的已完成计算。它用于数值复核，求解日志和输入身份仍应另行检查。 import h5py, numpy as np with h5py.File(\"sfincsOutput.h5\", \"r\") as f: def scalar(key): return np.asarray(f[key][()]).item() if (scalar(\"finished\") != scalar(\"integerToRepresentTrue\") or scalar(\"RHSMode\") != 1 or scalar(\"includePhi1\") != scalar(\"integerToRepresentFalse\")): raise ValueError(\"Check run status and model\") z = f[\"Zs\"][:] gamma = f[\"particleFlux_vm_rN\"] count = scalar(\"NIterations\") if count < 1 or gamma.shape != (len(z), count): raise ValueError(\"Invalid dimensions\") charges = z * gamma[:, -1] er = scalar(\"Er\") if not (np.isfinite(charges).all() and np.isfinite(er)): raise ValueError(\"Nonfinite diagnostic\") J = charges.sum() scale = np.abs(charges).max() print(er, J, abs(J) / scale if scale else None) HDF5 输出索引 按功能列出实际写入路径。 物理量与单位换算 给出穿面流率和功率计算方法。"
 },
 {
  "title": "物理量与单位换算",
  "url": "../Source-Code/units.html",
  "text": "程序使用无量纲变量。对带帽量做单位还原之前，应确认输入采用的参考尺度、径向坐标、漂移分量和分布函数部分。"
 },
 {
  "title": "物理量与单位换算 · 参考尺度与归一化",
  "url": "../Source-Code/units.html#scales",
  "text": "取参考质量 m ¯ 、温度 T ¯ 、密度 n ¯ 、电势 Φ ¯ 、磁场 B ¯ 与长度 R ¯ 。温度在 SI 公式中按焦耳计， e 为正的元电荷。程序通过三组无量纲参数接收这些尺度的组合。 v ¯ = 2 T ¯ m ¯ , Δ = m ¯ v ¯ e B ¯ R ¯ , α = e Φ ¯ T ¯ , ν n = ν ¯ R ¯ v ¯ ν ¯ = 4 2 π n ¯ e 4 ln Λ 3 ( 4 π ϵ 0 ) 2 m ¯ T ¯ 3 / 2 物种输入。 mHats 、 nHats 、 THats 分别除以参考质量、密度、温度。 Zs 使用带符号电荷数。 常用尺度。 取质子质量、1 keV、 10 20 m − 3 、1 kV、1 T、1 m 时， Δ ≈ 0.0045694 ， α = 1 。若 ln Λ = 17 ， ν n ≈ 0.00833 。 径向电场。 HDF5 中 Er 为归一化电场，乘以 Φ ¯ / R ¯ 得到实际电场。在上述尺度下，读到的数值对应 kV/m。 碰撞频率。 nu_n 描述参考参数下的频率。物种质量、电荷、密度和温度仍会改变实际碰撞率。正负号和自动推算规则应在输入时确定。"
 },
 {
  "title": "物理量与单位换算 · 选择正确的通量",
  "url": "../Source-Code/units.html#moments",
  "text": "以径向坐标 ρ 和所选漂移速度 v d 为例，尖括号表示磁面平均。令 ρ ˙ = v d · ∇ ρ 。 Γ ^ a , ρ = R ¯ n ¯ v ¯ ⟨ ∫ f a ρ ˙ d 3 v ⟩ Q ^ a , ρ = R ¯ n ¯ m ¯ v ¯ 3 ⟨ ∫ m a v 2 2 f a ρ ˙ d 3 v ⟩ 字段组成 物理量 使用条件 particleFlux 粒子数通量 逐物种带电荷求和可检验双极性。 heatFlux 总动能通量 保留粒子输运携带的动能。外部程序若需扣除焓流，先核对能量方程定义。 momentumFlux 磁场强度加权的平行动量通量 速度矩中含物种质量、平行速度和磁场强度。面内电势可产生 径向电漂移贡献 。 _vm_ 磁漂移贡献 关闭面内电势时用于通常的新经典径向通量。 _vE_ 电漂移贡献 面内电势梯度可驱动跨面电漂移。 _vd_ 两种漂移之和 考虑面内电势时检查该总量。经典输运为单独的诊断。 _rN 沿归一化半径梯度的分量 与 d V / d ρ 配对。其他坐标的通量应配合相应的体积导数。"
 },
 {
  "title": "物理量与单位换算 · 经典输运与黏滞诊断的可用性",
  "url": "../Source-Code/units.html#availability",
  "text": "维护版在 HDF5 中写入三个逻辑整数。请逐项与 integerToRepresentTrue 比较。假值为 −1，直接使用 Python 的 bool 会误判。 标志 为真时满足的条件 对应输出 uHatAvailable Boozer 几何辅助量在整个角网格上有限。 uHat NTVAvailable 新经典环向黏滞的几何核有限，且至少一个速率节点保留二阶 Legendre 模。 NTV 、 NTVBeforeSurfaceIntegral classicalFluxAvailable 径向度规 gpsiHatpsiHat 有限。可由 VMEC 或含磁面形状的 Boozer 文件提供。 经典粒子与能量通量，包括取面内电势为零的结果。 例如 geometryScheme=5 直接使用 VMEC 坐标。此路径没有实现 Boozer 的黏滞核，前两项标志为假，相应诊断取 NaN 。这不表示物理黏滞为零，也不妨碍单独检查径向粒子通量与双极性。 标志为真只说明所需输入可用。若目标量仍出现非有限值，应停止使用该结果并查明原因。旧文件缺少这些标志时，应回查几何分支和实际数组。"
 },
 {
  "title": "物理量与单位换算 · 穿面粒子数率与功率",
  "url": "../Source-Code/units.html#power",
  "text": "记 V ρ ′ = d V / d ρ ，取 SI 单位的体积导数。将含 ∇ ρ 的磁面平均通量乘以 V ρ ′ ，得到穿过整张磁面的流率。 N ˙ a = V ρ ′ n ¯ v ¯ R ¯ Γ ^ a , ρ , P a = V ρ ′ n ¯ m ¯ v ¯ 3 R ¯ Q ^ a , ρ N ˙ a 单位为每秒粒子数， P a 单位为 W。转换为 MW 时除以 10 6 。 由于 m ¯ v ¯ 2 = 2 T ¯ ，用温度尺度重写能量通量时要保留因子 2。 当 s = ρ 2 时， V ρ ′ = 2 ρ V s ′ ，而 F ^ s = 2 ρ F ^ ρ 。两种坐标给出的整面流率相同，可据此交叉验证数据接口。"
 },
 {
  "title": "物理量与单位换算 · 平行电流和自举电流",
  "url": "../Source-Code/units.html#current",
  "text": "FSABFlow 为逐物种的磁场强度加权平行粒子流矩。对其作带电荷求和，得到 FSABjHat 。 ⟨ j · B ⟩ = e n ¯ v ¯ B ¯ ∑ a Z a ⟨ B F l o w a ⟩ ^ 该式还原的是电流密度与磁场点积的磁面平均。比较自举贡献时应先排除外加平行电场等其他驱动。与平衡程序的环向电流或其对磁通的导数对照前，须按目标坐标、雅可比与单位重新投影。"
 },
 {
  "title": "输入参数索引",
  "url": "../Source-Code/parameters.html",
  "text": "共 9 组、145 项。按 readInput.F90 的组序查看参数。初始值来自变量声明和初始化过程，方括号内单个数值表示首项初值。输入校验或特殊模式可能覆盖这些值。 IPO 说明各组的读取条件。"
 },
 {
  "title": "HDF5 输出索引",
  "url": "../Source-Code/outputs.html",
  "text": "共 10 组、321 项。维度按 h5py 轴序排列。Niter 表示诊断记录数，Nsrc 表示约束源个数，上标 ᵉ 表示导出网格。字段随运行模式而变。读取黏滞与经典输运量前，先查 诊断可用性标志 。"
 },
 {
  "title": "SFINCS-lyh 改动记录",
  "url": "../Source-Code/changes.html",
  "text": "维护版基于 Fortran v3 的 8df54534 快照。复查一项差异时，应保持平衡、剖面、物理开关与网格不变，先定位程序行为差异，再评估分辨率对结果的影响。"
 },
 {
  "title": "SFINCS-lyh 改动记录 · 磁面几何与径向导数",
  "url": "../Source-Code/changes.html#geometry",
  "text": "VMEC 的整网格和半网格 磁面位置。 边界磁通直接取自平衡文件的最后一个整网格点。选取最外磁面时，插值区间以末点为上界。程序跳过半网格数组的占位项，用实际磁通间距计算旋转变换的径向导数。 磁场导数。 半网格上的磁场逆变分量先在相邻点间作差，得到整网格上的径向导数，再插值到目标磁面。边界采用最近的内部差分。原来置零的两项径向导数现在都由磁谱计算，非对称平衡同时计入余弦和正弦分量。 径向度规。 每次重建磁面时，先将位置和各方向导数的傅里叶和清零，再累加余弦谱与正弦谱。径向度规进入经典粒子和能量通量，单独比较场强无法检出这类误差。 度规复核 从 wout 的磁面坐标重建基矢，以叉积独立计算径向度规，并核对经典通量。 角坐标平移试验 将同一平衡的极向原点平移一个网格点，检查各场量和导数能否随之平移。 Boozer 谐波与磁剪切 极向和环向模数分别按 Ntheta 和 Nzeta 筛选。解析模型保留螺旋方向并采用两项谐波的共同周期。读入非对称 .bc 文件时，正弦系数和余弦系数共同参与筛选。阈值为零时可保留场强系数为零但携带形状信息的谐波。 计算最内磁面的径向导数时读取相邻磁面。若 .bc 只有一个磁面，缺少的径向导数置零并给出警告。依赖这些导数的模型需要多磁面输入。计算逆变磁场的导数时，同时对场强、旋转变换和协变分量求导。 magneticDriftScheme=9 的极向磁剪切项使用当前矩阵行对应的角网格点。 Nzeta=1 时，Boozer 谱只保留环向模数为零的项。单点求积权重先覆盖一个场周期，再乘场周期数，避免计算 VPrimeHat 时重复计入场周期数。 计算 uHat 的傅里叶系数和新经典环向黏滞核时，归一化因子按求解器的实数精度计算，避免先在单精度下做除法。 Boozer 几何试验 用解析谐波和合成磁面分别核对场强、角向导数、径向导数与度规。合成磁面用于检查坐标运算，不提供力平衡验证。"
 },
 {
  "title": "SFINCS-lyh 改动记录 · 速度空间与通量诊断",
  "url": "../Source-Code/changes.html#moments",
  "text": "截断整数边界与周期差分 Nxi_for_x_option=1 或 3 使用线性函数，选项 2 使用二次函数。程序按节点精度计算后再截断，保留原有上下限。旧版在 Nxi=80 、 x=2 时可能只留下 79 个模。修订后保留 80 个。 在五点周期角网格上，六点偏置差分模板中两个不同偏移会落到同一列。修订后两项系数相加，常量场的离散导数恢复为零。 网格测试 检查 18 组速率网格与截断条件。 周期矩阵测试 在 5 到 87 个点上核对 12 种格式的所有系数及常量导数。两项测试均可独立于动理学求解运行。 电漂移携带的平行动量 面内电势产生的径向 E×B 漂移与粒子速度无关。因此，逐物种将平行流矩 flow 乘以归一化质量、场强和径向电漂移，再做磁面平均，就能独立复算 momentumFlux_vE_psiHat 。 根据参考热速率的定义 m̄v̄² = 2T̄，归一化电漂移的系数为 αΔ/2。旧版在计算平行动量通量时多乘了 2。修正影响 _vE_ 项及包含该项的 _vd_ 总量。关闭面内电势时，这项贡献为零。 通量复核 先检查磁面积分前的局域量，再检查积分结果和四种径向坐标的换算。这样可避免磁面上正负贡献相消而掩盖系数错误。 速率多项式与碰撞势 权函数。 xGrid_k 改变正交多项式的积分权重。对分布函数求导、在不同物种的热速率网格间插值及导出分布函数时，统一使用多项式乘 Maxwell 因子 exp(−x²) 的表示，避免再乘一次 xᵏ。 高速尾部。 跨物种插值的目标点可能超出原节点范围。改用第一重心插值公式，避免交错求和产生接近零的分母。组装速率耦合项时保留非零小系数，防止遗漏被反向大系数放大的贡献。 低速极限。 小速率处用级数计算 Chandrasekhar 函数，减少相近数相减的误差。零速率点使用正则性条件，跳过该行动理学方程中的奇异项，同时保留零阶模对其他节点的贡献。 Rosenbluth 势。 在势网格外按各阶谐波的衰减规律计算外推项，使用实数除法。含面内电势和不含面内电势的碰撞项共用同一组势响应矩阵。单能模式跳过需要多个速率节点的微分模板。 可选诊断与外部电势 黏滞诊断复核 在非共振 Boozer 磁面上用傅里叶变换独立重建 uHat ，再利用压强各向异性与黏滞诊断共有的二阶 Legendre 矩核对积分。该试验检验内部一致性，绝对力矩的归一化仍需独立验证。 VMEC 路径未实现上述几何核。读取结果时，先查 三项可用性标志 ，再核对所需诊断。经典输运仅在径向度规有效时计算。 读取外部电势前，先检查 HDF5 数据集的实际维度和坐标。若输入缺失、尺寸不符、周期端点冲突或所用电势含非有限值，程序报错退出。 外部电势试验 还用独立的周期插值检查偏移网格、单环向点和重复周期端点。"
 },
 {
  "title": "SFINCS-lyh 改动记录 · 温度均衡碰撞项",
  "url": "../Source-Code/changes.html#thermal",
  "text": "两个线性化项中的同一份贡献 当 collisionOperator=0 且 includeTemperatureEquilibrationTerm=.true. 时，物种间存在背景 Maxwell 分布的温度均衡项。设 F a , F b 为所选背景，完整线性化算符为 L a b [ u a , u b ] = C a b [ u a , F b ] + C a b [ F a , u b ] 直接代入两个背景分布，右边会产生两份相同的 C a b [ F a , F b ] 。维护版在构造这一项时使用 L a b [ F a / 2 , F b / 2 ] = C a b [ F a , F b ] 这个因子只用于温度均衡驱动。扰动分布的碰撞项及整体碰撞频率保持原定义。 计算残差和雅可比时，按 includePhi1InCollisionOperator 选取背景分布，并从本次试探状态更新面内电势。 Krook 阻尼作用于扰动分布，不计入背景均衡驱动。单纯俯仰角散射对各向同性 Maxwell 分布没有这一贡献。 includeTemperatureEquilibrationTerm 默认关闭。关闭时，温度均衡项的这项修正不参与计算。 能量矩对照 在 温度均衡测试 中，两个合成物种的归一化质量分别为 1、0.7，温度为 0.9、1.5。固定 7 × 7 角网格、 Nxi=8 、 NL=4 与 Nxi_for_x_option=1 ，将 Nx 从 5 提至 8 和 12。 用温度均衡开关两次残差的差值提取该项，再与独立解析试验粒子表达式的能量矩比较。两物种在三档速率网格上的数值矩与参考矩之比，由原版约 2 变为 约 1，最大绝对偏差小于 10⁻¹⁴。该测试检验温度均衡项的系数。"
 },
 {
  "title": "SFINCS-lyh 改动记录 · 求根与电场更新",
  "url": "../Source-Code/changes.html#root",
  "text": "端点命中时保存同一个解 Brent 算法在交换候选点后可能选中先前的端点。旧路径直接写出最近一次试探的分布函数，造成成功日志与实际输出不一致。维护版将电场、分布函数和通量绑定到同一次实际求解。若接受先前的端点，则按需要在该电场重算，并再次核对残差。 在 W7-X 端点试验 中，上端点已有足够小的电流，而初猜与它明显不同。这个设置能区分真正更新解向量和只改写电场数值两种情况。 连续伴随中的电场项 使用连续伴随计算 Newton 步时，程序在求根阶段可能使用 RHSMode=1 。判断是否组装完整轨道的伴随电场修正项时，维护版按实际矩阵类型选择。面内电漂移反向后，极向和环向迎风差分也同步换向。固定场正问题和 Brent 求根不依赖这项连续伴随修正。 矩阵测试 对正负电场分别比较求根阶段与固定场伴随矩阵，核对两个方向的迎风模板，并用角向常量检验电场修正项。测试只覆盖组装，未作通量灵敏度的全面标定。 求根停止条件 Brent。 用电流残差验收根。区间到达浮点分辨率而残差仍超限时，报告停滞。电场步长和电流容差分别处理。 Newton 与二分混合算法。 根据径向电流的符号更新区间。导数或 Newton 步不适用时，使用区间中点。 Newton。 检查导数、边界和电场停滞。步长已经很小时，仍须实际计算新点并检查电流。 计算预算。 NEr_ambipolarSolve 对应实际电场试算次数上限，扩展区间和回算也消耗预算。超过预算或出现非有限电流时结束并报错。"
 },
 {
  "title": "SFINCS-lyh 改动记录 · 求解状态与输出",
  "url": "../Source-Code/changes.html#status",
  "text": "用返回解复算线性残差 KSP 的停止判据可能使用预条件残差或迭代估计值。即使它报告成功，返回解代入原方程后的残差仍可能超限。维护版在计算通量和接受电场试探点前增加以下检查。 复算。 用分布式矩阵和实际返回解计算 ‖b − Ax‖₂。单右端线性问题从零状态的残差重建右端。输运矩阵逐列复核，离散伴随按转置方程复核。 验收。 残差上限取绝对容差与相对容差乘 ‖b‖₂ 两者中的较大值。迭代法读取 KSP 实际容差。直接法通过独立验收读取相对和绝对容差。 solverTolerance 给出默认相对容差，命令行选项 -ksp_rtol 可覆盖它。零驱动未组装矩阵时单独核对右端。 修正。 超限时，在剩余迭代次数内复用已有预条件器，用右预条件 FGMRES 求解修正方程，最多修正三次。每次更新解后重新计算原方程残差。若修正后仍超限、迭代次数耗尽或残差非有限，程序报错退出。 测试失败路径时，可在独立目录用 -ksp_max_it 1 限制迭代次数，随后检查退出码和完成标记。线性残差、双极电流残差和网格加密误差需要分别评估。 电场与 HDF5 诊断 最终诊断同步更新 Er 与 dPhiHatdpsiHat 、 dPhiHatdpsiN 、 dPhiHatdrHat 、 dPhiHatdrN 。从同一条结果可复算四种坐标的电势梯度。 检查写入错误和 namelist 文本的末记录边界。伴随平行流输出按平行流选项判定。 求解器的成功标记只说明对应阶段已经结束。外部接口仍应核对输入身份、物种顺序、维度、有限性与双极残差。 并行求解与资源释放 makefile.lyh_art 改由 PETSC_DIR 指定共享库安装位置，降低迁移环境时对旧路径的依赖。该配置默认链接 PETSc、LAPACK 和 BLAS。 MPI 分区前检查角网格长度，分区时检查 PETSc 的返回状态。面内电势采用谱微分时，按角网格长度预留相应矩阵行的非零元空间。 线性与非线性路径分别检查迭代状态，直接分解和伴随求解同样检查返回结果。MUMPS 空间不足时可增加工作区重试，其他类型的失败应单独处理。 每次电场试算结束后，释放本次创建的 PETSc 矩阵、向量、求解器及收集解向量的上下文，避免多轮运行累计占用内存。 连续伴随内积和粒子、能量、平行流灵敏度由主进程完成积分后广播给所有进程。恢复 PETSc 数组访问并释放临时向量，避免进程间读取不同结果。 径向电流与面内电势广播时，MPI 数据类型与所用实数精度匹配。具体构建仍须核对 PETSc、HDF5 与 MPI 的类型和接口。"
 },
 {
  "title": "SFINCS-lyh 改动记录 · 输入与数值检查",
  "url": "../Source-Code/changes.html#validation",
  "text": "输入与转换 对缺失 namelist 组和输入错误返回非零退出码。检查物种输入的有限性、求根选项、求解开关、电场上下界、残差容差及计算预算。无效设置应在进入内层求解前报告。 按 Nzeta 触发环向分辨率提示。检查径向换算需要的非零边界磁通、有限正半径和剖面梯度。伴随路径的几何约束应在计算前生效。 输入精度保留为使用者控制项。对同一物理工况， 多次递增精度 才可估计离散误差。 几何与可选输出 对场强和逆雅可比增加有限性检查。不能由所选几何计算的径向度规、 uHat 和黏滞核使用 NaN 标识，避免把未初始化值误作有效诊断。 在新的求解中重置各项伴随诊断选项的内部状态。未被物种掩码选中的灵敏度标为不可用。检查伴随模式的上下界。若正问题与伴随问题选择的分解器类型不一致，维护版会中止并报告原因。 HDF5 可扩展数据集按当前数据块维度追加，校验创建和写入的返回值。关闭约束源时跳过对应的空维度设置。按运行模式释放属性列表与临时资源，修正布尔数组的物种维度标签。 输运矩阵的温度驱动 在 RHSMode=2 下，第二个右端需要隔离温度驱动。令 T′ = 1，须同时取 n′ = 3n/(2T)，才能使 n′/n − 3T′/(2T) 为零。原式乘以 T，在归一化温度恰好为 1 时看不出差异。 独立驱动试验 在相同几何与碰撞参数下，对照第二列和单独输入同一组梯度的粒子通量、能量通量与平行流。固定归一化密度 0.7，分别检查归一化温度 0.5、1 与 2。原版在两个非单位温度下的最大相对偏差为 43.84% 和 149.82%。 俯仰角散射与单能矩阵的数值稳定性 原版在 MUMPS 中强制设置较弱的选主元阈值。对 collisionOperator=1 的俯仰角散射计算和 RHSMode=3 的单能计算，维护版保留 MUMPS 自动选主元设置，仍可用 -mat_mumps_cntl_1 显式覆盖。 MUMPS 的 CNTL(1) 说明 给出这一选项的稳定性与内存权衡。 在 monoenergetic_geometryScheme1 算例，原版的 transportMatrix[1,0] 为 −1.087816，固定网格并恢复常规选主元后约为 −1.081094，落在上游参考值 −1.08109 的容差内。这里的下标采用 h5py 顺序。可用 -ksp_monitor_true_residual 查看迭代过程，再与维护版对返回解复算的残差对照。 双物种算例 geometryScheme4_2species_PAS_noEr 使用简化的 W7-X 磁场。原版强制使用 10⁻⁶ 的选主元阈值，预条件残差满足停止条件时，真实相对残差 ‖b − Ax‖₂ / ‖b‖₂ 仍为 5.45。只把求解容差由 10⁻⁶ 改成 10⁻¹⁰，六个参考量依然都超差。保持原输入并采用初次对照中 MUMPS 的常规阈值 0.01 后，迭代法与直接法的真实相对残差均约为 8.0 × 10⁻¹⁰，两个物种的平行流、粒子通量和能量通量均通过原有检验。 速度空间、雅可比与导数 速率单边差分矩阵从首个节点组装。速度相关的 Legendre 模数可能超过名义 Nxi 。模式索引、矩阵组装和分布函数导出要覆盖实际保留的所有阶数。 当网格包含零速率点时，低阶与高阶列的边界条件不同。非线性雅可比中须累加两个相邻 Legendre 模的贡献，且不能把缺失的模作为已有数据使用。 面内电势进入碰撞算符后，保持 Krook 阻尼和偏转频率的导数一致。伴随灵敏度依据原算符的漂移方向选择差分模板，并对几何因子和磁面平均值应用链式法则。 计算右端导数时，删除设置角向下标之前的无效取值。电场导数不依赖傅里叶模数，应使用已初始化的编号。双极约束下，电流斜率为零或非有限时拒绝计算未定义的灵敏度。"
 },
 {
  "title": "SFINCS-lyh 改动记录 · 验证范围",
  "url": "../Source-Code/changes.html#tests",
  "text": "检查分为正常求解、受控错误与数值分辨率三类。前两类用于定位程序缺陷，最后一类用于判断当前网格是否满足目标量的误差要求。具体输入与数据见 W7-X 算例 。 求解器与接口测试 W7-X 数据表 列出常规求根、端点命中与固定电场复算结果。另保留单进程与多进程、直接法、坐标切换、禁用监视器、最后一次试算和长输入的对照。验证脚本还要求 KSP 失败、缺少输入组、非法求根选项、预算不足和非有限剖面等情况明确报错，并检查文件中没有成功标记。 本次回归结果 检查对象 结果 判断依据 上游算例 选取的 23 个算例全部通过 含七个简化 W7-X 算例，沿用算例自带的参考值与容差。 双极电场与文件接口 21 组有效计算完成，7 组预设错误均被拒绝 核对电流、通量、坐标变换和失败时的文件标记。 输运矩阵第二列 三个温度下的输出均与独立求解一致 对照粒子通量、能量通量与平行流。 温度弛豫源 两物种的能量矩与独立公式之比偏离 1 小于 10⁻¹⁴ 分别取 5、8 和 12 个速率节点。 并行一致性 常规求根与单进程结果的最大相对差小于 8.0 × 10⁻¹³ 比较 2 和 4 个 MPI 进程得到的电场及通量。 各项结果只涉及表中的配置。电流达标后，仍须在同一支根上做 逐级加密试验 。 线性残差和经典通量 固定电场试验 使用两张 W7-X 磁面。在第一张磁面上改变分配内存的填充值，逐项比较径向度规、经典通量和新经典通量。三次计算的 27 个数据集均逐元素相同。随后用平衡文件独立重建度规与经典通量。 另一张磁面使用 11 × 15 的角网格、126 个名义俯仰角模和 10 个速率节点。原维护版报告 GMRES 收敛时，代回方程的相对残差约为 1.73 × 10⁻⁸。修订版用同一输入进行一次残差修正后达到 2.47 × 10⁻¹⁰。独立采用右预条件 FGMRES 也满足 10⁻⁹ 的容差。用两种路径比较归一化粒子和能量通量向量，以 FGMRES 结果的最大绝对分量为分母，相对差分别为 4.63 × 10⁻¹² 和 3.66 × 10⁻¹²。该对照检验同一网格上的离散解。 固定网格上的离散算符检查 矩阵复核脚本 包含迎风差分、DKES 轨道、零速率节点、面内电势和碰撞五类试验。复现下表时，两版均选用固定截断，运行脚本时设置 LEGENDRE_OPTION=0 。 用单进程合成几何算例检查离散公式，角网格为 7 × 7， Nx=6 、 Nxi=8 、 NL=4 、 Nxi_for_x_option=0 。将解析构造的矩阵作用与对相同离散方程做中心差分的结果比较，扰动步长为 2 × 10 − 5 。相对误差以参考向量的无穷范数归一化。零速率点的列另按解析模板直接核对。 检测量 原版相对误差 维护版相对误差 零速率处 0 阶至 2 阶耦合列 1.00 1.32 × 10⁻¹⁶ 迎风离散对径向电势梯度的导数 1.013 1.27 × 10⁻⁹ 对旋转变换的导数 0.0523 5.28 × 10⁻¹⁰ 残差对面内电势的导数 1.156 6.28 × 10⁻¹¹ 含面内电势的碰撞项及 Krook 阻尼时的残差导数 1.130 6.14 × 10⁻¹¹ 速率相关截断的另一项检查中， Nxi_for_x_option=3 ，输入 Nxi=8 ，实际最多保留 11 个模。维护版的导出映射覆盖所有保留模。这组检查针对矩阵实现，不能代替输运量的加密收敛检验。 复核伴随和程序分支 右端导数测试 核对动理学驱动随电场和几何的变化。 伴随并行测试 核对各进程的内积和灵敏度，并检查零电流斜率的拒绝路径。 补充回归 覆盖指定物种的伴随输出、分布函数导出、非线性状态和三条求根路径。 原有算例复核 同时检查进程返回状态、HDF5 关键物理量与算例原有的数值断言。 单个 W7-X 磁面不足以检验任意多杂质、强剖面梯度、自洽面内电势、全部伴随参数或全部机器环境。变更物理模型后需要独立对照。"
 },
 {
  "title": "W7-X 双极电场",
  "url": "../Ambipolar/",
  "text": "同一张 W7-X 磁面上，改变电场搜索上限可以检验求根器最终保存的分布函数和通量来自哪一次试算。两组计算使用相同平衡、物种、梯度和网格。"
 },
 {
  "title": "W7-X 双极电场 · 磁面与物种",
  "url": "../Ambipolar/#setup",
  "text": "输入平衡为 VMEC 的 wout_w7x.nc 。取 geometryScheme=5 、 VMECRadialOption=0 ，在 ρ = 0.31111111 处插值，对应 s ≈ 0.09679012 。位置和梯度都用坐标 3，初猜电场为零。 局部输入 氢离子 电子 电荷数 1 −1 归一化质量 1 0.000544617021 密度，单位 10 20 m − 3 0.33814815 0.33814815 温度，单位 keV 0.96049383 4.59125133 归一化密度对 ρ 的导数 −0.07617098 −0.07617098 归一化温度对 ρ 的导数 −0.25417141 −12.23224757 物理模型。 完整线性化碰撞算符， magneticDriftScheme=1 ，保留电场引起的速率与俯仰角项，关闭面内电势。 归一化。 参考磁场 1 T、长度 1 m、质量为质子质量、温度 1 keV、电势 1 kV， nu_n=0.00833 。输出 Er 数值对应 kV/m。 测试网格。 Ntheta=7 、 Nzeta=11 、 Nxi=8 、 Nx=2 ，线性容差 10 − 4 。使用低成本网格以便复现错误分支。"
 },
 {
  "title": "W7-X 双极电场 · 端点与初猜",
  "url": "../Ambipolar/#endpoint",
  "text": "普通求根使用 [ − 20 , 20 ] kV/m 的起始区间。保留的 swap1.in 将上限设为 2.108662105502023 kV/m。这个历史上限在当前程序上需要继续迭代。为单独检验端点处理， verify.py 将常规求根的返回值增加 5 × 10⁻⁷ kV/m 作为新上限，保持下限不变。三组均采用 Brent 算法，电流绝对容差为 10 − 12 ，最多试算 32 次。 为什么改上限。 新上限满足电流容差。脚本要求四次试算后返回该上限。如果求根器随后还计算了零电场初猜，直接写出最近一次的解就会留下错误通量。 如何核对。 从返回文件中的两项粒子通量重建 J ρ = Γ ^ i − Γ ^ e ，并在相同电场下独立复算两种粒子的能量通量。"
 },
 {
  "title": "W7-X 双极电场 · 维护版实测结果",
  "url": "../Ambipolar/#results",
  "text": "使用保留的历史上限时，原版曾返回零电场，氢离子与电子的粒子通量相差约 74.63%（按较大通量的绝对值归一化）。当前维护版在该上限下继续迭代。新的端点试验用同一网格的常规解设置上限，并在接受的电场下关闭自动求根复算。 运行 Eᵣ (kV/m) |Jρ| η Q̂ᵢ Q̂ₑ 常规求根 2.108642719 7.398e-15 2.849e-08 1.954858e-07 9.353720e-07 历史上限 2.108642646 2.756e-18 1.061e-11 1.954858e-07 9.353720e-07 端点试验 2.108643219 5.793e-14 2.231e-07 1.954858e-07 9.353717e-07 端点固定场复算 2.108643219 5.793e-14 2.231e-07 1.954858e-07 9.353717e-07 表中电流与两物种能量通量均以 rN 坐标归一化。固定场与端点解之间，电场、两项粒子通量及两项能量通量的最大相对差为 0.000e+00。数值按 CSV 的存储精度比较。 并行与坐标对照 以下各项取相同五个量的最大相对差。切换位置和剖面梯度坐标时，仍用输出中的 _rN 分量统一比较。 对照项 两组记录 最大相对差 单进程与双进程 baseline 与 two_ranks 7.094e-13 单进程与四进程 baseline 与 four_ranks 7.967e-13 自动求根的 ρ 与 s baseline 与 psiN 0.000e+00 固定电场的 ρ 与 s fixed_rho 与 fixed_psiN 0.000e+00"
 },
 {
  "title": "W7-X 双极电场 · 分辨率扫描",
  "url": "../Ambipolar/#resolution",
  "text": "只增加速率点数 固定极向和环向网格、俯仰角截断与线性容差。每一档都从相同初猜重新求根。图中连线只帮助读数，不能用来认定不同网格上的物理解属于同一根支。 图 1 随速率点数变化的双极电场和归一化能量通量。能量通量的纵轴使用对数刻度。点开任一图可查看原图。 Nθ × Nζ × Nξ × Nx Eᵣ (kV/m) Q̂ᵢ Q̂ₑ |Jρ| 7 × 11 × 8 × 2 2.108643 1.954858e-07 9.353720e-07 7.40e-15 7 × 11 × 8 × 3 23.48335 8.432982e-07 4.654229e-06 4.33e-15 7 × 11 × 8 × 4 8.390156 1.065503e-07 4.551958e-07 1.34e-15 7 × 11 × 8 × 5 20.93217 4.415117e-07 4.271252e-06 1.15e-14 7 × 11 × 8 × 6 -1.085158 2.457900e-09 4.165439e-09 9.10e-14 7 × 11 × 8 × 8 -1.087097 2.322862e-09 3.783550e-09 1.37e-13 本次扫描中，Nx 为 3 和 5 时，求根器扩大了起始区间，得到高于 20 kV/m 的电场。Nx 为 6 和 8 时，返回的电场均为负值。应在各网格上先做固定电场扫描，确认根支后再估计同一物理解的离散误差。 同时增加角向与速度空间分辨率 这一组将线性容差设为 10⁻⁶，再改变四个方向的离散。对照上一组时需计入容差的变化。 Nθ × Nζ × Nξ × Nx Eᵣ (kV/m) Q̂ᵢ Q̂ₑ |Jρ| 7 × 11 × 8 × 4 8.389848 1.065593e-07 4.552111e-07 1.45e-15 9 × 13 × 10 × 5 15.93526 3.265851e-07 5.408967e-06 2.02e-14 11 × 15 × 12 × 6 8.717704 1.588665e-07 1.225362e-06 1.16e-16 最后两档的电场、离子和电子能量通量相对变化依次为 45.293%、51.355% 和 77.346%，分母取倒数第二档的绝对值。即便电流残差足够小，各诊断量对网格的敏感程度也可能不同。这个扫描用于说明分辨率检查方法，还需分方向加密与追踪根支。"
 },
 {
  "title": "W7-X 双极电场 · 数据与复现",
  "url": "../Ambipolar/#data",
  "text": "试验 输入和复核文件 目的 双极电场 常规求根 · 历史上限 固定物种、网格和磁面，改变搜索上限。 坐标转换 固定场 ρ · 固定场 s · 双极求根 s 切换位置及梯度坐标，同时换算剖面导数和电势梯度。 求解器 直接求解 · 迭代求解 比较线性求解路径，另可用 -ksp_max_it 1 触发迭代失败。 验证 核对脚本 · 实测数据 复核求根、电场和通量。 平衡取自 T3D 的 W7-X 测试数据 。也可下载 固定版本的 wout_w7x.nc 。请核对文件的 SHA-256 值。 3ff3765e5b2d49d3b48785ee917b91ba6834b6cac28c84aa93eb11c7c9c02154 为每个输入和程序版本分别创建空目录，将该组输入命名为 input.namelist ，在同一目录放入 wout_w7x.nc 。 按 IPO 运行步骤 执行，保留线性求解日志。比较输出中的 Er 、 dPhiHatdrN 、粒子与能量通量。 逐级增加角向、速率和俯仰角分辨率时，重新扫描并追踪同一支根。加密后该试验的固定上端点通常不再是根，应按新网格重新设计端点测试。 批量复现 将全部七份输入和 verify.py 放入同一目录。准备已编译的维护版、可启动四个进程的 MPI 环境，以及带 NumPy 和 h5py 的 Python。以下命令假定当前目录下已有该平衡文件， sfincs 指向维护版。结果目录 results 必须尚未创建。 python3 verify.py \"$(command -v sfincs)\" wout_w7x.nc results 脚本针对有效计算检查磁面、电势梯度、通量分量与电流，对受控失败检查非零返回码和完成标记。 results.csv 仅列出成功生成数值诊断的运行。检查全部通过时，脚本最后打印 Verification passed 。 该例检验输出状态的一致性。网格改变会改变电流曲线及求出的电场，表中结果只适用于相应的测试设置。"
 }
];
