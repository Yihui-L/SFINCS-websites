"""Build the static handbook. Python 3.9+, no runtime dependencies.
The MathML cache is bundled. For NEW formulas, use latex2mathml==3.81.1.
Run python3 Source-Code/tools/build_site.py from a complete checkout.
"""
import html, re, json, sys
sys.dont_write_bytecode = True
from case_data import comparison
from collections import defaultdict
from pathlib import Path
from urllib.parse import quote

SRC = Path(__file__).resolve().parents[1]
ROOT = SRC.parent
DATA = SRC / "data"
SITE = "https://yihui-l.github.io/SFINCS-websites/"
ESC = html.escape
MATH = DATA / "math.json"
cache = json.loads(MATH.read_text()) if MATH.exists() else {}
used = {}
search = []
pages = {}
slugs = {
 "home":"", "manual":"Source-Code/", "case":"Ambipolar/",
 **{key:"Source-Code/"+key+".html" for key in
    "physics geometry numerics ambipolar io units parameters outputs changes search".split()}
}
nav = [
 ("使用手册","manual", [
    ("漂移动理学方程","physics"), ("输入平衡与几何","geometry"),
    ("离散与并行求解","numerics"), ("双极电场与收敛","ambipolar"),
    ("IPO","io"), ("物理量与单位换算","units"),
    ("输入参数索引","parameters"),("HDF5 输出索引","outputs")]),
 ("SFINCS-lyh 改动记录","changes",[
    ("温度均衡碰撞项","changes#thermal"), ("求根与电场更新","changes#root"), ("求解状态与输出","changes#status"),
    ("输入与数值检查","changes#validation"),("验证范围","changes#tests")]),
 ("算例","home#cases",[("W7-X 双极电场","case")])]
labels={url:name for name,url,sub in nav}
labels.update({url:name for _,_,sub in nav for name,url in sub})
labels.update({"home":"手册首页","case":"W7-X 双极电场","search":"站内搜索"})

def tex(eq, block=False):
    if eq not in cache:
        from latex2mathml.converter import convert
        cache[eq] = convert(eq)
    m=used[eq]=cache[eq]
    return '<div class="formula" tabindex="0">'+m.replace('display="inline"','display="block"')+'</div>' if block else m

def slug(key):
    name,hashmark,target=key.partition("#")
    return slugs[name]+hashmark+target

def url(key):
    return "@@/"+slug(key)

def link(key,title=None):
    return f'<a href="{url(key)}">{title or labels[key]}</a>'

def plain(s):
    return " ".join(html.unescape(re.sub('<[^>]*>',' ',s)).split())

def add(key,title,intro,content):
    assert key not in pages
    pages[key]=(title,intro,content)

def section(id_,title,html_):
    return f'<section class="topic" id="{id_}"><h2>{title}<a class="headerlink" href="#{id_}" aria-label="本节链接">¶</a></h2>{html_}</section>\n'

def guide(tuples):
    return '<dl class="reading-list">'+''.join(f'<div><dt>{link(key)}</dt><dd>{desc}</dd></div>' for key,desc in tuples)+'</dl>'

def table(headers,rows,style="table-wrap"):
    return f'<div class="{style}" tabindex="0"><table><thead><tr>'+''.join('<th scope="col">'+h+'</th>' for h in headers)+'</tr></thead><tbody>'+''.join('<tr>'+''.join('<td>'+cell+'</td>' for cell in row)+'</tr>' for row in rows)+'</tbody></table></div>'

def chapter(key, title, intro, text):
    """Markup supports paragraphs, subheads, lists, tables, code and LaTeX."""
    def inline(s):
        s=re.sub(r'\$([^$]+)\$',lambda m:tex(m[1]),s)
        s=re.sub(r'~([^~]+)~',lambda m:f'<code>{ESC(m[1])}</code>',s)
        s=re.sub(r'\*\*([^*]+)\*\*',r'<strong>\1</strong>',s)
        return re.sub(r'\[([^\]]+)\]\(([\w#-]+)\)',lambda m:link(m[2],m[1]),s)
    body=""
    for piece in re.split(r'(?m)^## ',text.strip())[1:]:
        head,raw=piece.split('\n',1)
        id_,name=head.strip().split(' ',1)
        chunk=''
        for block in re.split(r'\n\s*\n',raw.strip()):
            if block.startswith("### "):
                chunk+=f'<h3>{inline(block[4:])}</h3>'
            elif block.startswith("- ") or block.startswith("+ "):
                tag = "ul" if block.startswith("- ") else "ol"
                chunk+=f'<{tag}>'+''.join('<li>'+inline(t[2:])+'</li>' for t in block.splitlines())+f'</{tag}>'
            elif block.startswith("|"):
                rows=[[inline(c.strip()) for c in line.strip("|").split("|")] for line in block.splitlines()]
                assert all(len(row)==len(rows[0]) for row in rows),rows
                chunk+=table(rows[0],rows[1:])
            elif block.startswith("$$"):
                chunk+=tex(block[2:-2],True)
            elif block.startswith(">>>"):
                chunk+='<pre><code>'+ESC(block[3:].strip('\n'))+'</code></pre>'
            elif block.startswith("! "):
                chunk+='<p class="notice">'+inline(block[2:])+'</p>'
            elif block.startswith("<"):
                chunk+=block
            else:
                chunk+='<p>'+inline(block)+'</p>'
        body+=section(id_,name,chunk)
    assert body
    add(key,title,inline(intro),body)

def catalog(isout):
    key="outputs" if isout else "parameters"
    fn="outputs" if isout else "inputs"
    items=json.loads((DATA/(fn+".json")).read_text())
    groups=defaultdict(list)
    for r in items:
        groups[r["group"]].append(r)
    names=dict(general="运行与电场求根", geometryParameters="磁场几何",speciesParameters="物种与剖面",physicsParameters="物理模型",
        resolutionParameters="分辨率与容差",otherNumericalParameters="差分与线性代数",preconditionerOptions="预条件矩阵",export_f="分布函数导出",adjointOptions="伴随诊断")
    header=["数据集" if isout else "参数","类型","维度" if isout else "初始值","含义与出处"]
    title=labels[key]
    if isout:
        tip='维度按 h5py 轴序排列。Niter 表示诊断记录数，Nsrc 表示约束源个数，上标 ᵉ 表示导出网格。字段随运行模式而变，请核对实际文件。'+link("units","单位换算")+"说明常用通量与电流的定义。"
    else:
        tip='按 <code>readInput.F90</code> 的组序查看参数。初始值来自变量声明和初始化过程，方括号内单个数值表示首项初值。输入校验或特殊模式可能覆盖这些值。'+link("io","IPO")+"说明各组的读取条件。"
    intro=f'共 {len(groups)} 组、{len(items)} 项。{tip}'
    navlinks=""
    tables=""
    for i,(group,records) in enumerate(groups.items(),1):
        title_g=names.get(group,group)
        h=ESC(title_g)+(f' <code>&amp;{ESC(group)}</code>' if not isout else '')
        anchor=f"section-{i}" if isout else group
        navlinks+=f'<li><a href="#{anchor}">{ESC(title_g)}</a></li>'
        tables+=f'<section class="param-group" id="{anchor}"><h2>{h}</h2><div class="table-scroll" tabindex="0"><table><thead><tr>'+''.join('<th scope="col">'+x+'</th>' for x in header)+'</tr></thead><tbody>'
        for j,r in enumerate(records):
            src=ESC(r['source'])
            line=r["line"]
            name=ESC(r["name"])
            aid="field-"+re.sub(r'[^a-zA-Z0-9_-]','-',r["name"])
            desc=ESC(str(r["description"] or ""))
            col=ESC(str(r['shape' if isout else 'default']))
            ref=f'<small><a href="SFINCS-lyh/fortran/version3/{quote(src)}">{src} · 第 {line} 行</a></small>'
            row=f'<tr id="{aid}"><td><a href="#{aid}"><code>{name}</code></a></td><td data-label="类型">{ESC(r["type"])}</td><td data-label="{header[2]}"><code>{col}</code></td><td>{desc}{ref}</td></tr>'
            tables+=row+'\n'
            search.append({"title":title_g+" · "+r["name"],"url":key+".html#"+aid,"text":group+" "+plain(row)})
        tables+='</tbody></table></div><a class="param-back" href="#filter">回到筛选</a></section>'
    form=f'''<div class="toolbar param-toolbar" id="filter"><label for="param-search">筛选{header[0]}</label><input id="param-search" type="search" placeholder="名称、分组或说明"><button id="clear" type="button">清空</button><output id="param-status" aria-live="polite">共 {len(items)} 项</output><a href="data/{fn}.json">下载 JSON</a></div>'''
    add(key,title,intro,form+'<ul class="index-nav">'+navlinks+'</ul>'+tables)

