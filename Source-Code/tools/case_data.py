"""Render the regression results and speed-grid sensitivity plots from one CSV."""
import csv
import math
from pathlib import Path

CASE = Path(__file__).resolve().parents[2]/"Ambipolar"
def plot(rows, fields, unit, name, logarithmic=False):
    palette=["#145884","#a94d17"]
    x=[r["nx"] for r in rows]
    vals=[r[field]*factor for r in rows for field,factor,label in fields]
    span=max(max(vals)-min(vals),max(map(abs,vals))/10,1e-12)
    step=10**math.floor(math.log10(span/4))
    step=next(i*step for i in [1,2,2.5,5,10] if i*step >= span/5)
    lo=math.floor(min(vals)/step)
    hi=math.ceil(max(vals)/step)
    if logarithmic:
        assert min(vals)>0, "Log plots require strictly positive heat fluxes"
        lo,hi=math.floor(math.log10(min(vals))),math.ceil(math.log10(max(vals)))
        step=1
    if hi==lo:
        hi+=1
    def X(nx):
        return 80+352*(nx-min(x))/(max(x)-min(x))
    def Y(v):
        return 238-169*(v/step-lo)/(hi-lo)
    out=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 478 300" width="956" height="600" role="img"><title>{unit}</title>',
         '<rect width="478" height="300" fill="#fff"/>',
         '<g font-family="Arial, Helvetica, sans-serif" font-size="15" fill="#334353">',
         f'<text x="19" y="26" font-weight="bold" font-size="17">{unit}</text>']
    for i in range(lo,hi+1):
        y=Y(i*step)
        tick="10"+str(i).translate(str.maketrans("-0123456789","⁻⁰¹²³⁴⁵⁶⁷⁸⁹")) if logarithmic else f"{i*step:g}"
        out.append(f'<path d="M68 {y:.2f}H445" stroke="#d8e2eb"/><text x="57" y="{y+5:.2f}" text-anchor="end">{tick}</text>')
    out.append('<path d="M68 57V238H445" fill="none" stroke="#66798b" stroke-width="1.4"/>')
    for nx in x:
        xx=X(nx)
        out.append(f'<path d="M{xx:.2f} 238v6" stroke="#66798b"/><text x="{xx:.2f}" y="263" text-anchor="middle">{nx:.0f}</text>')
    out.append('<text x="256" y="286" text-anchor="middle">N<tspan dy="4" font-size="13">x</tspan></text>')
    for j,(field,factor,label) in enumerate(fields):
        color=palette[j]
        pts=[(X(r['nx']),Y(math.log10(r[field]*factor) if logarithmic else r[field]*factor)) for r in rows]
        pos=72+160*j
        dash=' stroke-dasharray="7 4"' if j else ''
        out.append(f'<path d="M{pos} 46h25" stroke="{color}" stroke-width="2.5"{dash}/><text x="{pos+33}" y="51">{label}</text>')
        coords=" ".join(f"{a:.2f},{b:.2f}" for a,b in pts)
        out.append(f'<polyline points="{coords}" fill="none" stroke="{color}" stroke-width="2.5" stroke-linejoin="round"{dash}/>')
        for a,b in pts:
            out.append((f'<circle cx="{a:.2f}" cy="{b:.2f}" r="4.5" ' if not j else f'<rect x="{a-4.5:.2f}" y="{b-4.5:.2f}" width="9" height="9" ')+f'fill="{color}" stroke="#fff" stroke-width="1.2"/>')
    out.append('</g></svg>')
    (CASE/name).write_text("\n".join(out)+"\n")
    return f'<a href="{name}"><img src="{name}" alt="{unit}" width="956" height="600"></a>'

