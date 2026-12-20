---
layout: article.njk
title: 隐私政策
description: JotBee 隐私政策：说明日记、照片、天气与地点如何处理数据。本地优先，无自建内容服务器。
meta: 生效日期：2026-11-04 · 开发者：ClearSky
nav: privacy
permalink: /privacy.html
---
JotBee 是一款 iOS 与 macOS 日记应用。设计原则是本地优先：日记正文默认保存在你的设备，并可选用你自己的苹果 iCloud 账户同步。我们不运营自有日记内容服务器，也不向开发者后台上传你的日记正文。

## 一、我们处理哪些数据

- **日记与笔记本**：标题、正文、标签、评论、心情等，保存在你的设备本地（SwiftData）。
- **照片与可选录音**：你主动加入日记的媒体，保存在本地；开启 iCloud 同步时，会通过你的苹果账户在设备间同步。
- **设置与偏好**：主题、字体、界面语言、天气和地点是否开启等，保存在本地。
- **可选 AI 密钥**：若你自行配置 AI 服务，密钥保存在系统钥匙串，不上传到我们的服务器（我们没有内容服务器）。

## 二、同步（可选）

开启后，JotBee 使用 Apple iCloud / CloudKit（容器 <code>iCloud.com.clearsky.BabyJournal</code>）在你的苹果账户下同步笔记本与日记。同步内容由 Apple 按你的 iCloud 账户处理，受 <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">Apple 隐私政策</a> 约束。关闭 iCloud 或不登录苹果账户时，日记可仅留在本机。

## 三、天气与定位（可选）

天气和地点默认关闭。你在设置中打开并授权定位后，应用可调用系统天气能力（WeatherKit）为日记附加天气快照与地址描述。你可以随时在设置中关闭。天气获取失败时不影响正常写作。定位与天气相关处理遵循 Apple 系统机制与其隐私政策。

## 四、可选 AI 辅助

AI 回顾等功能默认不强制开启。启用后，JotBee 会把你选择发送的内容（例如待处理的文字）直接发往**你自己配置**的接口提供方（如深度求索、通义千问、Kimi、自定义兼容接口；macOS 另可选本地 Ollama）。

- **云端接口**：内容受你所选服务商各自隐私政策约束；请求使用你自己的 API 密钥，JotBee 不做中转、不留副本到开发者服务器。
- **本地 Ollama**：文字仅在你的设备上处理。

## 五、权限说明

- **照片 / 相机**：仅在你添加图片到日记时使用。
- **麦克风**：仅在你录制日记录音时使用。
- **定位**：仅在你允许且需要附加天气或地址时使用。
- **网络**：用于 iCloud 同步、天气，以及你主动配置的 AI 请求；核心写日记可在本地完成。

## 六、我们不做的事

- 不运营自有日记内容服务器，不把日记正文上传到 ClearSky 后台。
- 不含广告 SDK、不做跨 App 用户追踪、不出售个人数据。
- 不要求注册 ClearSky 账号才能写日记。

## 七、儿童隐私

JotBee 可作为家庭日记工具使用，但我们不会有意从儿童处收集超出功能所需的个人信息，也不会向儿童定向投放广告。

## 八、政策变更

本政策如有更新，将在本页面公布并更新生效日期。

## 九、联系我们

如有隐私相关问题，请联系：<!--email_off--><a href="mailto:support@tangzhihong.com">support@tangzhihong.com</a><!--/email_off-->

VoiceBee 的隐私政策见 [voicebee-privacy.html](/voicebee-privacy.html)。