def write_pages():
    order=list(pages)
    order.remove("search")
    for key,(title,intro,content) in pages.items():
        prefix='../' if key!='home' else './'
        src=prefix+'Source-Code/'
        crumbs=link('home')
        if key not in ('home','manual','changes','search','case'):
            crumbs+=' <span>/</span> '+link('manual')
        if key!='home':
            crumbs+=' <span>/</span> '+labels[key]
        side=''
        for group,main,sub in nav:
            side+=f'<section><h2>{link(main,group)}</h2><ul>\n'
            for name,target in sub:
                active=' aria-current="page"' if key==target or (key=='changes' and target=='changes#thermal') else ''
                side+=f'<li><a href="{url(target)}"{active}>{name}</a></li>\n'
            side+='</ul></section>\n'
        extra=''
        nextnav=''
        if key=="search":
            extra=f'<script defer src="{src}search-index.js"></script>'
        else:
            i=order.index(key)
            nextnav='<nav class="reading-order" aria-label="翻页">'
            if i>0:
                prev=order[i-1]
                nextnav+=f'<a rel="prev" href="{url(prev)}">← {labels[prev]}</a>'
            if i+1<len(order):
                nxt=order[i+1]
                nextnav+=f'<a rel="next" href="{url(nxt)}">{labels[nxt]} →</a>'
            nextnav+='</nav>'
            search.append({"title":title,"url":"../"+slug(key),"text":plain(intro)})
            for part in re.finditer(r'<section class="topic" id="([^"]+)"><h2>(.*?)<a class="headerlink".*?</h2>(.*?)</section>',content,re.S):
                search.append({"title":title+" · "+plain(part[2]),"url":"../"+slug(key)+"#"+part[1],"text":plain(part[3])})
        document=f'''<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · SFINCS 手册</title>
<meta name="description" content="{ESC(plain(intro))}">
<link rel="canonical" href="{SITE+slug(key)}">
<link rel="stylesheet" href="{src}styles.css">
{extra}<script defer src="{src}docs-ui.js"></script>
</head>
<body>
<a class="skip-link" href="#main">跳到正文</a>
<aside class="doc-sidebar" aria-label="手册目录">
<div class="side-head">
<a href="{prefix}" class="side-brand"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><g transform="rotate(-30 24 24)"><ellipse cx="24" cy="24" rx="22" ry="13"/><ellipse cx="24" cy="24" rx="17" ry="9"/><ellipse cx="24" cy="24" rx="12" ry="5"/><path d="M5 17 Q18 12 25 24 T43 31" stroke="#74b9ea" stroke-width="2.5"/></g></svg><span>SFINCS<small>新经典输运手册</small></span></a>
<form class="side-search" role="search" action="{src}search.html" method="get"><input type="search" name="q" placeholder="搜索方程、参数或算例" aria-label="搜索全部文档" required></form>
</div>
<nav class="side-toc" aria-label="全站目录">{side}</nav>
</aside>
<div class="doc-body"><div class="doc-sheet">
<nav class="crumbs" aria-label="当前位置">{crumbs}</nav>
<main id="main" class="document">
<header class="cover"><h1>{title}</h1><p>{intro}</p></header>
{content}
{nextnav}
</main>
<footer class="doc-footer"><a href="{prefix}">SFINCS 新经典输运手册</a><span>Fortran v3 · <a href="{src}SFINCS-lyh/LICENSE">许可声明</a></span></footer>
</div></div>
</body></html>
'''.replace('@@/',prefix)
        outfile=ROOT/(slug(key) if slug(key).endswith('html') else slug(key)+'index.html')
        outfile.write_text(document)
    (SRC/"search-index.js").write_text("window.SFINCS_SEARCH_INDEX = "+json.dumps(search,ensure_ascii=False,indent=1)+";\n")
    MATH.write_text(json.dumps(used,ensure_ascii=False,indent=1,sort_keys=True)+"\n")
    print(len(pages),"pages,",len(used),"formulas,",len(search),"search entries")


add("home","SFINCS 新经典输运手册",
    "在给定的磁面上，密度和温度梯度如何驱动粒子与能量输运？SFINCS 通过求解各物种的漂移动理学方程，算出跨面通量、平行流和电流。对仿星器，还可以调节径向电场，使净径向电流为零。",
    section("guide","模型、输入与结果",guide([
        ("manual","从一个磁面的计算流程出发，选择物理模型和求解模式。"),
        ("geometry","区分 VMEC 的归一化环向磁通与归一化小半径，核对梯度、电场和实际选面。"),
        ("parameters","按 namelist 组查变量类型、初始值与适用条件。配合 "+link("io")+" 准备输入文件。"),
        ("outputs","查找 HDF5 数据集和维度，用"+link("units")+"将局部通量转换为穿面粒子数率与功率。")]))+
    section("validation","数值检查与版本",guide([
        ("ambipolar","分开检查每次线性求解、双极电流残差和逐级加密后的物理量变化。"),
        ("changes","查看一个已报告成功的双极解为何仍可能给出错误通量，以及维护版如何让电场和通量对应同一状态。")]))+
    section("cases","算例",guide([("case","对同一 W7-X 磁面复核电场、归一化电流残差与两种粒子的能量通量。")])))

add("manual","使用手册",
    "本手册针对 SFINCS Fortran v3。一次局部计算用一个平衡、一个磁面和一组局域剖面值。若要得到径向剖面，需要逐面重算，并为各磁面保留独立输入与输出。",
    section("modes","先确定需要的物理量",table(["目标","设置","读取结果时的约束"],[
        ["给定电场下的输运","<code>RHSMode=1</code>，关闭自动求根","指定电场或电势梯度，读取相应的密度、流和通量矩。"],
        ["双极电场","<code>RHSMode=1</code>，开启 <code>ambipolarSolve</code>","需给出能描述电荷输运的动力学物种。记录初猜、搜索区间和每次试算的求解状态。"],
        ["输运矩阵","<code>RHSMode=2</code>","单动力学物种，依次求不同驱动的响应。各列代表不同右端项。"],
        ["单能系数","<code>RHSMode=3</code>","用 <code>nuPrime</code> 与 <code>EStar</code> 指定碰撞率和电场，采用单速率点与俯仰角散射。不能直接当作热分布通量。"],
        ["几何灵敏度","<code>RHSMode=4</code> 或 <code>5</code>","分别考察固定电场或双极约束下的导数。使用 Boozer 几何，核对伴随方程对碰撞算符、轨道和电场的限制。"]]))+
    section("steps","按计算顺序阅读",guide([
        ("physics","分布函数如何响应梯度，碰撞与轨道模型如何改变输运。"),
        ("geometry","怎样在 VMEC 或 Boozer 平衡中指定磁面，怎样向程序传递梯度。"),
        ("numerics","角向网格、速度空间基函数和并行稀疏矩阵的作用。"),
        ("ambipolar","如何选择电场根、判断求解成功并检查分辨率。"),
        ("io","从运行目录的 input.namelist 到 sfincsOutput.h5 的文件流。"),
        ("units","把无量纲诊断量还原为物理量，并和外部输运程序比较。")]))+
    section("references","方程与算法出处",'''<ul>
<li>Landreman 等在 <a href="https://arxiv.org/abs/1312.6058">Physics of Plasmas 21, 042503 (2014)</a> 中比较了轨道模型和碰撞算符，解释了径向电场与约束源项的关系。</li>
<li>Mollén 等对 <a href="https://arxiv.org/abs/1504.04810">W7-X 的杂质输运与自举电流</a>给出多物种碰撞处理与算例。</li>
<li>Paul 等在<a href="https://arxiv.org/abs/1904.06430">伴随新经典输运方法</a>中讨论了几何灵敏度和双极电场的牛顿迭代。</li>
<li>版本细节可对照 <a href="SFINCS-lyh/doc/manual/version3/SFINCSUserManual.tex">Fortran v3 随附手册</a>。输入边界以当前实现中的 <code>readInput.F90</code> 和 <code>validateInput.F90</code> 为准。</li>
</ul>'''))