def comparison(table,section):
    with (CASE/'data/results.csv').open() as f:
        rows={r['case']:{k:float(v) for k,v in r.items() if k!='case'} for r in csv.DictReader(f)}
    def relerr(first,other):
        return max(abs(rows[first][k]/rows[other][k]-1) for k in ['Er','Gamma_i','Gamma_e','Q_i','Q_e'])
    def result(key,label):
        r=rows[key]
        return [label,f'{r["Er"]:.10g}',f'{abs(r["Jr"]):.3e}',f'{r["eta"]:.3e}',f'{r["Q_i"]:.6e}',f'{r["Q_e"]:.6e}']
    fixed=relerr('endpoint','endpoint_fixed')
    text='<p>使用保留的历史上限时，原版曾返回零电场，氢离子与电子的粒子通量相差约 74.63%（按较大通量的绝对值归一化）。当前维护版在该上限下继续迭代。新的端点试验用同一网格的常规解设置上限，并在接受的电场下关闭自动求根复算。</p>'
    text+=table(['运行','Eᵣ (kV/m)','|Jρ|','η','Q̂ᵢ','Q̂ₑ'],[
        result("baseline","常规求根"), result("historical_upper","历史上限"), result("endpoint","端点试验"), result("endpoint_fixed","端点固定场复算")],"table-scroll case-table")
    text+=f'<p>表中电流与两物种能量通量均以 <code>rN</code> 坐标归一化。固定场与端点解之间，电场、两项粒子通量及两项能量通量的最大相对差为 {fixed:.3e}。数值按 CSV 的存储精度比较。</p>'
    text+='<h3>并行与坐标对照</h3><p>以下各项取相同五个量的最大相对差。切换位置和剖面梯度坐标时，仍用输出中的 <code>_rN</code> 分量统一比较。</p>'
    text+=table(['对照项','两组记录','最大相对差'],[
        [label,f'<code>{left}</code> 与 <code>{right}</code>',f'{relerr(left,right):.3e}']
        for label,left,right in [('单进程与双进程','baseline','two_ranks'),('单进程与四进程','baseline','four_ranks'),
        ('自动求根的 ρ 与 s','baseline','psiN'),('固定电场的 ρ 与 s','fixed_rho','fixed_psiN')]])
    out=section('results','维护版实测结果',text)
    scan=[rows['baseline']]+sorted([r for name,r in rows.items() if name.startswith('nx')],key=lambda r:r['nx'])
    grid=sorted([r for name,r in rows.items() if name.startswith('grid')],key=lambda r:r["ntheta"])
    assert len(scan)>=3 and len(grid)>=3
    for name in ("ntheta","nzeta","nxi"):
        assert len(set(r[name] for r in scan))==1
    field=plot(scan,[("Er",1,"Electric field")],"Radial electric field (kV/m)","field-vs-nx.svg")
    flux=plot(scan,[("Q_i",1,"Hydrogen ions"),("Q_e",1,"Electrons")],"Normalized energy flux (log scale)","flux-vs-nx.svg",True)
    text='<h3>只增加速率点数</h3><p>固定极向和环向网格、俯仰角截断与线性容差。每一档都从相同初猜重新求根。图中连线只帮助读数，不能用来认定不同网格上的物理解属于同一根支。</p>'
    text+=f'<figure><figcaption>图 1　随速率点数变化的双极电场和归一化能量通量。能量通量的纵轴使用对数刻度。点开任一图可查看原图。</figcaption><div class="scan-figures">{field}{flux}</div></figure>'
    def measures(items):
        return table(['Nθ × Nζ × Nξ × Nx','Eᵣ (kV/m)','Q̂ᵢ','Q̂ₑ','|Jρ|'],[
            [' × '.join(str(int(r[k])) for k in ('ntheta','nzeta','nxi','nx')),f'{r["Er"]:.7g}',f'{r["Q_i"]:.6e}',f'{r["Q_e"]:.6e}',f'{abs(r["Jr"]):.2e}'] for r in items],"table-scroll case-table")
    text+=measures(scan)
    text+='<p>本次扫描中，Nx 为 3 和 5 时，求根器扩大了起始区间，得到高于 20 kV/m 的电场。Nx 为 6 和 8 时，返回的电场均为负值。应在各网格上先做固定电场扫描，确认根支后再估计同一物理解的离散误差。</p>'
    text+='<h3>同时增加角向与速度空间分辨率</h3><p>这一组将线性容差设为 10⁻⁶，再改变四个方向的离散。对照上一组时需计入容差的变化。</p>'
    text+=measures(grid)
    deltas=[abs(grid[-1][k]/grid[-2][k]-1) for k in ('Er','Q_i','Q_e')]
    text+=f'<p>最后两档的电场、离子和电子能量通量相对变化依次为 {deltas[0]:.3%}、{deltas[1]:.3%} 和 {deltas[2]:.3%}，分母取倒数第二档的绝对值。即便电流残差足够小，各诊断量对网格的敏感程度也可能不同。这个扫描用于说明分辨率检查方法，还需分方向加密与追踪根支。</p>'
    return out+section('resolution','分辨率扫描',text)

