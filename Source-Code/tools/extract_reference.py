"""Build the Chinese input and HDF5 indices from a SFINCS version 3 source tree.

python3 tools/extract_reference.py [path/to/SFINCS-lyh]
Type, defaults, namelist membership and output call sites are extracted from
Fortran. The editorial descriptions below explain the semantics of those names.
Shapes are ordered as in Python/h5py, with the iteration index last.
"""
from pathlib import Path
import argparse, json, re

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('tree', type=Path, nargs='?', default=ROOT / 'SFINCS-lyh')
src = parser.parse_args().tree / 'fortran' / 'version3'

def statements(file):
    """Yield logical Fortran lines and the index of their first physical line."""
    line = ''
    for i, raw in enumerate((src / file).read_text().splitlines(), 1):
        code = raw.split('!',1)[0].strip()
        if not code or code.startswith('#'):
            continue
        if not line:
            first = i
        line += code.lstrip('&').rstrip('&') + ' '
        if not code.endswith('&'):
            yield first, line.strip()
            line = ''

types, defaults = {}, {}
for file in ['globalVariables.F90','export_f.F90','xGrid.F90']:
    for num, line in statements(file):
        if line.lower() == 'contains':
            break
        m = re.match(r'(integer|logical|petscscalar|character\(.+?\))(.*?)::\s*(.*)',line,re.I)
        if not m: continue
        kind, attrs, names = m.groups()
        kind = {'petscscalar':'real'}.get(kind.lower(),kind.lower())
        rank = re.search(r'dimension\(([^)]*)\)',attrs,re.I)
        if rank: kind += '['+str(1+rank[1].count(','))+'D]'
        for v in names.split(','):
            name, _, value = v.lower().strip().partition('=')
            name = name.strip()
            types[name] = kind
            if value:
                defaults[name] = v.split('=',1)[1].strip()
for num,line in statements('readInput.F90'):
    if m:=re.match(r'(\w+)\(1\)\s*=\s*(one|zero)$',line,re.I):
        defaults[m[1].lower()]='[1]' if m[2].lower()=='one' else '[0]'
    if m:=re.match(r'(adjoint\w+Option)\s*=\s*(\.false\.)$',line,re.I):
        defaults[m[1].lower()] = '全 .false.'
descriptions = {}
def add(text):
    for line in text.strip().splitlines():
        name,desc=line.split(' ',1)
        descriptions[name.lower()] = desc
