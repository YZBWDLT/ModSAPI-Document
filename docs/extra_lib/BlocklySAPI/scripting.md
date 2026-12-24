---
slug: /blocklysapi/scripting
sidebar_position: 2
title: "运行、事件和存档"
---


## 入口与指令

工作台直接执行顶层 JS，支持顶层 `await`。一般写一段顶层代码即可。普通的 `function run() {}` 仅声明函数。主槽位中的具名导出函数声明 `export function run(player) {}` 或 `export async function run(player) {}` 会在顶层代码结束后自动调用一次。不要再手动调用。始终通过 `input()` 获取指令输入。

```text
/blockly <codeId> [input]
/blockly <target> <codeId> [input]
```

玩家省略目标时以自己身份运行。命令方块请显式选择目标，如 `/blockly @p 1 north`。槽位号为 1 至 2147483647 的整数。每个被选玩家各自执行一份，`player` 指当前目标，`input()` 返回本次输入或空字符串。多词参数可加英文双引号。世界共享的是已保存的槽位内容，未保存的修改不参与指令执行。授权玩家可以主动编辑和执行，指令指定的运行对象不必有工作台权限。勿把执行对象当成指令来源或管理员。

```js
const raw = input().trim();
if (!/^[1-9][0-9]?$/.test(raw)) {
    player.sendMessage("请传入 1 到 99 的整数，例如 /blockly 1 5");
} else {
    const seconds = Number(raw);
    await mc.wait(seconds * 20);
    player.sendMessage("时间到了！");
}
```

每位玩家同时只有一个运行会话。执行另一个槽位将停止自己之前运行的脚本。同一世界同时最多 16 个玩家会话。多人投票等玩法建议让参与者自行进入，不要为打开一个公共界面而覆盖其他玩家正在运行的脚本。

## 可用模块

| 模块 | 版本 | 常用入口 |
| --- | --- | --- |
| @minecraft/server | 2.4.0 | world、system、ItemStack、GameMode |
| @minecraft/server-ui | 2.0.0 | ActionFormData、ModalFormData、MessageFormData |
| @minecraft/math | 2.4.1 | Vector3Utils |
| FormUI | 项目内置 | Form、Observable、FormUI.React |
| react、@oreui-web/react | 项目内置 | React、useState、OreUI.Button |

常用对象与类已注入，可以直接引用。需要消除歧义时，在文件顶层静态导入。只有类型声明的接口无法用 `new` 构造。脚本不能调用网页 DOM、Node 文件系统或任意第三方 npm 包。原生表单没有 `CustomForm`，自定义布局见 [FormUI React](/docs/blocklysapi/interface/)。

## 事件与停止

公开聊天来自网易 ModSDK 转发。`world.afterEvents.chatSend` 只提供事后通知，`sender` 为发言玩家，`message` 为文本，`targets` 为 undefined。无法取消、替换消息，也无法读取私聊。聊天指令会公开显示，别用它传递秘密。

```js
const chat = world.afterEvents.chatSend;
function onMessage({ sender, message }) {
    if (sender.id !== player.id || message.trim() !== "坐标") return;
    const { x, y, z } = sender.location;
    sender.sendMessage([x, y, z].map(Math.floor).join(" "));
    chat.unsubscribe(onMessage);
}
chat.subscribe(onMessage);
player.sendMessage("在公开聊天中发送一次「坐标」即可查询自己的位置。");
```

其他可用事件见[服务器模块](https://modsapi.nekoawa.com/blocklysapi/server.txt)。对允许取消的事前事件，须在同步回调中设置 `event.cancel`。只读阶段需要改世界时，先记下必要数据，再用 `system.run` 延后修改。

```js
let remaining = 5;
const task = system.runInterval(() => {
    player.onScreenDisplay.setActionBar("倒计时 " + remaining);
    if (--remaining === 0) system.clearRun(task);
}, 20);
```

通常每秒 20 刻，卡顿时实际时长会变化。循环工作分批处理，避免每刻遍历整张地图。脚本有调度任务与事件订阅数量限制，各最多 128 个。停止时清理托管的任务、监听与界面。关闭窗口并不会自动清除窗口之外注册的所有任务。若回调持有玩家或容器，使用前重新确认有效性。

## 三个存档位置

- `world.getDynamicProperty` 与 `world.setDynamicProperty` 适合世界共享记录，例如全服投票。每次写入前重新读取最新值，避免用旧窗口状态覆盖他人的更改。
- `player.getDynamicProperty` 与 `player.setDynamicProperty` 适合个人进度。复杂对象先 JSON 序列化，读取时检查类型、版本和格式。
- `await localStorage.getItem(key)` 用于本机玩家偏好。同一世界、同一设备、同一玩家的各槽位共享键名。异步写入、移除和列举分别使用 `setItem`、`removeItem`、`keys`。缺失键返回 null。键长 1 至 64，值最长 4096，均按 UTF-16 代码单元计算。最多 128 项，转义后的 ASCII JSON 总计 64 KiB。使用项目前缀，避免 `clear()` 删除其他槽位的数据。客户端数据不能决定权限和资产。

```js
const key = "journey:count";
const last = player.getDynamicProperty(key);
const count = (typeof last === "number" ? last : 0) + 1;
player.setDynamicProperty(key, count);
player.sendMessage("这是第 " + count + " 次运行。");
```

## 复用槽位

先将下段保存到槽位 1。

```js
export function formatPos(p) {
    return [p.x, p.y, p.z].map(Math.floor).join(" ");
}
```

再在另一个槽位运行下面的脚本。

```js
import { formatPos } from "blockly/1";
player.sendMessage(formatPos(player.location));
```

依赖槽位的顶层代码会执行，导入时不会自动调用库中的导出入口。避免双向依赖、自导入、动态 import 和在库顶层重复注册监听。
