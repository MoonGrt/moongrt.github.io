---
title: Wheel Robot
category: robotics
order: 17
summary_en: "A wheel-legged robot platform integrating embedded motion control with a ROS 2 software stack."
summary_zh: "将嵌入式运动控制与 ROS 2 软件栈结合的轮腿机器人平台。"
purpose_en: "Explore balance, locomotion, and system integration across motor drives, onboard computing, and robot middleware."
purpose_zh: "探索电机驱动、板载计算与机器人中间件之间的平衡、运动和系统集成。"
focus_en: "ROS 2, Raspberry Pi computing, ODrive motor control, and wheel-legged mechanical integration."
focus_zh: "重点包括 ROS 2、树莓派计算、ODrive 电机控制与轮腿机构集成。"
evidence_en: "The repository records an evolving prototype; closed-loop performance and deployment completeness should be evaluated from the current source."
evidence_zh: "仓库记录的是持续演进的原型；闭环性能与部署完整度需结合当前源码评估。"
context_en: "A wheel-legged robot couples fast motor control, balance behavior, mechanical constraints, state estimation, and high-level robot software. The project records that cross-layer integration from the physical assembly and motor-drive interface to ROS 2 descriptions and simulation."
context_zh: "轮腿机器人同时涉及快速电机控制、平衡行为、机械约束、状态估计和高层机器人软件。该项目记录从机械装配、电机驱动接口到 ROS 2 描述与仿真的跨层集成。"
highlights_en:
  - "The mechanical design combines wheel actuation with articulated leg structures and documents the assembly as 3D models."
  - "ODrive-oriented motor control and encoder interfaces form the low-level actuation path."
  - "Raspberry Pi computing hosts the higher-level ROS 2 integration and robot description."
  - "Gazebo and transform-tree material provide a simulation surface before or alongside physical deployment."
highlights_zh:
  - "机械设计将轮式驱动与关节腿结构结合，并通过三维模型记录装配关系。"
  - "面向 ODrive 的电机控制与编码器接口构成底层执行通路。"
  - "树莓派计算平台承载高层 ROS 2 集成与机器人描述。"
  - "Gazebo 与坐标变换树材料为实体部署前或并行开发提供仿真环境。"
repository_en: "The mechanical and hardware documents explain the physical platform; firmware and motor-control material cover actuation; ROS 2 descriptions and simulation files cover system integration. Because the prototype is evolving, evaluate control completeness from the current branch rather than the rendered structure alone."
repository_zh: "机械与硬件文档说明实体平台，固件和电机控制材料覆盖执行层，ROS 2 描述与仿真文件覆盖系统集成。由于原型持续演进，应依据当前分支评估控制完整度，而不能只根据结构渲染图判断。"
technologies: [ROS 2, Raspberry Pi, ODrive, Robotics]
github: https://github.com/MoonGrt/Wheel_Robot
permalink: /projects/wheel-robot/
gallery:
  - file: mechanical-structure.png
    source: https://github.com/MoonGrt/Wheel_Robot/blob/master/Document/images/3D-Structure_Exposure.png
    alt_en: Wheel Robot mechanical structure
    alt_zh: Wheel Robot 机械结构
    caption_en: "Exploded 3D view of the wheel-legged robot mechanical assembly."
    caption_zh: "轮腿机器人机械组件的三维爆炸视图。"
  - file: gazebo-simulation.png
    source: https://github.com/MoonGrt/Wheel_Robot/blob/master/Document/images/sim_gazebo.png
    alt_en: Wheel Robot Gazebo simulation
    alt_zh: Wheel Robot Gazebo 仿真
    caption_en: "Gazebo environment used to integrate the robot model with the ROS 2 stack."
    caption_zh: "用于将机器人模型与 ROS 2 软件栈集成的 Gazebo 环境。"
---