add("""
saveMatlabOutput 导出 MATLAB 可读的矩阵与向量，适合小规模调试。
MatlabOutputFilename MATLAB 输出文件的名称前缀。
outputFilename HDF5 结果文件名。每次计算使用单独目录以免覆盖。
solveSystem 是否求解离散系统。关闭时只用于检查构造过程。
RHSMode 1 求单个驱动响应，2 求单物种 3×3 输运矩阵，3 求单能 2×2 矩阵，4 和 5 分别计算固定电场与双极电场下的伴随灵敏度。
saveMatricesAndVectorsInBinary 按 PETSc 二进制格式导出矩阵与向量。
binaryOutputFilename 二进制文件名前缀。
ambipolarSolve 搜索使各动理学物种电荷加权径向粒子通量之和为零的径向电场。
NEr_ambipolarSolve 双极求根的电场试算次数上限。
Er_search_tolerance_dx SFINCS-lyh 的牛顿类方法用此值检测小步长。达到步长阈值仍须复核电流，Brent 法不用此值。
Er_search_tolerance_f 归一化径向电流残差的绝对容差。SFINCS-lyh 的 Brent 法只在电流满足此阈值时接受根。
ambipolarSolveOption 1 用牛顿与二分混合法，2 用 Brent 法，3 用牛顿法。默认 2。1 和 3 需要伴随导数及 Boozer 坐标，要求 magneticDriftScheme=0。
Er_min 归一化电场初始下端点，Brent 法在未括住根时可向外扩展。
Er_max 归一化电场初始上端点，Brent 法在未括住根时可向外扩展。
GHat Boozer 坐标下磁场的归一化环向协变分量。
IHat Boozer 坐标下磁场的归一化极向协变分量。
iota 旋转变换 ι，即安全因子 q 的倒数。
epsilon_t 解析磁场模型中 cos θ 项的相对幅值。
epsilon_h 解析模型中螺旋余弦项的相对幅值。
helicity_l 螺旋余弦项的极向模数。
helicity_n 螺旋余弦项的带符号环向模数。符号决定螺旋方向，场周期数取正值。
B0OverBBar 参考磁场 B₀ 与归一化磁场之比。
geometryScheme 磁几何来源。1 用解析场，2 至 4 用内置构型，5 读取 VMEC wout，11 至 13 使用 Boozer 数据。
epsilon_antisymm 解析模型中反对称正弦项的相对幅值。
helicity_antisymm_l 反对称正弦项的极向模数。
helicity_antisymm_n 反对称正弦项的带符号环向模数。两项螺旋谐波都存在时，场周期数取两个环向模数绝对值的最大公约数。
equilibriumFile 平衡文件路径，须匹配所选几何格式。
min_Bmn_to_load 磁谱筛选阈值。VMEC 比较相对 B₀₀ 的幅值，.bc 文件比较场强系数的绝对值。提高阈值可能同时丢弃关联的形状谐波。
psiAHat 边界环向磁通除以 2π 后的归一化值，保留方向符号。
inputRadialCoordinate 选择目标磁面的坐标。0 用 ψ̂，1 用 ψN，2 用 r̂，3 用 rN。
inputRadialCoordinateForGradients 梯度坐标采用 0 至 3 的同一映射。取 4 时输入对 r̂ 的密度、温度导数和 Er。
aHat 有效小半径除以参考长度。VMEC 模式由平衡给出。
psiHat_wish 请求的归一化环向磁通坐标 ψ̂，选项 0。
psiN_wish 请求的磁通分数 ψN = ψ̂/ψ̂a，选项 1。
rHat_wish 请求的归一化半径 r̂ = â·√ψN，选项 2。
rN_wish 请求的相对半径 rN = √ψN，选项 3。
VMECRadialOption VMEC 中 0 插值到目标面，1 取最近半网格面，2 取最近全网格面。读取 .bc 时，0 按磁通插值，1 取最近的已存磁面。
VMEC_Nyquist_option 取 1 时跳过 VMEC 普通谱范围外的 Nyquist 模。
rippleScale 非轴对称或偏离准对称的谐波缩放系数。1 保持原幅值。
EParallelHatSpec_bcdatFile 按物种指定平行电场时使用的 bcdat 数据文件。
Nperiods 整个环向包含的场周期数。读取 VMEC 时由 nfp 确定。
boozer_bmnc Boozer 场强余弦谱，按极向和环向模数索引。使用时须明确给出完整数组。
boozer_bmns Boozer 场强正弦谱，按极向和环向模数索引。使用时须明确给出完整数组。
mHats 各动理学物种的质量除以参考质量。
Zs 各动理学物种的带符号电荷数，电子为 −1。
nHats 各动理学物种的归一化输入密度。存在 Φ₁ 时，该值是零阶 Boltzmann 因子的系数，与局域总密度的磁面平均须分开。
THats 各动理学物种的温度除以参考温度。
adiabaticZ 绝热物种的带符号电荷数。
adiabaticMHat 绝热物种的归一化质量。
adiabaticNHat 绝热物种的归一化磁面平均密度。
adiabaticTHat 绝热物种的归一化温度。
withAdiabatic 在准中性条件中加入绝热响应物种。
NBIspecZ 中性束注入产生的快离子的电荷数。
NBIspecNHat 快离子的归一化磁面平均密度。
withNBIspec 在准中性条件中计入中性束注入快离子的贡献。
Delta 参考回旋半径与参考长度之比。参考热速度取 √(2T̄/m̄)。
alpha 电势能尺度与热能尺度之比 eΦ̄/T̄。
nu_n 归一化碰撞频率尺度，与选用的密度、温度和库仑对数一致。
EParallelHat 归一化感应平行电场驱动。非零时电流含感应贡献。
EParallelHatSpec 按物种指定的平行电场驱动。
collisionOperator 0 为完整线性化 Fokker–Planck 算子，1 仅保留俯仰角散射。
constraintScheme 消除动理学算子零空间的约束。−1 根据碰撞算子自动选择。
includeXDotTerm 保留速率方向的平流项。
includeElectricFieldTermInXiDot 保留径向电场对俯仰角变化率的贡献。
useDKESExBDrift 使用 DKES 无压缩 E×B 漂移近似。
include_fDivVE_term 上游已弃用，保留参数名以兼容历史输入。
Er 归一化径向电场 −dΦ̂/dr̂。直接输入时梯度坐标取 4。
includeTemperatureEquilibrationTerm 在驱动中计入不同温度 Maxwell 分布之间的碰撞热交换。
includePhi1 考虑面内静电势起伏 Φ₁。可联立求解准中性方程或读取外部场。
includePhi1InCollisionOperator 计入自洽 Φ₁ 引起的密度变化对碰撞算子的影响。读入外部 Φ₁ 时须关闭。
nuPrime 单能模式的无量纲碰撞率。
EStar 单能模式的无量纲径向电场参数。
magneticDriftScheme 选择切向磁漂移模型，0 时关闭该项。
includePhi1InKineticEquation 在动理学方程中保留 Φ₁ 项，需要开启 includePhi1。
quasineutralityOption 选择准中性方程。选项 2 采用 EUTERPE 形式并需要绝热物种。
Krook 碰撞项中的附加 Krook 系数，0 时关闭。
externalPhi1Filename 外部面内电势的 HDF5 文件路径。Phi1Hat 的 h5py 轴序为 Nzeta × Ntheta × NIterations，程序读取最后一条记录。
readExternalPhi1 启用 includePhi1 时从文件读取 Φ₁，跳过自洽求解。外部角网格与计算网格不同时，按源网格周期作线性插值。
forceOddNthetaAndNzeta 将偶数角向网格点数增加 1。实际值以输出为准。
Ntheta 一个极向周期内的角网格点数。
Nzeta 一个场周期内的环向角网格点数。
Nxi 分布函数的参考 Legendre 模数个数。统一截断时至少为 3，以保留二阶驱动。按速率截断时查 Nxi_for_x。
NL 表示 Rosenbluth 势的 Legendre 模数个数。
Nx 表示分布函数的速率网格点数。单能模式只用一个速率。
xMax 适用的有限速率域上限，速率按物种热速度归一化。
solverTolerance 求解器容差。线性求解还复核未经预条件处理的残差。角度与速度离散误差需另做逐级加密检查。
NxPotentialsPerVth 独立 Rosenbluth 势网格每个热速度区间的点数。
useIterativeLinearSolver 开启时使用迭代线性求解，关闭时请求直接求解。
thetaDerivativeScheme 极向导数。0 为谱配置，1 和 2 分别为三点与五点中心差分。
zetaDerivativeScheme 环向导数。0 为谱配置，1 和 2 分别为三点与五点中心差分。
ExBDerivativeSchemeTheta E×B 漂移项的极向导数离散方案。
ExBDerivativeSchemeZeta E×B 漂移项的环向导数离散方案。
xDotDerivativeScheme 电场驱动的速率平流项的导数。0 沿用碰撞项的导数矩阵，11 用低阶三对角差分。
xGridScheme 选择分布函数的速率节点和插值方案。
whichParallelSolverToFactorPreconditioner 预条件矩阵的并行分解后端。1 优先 MUMPS，2 请求 SuperLU_DIST，受 PETSc 构建选项限制。
PETSCPreallocationStrategy PETSc 稀疏矩阵的非零元预分配策略。
xPotentialsGridScheme 选择 Rosenbluth 势的速率离散方案。
xGrid_k 速率正交多项式权函数 xᵏ exp(−x²) 的指数。多速率网格方案 1、5 要求 k 有限且大于 −1，方案 2、6 取 0。分布函数的指数因子仍为 exp(−x²)。
magneticDriftDerivativeScheme 切向磁漂移的角向导数离散方案。
Nxi_for_x_option 选择各速率点的 Legendre 模数。0 统一截断，1 和 2 分别线性和二次增加，3 允许超过 Nxi。
preconditioner_x 预条件矩阵在速率方向的简化方案。
preconditioner_x_min_L 启用速率方向预条件近似的最低 Legendre 阶数。
preconditioner_zeta 预条件矩阵在环向角方向的简化方案。
preconditioner_theta 预条件矩阵在极向角方向的简化方案。
preconditioner_xi 预条件矩阵中不同俯仰角模之间的耦合近似。
preconditioner_species 预条件矩阵中不同物种之间的碰撞耦合近似。
reusePreconditioner 牛顿迭代间复用预条件矩阵。
preconditioner_theta_min_L 启用极向预条件近似的最低 Legendre 阶数。
preconditioner_zeta_min_L 启用环向预条件近似的最低 Legendre 阶数。
preconditioner_magnetic_drifts_max_L 预条件矩阵保留磁漂移项的最高 Legendre 阶数。
export_full_f 导出总分布函数 f。
export_delta_f 导出扣除最低阶 Maxwell 分布后的 δf。
adjointBootstrapOption 计算自举电流的伴随灵敏度。
adjointRadialCurrentOption 计算径向电流的伴随灵敏度。
adjointTotalHeatFluxOption 计算所有物种总能量通量的伴随灵敏度。
adjointHeatFluxOption 按物种选择能量通量灵敏度。
adjointParticleFluxOption 按物种选择粒子通量灵敏度。
adjointParallelFlowOption 按物种选择平行流灵敏度。
nMinAdjoint 伴随计算采用的最低环向模数。
mMinAdjoint 伴随计算采用的最低极向模数。
nMaxAdjoint 伴随计算采用的最高环向模数。
mMaxAdjoint 伴随计算采用的最高极向模数。
discreteAdjointOption 选择离散伴随或连续伴随形式。
debugAdjoint 用有限差分对照伴随灵敏度。
deltaLambda 伴随调试中施加的参数扰动步长。
""")
axes = {'psiHat':'ψ̂','psiN':'ψN','rHat':'r̂','rN':'rN'}
for coord, symbol in axes.items():
    for key, quantity in [('n','密度'), ('t','温度')]:
        desc = f'各动理学物种归一化{quantity}对 {symbol} 的导数。'
        descriptions['d'+key+'hatd'+coord.lower()+'s'] = desc
        descriptions['d'+key+'hatd'+coord.lower()] = desc
    descriptions['dphihatd'+coord.lower()] = f'归一化磁面电势对 {symbol} 的导数。'
