---
title: OpenGPU
category: architecture
featured: true
order: 1
summary_en: "A parameterized SIMT GPU research and verification platform with three independent RTL backends."
summary_zh: "具备三套独立 RTL 后端的参数化 SIMT GPU 研究与验证平台。"
purpose_en: "Explore GPU architecture, execution topology, divergence, and backend equivalence with a compact RV32E-based design."
purpose_zh: "通过紧凑的 RV32E 设计研究 GPU 体系结构、执行拓扑、分支发散与后端一致性。"
focus_en: "Independent SystemVerilog, Chisel, and SpinalHDL implementations share a native runtime, kernel ABI, physical-memory model, Verilator harness, and C instruction-set simulator."
focus_zh: "独立的 SystemVerilog、Chisel 与 SpinalHDL 实现共享原生运行时、内核 ABI、物理内存模型、Verilator 测试框架和 C 指令集模拟器。"
evidence_en: "Self-checking arithmetic, topology, workload-size, and divergence tests compare final memory state between RTL and the C ISS. The current target is simulation-oriented architecture research."
evidence_zh: "算术、拓扑、负载规模和分支发散测试会比较 RTL 与 C ISS 的最终内存状态。当前目标是面向仿真的体系结构研究。"
context_en: "GPU architecture experiments often become difficult to compare when each RTL implementation develops its own runtime, memory assumptions, and tests. OpenGPU keeps those external contracts shared so architectural changes can be evaluated across three implementation languages instead of being tied to one generator or HDL."
context_zh: "当不同 RTL 实现分别发展出独立的运行时、内存假设和测试方法时，GPU 体系结构实验很难进行公平比较。OpenGPU 固定并共享这些外部契约，使架构改动能够跨三种实现语言评估，而不依赖某一种 HDL 或生成器。"
highlights_en:
  - "A compact RV32E execution model provides the scalar instruction foundation used by the SIMT lanes."
  - "Warp organization, lane masking, branch divergence, memory access, and configurable execution topology form the main microarchitecture study points."
  - "SystemVerilog, Chisel, and SpinalHDL backends consume the same kernels, runtime ABI, memory images, and test expectations."
  - "The C instruction-set simulator supplies a software reference for differential checks against the final RTL memory state."
highlights_zh:
  - "紧凑的 RV32E 执行模型为 SIMT lane 提供标量指令基础。"
  - "Warp 组织、lane 掩码、分支发散、访存行为与可配置执行拓扑构成主要微架构研究点。"
  - "SystemVerilog、Chisel 和 SpinalHDL 后端使用相同的内核、运行时 ABI、内存镜像和测试预期。"
  - "C 指令集模拟器提供软件参考，用于与 RTL 最终内存状态进行差分检查。"
repository_en: "The source repository is organized around the independent hardware backends, shared software/runtime support, reference simulation, regression workloads, and architecture documentation. Start with the architecture diagram, then follow one workload from its kernel and memory image through the C reference and a selected RTL backend."
repository_zh: "源仓库围绕独立硬件后端、共享软件/运行时、参考模拟器、回归负载和架构文档组织。建议先阅读架构图，再选择一个 workload，从内核与内存镜像一路跟踪到 C 参考模型和任一 RTL 后端。"
technologies: [SystemVerilog, Chisel, SpinalHDL, RV32E, Verilator, C++]
github: https://github.com/MoonGrt/OpenGPU
permalink: /projects/opengpu/
gallery:
  - file: opengpu-architecture.svg
    source: https://github.com/MoonGrt/OpenGPU/blob/main/docs/images/opengpu-architecture.svg
    alt_en: OpenGPU architecture diagram
    alt_zh: OpenGPU 体系结构图
    caption_en: "SIMT execution architecture and the shared software/verification environment."
    caption_zh: "SIMT 执行架构及其共享软件与验证环境。"
---
