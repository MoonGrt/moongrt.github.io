---
title: FPGA
category: architecture
order: 11
summary_en: "A reusable collection of FPGA building blocks spanning basic logic, interfaces, and image processing."
summary_zh: "覆盖基础逻辑、通信接口与图像处理的可复用 FPGA 模块集合。"
purpose_en: "Accumulate practical RTL components that can shorten prototyping and teaching workflows."
purpose_zh: "沉淀实用 RTL 组件，缩短原型开发与教学实验流程。"
focus_en: "Foundational modules, image-processing blocks, and common communication-interface implementations."
focus_zh: "重点涵盖基础模块、图像处理单元与常用通信接口实现。"
evidence_en: "Individual modules have different targets and maturity; their source directories remain the authoritative usage reference."
evidence_zh: "各模块的目标平台与成熟度不同，具体使用方式以对应源码目录为准。"
context_en: "This repository acts as a practical RTL notebook: small modules developed for individual FPGA tasks are grouped by function so they can be reviewed, tested, and reused without importing an entire application project."
context_zh: "该仓库相当于实用 RTL 笔记库：为不同 FPGA 任务开发的小型模块按功能分组，便于独立审查、测试和复用，而不必引入完整应用工程。"
highlights_en:
  - "Basic modules cover algorithms, memories, device drivers, and common digital building blocks."
  - "Communication-interface groups include UART, SPI, I²C, CAN, GPIO, and JTAG-oriented material."
  - "Image-processing groups span color conversion, filtering, edge detection, dithering, binarization, text display, and scaling."
  - "English and Chinese module documentation provides entry points into the larger functional groups."
highlights_zh:
  - "基础模块覆盖算法、存储、器件驱动与常用数字逻辑单元。"
  - "通信接口分组包含 UART、SPI、I²C、CAN、GPIO 与 JTAG 相关内容。"
  - "图像处理分组涵盖颜色转换、滤波、边缘检测、抖动、二值化、字符显示与缩放。"
  - "中英文模块文档为各主要功能分组提供入口。"
repository_en: "Navigate by functional directory rather than expecting one top-level build. Each module may have different assumptions about timing, image format, interface signaling, or target device, so reuse should start from its local README, source, and test material."
repository_zh: "该仓库应按功能目录浏览，而不是期待统一顶层构建。不同模块可能具有不同的时序、图像格式、接口信号或目标器件假设，复用时应从各自 README、源码与测试材料开始。"
technologies: [Verilog, FPGA, Image Processing, Interfaces]
github: https://github.com/MoonGrt/FPGA
permalink: /projects/fpga/
gallery:
  - file: structure.svg
    source: https://github.com/MoonGrt/FPGA/tree/master
    alt_en: FPGA module library structure
    alt_zh: FPGA 模块库结构
    caption_en: "Repository structure reconstructed from the basic, interface, and image-processing module groups."
    caption_zh: "根据基础模块、通信接口和图像处理模块分组整理的仓库结构。"
---