chapter("physics",labels["physics"],
    "径向局域近似将磁面编号当作参数。程序保留极向角、环向角、速率和俯仰角四个变量，在每个磁面上求各物种的稳态响应。",
    r"""
## distribution 分布函数与局域近似
对物种 $a$，取温度为能量单位，电荷取 $q_a=Z_a e$。先考虑电势在磁面上为常数的情形。

$$f_a=f_{Ma}+f_{a1},\quad f_{Ma}=\frac{n_a}{\pi^{3/2}v_{ta}^3}\exp(-x_a^2)$$

- **速率** $x_a=v/v_{ta}$，其中 $v_{ta}=\sqrt{2T_a/m_a}$。不同粒子使用各自的热速率。
- **俯仰角余弦** $\xi=v_\parallel/v$，范围为 $[-1,1]$。
- **径向驱动** 由输入的背景剖面及其导数确定。忽略扰动分布的跨面耦合后，可以独立求解每个磁面。

该模型要求存在嵌套磁面，典型径向轨道宽度小于剖面变化尺度。磁岛、随机场区、强输运垒附近的有限轨道宽度效应和湍流输运需要另外评估。

## equation 梯度如何进入方程
取 ~RHSMode=1~、~includePhi1=.false.~，并关闭感应平行电场和切向磁漂移。记径向磁漂移为 $u_{ma}=\mathbf{v}_{ma}\cdot\nabla r$，则基准方程可写成

$$(\mathcal{L}_a f_{a1})-C_a^{\mathrm{lin}}-S_a=-u_{ma} f_{Ma} A_a$$

$$A_a=\frac{n_a'}{n_a}+\frac{Z_a e}{T_a}\Phi_0'+\left(x_a^2-\frac{3}{2}\right)\frac{T_a'}{T_a}$$

- **撇号** 表示对同一个径向坐标求导。若用物理小半径 $r$，则 $\Phi_0'=-E_r$。电子的 $Z_a$ 为负。
- **轨道算符** $\mathcal{L}_a$ 含平行运动、面内电漂移、磁镜力与电场引起的速度空间导数。它决定粒子怎样沿轨道采样驱动项。
- **碰撞项** $C_a^{\mathrm{lin}}$ 耦合速度空间和物种。**约束源项** $S_a$ 的系数由求解器同时确定，用于满足局域稳态方程的可解性条件。

### 默认轨道与 DKES 轨道

对默认模型，$\mathbf{b}=\mathbf{B}/B$，$\nabla_\parallel B=\mathbf{b}\cdot\nabla B$，有

$$\mathcal{L}_a=(v_\parallel\mathbf{b}+\mathbf{v}_{E0})\cdot\nabla+\dot{\xi}\,\partial_\xi+\dot{x}_a\,\partial_{x_a}$$

$$\mathbf{v}_{E0}=\frac{\Phi_0'}{B^2}\mathbf{B}\times\nabla r,\quad \dot{x}_a=-u_{ma}\frac{Z_a e\Phi_0'}{2T_a x_a}$$

$$\dot{\xi}=\frac{1-\xi^2}{2B}\left(-v\nabla_\parallel B+\xi\mathbf{v}_{E0}\cdot\nabla B\right)$$

|轨道|~useDKESExBDrift~|~includeXDotTerm~|~includeElectricFieldTermInXiDot~|
|默认|假|真|真|
|DKES|真|假|假|

DKES 选择将面内电漂移分母的局部 $B^2$ 换成磁面平均 $\langle B^2\rangle$，关闭速率导数和俯仰角导数中的电场贡献，保留磁镜力。切向磁漂移由 ~magneticDriftScheme~ 另行控制。两种轨道选择均可保留径向磁漂移驱动。

## collision 碰撞算符与矩约束
完整线性化算符包含试验粒子项和场粒子项。以磁面 Maxwell 分布为背景时，

$$C_a^{\mathrm{lin}}=\sum_b\left(C_{ab}[f_{a1},f_{Mb}]+C_{ab}[f_{Ma},f_{b1}]\right)$$

- ~collisionOperator=0~ 包括俯仰角散射、能量散射和场粒子响应。比较自举电流或多物种摩擦力时，动量交换尤为重要。
- ~collisionOperator=1~ 仅保留 Lorentz 俯仰角散射。不同速率之间的能量耦合及动量守恒修正不在此模型内。
- ~constraintScheme=-1~ 按碰撞算符选择约束。完整线性化模型的常用约束令各物种扰动的磁面平均密度矩和能量矩为零。程序报告的约束源强与外部加热功率含义不同。

如需显式加入不同背景温度之间的碰撞热交换，另见[温度均衡碰撞项](changes#thermal)的系数和能量矩对照。

## potential 面内电势与准中性
令 $\Phi=\Phi_0(r)+\Phi_1(\theta,\zeta)$。当 ~includePhi1~ 为真且 ~readExternalPhi1~ 为假，程序将面内电势作为未知量。完整准中性模型同时求解

$$\lambda+\sum_a Z_a\int (f_{a0}+f_{a1})\,d^3v=0,\qquad \langle\Phi_1\rangle=0$$

- 零阶分布含 Boltzmann 因子 $f_{a0}=f_{Ma}\exp(-Z_a e\Phi_1/T_a)$。此时输入的密度系数与零阶磁面平均密度一般不同。
- $\lambda$ 是约束乘子。使用绝热物种或其他准中性选项时，应同时核对各自的电荷响应。
- 读入外部 $\Phi_1$ 时检查外部网格、平衡和电势归一化。~includePhi1InCollisionOperator~ 决定碰撞背景是否包含面内变化。
- 面内电势产生径向电漂移。求双极电场时需用[总漂移通量](units#moments)，并在[外层改变电场](ambipolar#root)。本版内建求根与 ~includePhi1~ 互斥。
""")

chapter("geometry",labels["geometry"],
    "磁面位置、剖面梯度和通量分量各有坐标约定。把一种坐标换成另一种时，梯度和通量的转换因子互为倒数。",
    r"""
## files 选择磁场几何
|~geometryScheme~|输入|所用磁面与限制|
|1|解析谐波和 Boozer 几何参数|按指定的磁场强度谱计算，需使旋转变换、协变分量和尺度一致。|
|2、3、4|内置简化模型|前两项为 LHD 的两种构型，4 为 W7-X。均固定在 ~rN=0.5~，忽略其他选面要求。|
|5|~equilibriumFile~ 指向 VMEC 的 wout|从平衡文件读取场周期、边界磁通、小半径与傅里叶谱。使用 NetCDF 时构建需启用相应库。|
|11、12|IPP 格式 ~.bc~ 文件|分别用于仿星器对称和非对称的 Boozer 数据。核对谐波截断和实际选面。|
|13|namelist 中的 Boozer 参数|为直接给定谱的优化计算设计，需要自洽的周期、谐波、旋转变换和协变分量。|

### VMEC 的选面方式

- ~VMECRadialOption=0~ 在所请求的归一化磁通处插值。各物理量分别使用其原始整网格或半网格。
- ~VMECRadialOption=1~ 取最近的半网格面，~2~ 取最近的整网格面。源程序的初始设置是 ~1~。
- ~*_wish~ 表示请求值。将结果与剖面耦合前，检查输出 ~psiN~、~rN~ 与剖面的采样面一致。靠近边界时尤其要核对插值和外推。

## radius 四种径向坐标
对 VMEC 的带符号环向磁通 $\Psi_t$，以边界值 $\Psi_{t,a}$ 归一化。$\bar B$ 和 $\bar R$ 为参考磁场和长度。在读入 VMEC 或 IPP 文件时取 1 T 和 1 m。

$$\hat{\psi}=\frac{\Psi_t}{2\pi\bar B\bar R^2},\quad s=\frac{\hat{\psi}}{\hat{\psi}_a},\quad \rho=\sqrt{s},\quad \hat r=\hat a\rho$$

|选项|~inputRadialCoordinate~ 指定位置|~inputRadialCoordinateForGradients~ 指定梯度|
|0|~psiHat_wish~|~dNHatdpsiHats~、~dTHatdpsiHats~、~dPhiHatdpsiHat~|
|1|~psiN_wish~|~dNHatdpsiNs~、~dTHatdpsiNs~、~dPhiHatdpsiN~|
|2|~rHat_wish~|~dNHatdrHats~、~dTHatdrHats~、~dPhiHatdrHat~|
|3|~rN_wish~|~dNHatdrNs~、~dTHatdrNs~、~dPhiHatdrN~|
|4|不可用于位置|密度与温度同选项 2，电场填 ~Er~，符号与 ~dPhiHatdrHat~ 相反。|

位置选项与梯度选项可以不同。~rN~ 以最后闭合磁面为 1。若输运网格只到 $\rho=0.7$，该外边界传给 SFINCS 的 ~rN~ 仍是 0.7。

## conversion 从剖面导数到通量分量
记 $\hat X$ 为无量纲密度或温度，$\kappa_X=-d\ln X/d\rho$，则在 $\rho>0$ 时

$$\frac{d\hat X}{d\rho}=-\hat X\kappa_X,\quad\frac{d\hat X}{ds}=\frac{1}{2\rho}\frac{d\hat X}{d\rho},\quad\frac{d\hat X}{d\hat r}=\frac{1}{\hat a}\frac{d\hat X}{d\rho}$$

径向通量含有速度与坐标梯度的点积。将 $\nabla s=2\rho\nabla\rho$ 代入后，同一个物理通量满足

$$\hat F_s=2\rho\hat F_\rho,\quad\hat F_{\hat r}=\hat a\hat F_\rho,\quad\hat F_{\hat\psi}=\hat\psi_a\hat F_s$$

例如 $\rho=0.25$ 对应 $s=0.0625$。对 $s$ 的剖面导数是对 $\rho$ 导数的两倍，而 ~_psiN~ 通量是 ~_rN~ 通量的一半。轴上不能直接除以 $2\rho$。

### 电场初猜

$$\hat E_r=-\frac{d\hat\Phi_0}{d\hat r},\qquad \frac{d\hat\Phi_0}{d\rho}=-\hat a\hat E_r$$

选用梯度坐标 3 时，初始电场由 ~dPhiHatdrN~ 给出。仅修改 ~Er~ 无法改变该输入路径的初猜。选用梯度坐标 4 才直接读取 ~Er~。
""")


