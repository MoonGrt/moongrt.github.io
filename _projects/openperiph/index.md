---
title: OpenPeriph
category: architecture
featured: true
order: 5
summary_en: "Reusable STM32-style peripherals and graphics modules for open RISC-V SoCs."
summary_zh: "面向开放 RISC-V SoC 的 STM32 风格可复用外设与图形模块。"
purpose_en: "Reduce the software and integration cost of custom SoCs through familiar register organization, reusable peripherals, and firmware compatibility."
purpose_zh: "通过熟悉的寄存器组织、可复用外设与固件兼容性，降低自研 SoC 的软件和集成成本。"
focus_en: "GPIO, timers, UART, graphics modules, and APB/AHB/AXI interfaces are developed across Verilog, Chisel, and SpinalHDL with a minimal RISC-V SoC integration example."
focus_zh: "GPIO、定时器、UART、图形模块和 APB/AHB/AXI 接口采用 Verilog、Chisel 与 SpinalHDL 开发，并提供最小 RISC-V SoC 集成示例。"
evidence_en: "The integration path exercises STM32-compatible register and firmware reuse. Build reproducibility relies on a pinned compatible VexRiscv revision."
evidence_zh: "集成路径验证 STM32 兼容寄存器与固件复用；构建可复现性依赖固定的兼容 VexRiscv 版本。"
context_en: "Peripheral reuse is difficult when each SoC project rewrites registers, bus adapters, drivers, and demonstrations around a single HDL. OpenPeriph collects those layers in one workspace so the same peripheral intent can be explored across RTL languages, bus standards, FPGA projects, and embedded software."
context_zh: "如果每个 SoC 都围绕单一 HDL 重写寄存器、总线适配、驱动和演示程序，外设很难真正复用。OpenPeriph 将这些层次集中到一个工作区，使同一外设意图能够跨 RTL 语言、总线标准、FPGA 工程与嵌入式软件探索。"
highlights_en:
  - "The IP catalog covers STM32-style peripherals such as GPIO, timers, and UART alongside reusable graphics-related modules."
  - "APB, AHB, and AXI-facing integration keeps peripheral logic separable from a specific SoC interconnect."
  - "Verilog, Chisel, and SpinalHDL trees support parallel implementation and language-comparison work."
  - "Board projects and bare-metal/RTOS software connect register-level hardware to observable application behavior."
highlights_zh:
  - "IP 目录覆盖 GPIO、定时器、UART 等 STM32 风格外设，并包含可复用图形相关模块。"
  - "面向 APB、AHB 和 AXI 的集成将外设逻辑与特定 SoC 互连解耦。"
  - "Verilog、Chisel 与 SpinalHDL 目录支持并行实现和语言对比。"
  - "开发板工程以及裸机/RTOS 软件将寄存器级硬件连接到可观察的应用行为。"
repository_en: "Use the RTL backend directories to study implementation choices, the project directory for board integrations, and the software directory for BSPs and demonstrations. Because module maturity varies, review the relevant source, testbench, and board target together before reuse."
repository_zh: "可通过各 RTL 后端目录研究实现方式，通过 project 目录查看开发板集成，通过 software 目录查看 BSP 与演示。由于模块成熟度不同，复用前应同时检查对应源码、Testbench 和目标开发板工程。"
technologies: [Verilog, Chisel, SpinalHDL, APB, AHB, AXI, RISC-V]
github: https://github.com/MoonGrt/OpenPeriph
permalink: /projects/openperiph/
gallery:
  - file: structure.svg
    source: https://github.com/MoonGrt/OpenPeriph/tree/master
    alt_en: OpenPeriph project structure
    alt_zh: OpenPeriph 项目结构
    caption_en: "Repository structure reconstructed from RTL backends, board projects, and embedded software."
    caption_zh: "根据 RTL 后端、开发板工程与嵌入式软件整理的仓库结构。"
---