for key, desc in [('theta','极向角 θ'),('zeta','环向角 ζ'),('x','归一化速率 x'),('xi','俯仰角余弦 ξ')]:
    descriptions['export_f_'+key] = f'分布函数导出的{desc}坐标。'
    descriptions['export_f_'+key+'_option'] = f'分布函数导出时选择{desc}网格的方式。'
    descriptions['n_export_f_'+key] = f'导出分布函数时使用的{desc}网格长度。'
descriptions['export_f_xi_option'] = '0 保留 Legendre 系数，1 将其重建到 export_f_xi 指定的俯仰角余弦节点。'
inputs=[]
input_lines=(src/'readInput.F90').read_text().splitlines()
for num,line in statements('readInput.F90'):
    m=re.match(r'namelist\s*/\s*(\w+)\s*/\s*(.*)',line,re.I)
    if not m: continue
    for item in m[2].split(','):
        name=item.strip()
        k=name.lower()
        default=defaults.get(k,'无显式初值')
        at=next(i for i in range(num,len(input_lines)+1)
                if re.search(r'\b'+re.escape(name)+r'\b',input_lines[i-1].split('!',1)[0],re.I))
        inputs.append(dict(group=m[1],name=name,type=types[k],default=default,description=descriptions[k],source='readInput.F90',line=at))