chapter("numerics",labels["numerics"],
    "离散化先把一个磁面上的动理学方程变成稀疏线性系统。自洽求解面内电势时，还需反复更新残差和雅可比矩阵。两种路径都需要单独验证网格分辨率。",
    r"""
## grids 四个计算坐标
|变量|输入|离散方式|
|极向角 $\theta$|~Ntheta~|覆盖一个极向周期，周期边界。|
|环向角 $\zeta$|~Nzeta~|覆盖一个磁场周期 $2\pi/N_\mathrm{Periods}$。全环积分的求积权重包含场周期数。|
|俯仰角余弦 $\xi$|~Nxi~|展开为 Legendre 多项式，不同速率点可保留不同数量的模。|
|热速率归一化的速率 $x$|~Nx~|默认 ~xGridScheme=5~，采用不含原点的加权多项式网格。|

### 角向微分

~thetaDerivativeScheme~ 与 ~zetaDerivativeScheme~ 分别指定周期微分。模式 0 为 Fourier 谱配点，模式 1 与 2 分别用三点、五点差分模板。默认模式 2 对应四阶中心差分。面内电漂移和切向磁漂移有独立的差分选项。

开启 ~forceOddNthetaAndNzeta~ 时，偶数角向点数会调成奇数。做分辨率扫描时记录实际输出，避免把相邻两组等效网格算成两次加密。

### 速度空间

$$f_{a1}(\theta,\zeta,x_j,\xi)=\sum_{\ell=0}^{L_j-1}f_{a\ell}(\theta,\zeta,x_j)P_\ell(\xi)$$

- ~Nxi_for_x_option=0~ 使各速率点保留同样多的 Legendre 模。
- 选项 1 和 2 使低速处的模数分别随速率线性或二次增加，并为诊断和碰撞项保留必要的最低阶数。
- 选项 3 允许高速处的模数超过输入的 ~Nxi~。估算内存时使用实际的 $L_j$。
- ~NL~ 控制处理碰撞势的 Legendre 模数。它与分布函数的 ~Nxi~ 分工不同。

只计各物种的分布函数，未知量约为 $N_\mathrm{species}N_\theta N_\zeta\sum_j L_j$。约束源强和面内电势等未知量另计。

## solver 矩阵、预条件与残差
+ **组装。** ~indices.F90~ 将物种、速度空间和角网格映射到向量下标。~preallocateMatrix.F90~ 预分配稀疏矩阵，~populateMatrix.F90~ 填入轨道、碰撞与约束的耦合项。
+ **线性求解。** 默认 PETSc KSP 路径使用 GMRES，~solverTolerance~ 参与设置相对容差。运行时的 PETSc 选项可能覆盖输入设置，比较前保留完整命令。
+ **预条件。** 求解一个较简化的矩阵系统可以减少 Krylov 迭代次数。~preconditioner_x~ 等参数控制预条件矩阵保留多少耦合，完整物理算符仍由动理学模型决定。
+ **非线性求解。** 自洽面内电势模式由 SNES 更新未知量。每一步检查线性子问题，结束后另查非线性残差与终止原因。

### 线性问题的特殊路径

非线性模式用 SNES 监视回调生成迭代诊断。维护版在线性求解返回后核实状态，再计算通量。线性模式通常只执行一次 Newton 更新，外层迭代次数到限这一信息本身无法判定线性求解是否成功。应查对应的 KSP 终止原因、求解器返回状态和输出完整性。

## adjoint 伴随灵敏度
设离散系统为 $A(\lambda)u=b(\lambda)$，目标量为 $M(u,\lambda)$，例如某一物种的径向通量。$\lambda$ 可代表一个 Boozer 场强谐波。实数离散伴随可写成

$$A^T p=\left(\frac{\partial M}{\partial u}\right)^T$$

$$\frac{dM}{d\lambda}=\frac{\partial M}{\partial\lambda}+p^T\left(\frac{\partial b}{\partial\lambda}-\frac{\partial A}{\partial\lambda}u\right)$$

- **固定电场。** 在相同电场处计算几何变化引起的驱动、算符与诊断显式变化。对同一标量目标，改变几何参数时可以复用伴随解。
- **双极约束。** 设程序使用的电场变量为 $y$。若 $J_\rho(y,\lambda)=0$ 且 $\partial_y J_\rho$ 非零，还要计入根随几何的变化。
- **近简并根。** 当电流曲线在根附近很平，导数对误差敏感。电流对电场的斜率为零时，下面的隐函数公式失效。

$$\frac{dy}{d\lambda}=-\frac{\partial_\lambda J_\rho}{\partial_y J_\rho},\qquad \left.\frac{dM}{d\lambda}\right|_{J_\rho=0}=\partial_\lambda M+\partial_y M\frac{dy}{d\lambda}$$

公式中的偏导数已包含动理学响应。若 $y$ 取归一化电势对磁通的导数，切换到物理电场时还要换算符号和几何尺度。

## parallel MPI 并行与计算成本
- **单个磁面。** MPI 进程共同使用 PETSc 分布式向量与稀疏矩阵。大型系统的预条件分解或直接求解可由 MUMPS 或 SuperLU_DIST 承担，具体取决于链接的 PETSc 配置。
- **多个磁面。** 固定平衡和剖面后可以独立提交各磁面。若相邻磁面依赖前一面的电场初猜，提交前须先规定如何追踪同一支根。每次任务使用独立目录。
- **内存与计时。** 分开记录矩阵组装、分解、迭代和输出时间，结合峰值内存与迭代次数比较。将解向量汇集到主进程的诊断也可能占用大量内存。
- **线程和设备。** 纯 MPI 对照可先固定每个进程的 BLAS 与 OpenMP 线程为 1，再按核数和内存试验不同组合。这里讨论的是 Fortran、MPI 与 PETSc 路径，未测量 GPU、JAX 或独立 OpenMP 内核的加速比。

相同输入下，先比较不同进程数的电场、各物种通量和残差，再报告耗时。浮点归约顺序可能改变末位数字，近零量同时给出绝对差。
""")

