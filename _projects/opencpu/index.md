---
title: OpenCPU
category: architecture
order: 8
summary_en: "A compact 16-bit single-cycle CPU designed for FPGA-based processor architecture experiments."
summary_zh: "用于 FPGA 处理器体系结构实验的紧凑型 16 位单周期 CPU。"
purpose_en: "Provide an understandable processor core for studying instruction execution, datapath organization, and hardware/software interaction."
purpose_zh: "提供易于理解的处理器内核，用于学习指令执行、数据通路组织与软硬件协同。"
focus_en: "Harvard-style instruction/data memories, a single-cycle datapath, custom instruction handling, and FPGA-oriented integration."
focus_zh: "重点包括哈佛式指令/数据存储、单周期数据通路、自定义指令处理与 FPGA 集成。"
evidence_en: "The repository documents the RTL architecture and supporting examples; performance claims are intentionally limited to what the source project demonstrates."
evidence_zh: "仓库记录了 RTL 架构与配套示例；此处不扩展源项目尚未验证的性能结论。"
context_en: "OpenCPU reduces processor design to a compact 16-bit, single-cycle system that can be traced from an instruction encoding through control and datapath activity to an FPGA-visible result. The intentionally small architecture makes internal behavior easier to inspect than in a deeply pipelined production core."
context_zh: "OpenCPU 将处理器设计收敛为紧凑的 16 位单周期系统，可以从指令编码一路跟踪控制与数据通路活动，直至 FPGA 上的可观察结果。相较深流水生产级内核，这种小型架构更便于检查内部行为。"
highlights_en:
  - "A Harvard organization separates instruction and data memories around the single-cycle datapath."
  - "Instruction decode, control, register access, arithmetic execution, memory access, and write-back remain visible as distinct logical blocks."
  - "Custom instruction formats and examples connect ISA definition to the corresponding RTL behavior."
  - "FPGA integration material exposes the processor through simple memory and board-level I/O demonstrations."
highlights_zh:
  - "哈佛结构围绕单周期数据通路分离指令存储与数据存储。"
  - "指令译码、控制、寄存器访问、算术执行、访存和写回保持为可辨识的逻辑模块。"
  - "自定义指令格式和示例将 ISA 定义连接到对应 RTL 行为。"
  - "FPGA 集成材料通过简单存储与板级 I/O 演示处理器运行。"
repository_en: "Start with the block diagram and ISA documents, then follow the IF, ID, EX, control, ROM, and RAM modules into the overall RTL view. Simulation material and FPGA project files provide separate views of functional behavior and board integration."
repository_zh: "建议从系统框图和 ISA 文档开始，再沿 IF、ID、EX、控制、ROM 和 RAM 模块阅读整体 RTL。仿真材料与 FPGA 工程分别展示功能行为和开发板集成。"
technologies: [Verilog, FPGA, CPU Architecture]
github: https://github.com/MoonGrt/OpenCPU
permalink: /projects/opencpu/
gallery:
  - file: block-diagram.png
    source: https://github.com/MoonGrt/OpenCPU/blob/master/Document/images/block_diagram.png
    alt_en: OpenCPU block diagram
    alt_zh: OpenCPU 系统框图
    caption_en: "Top-level organization of the 16-bit single-cycle processor system."
    caption_zh: "16 位单周期处理器系统的顶层组织结构。"
  - file: overall-rtl.png
    source: https://github.com/MoonGrt/OpenCPU/blob/master/Document/images/overall_rtl.png
    alt_en: OpenCPU synthesized RTL
    alt_zh: OpenCPU 综合 RTL
    caption_en: "Overall RTL view connecting the datapath, control, and memory interfaces."
    caption_zh: "连接数据通路、控制单元和存储接口的整体 RTL 视图。"
---
