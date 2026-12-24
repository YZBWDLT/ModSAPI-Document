---
slug: /blocklysapi/intro
sidebar_position: 1
title: "BlocklySAPI 游戏内编程"
---


在网易《我的世界》基岩版 1.21.130 中，用 BlocklySAPI 0.1.0 编写 JavaScript 和 JSX。下面的入口、默认变量和项目格式只适用于游戏内工作台。本站其他栏目中的 ModSAPI 工程、Python 客户端和浏览器 React 有各自的入口。

## 运行第一段代码

1. 获得工作台使用权限，在游戏中按默认快捷键 M，或输入 `/blocklyui`。选一个空白槽位，进入 JS 编辑器。
2. 粘贴下面的代码并运行。执行者会在聊天栏中看到自己的名字和所在维度。
3. 保存到槽位 1 后，执行 `/blockly 1 出发`。这次开头会显示「出发」。

```js
const greeting = input().trim() || "你好";
player.sendMessage(greeting + "，" + player.name + "！当前维度 " + player.dimension.id);
```

点击已有项目会试运行，铅笔按钮打开编辑。Ctrl+S 保存，F5 运行，Shift+F5 停止，Ctrl+空格打开补全。脚本监听和定时任务从运行时开始生效，世界重新加载后需重新运行脚本。

## 从现成项目开始

- [功能库与可导入项目](/docs/blocklysapi/examples/) 提供入门片段、十个完整项目和每份源码对应的 JSON。先在空槽位试用，避免替换需要保留的工作。
- [运行、事件和存档](/docs/blocklysapi/scripting/) 说明如何传入指令、复用槽位，以及如何区分世界、玩家和设备上的数据。
- [FormUI React 与 OreUI](/docs/blocklysapi/interface/) 包含可以立即编辑的交互界面、窗口切换、HUD 和输入示例。
- [接口索引](/docs/blocklysapi/api/) 按模块和对象查找名称、参数和返回值。[纯文本目录](https://modsapi.nekoawa.com/blocklysapi/index.txt) 也适合交给 AI。

## 导入一个项目

复制完整 JSON 对象，在工作台点击「导入」并粘贴，确认后保存。复制源码则直接粘贴到 JS 编辑区。项目文本里的 `source` 是字符串，换行与引号必须经过 JSON 转义。

```json
{
  "title": "问候",
  "mode": "js",
  "workspace": {"schema": 1, "counter": 0, "nodes": {}},
  "source": "const who = player.name;\nplayer.sendMessage(\"你好，\" + who);"
}
```

标题为 1 至 48 个字符。源码的 UTF-8 编码最长 49152 字节。项目以工程校验器的 ASCII 转义 JSON 计算，上限 196608 字节。手写 JS 无法自动还原成积木。看到「工作区格式不正确」时，先确认 `workspace` 是上例所示的对象，且 `nodes` 是对象，不能把整个项目再次编码成字符串。

## 用 AI 生成项目

打开工作台的「AI 提示词」，写明触发时机、受影响的玩家、操作流程、存档要求与例外情况，再复制给 AI。要求它先核对接口，列出做不到和待验证的部分，最后交付 JSON。导入前先读源码，特别留意清空物品、权限修改、批量方块操作和全玩家事件。
