---
slug: /blocklysapi/api-formui-2
sidebar_position: 26
title: "FormUI · 2"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/formui.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 类 · Toggle

```text
[new] new Toggle(onCreate?: null, togglePath?: any, labelPaths?: any)  创建开关
[get] Toggle.labelPaths: any  开关：读取标签路径
[set] Toggle.labelPaths = any  开关：设置标签路径
[get] Toggle.onCreate: null  开关：读取在创建
[set] Toggle.onCreate = null  开关：设置在创建
[get] Toggle.togglePath: any  开关：读取开关路径
[set] Toggle.togglePath = any  开关：设置开关路径
```

## 接口 · FormCloseArgs

```text
[object] FormCloseArgs = { playerId: string, closeReason: string }  构造表单关闭参数
[get] FormCloseArgs.closeReason: string  表单关闭参数：读取关闭原因
[set] FormCloseArgs.closeReason = string  表单关闭参数：设置关闭原因
[get] FormCloseArgs.playerId: string  表单关闭参数：读取玩家标识符
[set] FormCloseArgs.playerId = string  表单关闭参数：设置玩家标识符
```

## 函数 · flush

```text
[function] flush(): Promise<void>  等待表单同步完成
```

## 变量 · FormUI

```text
[static get] FormUI.React: React  内置组件框架
```
