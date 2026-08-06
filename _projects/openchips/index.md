---
title: OpenChips
category: architecture
order: 7
summary_en: "An open hardware workspace that brings the main OpenChips RTL projects under one development structure."
summary_zh: "将主要 OpenChips RTL 项目纳入统一开发结构的开放硬件工作区。"
purpose_en: "Coordinate reusable processor, accelerator, GPU, FPGA, NoC, and peripheral research while keeping each component independently usable."
purpose_zh: "协调处理器、加速器、GPU、FPGA、NoC 与外设研究，同时保持各组件可独立使用。"
focus_en: "Repository aggregation, shared development conventions, and cross-project architecture planning for OpenAccel, OpenCPU, OpenFPGA, OpenGPU, OpenNoC, and OpenPeriph."
focus_zh: "聚合 OpenAccel、OpenCPU、OpenFPGA、OpenGPU、OpenNoC 与 OpenPeriph，并统一开发约定和跨项目架构规划。"
evidence_en: "This repository is the integration workspace; implementation maturity and verification remain documented in each component repository."
evidence_zh: "该仓库承担集成工作区角色；具体实现成熟度与验证状态以各组件仓库为准。"
context_en: "The OpenChips projects share a research direction but have different toolchains, backends, and verification needs. This top-level workspace provides a navigable integration point without forcing the processor, accelerator, GPU, FPGA, NoC, and peripheral repositories into one monolithic build."
context_zh: "OpenChips 各项目共享研究方向，但工具链、后端与验证需求不同。该顶层工作区提供清晰的集成入口，同时避免把处理器、加速器、GPU、FPGA、NoC 和外设仓库强行合并为单体构建。"
highlights_en:
  - "Git submodules preserve the independent history and release boundary of each hardware component."
  - "The workspace groups OpenAccel, OpenCPU, OpenFPGA, OpenGPU, OpenNoC, and OpenPeriph under one architecture roadmap."
  - "Shared development conventions make it easier to move between component repositories and reason about future integration."
  - "Component repositories remain the authority for implementation status, tests, and supported targets."
highlights_zh:
  - "Git 子模块保留各硬件组件独立的历史与发布边界。"
  - "工作区在统一架构路线图下组织 OpenAccel、OpenCPU、OpenFPGA、OpenGPU、OpenNoC 与 OpenPeriph。"
  - "共享开发约定降低在不同组件仓库之间切换和规划后续集成的成本。"
  - "具体实现状态、测试和支持目标仍以各组件仓库为准。"
repository_en: "Use this repository as the map of the OpenChips ecosystem: the submodule list identifies the component boundaries and the roadmap records cross-project direction. For implementation details, enter the corresponding component and use its local build and verification documentation."
repository_zh: "该仓库适合作为 OpenChips 生态地图：子模块列表定义组件边界，路线图记录跨项目方向。查看具体实现时，应进入对应组件并遵循该仓库自己的构建与验证文档。"
technologies: [Git Submodules, RTL, RISC-V, FPGA]
github: https://github.com/MoonGrt/OpenChips
permalink: /projects/openchips/
gallery:
  - file: structure.svg
    source: https://github.com/MoonGrt/OpenChips/tree/main
    alt_en: OpenChips workspace structure
    alt_zh: OpenChips 工作区结构
    caption_en: "Repository structure reconstructed from the six coordinated open-hardware components."
    caption_zh: "根据六个协同开发的开放硬件组件整理的仓库结构。"
---
