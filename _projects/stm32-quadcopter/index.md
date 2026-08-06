---
title: STM32 Quadcopter
category: robotics
order: 20
summary_en: "A small quadcopter control project centered on the STM32F103C8T6 microcontroller."
summary_zh: "以 STM32F103C8T6 微控制器为核心的小型四旋翼控制项目。"
purpose_en: "Study embedded flight-control fundamentals, peripheral integration, and actuator coordination."
purpose_zh: "学习嵌入式飞行控制基础、外设集成与执行器协同。"
focus_en: "Microcontroller firmware and the sensing/control interfaces required by a compact quadcopter prototype."
focus_zh: "重点为微控制器固件，以及小型四旋翼原型所需的传感与控制接口。"
evidence_en: "The repository is presented as a project implementation; flight envelope and validation results are not expanded beyond its documentation."
evidence_zh: "该仓库作为项目实现展示；飞行范围与验证结果不超出其原始文档。"
context_en: "STM32 Quadcopter brings sensing, estimation, command input, power management, and four-motor actuation onto a resource-constrained STM32F103 platform. The project is a compact study of the interfaces and control sequencing required before stable flight can be evaluated."
context_zh: "STM32 Quadcopter 在资源受限的 STM32F103 平台上集成传感、状态估计、指令输入、电源管理与四电机执行。项目重点研究评估稳定飞行之前所需的接口与控制顺序。"
highlights_en:
  - "The STM32 minimum system provides the firmware, timing, and peripheral-control base."
  - "MPU6050 sensing supplies inertial measurements for attitude-related processing."
  - "PWM motor-drive outputs coordinate the four propulsion channels."
  - "Bluetooth input, battery management, and supporting schematics complete the prototype-level integration."
highlights_zh:
  - "STM32 最小系统提供固件、时序和外设控制基础。"
  - "MPU6050 传感器为姿态相关处理提供惯性测量。"
  - "PWM 电机驱动输出协调四个动力通道。"
  - "蓝牙输入、电池管理与配套原理图完善原型级集成。"
repository_en: "The control-flow diagram gives the firmware sequence, while component and schematic images document each hardware interface. Read the sensing, motor, communication, and power sections as one integrated prototype; the repository does not establish a general flight envelope."
repository_zh: "控制流程图说明固件执行顺序，各器件与原理图记录硬件接口。应将传感、电机、通信与电源部分作为一个集成原型阅读；仓库没有给出通用飞行包线。"
technologies: [STM32F103C8T6, Embedded C, Flight Control]
github: https://github.com/MoonGrt/STM32-Quadcopter
permalink: /projects/stm32-quadcopter/
gallery:
  - file: flight-prototype.png
    source: https://github.com/MoonGrt/STM32-Quadcopter/blob/master/Document/images/FLY.png
    alt_en: STM32 Quadcopter prototype
    alt_zh: STM32 四旋翼原型
    caption_en: "The assembled quadcopter prototype used for the embedded-control project."
    caption_zh: "嵌入式控制项目使用的四旋翼实物原型。"
  - file: control-flow.png
    source: https://github.com/MoonGrt/STM32-Quadcopter/blob/master/Document/images/flowchart_en.png
    alt_en: STM32 Quadcopter control flow
    alt_zh: STM32 四旋翼控制流程
    caption_en: "Firmware control flow from initialization through sensing and motor actuation."
    caption_zh: "从系统初始化、传感器采集到电机执行的固件控制流程。"
---
