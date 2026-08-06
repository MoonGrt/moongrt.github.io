---
title: OpenAccel
category: architecture
featured: true
order: 2
summary_en: "Quantized CNN and configurable tiled-TPU accelerators implemented independently in three RTL languages."
summary_zh: "使用三种 RTL 语言独立实现的量化 CNN 与可配置分块 TPU 加速器。"
purpose_en: "Study bit-exact inference, systolic-array composition, and comparable accelerator implementations across RTL ecosystems."
purpose_zh: "研究位精确推理、脉动阵列组合，以及不同 RTL 生态下可比较的加速器实现。"
focus_en: "The project combines a quantized LeNet-5 pipeline, configurable systolic-array tiles, committed parameters, a C++ golden model, and shared transaction-level verification."
focus_zh: "项目包含量化 LeNet-5 流水线、可配置脉动阵列 tile、固定模型参数、C++ 黄金模型和共享事务级验证。"
evidence_en: "The full 10,000-image MNIST test reports 98.97% floating-point and 98.96% fixed-point accuracy; regression checks every int32 logit and final class."
evidence_zh: "完整 10,000 张 MNIST 测试集结果为浮点 98.97%、定点 98.96%；回归会检查每个 int32 logit 和最终分类。"
context_en: "Accelerator projects can report an accuracy number while leaving the arithmetic contract between software and RTL ambiguous. OpenAccel treats quantization parameters, tensor ordering, intermediate widths, and transaction behavior as explicit interfaces, making the inference result reproducible across RTL backends."
context_zh: "很多加速器项目只报告准确率，却没有明确软件与 RTL 之间的算术契约。OpenAccel 将量化参数、张量顺序、中间位宽和事务行为定义为显式接口，使推理结果能够在不同 RTL 后端之间复现。"
highlights_en:
  - "The CNN track maps a quantized LeNet-5 pipeline from committed model parameters to fixed-point hardware inference."
  - "The TPU track composes configurable systolic-array tiles for matrix-oriented acceleration experiments."
  - "A C++ golden model defines bit-exact arithmetic and produces expected logits for the shared regression flow."
  - "Three independent RTL implementations are checked through the same transaction-level inputs and output comparisons."
highlights_zh:
  - "CNN 路线将已提交的模型参数映射为量化 LeNet-5 定点硬件推理流水线。"
  - "TPU 路线组合可配置脉动阵列 tile，用于矩阵计算加速实验。"
  - "C++ 黄金模型定义位精确算术，并为共享回归流程生成期望 logits。"
  - "三套独立 RTL 实现通过相同的事务级输入和输出比较进行检查。"
repository_en: "The repository separates CNN and tiled-TPU work while sharing reference code, input transactions, build conventions, and regression entry points. The overview diagrams are the fastest route into the dataflow; the golden-model and test code explain the numerical contract behind the reported accuracy."
repository_zh: "仓库分别组织 CNN 与分块 TPU 路线，同时共享参考代码、输入事务、构建约定和回归入口。总览图适合快速理解数据流，黄金模型与测试代码则说明准确率结果背后的数值契约。"
technologies: [SystemVerilog, Chisel, SpinalHDL, Verilator, C++, MNIST]
github: https://github.com/MoonGrt/OpenAccel
permalink: /projects/openaccel/
gallery:
  - file: cnn-overview.svg
    source: https://github.com/MoonGrt/OpenAccel/blob/main/docs/images/cnn-overview.svg
    alt_en: OpenAccel quantized CNN architecture
    alt_zh: OpenAccel 量化 CNN 架构
    caption_en: "Quantized LeNet-5 inference path and its shared verification interfaces."
    caption_zh: "量化 LeNet-5 推理路径及其共享验证接口。"
  - file: tpu-overview.svg
    source: https://github.com/MoonGrt/OpenAccel/blob/main/docs/images/tpu-overview.svg
    alt_en: OpenAccel tiled TPU architecture
    alt_zh: OpenAccel 分块 TPU 架构
    caption_en: "Configurable tiled systolic-array organization used by the TPU track."
    caption_zh: "TPU 路线采用的可配置分块脉动阵列结构。"
---
