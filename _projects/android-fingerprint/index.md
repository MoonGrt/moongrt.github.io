---
title: Android Fingerprint
category: tools
order: 25
summary_en: "An Android application project exploring fingerprint-based biometric authentication."
summary_zh: "探索基于指纹的生物特征认证流程的 Android 应用项目。"
purpose_en: "Study how mobile applications integrate platform biometric interfaces into an authentication experience."
purpose_zh: "研究移动应用如何将系统生物识别接口集成到身份认证体验中。"
focus_en: "Android application structure, biometric API use, and authentication-flow design."
focus_zh: "重点包括 Android 应用结构、生物识别 API 使用与认证流程设计。"
evidence_en: "This is an educational application project and is not represented as a security-audited authentication product."
evidence_zh: "该项目属于学习型应用，不将其表述为经过安全审计的认证产品。"
context_en: "Android Fingerprint explores how an application requests biometric authentication without implementing fingerprint recognition itself. The security boundary remains with Android's platform biometric service, while the app coordinates availability checks, prompts, callbacks, and the resulting user flow."
context_zh: "Android Fingerprint 探索应用如何请求生物特征认证，而不是自行实现指纹识别算法。安全边界保留在 Android 平台生物识别服务中，应用负责可用性检查、认证提示、回调与后续用户流程。"
highlights_en:
  - "A standard Gradle Android project separates application code, resources, build configuration, and release artifacts."
  - "Platform capability checks determine whether biometric authentication is available and configured."
  - "Prompt and callback handling connect authentication success, failure, and cancellation to application behavior."
  - "Resource and layout files define the visible authentication experience around the system-owned biometric dialog."
highlights_zh:
  - "标准 Gradle Android 工程分离应用代码、资源、构建配置与发布产物。"
  - "平台能力检查判断设备是否支持并已经配置生物特征认证。"
  - "提示与回调处理将认证成功、失败和取消连接到应用行为。"
  - "资源与布局文件定义系统生物识别对话框之外的可见认证体验。"
repository_en: "The app/src/main tree contains the application logic and resources, while Gradle files define the build. Review the platform API level and callback handling before reuse; this educational app is not a replacement for a threat model, secure storage design, or security audit."
repository_zh: "app/src/main 目录包含应用逻辑与资源，Gradle 文件定义构建流程。复用前应检查平台 API 级别和回调处理；该学习应用不能替代威胁模型、安全存储设计或安全审计。"
technologies: [Android, Biometrics, Mobile Development]
github: https://github.com/MoonGrt/Android-Fingerprint
permalink: /projects/android-fingerprint/
gallery:
  - file: structure.svg
    source: https://github.com/MoonGrt/Android-Fingerprint/tree/master
    alt_en: Android Fingerprint repository structure
    alt_zh: Android Fingerprint 仓库结构
    caption_en: "Repository structure reconstructed from the Android application source tree."
    caption_zh: "根据 Android 应用源码目录整理的仓库结构。"
---