def save(rows, name):
    if len({r['name'] for r in rows})!=len(rows):
        raise ValueError(f'Duplicate records in {name}')
    (ROOT/'data').mkdir(exist_ok=True)
    (ROOT/'data'/name).write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n')
    print(name,len(rows))
save(inputs,'inputs.json')
add("""
Nspecies 动理学物种数。与 Zs、nHats、THats 的排列顺序对应。
theta 极向角网格，单位为弧度。
zeta 一个场周期内的环向角网格，单位为弧度。
x 按各物种热速度归一化的速率节点。
Nxi_for_x 各速率节点实际保留的 Legendre 模数个数。
pointAtX0 速率网格是否包含原点。
DHat 坐标逆雅可比 ∇ψ̂·(∇θ×∇ζ)，保留坐标取向。
BHat 归一化磁场强度 |B|/B̄。
dBHatdpsiHat 场强对 ψ̂ 的偏导数。
dBHatdtheta 场强对 θ 的偏导数。
dBHatdzeta 场强对 ζ 的偏导数。
BDotCurlB 磁场与其旋度的点积，以 B̄²/R̄ 归一化。
uHatAvailable Boozer 几何辅助量 uHat 在整个角网格上是否有限。VMEC 分支取假。
NTVAvailable 是否有有限的新经典环向黏滞几何核，且至少一个速率节点保留二阶 Legendre 模。VMEC 分支取假。
classicalFluxAvailable 径向度规 gpsiHatpsiHat 在整个角网格上是否有限。为假时经典粒子和能量通量均不可用。
uHat 用于新经典环向黏滞诊断的几何辅助量。读取前检查 uHatAvailable。
gpsiHatpsiHat 归一化逆变度规分量 |∇ψ̂|²。由 VMEC 平衡或含磁面形状的 .bc 数据计算。
psiHat 实际磁面的归一化环向磁通坐标 ψ̂。
psiN 实际磁面的磁通分数 ψN = ψ̂/ψ̂a。
rHat 实际归一化半径 r̂ = â·rN。
rN 实际相对半径 rN = √ψN。
diotadpsiHat 旋转变换对 ψ̂ 的导数，仅部分几何与漂移模型使用。
coordinateSystem 磁面角坐标系。1 为 Boozer，2 为 VMEC。
force0RadialCurrentInEquilibrium 是否对背景平衡采用零径向电流条件。
ns_sensitivity 灵敏度计算所选的环向模数。
ms_sensitivity 灵敏度计算所选的极向模数。
NModesAdjoint 伴随计算包含的谐波数。
integerToRepresentTrue 表示真值的整数。读取逻辑量时显式比较。
integerToRepresentFalse 表示假值的整数。该值可能非零。
VPrimeHat 角向求积权重除以 DHat 后求和，带有坐标方向符号。
FSABHat2 归一化磁场强度平方的磁面平均。
NIterations 输出中已写入的诊断迭代数。与线性求解器迭代次数分开记录。
densityPerturbation 分布函数扰动贡献的局域密度矩。
totalDensity 含静电响应与动理学扰动的局域总密度。
flow 平行粒子流密度矩，除以密度后得到平行速度。
velocityUsingFSADensity 平行粒子流除以输入密度 nHats。
velocityUsingTotalDensity 平行粒子流除以局域总密度。
MachUsingFSAThermalSpeed 用输入密度 nHats 得到的平行速度与热速度之比。
pressurePerturbation 分布函数扰动贡献的局域压强矩。
pressureAnisotropy 由分布函数二阶 Legendre 模得到的压强各向异性诊断。
totalPressure 含静电响应与动理学扰动的局域总压强。
NTVBeforeSurfaceIntegral 磁面积分前的新经典环向黏滞被积量。NTVAvailable 为假时取 NaN。
FSADensityPerturbation 密度扰动的磁面平均。
FSABFlow 磁场强度与平行粒子流密度乘积的磁面平均。
FSABFlow_vs_x 各速率节点对 FSABFlow 的加权贡献。
FSABVelocityUsingFSADensity 磁场加权平行流的磁面平均除以输入密度 nHats。
FSABVelocityUsingFSADensityOverB0 FSABVelocityUsingFSADensity 除以归一化参考场 B₀。
FSABVelocityUsingFSADensityOverRootFSAB2 FSABVelocityUsingFSADensity 除以磁场均方根。
FSAPressurePerturbation 压强扰动的磁面平均。
NTV 各物种的新经典环向黏滞诊断。NTVAvailable 为假时取 NaN。绝对力矩的归一化仍需独立核验。
jHat 局域平行电流密度 j·B/|B|，按 e n̄ v̄ 归一化。
FSABjHat 磁面平均 ⟨j·B⟩ 除以 e n̄ v̄ B̄。存在外加感应驱动时含其贡献。
FSABjHatOverB0 FSABjHat 除以归一化参考场 B₀。
FSABjHatOverRootFSAB2 FSABjHat 除以磁场均方根。
Phi1Hat 归一化面内电势起伏 Φ₁/Φ̄。
dPhi1Hatdtheta 面内电势起伏对极向角的导数。
dPhi1Hatdzeta 面内电势起伏对环向角的导数。
lambda 自洽求电势时施加零磁面平均约束的拉格朗日乘子。
full_f 在导出网格上的总分布函数，按 n̄/v̄³ 归一化。
delta_f 扣除最低阶 Maxwell 分布后的扰动分布函数，按 n̄/v̄³ 归一化。
sources 消除方程零空间所需的辅助源幅值，源数量随约束方案变化。
transportMatrix 输运矩阵。RHSMode 取 2 时为 3×3，取 3 时为 2×2。
finished 程序结束标志。还需核对求解状态、双极性残差和网格收敛。
didNonlinearCalculationConverge 自洽 Φ₁ 的非线性求解是否收敛。
input.namelist 记录输入文本。长文件可能截断，归档时保留原始输入。
""")
descriptions['elapsed time (s)']='写入该次诊断时记录的耗时，单位为秒。'
descriptions['er']='归一化径向电场 −dΦ̂/dr̂。双极求解时与同次粒子通量配对检查。'
for key,sym in [('psi','ψ̂'),('theta','θ'),('zeta','ζ')]:
    for kind,label in [('sub','协变'),('sup','逆变')]:
        field = 'bhat_'+kind+'_'+key
        desc = '磁场的'+sym+'方向'+label+'分量'
        descriptions[field]=desc+'。'
        for k,axis in [('psihat','ψ̂'),('theta','θ'),('zeta','ζ')]:
            descriptions['d'+field+'_d'+k] = desc+'对 '+axis+' 的偏导数。'
