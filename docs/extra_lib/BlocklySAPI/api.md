---
slug: /blocklysapi/api
sidebar_position: 4
title: "接口索引"
---

索引来自游戏内的同一份接口目录。先定位模块，再按对象名查找。下载[纯文本总目录](https://modsapi.nekoawa.com/blocklysapi/index.txt)可直接交给编程助手。

例如查找在线玩家，先在服务器模块搜索 `World.getAllPlayers`，再从 Player 实例继续查找背包和位置。签名里的类型标注只供阅读。

服务器类型速查　[World](https://modsapi.nekoawa.com/blocklysapi/types/World.txt) · [Player](https://modsapi.nekoawa.com/blocklysapi/types/Player.txt) · [事后事件](https://modsapi.nekoawa.com/blocklysapi/types/WorldAfterEvents.txt) · [更多类型](https://modsapi.nekoawa.com/blocklysapi/types.txt)

| 模块 | 条目数 | 可检索的纯文本 |
| --- | ---: | --- |
| `@minecraft/server` | 2492 | [server.txt](https://modsapi.nekoawa.com/blocklysapi/server.txt) |
| `@minecraft/server-ui` | 67 | [server-ui.txt](https://modsapi.nekoawa.com/blocklysapi/server-ui.txt) |
| `@minecraft/math` | 159 | [math.txt](https://modsapi.nekoawa.com/blocklysapi/math.txt) |
| `FormUI` | 246 | [formui.txt](https://modsapi.nekoawa.com/blocklysapi/formui.txt) |
| `react` | 60 | [react.txt](https://modsapi.nekoawa.com/blocklysapi/react.txt) |
| `@oreui-web/react` | 527 | [oreui.txt](https://modsapi.nekoawa.com/blocklysapi/oreui.txt) |
| `BlocklySAPI` | 30 | [runtime.txt](https://modsapi.nekoawa.com/blocklysapi/runtime.txt) |
| `JavaScript` | 12 | [javascript.txt](https://modsapi.nekoawa.com/blocklysapi/javascript.txt) |

## 按对象浏览

- [@minecraft/server · 1](/docs/blocklysapi/api-server-1/)　类 · BiomeType 至 类 · ContainerSlot
- [@minecraft/server · 2](/docs/blocklysapi/api-server-2/)　类 · CustomCommandError 至 类 · EntityFlyingSpeedComponent
- [@minecraft/server · 3](/docs/blocklysapi/api-server-3/)　类 · EntityFrictionModifierComponent 至 类 · EntityVariantComponent
- [@minecraft/server · 4](/docs/blocklysapi/api-server-4/)　类 · EntityWantsJockeyComponent 至 类 · ItemStack
- [@minecraft/server · 5](/docs/blocklysapi/api-server-5/)　类 · ItemStartUseAfterEvent 至 类 · PlayerInteractWithBlockBeforeEvent
- [@minecraft/server · 6](/docs/blocklysapi/api-server-6/)　类 · PlayerInteractWithBlockBeforeEventSignal 至 类 · Trigger
- [@minecraft/server · 7](/docs/blocklysapi/api-server-7/)　类 · TripWireTripAfterEvent 至 接口 · CustomCommand
- [@minecraft/server · 8](/docs/blocklysapi/api-server-8/)　接口 · CustomCommandParameter 至 接口 · ItemCustomComponent
- [@minecraft/server · 9](/docs/blocklysapi/api-server-9/)　接口 · JigsawPlaceOptions 至 枚举 · CustomComponentNameErrorReason
- [@minecraft/server · 10](/docs/blocklysapi/api-server-10/)　枚举 · Difficulty 至 枚举 · InputButton
- [@minecraft/server · 11](/docs/blocklysapi/api-server-11/)　枚举 · InputMode 至 变量 · world
- [@minecraft/server-ui](/docs/blocklysapi/api-server-ui/)　类 · ActionFormData 至 变量 · uiManager
- [@minecraft/math · 1](/docs/blocklysapi/api-math-1/)　类 · AABBInvalidExtentError 至 变量 · Colors
- [@minecraft/math · 2](/docs/blocklysapi/api-math-2/)　变量 · VECTOR2_ZERO 至 变量 · VECTORXZ_ZERO
- [FormUI · 1](/docs/blocklysapi/api-formui-1/)　类 · Button 至 类 · Theme
- [FormUI · 2](/docs/blocklysapi/api-formui-2/)　类 · Toggle 至 变量 · FormUI
- [react](/docs/blocklysapi/api-react/)　类 · Component 至 Hook · useTransition
- [@oreui-web/react · 1](/docs/blocklysapi/api-oreui-1/)　组件 · Accordion 至 组件 · Textarea
- [@oreui-web/react · 2](/docs/blocklysapi/api-oreui-2/)　组件 · Textfield 至 组件 · Tooltip
- [BlocklySAPI](/docs/blocklysapi/api-runtime/)　接口 · ChatSendAfterEvent 至 变量 · player
- [JavaScript](/docs/blocklysapi/api-javascript/)　变量 · any[] 至 变量 · Math

[SAPI 接口声明许可](https://modsapi.nekoawa.com/blocklysapi/SAPI-LICENSE.txt)
