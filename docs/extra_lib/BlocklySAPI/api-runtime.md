---
slug: /blocklysapi/api-runtime
sidebar_position: 30
title: "BlocklySAPI"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/runtime.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 接口 · ChatSendAfterEvent

```text
[get] ChatSendAfterEvent.message: string  读取聊天消息
[get] ChatSendAfterEvent.sender: Player  读取聊天发送者
```

## 事件 · WorldAfterEvents

```text
[event] world.afterEvents.chatSend.subscribe((event: ChatSendAfterEvent) => void)  当玩家发送公开聊天后
```

## 函数 · input

```text
[function] input(): string  读取指令输入
```

## 变量 · console

```text
[call] console.debug(...value: any): void  输出调试信息
[call] console.error(...value: any): void  输出错误
[call] console.info(...value: any): void  输出信息
[call] console.log(...value: any): void  输出日志
[call] console.warn(...value: any): void  输出警告
```

## 变量 · localStorage

```text
[call] localStorage.clear(): Promise<void>  清空本地数据
[call] localStorage.getItem(key: string): Promise<string | null>  读取玩家本地数据
[call] localStorage.keys(): Promise<string[]>  列出本地存储键
[call] localStorage.removeItem(key: string): Promise<void>  删除一项本地数据
[call] localStorage.setItem(key: string, value: string): Promise<void>  保存玩家本地数据
```

## 变量 · mc

```text
[call] mc.at(id: string): void  标记执行位置
[call] mc.count(value: number): number  检查循环次数
[call] mc.create(name: string, args: any[]): any  创建接口对象
[call] mc.enumValue(owner: string, key: string): any  读取枚举常量
[call] mc.input(): string  读取指令输入
[call] mc.interval(fn: () => void, ticks: number): number  定时重复执行
[call] mc.invoke(target: any, key: string, args: any[]): any  调用对象方法
[call] mc.on(path: string, fn: (event: any) => void, filter?: any): any  监听游戏事件
[call] mc.print(...value: any): void  输出到控制台
[call] mc.randomInt(min: number, max: number): number  生成随机整数
[call] mc.read(target: any, key: string): any  读取对象属性
[call] mc.timeout(fn: () => void, ticks: number): number  延后执行一次
[call] mc.type(name: string): any  取得接口类型
[call] mc.wait(ticks: number): Promise<void>  等待若干游戏刻
[call] mc.write(target: any, key: string, value: any): void  写入对象属性
```

## 变量 · player

```text
[global] player: Player  当前玩家
```
