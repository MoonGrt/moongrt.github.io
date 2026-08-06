---
title: Riscv-SoC
category: fpga
featured: true
order: 6
summary_en: "A customizable RISC-V FPGA SoC with scalable peripherals and an end-to-end video-processing acceleration path."
summary_zh: "具备可扩展外设和端到端视频处理加速链路的可定制 RISC-V FPGA SoC。"
purpose_en: "Provide a complete edge-intelligence platform that joins processor, memory movement, custom acceleration, video I/O, firmware, and user-facing tools."
purpose_zh: "构建连接处理器、数据搬运、自定义加速、视频 I/O、固件和用户工具的完整边缘智能平台。"
focus_en: "The system combines configurable peripherals, convolution and video acceleration, GPIO-based I/O configuration, a Qt IDE, and RT-Thread, FreeRTOS, and bare-metal software support."
focus_zh: "系统结合可配置外设、卷积与视频加速、基于 GPIO 的 I/O 配置、Qt IDE，以及 RT-Thread、FreeRTOS 和裸机软件支持。"
evidence_en: "The Smart Vision Core implementation received the National First Prize in the 2024 National Undergraduate Embedded Chip and System Design Competition."
evidence_zh: "Smart Vision Core 实现获得 2024 年全国大学生嵌入式芯片与系统设计竞赛全国一等奖。"
context_en: "Riscv-SoC was built as a configurable application platform rather than a fixed teaching core. It connects a RISC-V processor, selectable peripherals, memory, video processing, development tooling, and board deployment into one system that can be adapted to different experiments."
context_zh: "Riscv-SoC 的目标是可配置应用平台，而不是固定的教学处理器。它把 RISC-V 处理器、可选外设、存储、视频处理、开发工具和开发板部署连接成一个可适配不同实验的完整系统。"
highlights_en:
  - "A configurable processor and bus subsystem forms the base for memory-mapped peripheral composition."
  - "UART, SPI, I²C, timers, GPIO, and other standard blocks can be selected around the application configuration."
  - "The video path combines camera acquisition, frame/data processing, memory movement, and display-oriented output."
  - "Hardware generation, FPGA project material, and the companion software repository connect configuration to usable applications."
highlights_zh:
  - "可配置处理器与总线子系统构成存储映射外设组合的基础。"
  - "UART、SPI、I²C、定时器、GPIO 等标准模块可围绕应用配置进行选择。"
  - "视频通路组合摄像头采集、帧/数据处理、存储搬运与面向显示的输出。"
  - "硬件生成、FPGA 工程材料与配套软件仓库共同把配置连接到可运行应用。"
repository_en: "The architecture report and block diagrams provide the system-level entry point. Hardware source and generated RTL expose the processor/peripheral composition, while demonstration and IDE material show how the configured SoC is built and used. Consult target-specific reports for timing and resource figures."
repository_zh: "架构报告与框图适合作为系统级入口。硬件源码和生成 RTL 展示处理器/外设组合，演示与 IDE 材料说明配置后的 SoC 如何构建和使用。时序与资源数据应以具体目标报告为准。"
technologies: [RISC-V, Verilog, FPGA, RT-Thread, FreeRTOS, Qt, Video]
github: https://github.com/MoonGrt/Riscv-SoC
permalink: /projects/riscv-soc/
gallery:
  - file: soc-block-diagram.jpg
    source: https://github.com/MoonGrt/Riscv-SoC/blob/master/Document/images/report/block_diagram.jpg
    alt_en: Riscv-SoC system block diagram
    alt_zh: Riscv-SoC 系统框图
    caption_en: "Top-level SoC structure spanning processor, memory, peripherals, and video processing."
    caption_zh: "覆盖处理器、存储、外设与视频处理的 SoC 顶层结构。"
  - file: overall-rtl.jpg
    source: https://github.com/MoonGrt/Riscv-SoC/blob/master/Document/images/report/overall_RTL.jpg
    alt_en: Riscv-SoC synthesized RTL overview
    alt_zh: Riscv-SoC 综合 RTL 总览
    caption_en: "Overall RTL view of the generated hardware system."
    caption_zh: "生成后硬件系统的整体 RTL 视图。"
---
