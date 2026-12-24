---
slug: /blocklysapi/api-javascript
sidebar_position: 31
title: "JavaScript"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/javascript.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 变量 · any&#91;&#93;

```text
[call] any[].filter(callback: (item: any) => any): any[]  筛选列表
[call] any[].find(callback: (item: any) => any): any  查找第一项
[call] any[].forEach(callback: (item: any) => any): void  遍历列表
[call] any[].includes(value: any): boolean  列表是否包含指定值
[get] any[].length: number  列表长度
[call] any[].map(callback: (item: any) => any): any[]  转换列表
```

## 变量 · JSON

```text
[call] JSON.parse(text: string): any  解析数据文本
[call] JSON.stringify(value: any): string  转换为数据文本
```

## 变量 · Math

```text
[call] Math.ceil(value: number): number  向上取整
[call] Math.floor(value: number): number  向下取整
[call] Math.random(): number  生成零至一之间的随机数
[call] Math.sqrt(value: number): number  计算平方根
```