chapter("ambipolar",labels["ambipolar"],
    "双极性只约束各物种粒子通量的带电荷之和。零净电流仍允许非零粒子输运和能量输运。判断结果可用，需要分别考察线性系统、电场根和网格分辨率。",
    r"""
## root 从粒子通量求根
在内建求根支持的无面内电势模式下，程序对每个候选电场重新求解动理学方程。用 ~particleFlux_vm_rN~ 计算

$$J_\rho(\hat E_r)=\sum_a Z_a\hat\Gamma_{a,\rho}(\hat E_r)=0$$

对氢离子和电子，$Z_i=1$、$Z_e=-1$，目标是两者的带符号粒子通量相等。若有多价杂质，也要计入其电荷权重。不能用能量通量替代粒子通量。

- ~ambipolarSolve=.true.~ 打开内建求根。~Er_min~、~Er_max~ 是起始搜索区间，初始电场由[梯度坐标](geometry#conversion)决定。
- ~ambipolarSolveOption=2~ 采用 Brent 算法，将括区间、插值和二分法结合。这是 VMEC 几何的一般选择。求根器可能扩大起始区间，因此应保留试探记录。
- 选项 1 混合 Newton 与二分，选项 3 使用 Newton 迭代。这两条路径需要电流导数和相应的伴随模型条件。平坦根、接近零的导数和初猜偏离根都会影响稳定性。
- 自洽或外部给定面内电势时，关闭内建求根。在外层逐点改变电场，检查每一点的求解状态，使用总漂移粒子通量构造双极条件。

### 多根与同一根支

先在目标区间取一组固定电场，绘出 $J_\rho(\hat E_r)$。对每段变号区间分别求根，并检查接近零但未变号的极值点。跨磁面、时间步或分辨率比较时，记录初猜和根的位置，必要时重扫。单次求根不能确定所有根及其物理稳定性。

## residual 如何复核返回的根
同时报告绝对残差和电荷通量的典型尺度。当尺度非零时再计算相对量。

$$J_*=\max_a|Z_a\hat\Gamma_{a,\rho}|,\qquad\eta=\frac{|J_\rho|}{J_*}$$

+ 在每个试探点核查 KSP 成功记录。有失败的点不能拿来构造符号变化或插值。
+ 读取最终电场，核对它与各个坐标下的电势导数。使用同一记录中的所有物种通量重算 $J_\rho$。
+ ~Er_search_tolerance_f~ 对应电流残差，~Er_search_tolerance_dx~ 在维护版的 Newton 类方法中控制电场步长检查。即使电场变化很小，仍需检验实际电流。
+ 当各物种通量都接近零时，以明确的绝对误差尺度为主。若 $J_*=0$，把相对值标为未定义。需要更强证据时，固定返回电场再解一次，并对照全部通量。

## convergence 递增精度与用户验收
**分辨率是算例设置。** 一次计算得到有限值、程序正常结束或双极残差很小，都无法单独证明目标物理量已随分辨率收敛。

|检查层次|逐次改变|主要比较量|
|线性与非线性求解|收紧线性容差，必要时收紧非线性容差|终止原因、相对残差、固定网格下的通量变化|
|角网格|分别增加 ~Ntheta~、~Nzeta~|磁场谱解析度、陷获粒子贡献与电流|
|速度空间|分别增加 ~Nx~、~Nxi~，必要时检查 ~NL~|高速粒子权重、陷获与通过边界、各物种通量|
|电场求根|收紧根容差并复查同一根支|电场、绝对电流残差、相对电流不平衡|
|综合复查|对敏感方向联合加密|最终报告的电场、热功率、粒子通量或电流矩|

建议每个方向从相同基准开始，至少安排初始、加密、再加密三档。选取代表性磁面和碰撞率，同时比较相邻两档的绝对差和相对差。围绕过零值或近零值，优先使用有物理意义的绝对误差。若根支发生变化，应先定位根，再讨论网格误差。

! [W7-X 算例](case)用来检查电场与通量能否对应同一解。报告具体物理预测前，还需针对目标工况和诊断量完成独立的多档加密。
""")

chapter("io","IPO",
    "一次计算的最小单元是独立运行目录。目录内保存输入、平衡文件或其可追溯引用、运行命令、标准输出和本次新生成的 HDF5。",
    r"""
## input Input · 输入文件
|文件|用途|需要检查的内容|
|~input.namelist~|主程序参数|按组序给出，组末保留斜杠和文件末换行。物种顺序在各个数组中一致。|
|~wout_*.nc~ 或 ~.bc~|外部磁几何|与 ~geometryScheme~ 匹配，确保所有 MPI 进程均可读取。|
|~externalPhi1.h5~|可选的外部面内电势|仅按指定模式使用。核对网格、归一化和 ~externalPhi1Filename~。|
|~profiles~|可选的外部扫描输入|用于相关扫描工具。单磁面 Fortran 主程序直接从 namelist 接收局域值。|

### namelist 读取顺序

下面列出组序。实际计算时需在各组填写物种、平衡和其他参数，可直接参照[算例输入](case#data)。

>>>
&general
/
&geometryParameters
/
&speciesParameters
/
&physicsParameters
/
&resolutionParameters
/
&otherNumericalParameters
/
&preconditionerOptions
/
&export_f
/

~RHSMode=4~ 或 ~5~ 另需在末尾提供 ~&adjointOptions~ 组。前八组即便使用初始设置也要按顺序保留。程序根据 ~Zs~ 的长度确定动力学物种数，各物种的密度、温度、质量及选用的梯度数组必须与之匹配。

## process Process · 构建与运行
使用现有可执行文件可直接运行。重新构建时，先使 MPI、实数 PETSc、HDF5 Fortran 和 NetCDF Fortran 的编译器与库路径一致。在 ~fortran/version3~ 目录下，~SFINCS_SYSTEM~ 选择同名的 ~makefiles/makefile.*~ 构建配置。

>>>
export SFINCS_SYSTEM=lyh_art
make test_make
make

维护版的 ~lyh_art~ 配置用 ~mpifort~ 编译，并从 ~PETSC_DIR~ 所指环境查找头文件和共享库。请在构建前设置这一环境变量，确保 PETSc、LAPACK、BLAS 可链接。若本机使用不同编译器、库目录或链接方式，应选择适用的构建配置。以下命令在已准备好输入的独立运行目录中执行，要求 ~sfincs~ 已加入可执行文件搜索路径。

>>>
export OMP_NUM_THREADS=1
export OPENBLAS_NUM_THREADS=1
mpiexec -n 2 sfincs -ksp_converged_reason > run.log 2>&1

+ ~sfincs_init~ 建立 MPI 通信环境与 PETSc 上下文，读取 namelist。
+ ~sfincs_prepare~ 校验输入、选择求解库、初始化几何和网格，按需读取外部面内电势。
+ ~sfincs_run~ 统一径向导数，计算相关的经典输运量，初始化 HDF5，执行固定电场或双极求根，再结束输出。
+ ~sfincs_finalize~ 释放相关数组，主程序结束 MPI。运行计时和失败诊断应与输入一并归档。

## output Output · 接收结果
默认输出文件为 ~sfincsOutput.h5~。~outputFilename~ 可覆盖文件名。运行前使用新目录，避免把旧结果当成这一次的输出。若要保存分布函数或矩阵，先估算磁盘空间。

- **文件与运行。** 检查进程退出码、当前运行日志、线性求解状态，以及文件中 ~finished~ 是否等于 ~integerToRepresentTrue~。本版表示假的整数为 −1，在 Python 中直接转换成布尔值会得到真。
- **身份。** 核对 ~rN~、~psiN~、~aHat~、几何选项、~Zs~、~mHats~、~nHats~、~THats~、梯度和归一化参数。外部程序应保留提交时的参数副本供比较。
- **维度。** 核对 ~NIterations~ 与实际记录列数。单右端问题的最后有效记录表示最终状态。矩阵模式的各列对应不同右端，不能只保留最后一列。
- **数值。** 非线性问题检查 ~didNonlinearCalculationConverge~ 及相关残差。确认目标物理量都是有限值，区分不适用的可选诊断，并在自动求根时[复算双极性](ambipolar#residual)。

### 用 Python 复算电流

下例只演示无面内电势、单右端、h5py 维度为「物种 × 记录」的已完成计算。它用于数值复核，求解日志和输入身份仍应另行检查。

>>>
import h5py, numpy as np
with h5py.File("sfincsOutput.h5", "r") as f:
    def scalar(key):
        return np.asarray(f[key][()]).item()
    if (scalar("finished") != scalar("integerToRepresentTrue")
        or scalar("RHSMode") != 1
        or scalar("includePhi1") != scalar("integerToRepresentFalse")):
        raise ValueError("Check run status and model")
    z = f["Zs"][:]
    gamma = f["particleFlux_vm_rN"]
    count = scalar("NIterations")
    if count < 1 or gamma.shape != (len(z), count):
        raise ValueError("Invalid dimensions")
    charges = z * gamma[:, -1]
    er = scalar("Er")
    if not (np.isfinite(charges).all() and np.isfinite(er)):
        raise ValueError("Nonfinite diagnostic")
    J = charges.sum()
    scale = np.abs(charges).max()
    print(er, J, abs(J) / scale if scale else None)

[HDF5 输出索引](outputs)按功能列出实际写入路径。[物理量与单位换算](units)给出穿面流率和功率计算方法。
""")

