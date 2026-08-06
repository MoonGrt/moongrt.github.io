---
title: TDPS
category: robotics
order: 19
summary_en: "An autonomous rover project designed to perceive and respond to varied road-course elements."
summary_zh: "面向多种道路元素感知与响应的自主巡线小车项目。"
purpose_en: "Integrate perception and vehicle control for a structured autonomous-driving challenge."
purpose_zh: "面向结构化自动驾驶挑战，整合环境感知与车辆控制。"
focus_en: "Lane and arrow recognition, traffic lights, pedestrians, obstacles, and gate-handling behaviors."
focus_zh: "重点包括车道与箭头识别、交通灯、行人、障碍物和闸门处理。"
evidence_en: "The implementation targets the scenarios defined by the project course; it is not presented as a general road-driving system."
evidence_zh: "实现面向项目赛道所定义的场景，不将其表述为通用道路自动驾驶系统。"
context_en: "TDPS targets a structured autonomous-driving course where a small rover must interpret multiple visual and physical cues in sequence. The engineering problem is therefore not one classifier but the coordination of perception results, vehicle state, and scenario-specific control."
context_zh: "TDPS 面向结构化自动驾驶赛道，小车需要按顺序理解多种视觉与物理线索。因此工程问题不是单一分类器，而是感知结果、车辆状态和场景控制之间的协同。"
highlights_en:
  - "Lane and arrow processing provide the continuous guidance signals used for basic motion decisions."
  - "Traffic lights, pedestrians, and obstacles introduce discrete events that modify the current driving state."
  - "Gate handling and course-specific transitions require sequencing beyond simple line following."
  - "Captured road scenes and derived datasets support color, shape, and recognition experiments."
highlights_zh:
  - "车道与箭头处理提供基础运动决策使用的连续引导信号。"
  - "交通灯、行人与障碍物形成会改变当前行驶状态的离散事件。"
  - "闸门处理和赛道状态切换要求系统具备超出简单巡线的顺序控制。"
  - "采集的道路场景及其数据集支持颜色、形状与识别实验。"
repository_en: "The repository combines perception experiments, collected data, embedded control, RT-Thread material, and motor-drive hardware. Read the data and processing code together to understand the supported scenarios; the system is intentionally scoped to the defined course rather than unrestricted roads."
repository_zh: "仓库组合感知实验、采集数据、嵌入式控制、RT-Thread 材料与电机驱动硬件。应结合数据和处理代码理解支持场景；该系统明确面向指定赛道，而非开放道路。"
technologies: [Embedded Systems, Computer Vision, Robotics, Control]
github: https://github.com/MoonGrt/TDPS
permalink: /projects/tdps/
gallery:
  - file: vision-sample.png
    source: https://github.com/MoonGrt/TDPS/blob/master/data/color/PixPin_2024-04-13_10-54-33.png
    alt_en: TDPS vision-processing sample
    alt_zh: TDPS 视觉处理样例
    caption_en: "A representative road-scene sample retained with the perception experiments."
    caption_zh: "感知实验中保留的代表性道路场景样例。"
---
