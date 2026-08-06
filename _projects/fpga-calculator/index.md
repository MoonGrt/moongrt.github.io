---
title: FPGA Calculator
category: architecture
order: 12
summary_en: "A Verilog calculator that evaluates arithmetic expressions with parentheses."
summary_zh: "能够处理带括号算术表达式的 Verilog 计算器。"
purpose_en: "Demonstrate how parsing, operator precedence, and arithmetic execution can be mapped into an FPGA-oriented digital design."
purpose_zh: "演示如何将表达式解析、运算符优先级与算术执行映射为面向 FPGA 的数字设计。"
focus_en: "Expression input, bracket handling, arithmetic control, and synthesizable RTL organization."
focus_zh: "重点包括表达式输入、括号处理、算术控制与可综合 RTL 组织。"
evidence_en: "The repository provides the implementation and project documentation; supported syntax is defined by the source design."
evidence_zh: "仓库提供实现与项目文档；具体支持的表达式语法由源设计界定。"
context_en: "FPGA Calculator turns a familiar software problem—evaluating an arithmetic expression with parentheses—into a hardware control and datapath exercise. The project exposes the parsing and scheduling work that is normally hidden behind a programming-language runtime."
context_zh: "FPGA Calculator 将熟悉的软件问题——计算带括号的算术表达式——转换为硬件控制与数据通路设计。项目把通常隐藏在编程语言运行时背后的解析和调度过程显式化。"
highlights_en:
  - "Input handling converts keypad or expression symbols into tokens suitable for hardware processing."
  - "Control logic tracks parentheses and operator precedence before issuing arithmetic operations."
  - "The arithmetic datapath and intermediate storage cooperate to evaluate multi-step expressions."
  - "RTL and waveform views provide structural and temporal evidence for the implemented calculation flow."
highlights_zh:
  - "输入处理将矩阵键盘或表达式符号转换为适合硬件处理的 token。"
  - "控制逻辑跟踪括号和运算符优先级，再发起对应算术操作。"
  - "算术数据通路与中间存储协同完成多步骤表达式求值。"
  - "RTL 与波形视图分别提供结构和时序层面的实现证据。"
repository_en: "Use the RTL diagram to identify the parsing, control, storage, and arithmetic blocks, then compare their interaction with the simulation waveform. Board-input details define the supported expression syntax and should be checked before extending the calculator."
repository_zh: "建议先通过 RTL 图识别解析、控制、存储与算术模块，再结合仿真波形观察其交互。开发板输入部分定义了支持的表达式语法，扩展功能前应先检查这些约束。"
technologies: [Verilog, FPGA, Digital Design]
github: https://github.com/MoonGrt/FPGA-Calculator
permalink: /projects/fpga-calculator/
gallery:
  - file: rtl.png
    source: https://github.com/MoonGrt/FPGA-Calculator/blob/master/Document/images/RTL.png
    alt_en: FPGA Calculator RTL structure
    alt_zh: FPGA Calculator RTL 结构
    caption_en: "Synthesized RTL structure of the expression-processing calculator."
    caption_zh: "表达式计算器综合后的 RTL 结构。"
  - file: simulation.png
    source: https://github.com/MoonGrt/FPGA-Calculator/blob/master/Document/images/Simulation.png
    alt_en: FPGA Calculator simulation
    alt_zh: FPGA Calculator 仿真结果
    caption_en: "Simulation evidence for expression input and arithmetic execution."
    caption_zh: "表达式输入与算术执行的仿真结果。"
---