chapter("units",labels["units"],
    "程序使用无量纲变量。对带帽量做单位还原之前，应确认输入采用的参考尺度、径向坐标、漂移分量和分布函数部分。",
    r"""
## scales 参考尺度与归一化
取参考质量 $\bar m$、温度 $\bar T$、密度 $\bar n$、电势 $\bar\Phi$、磁场 $\bar B$ 与长度 $\bar R$。温度在 SI 公式中按焦耳计，$e$ 为正的元电荷。程序通过三组无量纲参数接收这些尺度的组合。

$$\bar v=\sqrt{\frac{2\bar T}{\bar m}},\qquad\Delta=\frac{\bar m\bar v}{e\bar B\bar R},\qquad\alpha=\frac{e\bar\Phi}{\bar T},\qquad\nu_n=\frac{\bar\nu\bar R}{\bar v}$$

$$\bar\nu=\frac{4\sqrt{2\pi}\bar n e^4\ln\Lambda}{3(4\pi\epsilon_0)^2\sqrt{\bar m}\,\bar T^{3/2}}$$

- **物种输入。** ~mHats~、~nHats~、~THats~ 分别除以参考质量、密度、温度。~Zs~ 使用带符号电荷数。
- **常用尺度。** 取质子质量、1 keV、$10^{20}\,\mathrm{m}^{-3}$、1 kV、1 T、1 m 时，$\Delta\approx0.0045694$，$\alpha=1$。若 $\ln\Lambda=17$，$\nu_n\approx0.00833$。
- **径向电场。** HDF5 中 ~Er~ 为归一化电场，乘以 $\bar\Phi/\bar R$ 得到实际电场。在上述尺度下，读到的数值对应 kV/m。
- **碰撞频率。** ~nu_n~ 描述参考参数下的频率。物种质量、电荷、密度和温度仍会改变实际碰撞率。正负号和自动推算规则应在输入时确定。

## moments 选择正确的通量
以径向坐标 $\rho$ 和所选漂移速度 $\mathbf v_d$ 为例，尖括号表示磁面平均。令 $\dot\rho=\mathbf v_d\cdot\nabla\rho$。

$$\hat\Gamma_{a,\rho}=\frac{\bar R}{\bar n\bar v}\left\langle\int f_a \dot\rho\,d^3v\right\rangle$$

$$\hat Q_{a,\rho}=\frac{\bar R}{\bar n\bar m\bar v^3}\left\langle\int\frac{m_av^2}{2}f_a\dot\rho\,d^3v\right\rangle$$

|字段组成|物理量|使用条件|
|~particleFlux~|粒子数通量|逐物种带电荷求和可检验双极性。|
|~heatFlux~|总动能通量|保留粒子输运携带的动能。外部程序若需扣除焓流，先核对能量方程定义。|
|~_vm_~|磁漂移贡献|关闭面内电势时用于通常的新经典径向通量。|
|~_vE_~|电漂移贡献|面内电势梯度可驱动跨面电漂移。|
|~_vd_~|两种漂移之和|考虑面内电势时检查该总量。经典输运为单独的诊断。|
|~_rN~|沿归一化半径梯度的分量|与 $dV/d\rho$ 配对。其他坐标的通量应配合相应的体积导数。|

### 何时可用经典输运与黏滞诊断

- 经典输运含径向度规 ~gpsiHatpsiHat~，要求 VMEC 平衡，或具有相邻磁面信息的 Boozer 数据。缺少这些信息时，不应把该项当成零通量。
- ~uHat~ 和新经典环向黏滞 ~NTV~ 依赖 Boozer 几何。VMEC 选项下须跳过不适用的量。维护版对未定义的几何辅助量用 ~NaN~ 标识。
- 外部程序应检查所需字段及其模型前提。若请求的物理量出现非有限值，必须查明原因，不能用零填补。

## power 穿面粒子数率与功率
记 $V'_\rho=dV/d\rho$，取 SI 单位的体积导数。将含 $\nabla\rho$ 的磁面平均通量乘以 $V'_\rho$，得到穿过整张磁面的流率。

$$\dot N_a=V'_\rho\,\frac{\bar n\bar v}{\bar R}\hat\Gamma_{a,\rho},\qquad P_a=V'_\rho\,\frac{\bar n\bar m\bar v^3}{\bar R}\hat Q_{a,\rho}$$

- $\dot N_a$ 单位为每秒粒子数，$P_a$ 单位为 W。转换为 MW 时除以 $10^6$。
- 由于 $\bar m\bar v^2=2\bar T$，用温度尺度重写能量通量时要保留因子 2。
- 当 $s=\rho^2$ 时，$V'_\rho=2\rho V'_s$，而 $\hat F_s=2\rho \hat F_\rho$。两种坐标给出的整面流率相同，可据此交叉验证数据接口。

## current 平行电流和自举电流
~FSABFlow~ 为逐物种的磁场强度加权平行粒子流矩。对其作带电荷求和，得到 ~FSABjHat~。

$$\langle\mathbf j\cdot\mathbf B\rangle=e\,\bar n\bar v\bar B\sum_a Z_a\,\widehat{\langle B\,\mathrm{Flow}_a\rangle}$$

该式还原的是电流密度与磁场点积的磁面平均。比较自举贡献时应先排除外加平行电场等其他驱动。与平衡程序的环向电流或其对磁通的导数对照前，须按目标坐标、雅可比与单位重新投影。
""")


