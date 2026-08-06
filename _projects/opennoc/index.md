---
title: OpenNoC
category: architecture
featured: true
order: 4
summary_en: "A self-owned bus and network-on-chip architecture workspace spanning common SoC protocols and topologies."
summary_zh: "覆盖常见 SoC 协议与拓扑的自主总线和片上网络架构工作区。"
purpose_en: "Develop reusable interconnect knowledge without delegating protocol behavior, transaction engines, or routing logic to external implementation libraries."
purpose_zh: "在不依赖外部实现库完成协议行为、事务引擎或路由逻辑的前提下，积累可复用互连设计能力。"
focus_en: "The architecture covers AXI4, AXI4-Lite, AXI4-Stream, APB4, AHB-Lite, TileLink-UL, a common NoCLink, 2x2 mesh, and four-node ring structures."
focus_zh: "架构覆盖 AXI4、AXI4-Lite、AXI4-Stream、APB4、AHB-Lite、TileLink-UL、统一 NoCLink、2x2 Mesh 与四节点 Ring。"
evidence_en: "Interfaces, configurations, tests, and three-backend project structure exist; complete routing, transaction engines, and full regression remain active implementation work."
evidence_zh: "接口、配置、测试和三后端工程结构已经建立；完整路由、事务引擎和全量回归仍在持续实现。"
context_en: "A reusable NoC must separate endpoint protocols from the transport fabric while preserving ordering, addressing, and response behavior. OpenNoC establishes that separation as a research scaffold and uses multiple RTL backends to keep the architectural contract independent of one implementation language."
context_zh: "可复用 NoC 需要在保持顺序、寻址和响应语义的同时，将端点协议与传输网络解耦。OpenNoC 以此建立研究骨架，并使用多种 RTL 后端，使架构契约不依赖单一实现语言。"
highlights_en:
  - "NoCLink defines the internal request/response transport boundary used between adapters, routers, and endpoints."
  - "AXI4-Lite and TileLink-UL adapters are organized around a common transport rather than embedding protocol semantics in every router."
  - "Mesh and ring targets provide contrasting topology cases for routing, arbitration, and parameterization work."
  - "Kconfig, parameter checks, and backend-parity scripts provide the repository framework for cross-language development."
highlights_zh:
  - "NoCLink 定义适配器、路由器与端点之间使用的内部请求/响应传输边界。"
  - "AXI4-Lite 与 TileLink-UL 适配器围绕公共传输层组织，避免在每个路由器中嵌入协议语义。"
  - "Mesh 与 Ring 目标为路由、仲裁和参数化研究提供不同拓扑案例。"
  - "Kconfig、参数检查与后端一致性脚本构成跨语言开发的仓库框架。"
repository_en: "The common interface definitions and architecture notes describe the intended contract; the Verilog, Chisel, and SpinalHDL directories contain backend-specific work. Configuration and parity scripts show the expected build surface, while the README identifies which routing and transaction features remain incomplete."
repository_zh: "公共接口定义与架构文档描述目标契约，Verilog、Chisel 和 SpinalHDL 目录保存各后端工作。配置与一致性脚本体现预期构建入口，README 则明确仍未完成的路由与事务功能。"
technologies: [SystemVerilog, Chisel, SpinalHDL, AXI, TileLink, NoC]
github: https://github.com/MoonGrt/OpenNoC
permalink: /projects/opennoc/
gallery:
  - file: structure.svg
    source: https://github.com/MoonGrt/OpenNoC/tree/master
    alt_en: OpenNoC repository architecture
    alt_zh: OpenNoC 仓库架构
    caption_en: "Repository structure reconstructed from the common interfaces and three RTL backends."
    caption_zh: "根据公共接口与三套 RTL 后端整理的仓库结构。"
---