for key,qty in [('heatflux','能量通量'),('particleflux','粒子通量'),('parallelflow','平行流'),('totalheatflux','总能量通量'),('radialcurrent','径向电流'),('bootstrap','自举电流'),('phidpsi','径向电势梯度')]:
    descriptions['d'+key+'dlambda']=qty+'对几何参数的伴随灵敏度。'
    descriptions['d'+key+'dlambda_finitediff']=qty+'对几何参数的有限差分灵敏度。'
    descriptions[('d' if key=='phidpsi' else '')+key+'percenterror']=qty+'伴随与有限差分灵敏度的百分比误差。'
for key,qty in [('particle','粒子通量'),('heat','能量通量'),('momentum','磁场强度加权的平行动量通量')]:
    for kind,meaning in [('vm0','背景分布的磁漂移'),('vm','总分布的磁漂移'),('ve0','背景分布的 E×B 漂移'),('ve','总分布的 E×B 漂移'),('vd1','vm 和 vE0 之和'),('vd','vm 和 vE 之和'),('withoutphi1','vm 加 5/3 倍 vE0')]:
        descriptions[key+'fluxbeforesurfaceintegral_'+kind] = '磁面积分前的'+qty+'被积量，取'+meaning+'贡献。'
        for coord,axis in axes.items():
            name=key+'flux_'+kind+'_'+coord.lower()
            descriptions[name] = '沿 ∇'+axis+' 投影的'+qty+'，采用'+meaning+'。'
            descriptions[name+'_vs_x']='各速率节点对沿 ∇'+axis+' 投影的'+qty+'的加权贡献。'
    for coord,axis in axes.items():
        descriptions['classical'+key+'flux_'+coord.lower()]='沿 ∇'+axis+' 投影的经典'+qty+'。读取前检查 classicalFluxAvailable。'
        descriptions['classical'+key+'fluxnophi1_'+coord.lower()]='取 Φ₁ = 0 时沿 ∇'+axis+' 投影的经典'+qty+'。读取前检查 classicalFluxAvailable。'