catalog(False)
catalog(True)
chapter("changes",labels["changes"],
    "维护版基于 Fortran v3 的 8df54534 快照。复查一项差异时，应保持平衡、剖面、物理开关与网格不变，先定位程序行为差异，再评估分辨率对结果的影响。",
    r"""
## thermal 温度均衡碰撞项
### 两个线性化项中的同一份贡献

当 ~collisionOperator=0~ 且 ~includeTemperatureEquilibrationTerm=.true.~ 时，物种间存在背景 Maxwell 分布的温度均衡项。设 $F_a,F_b$ 为所选背景，完整线性化算符为

$$L_{ab}[u_a,u_b]=C_{ab}[u_a,F_b]+C_{ab}[F_a,u_b]$$

直接代入两个背景分布，右边会产生两份相同的 $C_{ab}[F_a,F_b]$。维护版在构造这一项时使用

$$L_{ab}[F_a/2,F_b/2]=C_{ab}[F_a,F_b]$$

- 这个因子只用于温度均衡驱动。扰动分布的碰撞项及整体碰撞频率保持原定义。
- 计算残差和雅可比时，按 ~includePhi1InCollisionOperator~ 选取背景分布，并从本次试探状态更新面内电势。
- Krook 阻尼作用于扰动分布，不计入背景均衡驱动。单纯俯仰角散射对各向同性 Maxwell 分布没有这一贡献。
- ~includeTemperatureEquilibrationTerm~ 默认关闭。关闭时，温度均衡项的这项修正不参与计算。

### 能量矩对照

<p>在<a href="SFINCS-lyh/fortran/version3/tests_lyh/thermal/matrix_audit.sh">温度均衡测试</a>中，两个合成物种的归一化质量分别为 1、0.7，温度为 0.9、1.5。固定 7 × 7 角网格、<code>Nxi=8</code>、<code>NL=4</code> 与 <code>Nxi_for_x_option=1</code>，将 <code>Nx</code> 从 5 提至 8 和 12。</p>

用温度均衡开关两次残差的差值提取该项，再与独立解析试验粒子表达式的能量矩比较。两物种在三档速率网格上的数值矩与参考矩之比，由原版约 2 变为 0.99999962 至 1.00000002。该测试检验温度均衡项的系数。

## root 求根与电场更新
### 端点命中时保存同一个解

Brent 算法在交换候选点后可能选中先前的端点。旧路径直接写出最近一次试探的分布函数，造成成功日志与实际输出不一致。维护版将电场、分布函数和通量绑定到同一次实际求解。若接受先前的端点，则按需要在该电场重算，并再次核对残差。

在 [W7-X 端点试验](case#endpoint)中，上端点已有足够小的电流，而初猜与它明显不同。这个设置能区分真正更新解向量和只改写电场数值两种情况。

### 求根停止条件

- **Brent。** 用电流残差验收根。区间到达浮点分辨率而残差仍超限时，报告停滞。电场步长和电流容差分别处理。
- **Newton 与二分混合算法。** 根据径向电流的符号更新区间。导数或 Newton 步不适用时，使用区间中点。
- **Newton。** 检查导数、边界和电场停滞。步长已经很小时，仍须实际计算新点并检查电流。
- **计算预算。** ~NEr_ambipolarSolve~ 对应实际电场试算次数上限，扩展区间和回算也消耗预算。超过预算或出现非有限电流时结束并报错。

## status 求解状态与输出
### 线性求解失败

旧路径可能在 KSP 已失败时仍写出有限的通量值。维护版检查求解返回结果，失败时阻止无效状态进入双极搜索。测试时可在独立目录用 ~-ksp_max_it 1~ 故意限制迭代次数，随后检查退出码和完成标记。

### 电场与 HDF5 诊断

- 最终诊断同步更新 ~Er~ 与 ~dPhiHatdpsiHat~、~dPhiHatdpsiN~、~dPhiHatdrHat~、~dPhiHatdrN~。从同一条结果可复算四种坐标的电势梯度。
- 检查写入错误和 namelist 文本的末记录边界。伴随平行流输出按平行流选项判定。
- 求解器的成功标记只说明对应阶段已经结束。外部接口仍应核对输入身份、物种顺序、维度、有限性与双极残差。

### 并行求解与资源释放

- ~makefile.lyh_art~ 改由 ~PETSC_DIR~ 指定共享库安装位置，降低迁移环境时对旧路径的依赖。该配置默认链接 PETSc、LAPACK 和 BLAS。
- 线性与非线性路径分别检查迭代状态，直接分解和伴随求解同样检查返回结果。MUMPS 空间不足时可增加工作区重试，其他类型的失败应单独处理。
- 每次电场试算结束后，释放本次创建的 PETSc 矩阵、向量、求解器及收集解向量的上下文，避免多轮运行累计占用内存。
- 连续伴随内积和粒子、能量、平行流灵敏度由主进程完成积分后广播给所有进程。恢复 PETSc 数组访问并释放临时向量，避免进程间读取不同结果。
- 径向电流与面内电势广播时，MPI 数据类型与所用实数精度匹配。具体构建仍须核对 PETSc、HDF5 与 MPI 的类型和接口。

## validation 输入与数值检查
### 输入与转换

- 对缺失 namelist 组和输入错误返回非零退出码。检查物种输入的有限性、求根选项、求解开关、电场上下界、残差容差及计算预算。无效设置应在进入内层求解前报告。
- 按 ~Nzeta~ 触发环向分辨率提示。检查径向换算需要的非零边界磁通、有限正半径和剖面梯度。伴随路径的几何约束应在计算前生效。
- 输入精度保留为使用者控制项。对同一物理工况，[多次递增精度](ambipolar#convergence)才可估计离散误差。

### 几何与可选输出

- 对场强和逆雅可比增加有限性检查。不能由所选几何计算的径向度规、~uHat~ 和黏滞核使用 ~NaN~ 标识，避免把未初始化值误作有效诊断。
- 在新的求解中重置各项伴随诊断选项的内部状态。未被物种掩码选中的灵敏度标为不可用。检查伴随模式的上下界。若正问题与伴随问题选择的分解器类型不一致，维护版会中止并报告原因。
- HDF5 可扩展数据集按当前数据块维度追加，校验创建和写入的返回值。关闭约束源时跳过对应的空维度设置。按运行模式释放属性列表与临时资源，修正布尔数组的物种维度标签。

### 输运矩阵的温度驱动

<p>在 <code>RHSMode=2</code> 下，第二个右端需要隔离温度驱动。令 T′ = 1，须同时取 n′ = 3n/(2T)，才能使 n′/n − 3T′/(2T) 为零。原式乘以 T，在归一化温度恰好为 1 时看不出差异。</p>

<p><a href="SFINCS-lyh/fortran/version3/tests_lyh/transport_force.py">独立驱动试验</a>在相同几何与碰撞参数下，对照第二列和单独输入同一组梯度的粒子通量、能量通量与平行流。固定归一化密度 0.7，分别检查归一化温度 0.5、1 与 2。原版在两个非单位温度下的最大相对偏差为 43.84% 和 149.82%。</p>

### 俯仰角散射与单能矩阵的数值稳定性

<p>原版在 MUMPS 中强制设置较弱的选主元阈值。对 <code>collisionOperator=1</code> 的俯仰角散射计算和 <code>RHSMode=3</code> 的单能计算，维护版保留 MUMPS 自动选主元设置，仍可用 <code>-mat_mumps_cntl_1</code> 显式覆盖。<a href="https://mumps-solver.org/doc/userguide_5.9.2.pdf#page=103">MUMPS 的 CNTL(1) 说明</a>给出这一选项的稳定性与内存权衡。</p>

<p>在 <code>monoenergetic_geometryScheme1</code> 算例，原版的 <code>transportMatrix[1,0]</code> 为 −1.087816，固定网格并恢复常规选主元后约为 −1.081094，落在上游参考值 −1.08109 的容差内。这里的下标采用 h5py 顺序。收紧 KSP 容差只能控制其指定的残差范数，建议另用 <code>-ksp_monitor_true_residual</code> 核对真实残差。</p>

<p>双物种算例 <code>geometryScheme4_2species_PAS_noEr</code> 使用简化的 W7-X 磁场。原版强制使用 10⁻⁶ 的选主元阈值，预条件残差满足停止条件时，真实相对残差 ‖b − Ax‖₂ / ‖b‖₂ 仍为 5.45。只把求解容差由 10⁻⁶ 改成 10⁻¹⁰，六个参考量依然都超差。保持原输入并采用本次 MUMPS 的常规阈值 0.01 后，迭代法与直接法的真实相对残差均约为 8.0 × 10⁻¹⁰，两个物种的平行流、粒子通量和能量通量均通过原有检验。</p>

### 速度空间、雅可比与导数

- 速率单边差分矩阵从首个节点组装。速度相关的 Legendre 模数可能超过名义 ~Nxi~。模式索引、矩阵组装和分布函数导出要覆盖实际保留的所有阶数。
- 当网格包含零速率点时，低阶与高阶列的边界条件不同。非线性雅可比中须累加两个相邻 Legendre 模的贡献，且不能把缺失的模作为已有数据使用。
- 面内电势进入碰撞算符后，保持 Krook 阻尼和偏转频率的导数一致。伴随灵敏度依据原算符的漂移方向选择差分模板，并对几何因子和磁面平均值应用链式法则。
- 计算右端导数时，删除设置角向下标之前的无效取值。电场导数不依赖傅里叶模数，应使用已初始化的编号。双极约束下，电流斜率为零或非有限时拒绝计算未定义的灵敏度。

## tests 验证范围
检查分为正常求解、受控错误与数值分辨率三类。前两类用于定位程序缺陷，最后一类用于判断当前网格是否满足目标量的误差要求。具体输入与数据见 [W7-X 算例](case)。

### 求解器与接口测试

[W7-X 数据表](case#results)列出常规求根、端点命中与固定电场复算结果。另保留单进程与多进程、直接法、坐标切换、禁用监视器、最后一次试算和长输入的对照。验证脚本还要求 KSP 失败、缺少输入组、非法求根选项、预算不足和非有限剖面等情况明确报错，并检查文件中没有成功标记。

### 本次回归结果

|检查对象|结果|判断依据|
|上游算例|选取的 23 个算例全部通过|含七个简化 W7-X 算例，沿用算例自带的参考值与容差。|
|双极电场与文件接口|20 组有效计算完成，7 组预设错误均被拒绝|核对电流、通量、坐标变换和失败时的文件标记。|
|输运矩阵第二列|三个温度下的输出均与独立求解一致|对照粒子通量、能量通量与平行流。|
|温度弛豫源|两个物种能量矩与独立公式之比均在 0.9999996 至 1.0000001 之间|分别取 5、8 和 12 个速率节点。|
|并行一致性|常规求根与单进程结果的最大相对差小于 4.5 × 10⁻¹²|比较 2 和 4 个 MPI 进程得到的电场及通量。|

各项结果只涉及表中的配置。电流达标后，仍须在同一支根上做[逐级加密试验](case#results)。

### 固定网格上的离散算符检查

<p><a href="SFINCS-lyh/fortran/version3/tests_lyh/matrix_audit.sh">矩阵复核脚本</a>包含迎风差分、DKES 轨道、零速率节点、面内电势和碰撞五类试验。复现下表时，两版均选用固定截断，运行脚本时设置 <code>LEGENDRE_OPTION=0</code>。</p>

用单进程合成几何算例检查离散公式，角网格为 7 × 7，~Nx=6~、~Nxi=8~、~NL=4~、~Nxi_for_x_option=0~。将解析构造的矩阵作用与对相同离散方程做中心差分的结果比较，扰动步长为 $2\times10^{-5}$。相对误差以参考向量的无穷范数归一化。零速率点的列另按解析模板直接核对。

|检测量|原版相对误差|维护版相对误差|
|零速率处 0 阶至 2 阶耦合列|1.00|1.32 × 10⁻¹⁶|
|迎风离散对径向电势梯度的导数|1.013|1.40 × 10⁻⁹|
|对旋转变换的导数|0.0523|5.28 × 10⁻¹⁰|
|残差对面内电势的导数|1.156|6.28 × 10⁻¹¹|
|含面内电势的碰撞项及 Krook 阻尼时的残差导数|1.130|6.14 × 10⁻¹¹|

速率相关截断的另一项检查中，~Nxi_for_x_option=3~，输入 ~Nxi=8~，实际最多保留 11 个模。维护版的导出映射覆盖所有保留模。这组检查针对矩阵实现，不能代替输运量的加密收敛检验。

### 复核伴随和程序分支

<ul><li><a href="SFINCS-lyh/fortran/version3/tests_lyh/rhs/matrix_audit.sh">右端导数测试</a>核对动理学驱动随电场和几何的变化。</li><li><a href="SFINCS-lyh/fortran/version3/tests_lyh/adjoint/matrix_audit.sh">伴随并行测试</a>核对各进程的内积和灵敏度，并检查零电流斜率的拒绝路径。</li><li><a href="SFINCS-lyh/fortran/version3/tests_lyh/extra.py">补充回归</a>覆盖指定物种的伴随输出、分布函数导出、非线性状态和三条求根路径。</li><li><a href="SFINCS-lyh/fortran/version3/tests_lyh/regress.py">原有算例复核</a>同时检查进程返回状态、HDF5 关键物理量与算例原有的数值断言。</li></ul>

单个 W7-X 磁面不足以检验任意多杂质、强剖面梯度、自洽面内电势、全部伴随参数或全部机器环境。变更物理模型后需要独立对照。
""")

