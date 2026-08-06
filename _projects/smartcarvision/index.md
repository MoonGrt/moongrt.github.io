---
title: SmartCarVision
category: fpga
order: 15
summary_en: "An FPGA vision and control project for digit recognition, target following, and wireless operation."
summary_zh: "面向数字识别、目标跟随与无线控制的 FPGA 视觉项目。"
purpose_en: "Combine lightweight visual recognition with real-time mobile-platform control on reconfigurable hardware."
purpose_zh: "在可重构硬件上结合轻量视觉识别与移动平台实时控制。"
focus_en: "Feature-matching digit recognition, tracking behavior, and Bluetooth-based control integration."
focus_zh: "重点包括基于特征匹配的数字识别、跟随行为与蓝牙控制集成。"
evidence_en: "The repository documents the competition prototype and implementation; recognition scope is limited to its demonstrated scenarios."
evidence_zh: "仓库记录了竞赛原型与实现；识别能力仅按已演示场景描述。"
context_en: "SmartCarVision combines a constrained recognition task with immediate vehicle behavior. Instead of using a large software vision stack, the project targets a lightweight feature-matching pipeline that can operate alongside control logic on FPGA-oriented hardware."
context_zh: "SmartCarVision 将受限识别任务与车辆即时行为结合。项目没有依赖大型软件视觉栈，而是面向 FPGA 硬件构建轻量特征匹配流水线，并与控制逻辑协同运行。"
highlights_en:
  - "Digit templates and extracted visual features provide a compact representation for recognition."
  - "FPGA-oriented comparison logic maps recognition results into target-following behavior."
  - "Bluetooth communication adds a manual command and debugging path around autonomous functions."
  - "The design is scoped to the competition environment and its controlled visual conditions."
highlights_zh:
  - "数字模板与提取后的视觉特征构成紧凑识别表示。"
  - "面向 FPGA 的比较逻辑将识别结果映射为目标跟随行为。"
  - "蓝牙通信为自主功能补充手动控制与调试通路。"
  - "设计范围限定于竞赛环境及其受控视觉条件。"
repository_en: "The repository is best read from the digit representation into the feature-matching RTL and then into vehicle-control integration. Treat the documented templates and test scenes as the supported recognition domain rather than assuming general-purpose classification."
repository_zh: "建议从数字表示开始，继续阅读特征匹配 RTL，最后查看车辆控制集成。应将文档中的模板与测试场景视为支持的识别范围，而不是推断为通用分类系统。"
technologies: [Verilog, FPGA, Computer Vision, Bluetooth]
github: https://github.com/MoonGrt/SmartCarVision
permalink: /projects/smartcarvision/
gallery:
  - file: digit-recognition.png
    source: https://github.com/MoonGrt/SmartCarVision/blob/master/doc/digit.png
    alt_en: SmartCarVision digit template
    alt_zh: SmartCarVision 数字识别模板
    caption_en: "Digit-pattern representation used by the FPGA feature-matching pipeline."
    caption_zh: "FPGA 特征匹配流水线使用的数字模式表示。"
---