groups = {}
for r in inputs:
    groups[r['name'].lower()] = {'general':'运行与状态','speciesParameters':'物种与梯度','geometryParameters':'几何与坐标','resolutionParameters':'网格与数值','otherNumericalParameters':'网格与数值','preconditionerOptions':'网格与数值','physicsParameters':'物理与驱动','export_f':'分布函数','adjointOptions':'伴随灵敏度'}[r['group']]
def group(key):
    if key in groups: return groups[key]
    if 'export_f' in key or key in ('full_f','delta_f'):return '分布函数'
    if 'dlambda' in key or 'percenterror' in key or 'sensitivity' in key or 'adjoint' in key:return '伴随灵敏度'
    if key in ('finished','niterations','input.namelist','didnonlinearcalculationconverge','elapsed time (s)','integertorepresentfalse','integertorepresenttrue'):return '运行与状态'
    if key.startswith('classical'):return '经典输运'
    if key.startswith(('particleflux','heatflux','momentumflux','ntv','transportmatrix')):return '新经典输运'
    if key.startswith(('dnhat','dthat','nspecies')):return '物种与梯度'
    if key in ('theta','zeta','x','nxi_for_x','pointatx0'):return '网格与数值'
    if key.startswith(('dphihat','phi1','dphi1','lambda','sources')):return '物理与驱动'
    if key.startswith(('density','pressure','total','fsa','flow','jhat','velocity','mach')) and key!='fsabhat2':return '电流与流体矩'
    return '几何与坐标'