chapter("case","W7-X 双极电场",
    "同一张 W7-X 磁面上，改变电场搜索上限可以检验求根器最终保存的分布函数和通量来自哪一次试算。两组计算使用相同平衡、物种、梯度和网格。",
    r"""
## setup 磁面与物种
输入平衡为 VMEC 的 ~wout_w7x.nc~。取 ~geometryScheme=5~、~VMECRadialOption=0~，在 $\rho=0.31111111$ 处插值，对应 $s\approx0.09679012$。位置和梯度都用坐标 3，初猜电场为零。

|局部输入|氢离子|电子|
|电荷数|1|−1|
|归一化质量|1|0.000544617021|
|密度，单位 $10^{20}\,\mathrm{m}^{-3}$|0.33814815|0.33814815|
|温度，单位 keV|0.96049383|4.59125133|
|归一化密度对 $\rho$ 的导数|−0.07617098|−0.07617098|
|归一化温度对 $\rho$ 的导数|−0.25417141|−12.23224757|

- **物理模型。** 完整线性化碰撞算符，~magneticDriftScheme=1~，保留电场引起的速率与俯仰角项，关闭面内电势。
- **归一化。** 参考磁场 1 T、长度 1 m、质量为质子质量、温度 1 keV、电势 1 kV，~nu_n=0.00833~。输出 ~Er~ 数值对应 kV/m。
- **测试网格。** ~Ntheta=7~、~Nzeta=11~、~Nxi=8~、~Nx=2~，线性容差 $10^{-4}$。使用低成本网格以便复现错误分支。

## endpoint 端点与初猜
普通求根使用 $[-20,20]$ kV/m 的起始区间。端点试验保留下限，将上限改成 2.108662105502023 kV/m。两次均采用 Brent 算法，电流绝对容差为 $10^{-12}$，最多试算 32 次。

- **为什么改上限。** 这个端点已满足电流容差。如果求根器随后还计算了零电场初猜，直接写出最近一次的解就会留下错误通量。
- **如何核对。** 从返回文件中的两项粒子通量重建 $J_\rho=\hat\Gamma_i-\hat\Gamma_e$，并在相同电场下独立复算两种粒子的能量通量。

## data 数据与复现
|试验|输入和复核文件|目的|
|双极电场|<a href="data/ordinary1.in">常规求根</a> · <a href="data/swap1.in">端点命中</a>|固定物种、网格和磁面，改变搜索上限。|
|坐标转换|<a href="data/r1.in">固定场 ρ</a> · <a href="data/s1.in">固定场 s</a> · <a href="data/ambis1.in">双极求根 s</a>|切换位置及梯度坐标，同时换算剖面导数和电势梯度。|
|求解器|<a href="data/direct1.in">直接求解</a> · <a href="data/kspcheck1.in">迭代求解</a>|比较线性求解路径，另可用 ~-ksp_max_it 1~ 触发迭代失败。|
|验证|<a href="data/verify.py">核对脚本</a> · <a href="data/results.csv">实测数据</a>|复核求根、电场和通量。|

<p>平衡取自 <a href="https://yihui-l.github.io/T3D-websites/W7X-ReLU-lyh/data/wout_w7x.nc">T3D 的 W7-X 测试数据</a>。也可下载<a href="https://raw.githubusercontent.com/Yihui-L/T3D-websites/bf2fdd2f91ec5590638e30d0368b472fe8c94a87/Source-Code/T3D-lyh/tests/data/wout_w7x.nc">固定版本的 wout_w7x.nc</a>。请核对文件的 SHA-256 值。</p>

~3ff3765e5b2d49d3b48785ee917b91ba6834b6cac28c84aa93eb11c7c9c02154~

+ 为每个输入和程序版本分别创建空目录，将该组输入命名为 ~input.namelist~，在同一目录放入 ~wout_w7x.nc~。
+ 按 [IPO 运行步骤](io#process)执行，保留线性求解日志。比较输出中的 ~Er~、~dPhiHatdrN~、粒子与能量通量。
+ 逐级增加角向、速率和俯仰角分辨率时，重新扫描并追踪同一支根。加密后该试验的固定上端点通常不再是根，应按新网格重新设计端点测试。

### 批量复现

将全部七份输入和 ~verify.py~ 放入同一目录。准备已编译的维护版、可启动四个进程的 MPI 环境，以及带 NumPy 和 h5py 的 Python。以下命令假定当前目录下已有该平衡文件，~sfincs~ 指向维护版。结果目录 ~results~ 必须尚未创建。

>>>
python3 verify.py "$(command -v sfincs)" wout_w7x.nc results

脚本针对有效计算检查磁面、电势梯度、通量分量与电流，对受控失败检查非零返回码和完成标记。~results.csv~ 仅列出成功生成数值诊断的运行。检查全部通过时，脚本最后打印 ~Verification passed~。

! 该例检验输出状态的一致性。网格改变会改变电流曲线及求出的电场，表中结果只适用于相应的测试设置。
""")

title,intro,content=pages["case"]
before,after=content.split('<section class="topic" id="data">',1)
pages["case"]=title,intro,before+comparison(table,section)+'<section class="topic" id="data">'+after

add("search","站内搜索","按空格分隔多个关键词，查找方程、运行步骤、参数、诊断量、修订或算例。",
    '''<form class="toolbar" id="doc-search" role="search"><label for="doc-query">关键词</label><input type="search" id="doc-query" name="q" placeholder="例如 双极、Nxi、heatFlux"></form>
<p id="doc-search-status" role="status" aria-live="polite"></p><ul class="search-items" id="doc-search-items"></ul>
<noscript><p>使用搜索需要启用 JavaScript。也可通过左侧目录逐项阅读。</p></noscript>''')
write_pages()

