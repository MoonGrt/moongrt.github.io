---
title: VisionZoom
category: fpga
order: 14
summary_en: "A high-resolution FPGA image-scaling system supporting interactive zooming and panning."
summary_zh: "支持交互式缩放和平移的高分辨率 FPGA 图像缩放系统。"
purpose_en: "Explore real-time image resampling and memory-system design for flexible display pipelines."
purpose_zh: "探索面向灵活显示流水线的实时图像重采样与存储系统设计。"
focus_en: "Nearest-neighbor, bilinear, and bicubic interpolation; DDR multi-frame buffering; and a Qt control interface."
focus_zh: "实现最近邻、双线性和双三次插值，DDR 多帧缓冲，以及 Qt 控制界面。"
evidence_en: "The project received a national second prize in the 2023 competition described by the repository; exact platform limits remain documented upstream."
evidence_zh: "该项目获得仓库所述 2023 年赛事全国二等奖；具体平台限制以源仓库记录为准。"
context_en: "VisionZoom addresses arbitrary image scaling as a complete real-time display system rather than an isolated interpolation formula. Input decoding, coordinate generation, neighborhood access, DDR buffering, resampling, display timing, and interactive control must all sustain a consistent frame pipeline."
context_zh: "VisionZoom 将任意比例图像缩放作为完整实时显示系统处理，而不是孤立的插值公式。输入解码、坐标生成、邻域访问、DDR 缓冲、重采样、显示时序与交互控制都需要维持一致的帧流水线。"
highlights_en:
  - "Nearest-neighbor, bilinear, and bicubic modes expose different quality, neighborhood, and arithmetic trade-offs."
  - "Coordinate and sampling logic supports scaling ratios beyond fixed integer enlargement."
  - "DDR multi-frame buffering decouples acquisition, processing, and display timing domains."
  - "A Qt interface provides interactive zoom and pan control for the FPGA video path."
highlights_zh:
  - "最近邻、双线性和双三次模式体现不同的画质、邻域访问和算术代价。"
  - "坐标与采样逻辑支持固定整数放大之外的任意缩放比例。"
  - "DDR 多帧缓冲解耦采集、处理与显示时序域。"
  - "Qt 界面为 FPGA 视频通路提供交互式缩放和平移控制。"
repository_en: "Read the top-level block diagram first, then follow the DVI decoder, scaling algorithm, frame-buffer modules, and output path. Algorithm comparison images and waveforms illustrate behavior, while the platform and GUI material show system integration."
repository_zh: "建议先阅读顶层框图，再依次跟踪 DVI 解码、缩放算法、帧缓冲模块和输出通路。算法对比图与波形展示功能行为，平台和 GUI 材料说明系统集成。"
technologies: [Verilog, FPGA, DDR, Image Scaling, Qt]
github: https://github.com/MoonGrt/VisionZoom
permalink: /projects/visionzoom/
gallery:
  - file: block-diagram.jpg
    source: https://github.com/MoonGrt/VisionZoom/blob/master/Document/images/block_diagram.jpg
    alt_en: VisionZoom system block diagram
    alt_zh: VisionZoom 系统框图
    caption_en: "Image-scaling pipeline, frame buffers, display path, and host-side control."
    caption_zh: "图像缩放流水线、帧缓冲、显示通路与上位机控制结构。"
  - file: scaling-result.jpg
    source: https://github.com/MoonGrt/VisionZoom/blob/master/Document/images/arbitrary_scaling_up.jpg
    alt_en: VisionZoom arbitrary scaling result
    alt_zh: VisionZoom 任意比例放大结果
    caption_en: "Representative output from the arbitrary up-scaling path."
    caption_zh: "任意比例放大路径的代表性输出结果。"
---