shapes={'scalar':'标量','species':'Nspecies','theta':'Ntheta','zeta':'Nzeta','x':'Nx','thetazeta':'Nzeta × Ntheta','nmodesadjoint':'NModesAdjoint','transportmatrix':'3 × 3 或 2 × 2',
'array_iteration':'Niter','array_iteration_species':'Nspecies × Niter','array_iteration_theta_zeta':'Nzeta × Ntheta × Niter',
'array_iteration_species_theta_zeta':'Nzeta × Ntheta × Nspecies × Niter','array_iteration_species_sources':'Nsrc × Nspecies × Niter',
'array_iteration_species_x':'Nx × Nspecies × Niter','array_iteration_export_f':'Nxᵉ × Nξᵉ × Nζᵉ × Nθᵉ × Nspecies × Niter',
'array_iteration_species_lambdas_nmodes':'NModesAdjoint × NLambdas × Nspecies × Niter',
'array_iteration_lambdas_nmodes':'NModesAdjoint × NLambdas × Niter'}
for key in ('theta','zeta','x','xi'):shapes['export_f_'+key]='N_export_f_'+key
types['0']='integer'
outputs=[]
file='writeHDF5Output.F90'
for num,line in statements(file):
    m = re.match(r'call\s+writeHDF5(Extensible)?Field\(\s*(?:iterationNum\s*,\s*)?"([^"]+)"\s*,\s*([^,]+),\s*(.*)',line,re.I)
    if m:
        extended,name,value,tail=m.groups()
        var=value.lower().strip()
        # The diagnostic flags are logical expressions passed directly to
        # writeHDF5Field, so they have no declaration in globalVariables.
        if extended:
            dtype = 'float64'
        elif var.startswith('all(ieee_is_finite('):
            dtype = '逻辑整数'
        else:
            dtype = {'logical':'逻辑整数','integer':'整数','real':'float64'}[types[var].split('[')[0]]
        if extended: dims=tail.split(',')[0].strip().lower()
        elif d:=re.match('dspaceIDFor(\\w+)',tail,re.I):dims=d[1].lower()
        else:dims='scalar'
        shape=shapes[dims]
    elif re.match(r'call\s+h5dcreate_f\(HDF5FileID,\s*"input.namelist"',line,re.I):
        name,dtype,shape='input.namelist','字符串','1'
    else:continue
    k=name.lower()
    outputs.append(dict(group=group(k),name=name,type=dtype,shape=shape,description=descriptions[k],source=file,line=num))
save(outputs,'outputs.json')
