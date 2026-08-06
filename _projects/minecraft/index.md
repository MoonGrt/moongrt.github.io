---
title: Minecraft
category: fpga
order: 13
summary_en: "A voxel-rendering study comparing dedicated FPGA ray traversal with software running on a custom RISC-V system."
summary_zh: "对比专用 FPGA 射线遍历与自研 RISC-V 系统软件渲染的体素图形项目。"
purpose_en: "Study the performance and architectural trade-offs between hardware acceleration and processor-based rendering."
purpose_zh: "研究硬件加速与处理器软件渲染之间的性能和体系结构权衡。"
focus_en: "A Verilog Ray-DDA rendering path and a software rendering path on a custom RISC-V platform."
focus_zh: "包含 Verilog Ray-DDA 硬件渲染路径，以及运行在自研 RISC-V 平台上的软件渲染路径。"
evidence_en: "The project reports measured demonstrations for both approaches; platform details and benchmark conditions are retained in the source README."
evidence_zh: "项目记录了两种方案的实测演示；平台细节与基准条件保留在源 README 中。"
context_en: "Minecraft uses the same voxel scene to compare two fundamentally different execution models: a deeply pipelined hardware renderer and a software renderer on a custom RISC-V SoC. Keeping the visual problem common makes the architectural cost of flexibility versus dedicated throughput easier to observe."
context_zh: "Minecraft 使用同一体素场景比较两种本质不同的执行模型：深流水硬件渲染器，以及运行于自研 RISC-V SoC 的软件渲染器。统一视觉问题后，可以更直观地观察灵活性与专用吞吐之间的架构代价。"
highlights_en:
  - "The hardware path implements Ray DDA traversal as a pipelined Verilog rendering engine."
  - "The software path runs a voxel renderer on the custom RISC-V processor and its graphics-oriented SoC environment."
  - "Shared scene data and frame outputs allow the two approaches to be compared on equivalent rendering work."
  - "Display, terminal, and virtual-board integrations make both computation and final visual behavior observable."
highlights_zh:
  - "硬件路径将 Ray DDA 遍历实现为流水线 Verilog 渲染引擎。"
  - "软件路径在自研 RISC-V 处理器及其图形 SoC 环境上运行体素渲染器。"
  - "共享场景数据和帧输出使两种方案能够在等价渲染任务上比较。"
  - "显示、终端和虚拟开发板集成让计算过程与最终视觉行为都可观察。"
repository_en: "The project documentation separates frame-generation stages, hardware rendering, software execution, and board demonstrations. Start with the paired result images, then trace the hardware pipeline and software loop back to their shared voxel representation and display path."
repository_zh: "项目文档分别记录帧生成阶段、硬件渲染、软件执行与开发板演示。建议先比较两张结果图，再从硬件流水线和软件循环回溯到共享体素表示与显示通路。"
technologies: [Verilog, FPGA, RISC-V, Ray DDA, Graphics]
github: https://github.com/MoonGrt/Minecraft
permalink: /projects/minecraft/
gallery:
  - file: hardware-render.jpg
    source: https://github.com/MoonGrt/Minecraft/blob/master/Document/Frame_render-Hardware.jpg
    alt_en: Minecraft FPGA hardware rendering result
    alt_zh: Minecraft FPGA 硬件渲染结果
    caption_en: "Rendered frame produced by the pipelined Verilog hardware path."
    caption_zh: "由流水线 Verilog 硬件渲染路径生成的画面。"
  - file: software-render.jpg
    source: https://github.com/MoonGrt/Minecraft/blob/master/Document/Frame_render2.jpg
    alt_en: Minecraft software rendering result
    alt_zh: Minecraft 软件渲染结果
    caption_en: "Reference frame from the software renderer running on the custom RISC-V system."
    caption_zh: "运行于自研 RISC-V 系统的软件渲染参考画面。"
---
