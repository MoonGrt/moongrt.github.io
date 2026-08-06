---
title: Electric VLSI Pro
category: architecture
order: 10
summary_en: "A collection of custom digital-design work built with the Electric VLSI design system."
summary_zh: "基于 Electric VLSI 设计系统构建的定制数字电路项目集合。"
purpose_en: "Explore schematic, layout, and reusable-cell workflows through processor and application-oriented circuit designs."
purpose_zh: "通过处理器和应用型电路探索原理图、版图与可复用单元设计流程。"
focus_en: "A custom component library alongside CPU and digital blood-oxygen circuit projects."
focus_zh: "内容包括自定义元件库、CPU 设计与数字血氧相关电路项目。"
evidence_en: "The repository serves as design-source documentation; fabrication or silicon-validation results are not claimed."
evidence_zh: "该仓库主要记录设计源文件，不宣称已完成流片或硅后验证。"
context_en: "Electric VLSI Pro records the progression from reusable transistor- and gate-level cells to composed datapaths and application circuits. It emphasizes the connection between schematic intent, physical layout, and simulation rather than presenting logic only at the HDL level."
context_zh: "Electric VLSI Pro 记录从可复用晶体管/门级单元到组合数据通路和应用电路的演进过程。项目强调原理图意图、物理版图与仿真之间的联系，而不是只在 HDL 层描述逻辑。"
highlights_en:
  - "The basic-cell library includes arithmetic, comparison, storage, and logic elements with schematic and layout views."
  - "Larger register and datapath modules demonstrate hierarchical composition from the custom library."
  - "Simulation artifacts accompany representative cells to compare expected logical behavior with the constructed circuit."
  - "CPU and digital blood-oxygen subprojects apply the library to system- and application-level designs."
highlights_zh:
  - "基础单元库包含算术、比较、存储和逻辑元件，并提供原理图与版图视图。"
  - "寄存器和数据通路等较大模块展示如何从自定义单元库进行层次化组合。"
  - "代表性单元配套仿真结果，用于比较预期逻辑行为与构建后的电路。"
  - "CPU 与数字血氧子项目将单元库用于系统级和应用级设计。"
repository_en: "The overview connects the library hierarchy. Basic-cell directories are best read as schematic-layout-simulation triplets, while module and subproject directories demonstrate reuse at increasing scale. The repository documents design artifacts, not fabricated-silicon results."
repository_zh: "总览图连接整个库层次。基础单元目录适合按“原理图—版图—仿真”组合阅读，模块与子项目目录则展示更大规模的复用。仓库记录的是设计产物，而非流片结果。"
technologies: [Electric VLSI, Digital Design, Layout]
github: https://github.com/MoonGrt/Electric_VLSI_Pro
permalink: /projects/electric-vlsi-pro/
gallery:
  - file: overview.png
    source: https://github.com/MoonGrt/Electric_VLSI_Pro/blob/master/Document/images/overview.png
    alt_en: Electric VLSI project overview
    alt_zh: Electric VLSI 项目总览
    caption_en: "Overview of the reusable cells, modules, and application-level circuit projects."
    caption_zh: "可复用单元、功能模块与应用级电路项目的整体结构。"
---
