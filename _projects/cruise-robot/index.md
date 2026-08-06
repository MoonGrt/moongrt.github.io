---
title: Cruise Robot
category: robotics
order: 18
summary_en: "An autonomous mobile-robot project spanning embedded control, SLAM, navigation, and visual perception."
summary_zh: "覆盖嵌入式控制、SLAM、导航与视觉感知的自主移动机器人项目。"
purpose_en: "Build an end-to-end indoor robot stack from sensor acquisition to mapping, planning, and target detection."
purpose_zh: "构建从传感器采集到建图、规划和目标检测的端到端室内机器人系统。"
focus_en: "RT-Thread Art-Pi control, ROS, LiDAR/odometry/IMU fusion, Cartographer, Nav2, and YOLO-Fastest."
focus_zh: "采用 RT-Thread Art-Pi、ROS、激光雷达/里程计/IMU、Cartographer、Nav2 与 YOLO-Fastest。"
evidence_en: "The project received a provincial gold award in its documented competition; subsystem behavior is described in the source repository."
evidence_zh: "该项目获得所记录赛事的省级金奖；各子系统行为以源仓库说明为准。"
context_en: "Cruise Robot divides autonomy between a real-time embedded controller and a ROS-based perception/navigation computer. This separation lets deterministic sensor and actuator work coexist with computationally heavier mapping, planning, and visual recognition."
context_zh: "Cruise Robot 将自主功能划分到实时嵌入式控制器与基于 ROS 的感知/导航计算机。这样的分层使确定性的传感与执行任务能够和计算量更大的建图、规划、视觉识别共存。"
highlights_en:
  - "An RT-Thread Art-Pi subsystem handles embedded I/O, low-level control, and communication with the robot computer."
  - "LiDAR, odometry, and IMU data feed the mapping and localization workflow."
  - "Cartographer and Nav2 provide the SLAM, planning, and navigation layers used by the mobile platform."
  - "YOLO-Fastest and network/cloud-facing demonstrations extend the robot beyond navigation-only behavior."
highlights_zh:
  - "RT-Thread Art-Pi 子系统处理嵌入式 I/O、底层控制以及与机器人计算机的通信。"
  - "激光雷达、里程计和 IMU 数据进入建图与定位流程。"
  - "Cartographer 与 Nav2 提供移动平台使用的 SLAM、规划和导航层。"
  - "YOLO-Fastest 以及网络/云端演示把机器人能力扩展到导航之外。"
repository_en: "The overview separates embedded, ROS, AI, and service-facing parts. Use the robot model and embedded project for the physical/control base, then follow Cartographer, Nav2, and perception configurations for autonomous behavior. Competition results describe the integrated prototype, not every package in isolation."
repository_zh: "总览图区分嵌入式、ROS、AI 与服务侧部分。可从机器人模型和嵌入式工程理解实体/控制基础，再沿 Cartographer、Nav2 和感知配置查看自主行为。竞赛成绩对应集成原型，而不是仓库中每个软件包的独立能力。"
technologies: [ROS, RT-Thread, SLAM, Nav2, Computer Vision]
github: https://github.com/MoonGrt/Cruise_Robot
permalink: /projects/cruise-robot/
gallery:
  - file: overview.png
    source: https://github.com/MoonGrt/Cruise_Robot/blob/master/Document/images/overview.png
    alt_en: Cruise Robot system overview
    alt_zh: Cruise Robot 系统总览
    caption_en: "System overview connecting embedded control, ROS navigation, perception, and cloud-facing services."
    caption_zh: "连接嵌入式控制、ROS 导航、感知与云端服务的系统总览。"
  - file: robot.jpg
    source: https://github.com/MoonGrt/Cruise_Robot/blob/master/Document/images/robot.jpg
    alt_en: Cruise Robot prototype
    alt_zh: Cruise Robot 实物原型
    caption_en: "The integrated mobile-robot prototype used by the project."
    caption_zh: "项目使用的集成式移动机器人原型。"
---
