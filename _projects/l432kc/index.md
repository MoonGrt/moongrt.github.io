---
title: L432KC
category: fpga
order: 16
summary_en: "A set of STM32L432KC embedded experiments covering games, sensors, audio, and interactive applications."
summary_zh: "围绕 STM32L432KC 开展的游戏、传感器、音频与交互应用实验集合。"
purpose_en: "Build practical embedded-system experience through small, testable peripheral and application projects."
purpose_zh: "通过小型、可测试的外设与应用项目积累嵌入式系统实践经验。"
focus_en: "Mbed OS application development, sensor integration, simple games, and music-oriented experiments."
focus_zh: "重点包括 Mbed OS 应用开发、传感器集成、小游戏与音乐相关实验。"
evidence_en: "This is an experiment collection rather than a single product; each subproject defines its own hardware requirements."
evidence_zh: "该仓库是实验集合而非单一产品，各子项目分别定义所需硬件。"
context_en: "L432KC collects small embedded applications around one low-power microcontroller platform. Each subproject focuses on a concrete interaction or peripheral behavior, making the repository useful as a record of board-level experimentation rather than one large firmware product."
context_zh: "L432KC 围绕同一低功耗微控制器平台收集多个小型嵌入式应用。各子项目聚焦具体交互或外设行为，因此该仓库更适合作为板级实验记录，而不是单一大型固件产品。"
highlights_en:
  - "The car application explores actuator and mobile-platform control from the STM32 board."
  - "The gate application represents a separate interactive-control scenario with its own main program."
  - "Shared system support is collected in the sys area instead of being duplicated across examples."
  - "Mbed OS and C++ provide the peripheral abstraction and application structure used by the experiments."
highlights_zh:
  - "car 应用探索 STM32 开发板上的执行器与移动平台控制。"
  - "gate 应用表示另一种交互控制场景，并拥有独立主程序。"
  - "共享系统支持集中在 sys 区域，避免在示例之间重复。"
  - "Mbed OS 与 C++ 提供实验使用的外设抽象和应用结构。"
repository_en: "Each top-level experiment is intentionally small and should be read from its main.cpp together with the shared System.cpp support. Hardware connections and peripheral assumptions are project-specific and should be confirmed before running an example on another board."
repository_zh: "每个顶层实验都保持较小规模，阅读时应将各自 main.cpp 与共享 System.cpp 支持结合起来。硬件连接和外设假设因项目而异，在其他开发板运行前需要确认。"
technologies: [STM32L432KC, Mbed OS, C++, Embedded Systems]
github: https://github.com/MoonGrt/L432KC
permalink: /projects/l432kc/
gallery:
  - file: structure.svg
    source: https://github.com/MoonGrt/L432KC/tree/master
    alt_en: L432KC experiment structure
    alt_zh: L432KC 实验结构
    caption_en: "Repository structure reconstructed from the car, gate, and shared system experiments."
    caption_zh: "根据小车、闸门与共享系统实验目录整理的仓库结构。"
---
