---
title: SLH-DSA
category: tools
order: 26
summary_en: "A C-based implementation and experimentation repository for the post-quantum SLH-DSA signature scheme."
summary_zh: "面向后量子签名算法 SLH-DSA 的 C 语言实现与实验仓库。"
purpose_en: "Develop implementation-level understanding of hash-based post-quantum signatures and their software behavior."
purpose_zh: "从实现层面理解基于哈希的后量子签名算法及其软件行为。"
focus_en: "SLH-DSA algorithm components, C implementation, and reproducible software experiments."
focus_zh: "重点包括 SLH-DSA 算法组件、C 语言实现与可复现实验。"
evidence_en: "The repository is described as implementation research; it is not claimed to be a production cryptographic library or a completed RTL accelerator."
evidence_zh: "该仓库定位为实现研究，不宣称是生产级密码库或已完成的 RTL 加速器。"
context_en: "SLH-DSA is a stateless hash-based signature standard whose implementation is built from many small hash, tree, address, and serialization operations. This repository studies those components in C and adds trace/visualization support so algorithm flow can be inspected beyond a single sign/verify API call."
context_zh: "SLH-DSA 是无状态哈希签名标准，其实现由大量哈希、树结构、地址与序列化操作组成。该仓库使用 C 研究这些组件，并加入 trace/可视化支持，使算法流程能够在单一签名/验签 API 之外被观察。"
highlights_en:
  - "The C implementation organizes the SLH-DSA core around hash primitives, address handling, tree operations, signing, and verification."
  - "Separate hash experiments, including ASCON-related work, provide a place to study primitive-level behavior."
  - "Tests and trace generation expose intermediate execution data for debugging and comparison."
  - "Visualization scripts and a browser-based viewer turn trace data into a more navigable representation of the algorithm."
highlights_zh:
  - "C 实现围绕哈希原语、地址处理、树操作、签名与验签组织 SLH-DSA 核心。"
  - "独立哈希实验（包括 ASCON 相关工作）用于研究原语级行为。"
  - "测试与 trace 生成暴露中间执行数据，支持调试与比较。"
  - "可视化脚本和浏览器查看器将 trace 数据转换为更易导航的算法表示。"
repository_en: "Begin with the top-level README and slhdsa-c implementation, then use tests to follow a sign/verify path. The trace and vis directories are intended for observation and explanation. Treat the repository as implementation research, not a side-channel-reviewed or production cryptographic library."
repository_zh: "建议从顶层 README 与 slhdsa-c 实现开始，再通过测试跟踪签名/验签路径。trace 与 vis 目录用于观察和解释算法。该仓库应视为实现研究，而不是经过侧信道审查的生产级密码库。"
technologies: [C, Post-Quantum Cryptography, SLH-DSA]
github: https://github.com/MoonGrt/slh-dsa
permalink: /projects/slh-dsa/
gallery:
  - file: structure.svg
    source: https://github.com/MoonGrt/slh-dsa/tree/master
    alt_en: SLH-DSA repository structure
    alt_zh: SLH-DSA 仓库结构
    caption_en: "Repository structure reconstructed from the SLH-DSA core, hash experiments, tests, and visualization tools."
    caption_zh: "根据 SLH-DSA 核心、哈希实验、测试与可视化工具整理的仓库结构。"
---
