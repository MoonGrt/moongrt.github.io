---
title: OpenFPGA
category: fpga
featured: true
order: 3
summary_en: "A configurable soft-FPGA platform, in-repository CAD flow, runtime bitstream, and visual board simulator."
summary_zh: "集可配置软 FPGA、仓库内 CAD 流程、运行时比特流与可视化板级模拟器于一体的平台。"
purpose_en: "Make soft-FPGA architecture and the path from user RTL to an executable fabric configuration inspectable and reproducible."
purpose_zh: "使软 FPGA 架构以及从用户 RTL 到可执行 fabric 配置的全过程可检查、可复现。"
focus_en: "Verilog, Chisel, SpinalHDL, and C fabric models share a stable ABI; Yosys produces LUT4/DFF netlists followed by deterministic placement and Lee/BFS routing."
focus_zh: "Verilog、Chisel、SpinalHDL 与 C fabric 模型共享稳定 ABI；Yosys 生成 LUT4/DFF 网表，随后执行确定性布局与 Lee/BFS 布线。"
evidence_en: "Versioned bitstreams include geometry, length, and CRC checks, while virtual-board workloads preserve netlist, placement, routing, and configuration artifacts. Vendor physical-FPGA programming is outside the current scope."
evidence_zh: "版本化比特流包含几何、长度与 CRC 校验；虚拟开发板负载保留网表、布局、路由与配置产物。当前范围不包含厂商物理 FPGA 编程。"
context_en: "OpenFPGA approaches reconfigurable computing from the fabric side: user RTL must be compiled into a configuration that a synthesizable soft fabric can load and execute. The project therefore spans architecture, bitstream definition, implementation tooling, and an observable board-level environment."
context_zh: "OpenFPGA 从可编程逻辑阵列本身出发研究可重构计算：用户 RTL 需要被编译为可综合软逻辑阵列能够加载并执行的配置。因此项目同时覆盖架构、比特流定义、实现工具和可观察的板级环境。"
highlights_en:
  - "A parameterized soft fabric combines configurable logic, routing, and I/O resources behind a runtime configuration interface."
  - "The user-design flow uses Yosys-oriented compilation to translate supported RTL into the fabric bitstream representation."
  - "Platform configuration and user-fabric configuration remain separate artifacts so board setup is not confused with application logic."
  - "A visual-board path exposes switches, buttons, LEDs, and VGA-oriented behavior for simulation-driven demonstrations."
highlights_zh:
  - "参数化软逻辑阵列通过运行时配置接口组合可配置逻辑、布线与 I/O 资源。"
  - "用户设计流程采用面向 Yosys 的编译，将支持的 RTL 转换为阵列比特流表示。"
  - "平台配置与用户逻辑配置保持为独立产物，避免把开发板初始化与应用逻辑混为一体。"
  - "可视化开发板路径暴露开关、按键、LED 与 VGA 行为，用于仿真驱动的演示。"
repository_en: "Begin with the soft-fabric architecture and bitstream format, then inspect one backend implementation and the user-RTL compilation scripts. Board and simulator material demonstrates how a compiled design is loaded and observed; physical-device programming remains a separate verification step."
repository_zh: "建议先阅读软逻辑阵列架构和比特流格式，再查看任一后端实现及用户 RTL 编译脚本。开发板与模拟器内容展示编译后设计如何加载和观察；实体器件下载仍属于独立验证步骤。"
technologies: [Verilog, Chisel, SpinalHDL, Yosys, Verilator, C]
github: https://github.com/MoonGrt/OpenFPGA
permalink: /projects/openfpga/
gallery:
  - file: soft-fpga-architecture.svg
    source: https://github.com/MoonGrt/OpenFPGA/blob/main/docs/images/soft-fpga-architecture.svg
    alt_en: OpenFPGA soft-fabric architecture
    alt_zh: OpenFPGA 软逻辑阵列架构
    caption_en: "Configuration flow and programmable-fabric organization of the soft FPGA."
    caption_zh: "软 FPGA 的配置流程与可编程逻辑阵列组织。"
  - file: visual-board.png
    source: https://github.com/MoonGrt/OpenFPGA/blob/main/docs/images/vb-vga.png
    alt_en: OpenFPGA visual board output
    alt_zh: OpenFPGA 可视化开发板输出
    caption_en: "Integrated visual-board demonstration with VGA-oriented output."
    caption_zh: "集成可视化开发板中的 VGA 输出演示。"
---
