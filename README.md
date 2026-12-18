# SFINCS 新经典输运手册与算例

[进入 SFINCS 手册与算例](https://yihui-l.github.io/SFINCS-websites/)

| 栏目 | 内容 |
| --- | --- |
| [使用手册](https://yihui-l.github.io/SFINCS-websites/Source-Code/) | 从漂移动理学方程、磁场几何与剖面梯度出发，说明速度空间离散、MPI 并行求解和双极电场。 |
| [IPO](https://yihui-l.github.io/SFINCS-websites/Source-Code/io.html) | 按文件读写顺序查阅[输入参数](https://yihui-l.github.io/SFINCS-websites/Source-Code/parameters.html)、[HDF5 数据集](https://yihui-l.github.io/SFINCS-websites/Source-Code/outputs.html)和[通量单位换算](https://yihui-l.github.io/SFINCS-websites/Source-Code/units.html)。 |
| [SFINCS-lyh 改动记录](https://yihui-l.github.io/SFINCS-websites/Source-Code/changes.html) | 核对 VMEC 度规、Boozer 导数、电漂移动量通量、速度离散、线性残差与诊断标志。 |
| [W7-X 双极电场](https://yihui-l.github.io/SFINCS-websites/Ambipolar/) | 在相同磁面上比较常规求根与端点试验，复核电场与粒子、能量通量是否来自同一状态。 |

算例提供输入文件、平衡下载地址、验证脚本与结果表。算例采用小规模测试网格。定量预测需要在同一根支上[逐级增加角度与速度空间分辨率](https://yihui-l.github.io/SFINCS-websites/Source-Code/ambipolar.html#convergence)，同时检查各目标物理量的变化。

[Source-Code/](Source-Code/) 保存手册、共享资源、[SFINCS-lyh 源码副本](Source-Code/SFINCS-lyh/)与[版本说明](Source-Code/SOURCE_VERSION.md)。算例输入和验证数据位于 [Ambipolar/](Ambipolar/)。

GitHub Pages 从 `main` 分支根目录发布。完整检出本仓库后，在根目录运行 `python3 -m http.server 8765 --bind 127.0.0.1`，打开[本机首页](http://127.0.0.1:8765/)。
