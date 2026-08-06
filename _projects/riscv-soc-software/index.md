---
title: Riscv-SoC-Software
category: architecture
order: 9
summary_en: "The software, examples, and board-support companion to the Riscv-SoC hardware project."
summary_zh: "Riscv-SoC 硬件项目配套的软件、示例与板级支持仓库。"
purpose_en: "Make the SoC usable from application development through firmware deployment and hardware configuration."
purpose_zh: "打通从应用开发、固件部署到硬件配置的 SoC 使用流程。"
focus_en: "Development tooling, demonstration programs, board-support packages, and hardware-generation support for the associated RISC-V SoC."
focus_zh: "包含开发工具、示例程序、板级支持包，以及配套 RISC-V SoC 的硬件生成支持。"
evidence_en: "The repository complements rather than replaces the RTL project; supported flows and boards should be checked against its current README."
evidence_zh: "该仓库是 RTL 项目的软件补充而非替代；支持的流程与开发板以当前 README 为准。"
context_en: "A configurable SoC is only useful when its changing hardware description is reflected in development tools, BSP definitions, firmware examples, and deployment workflows. This companion repository captures that software-facing layer for Riscv-SoC."
context_zh: "可配置 SoC 只有在硬件变化能够同步反映到开发工具、BSP 定义、固件示例和部署流程时才真正可用。该配套仓库负责承载 Riscv-SoC 面向软件的一层。"
highlights_en:
  - "The IDE flow brings project creation, configuration, compilation, and serial interaction into one development environment."
  - "Board-support material describes memory maps, startup support, peripheral access, and target-specific configuration."
  - "Demonstration applications exercise GPIO and other SoC functions through reusable software examples."
  - "Hardware-generation support links selected SoC features to the software project that targets them."
highlights_zh:
  - "IDE 流程把工程创建、配置、编译和串口交互集中到一个开发环境。"
  - "板级支持材料描述内存映射、启动支持、外设访问与目标配置。"
  - "演示应用通过可复用软件示例调用 GPIO 等 SoC 功能。"
  - "硬件生成支持将选定的 SoC 功能连接到对应的软件工程。"
repository_en: "Use the IDE documentation for the end-to-end workflow, the BSP and SDK areas for target interfaces, and the demos for executable examples. The report material explains how software configuration corresponds to the companion hardware repository."
repository_zh: "可通过 IDE 文档了解端到端流程，通过 BSP 与 SDK 区域查看目标接口，通过 demos 获取可执行示例。报告材料说明软件配置如何对应配套硬件仓库。"
technologies: [RISC-V, Embedded C, BSP, SoC]
github: https://github.com/MoonGrt/Riscv-SoC-Software
permalink: /projects/riscv-soc-software/
gallery:
  - file: software-block-diagram.jpg
    source: https://github.com/MoonGrt/Riscv-SoC-Software/blob/master/Document/images/report/block_diagram_software_part.jpg
    alt_en: Riscv-SoC software architecture
    alt_zh: Riscv-SoC 软件架构
    caption_en: "Software-side organization connecting development tools, BSP components, and target applications."
    caption_zh: "连接开发工具、BSP 组件与目标应用的软件侧结构。"
  - file: ide-overview.png
    source: https://github.com/MoonGrt/Riscv-SoC-Software/blob/master/Document/images/IDE/overview.png
    alt_en: Riscv-SoC IDE overview
    alt_zh: Riscv-SoC IDE 总览
    caption_en: "The integrated development interface for configuring and building SoC software projects."
    caption_zh: "用于配置和构建 SoC 软件工程的集成开发界面。"
---
