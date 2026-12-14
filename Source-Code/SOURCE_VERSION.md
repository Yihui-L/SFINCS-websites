# SFINCS-lyh 源码与手册

公开的 [SFINCS-lyh/](SFINCS-lyh/) 是 `Yihui-L/SFINCS-docs` 中维护版目录的源码副本。其上游基线为 [landreman/sfincs 8df5453472e982df0f6ae005243ce38d57a83711](https://github.com/landreman/sfincs/tree/8df5453472e982df0f6ae005243ce38d57a83711)。副本保留本次使用的 Fortran v3 程序、手册源文件、算例、平衡和[许可声明](SFINCS-lyh/LICENSE)。本地构建配置位于 [makefile.lyh_art](SFINCS-lyh/fortran/version3/makefiles/makefile.lyh_art)。程序修订见[改动记录](changes.html)。

## 核对两个仓库的版本

- 对应的源码仓库提交为 `086683f08e476f70b32a500bef3430f87a91bc0c`。
- 两个仓库中的维护版共用 Git 树 `afe167e1d166fc52950e07d8457fdb692ea06547`，共 396 个文件。
- 测试脚本和用法见[验证说明](SFINCS-lyh/fortran/version3/tests_lyh/README.md)。

具备私有仓库读取权限时，在并列的两份检出目录上比较以下命令返回的 Git 树标识。相同的标识表示两个目录跟踪的全部路径、内容与文件模式一致。每次更新应将整棵维护版源码树与对应的引用索引同步。

```sh
git -C SFINCS-docs rev-parse HEAD:SFINCS-lyh
git -C SFINCS-websites rev-parse HEAD:Source-Code/SFINCS-lyh
```

## 重建网站

在公开仓库根目录，用 Python 3.10 或更新版本运行以下命令。正常重建和阅读均不依赖私有仓库。已渲染的公式随 [math.json](data/math.json) 保存，只有新增或改写公式时才需安装 `latex2mathml==3.81.1`。

```sh
python3 Source-Code/tools/extract_reference.py
python3 Source-Code/tools/build_site.py
python3 Source-Code/tools/check_site.py
```

[参数索引](parameters.html)按 Fortran namelist 分组，初始值与字段说明由提取工具和源码共同维护。[输出索引](outputs.html)覆盖条件分支，实际数据集由输入和构建选项决定。数据表的出处链接为本地源码副本。样式与交互沿用 [T3D 手册](https://yihui-l.github.io/T3D-websites/) 的统一排版，字体随附[许可声明](fonts/LICENSES.txt)。
