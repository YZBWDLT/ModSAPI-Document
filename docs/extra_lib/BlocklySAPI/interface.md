---
slug: /blocklysapi/interface
sidebar_position: 3
title: "FormUI React 与 OreUI"
---


游戏内可直接写 JSX。BlocklySAPI 在脚本端处理组件和状态，客户端 FormUI 渲染布局、文字与交互。默认使用 OreUI。常用组件从 `OreUI` 上取，Hook 从 `React` 上取。样式已随模组提供，使用内置主题无需导入 CSS 文件。

## 有状态的独立窗口

这段源码可以直接粘贴到 JS 编辑器。点击按钮改变数量，关闭时卸载当前窗口。

```jsx
const { Modal, Button } = OreUI;
function Supplies() {
    const [n, set] = React.useState(1);
    return <Modal open className="supplies">
        <header>远行补给</header>
        <p>计划携带 {n} 组火把，共 {n * 64} 支</p>
        <Button disabled={n >= 9} onClick={() => set(v => v + 1)}>增加一组</Button>
        <Button color="secondary" onClick={() => set(1)}>重置</Button>
        <Button color="secondary" onClick={() => root.close()}>关闭</Button>
    </Modal>;
}
const css = " .supplies { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:90%; max-width:275px; margin:0; padding:8px; display:flex; flex-direction:column; gap:4px; background:#48494a; color:white; --ore-size-unit:1.25px; }";
const root = React.show(<Supplies />, css);
await root.ready;
```

- `React.show(element, css, options)` 返回该窗口的根对象。可只传 element，或用第二个参数传包含 css 的选项对象。`options.target` 可为目标在线玩家。
- `root.render(element)` 更新已有根。切换页签时优先改组件状态，列表使用稳定 key。避免每帧卸载再创建整个界面。
- `root.close()` 和 `root.unmount()` 都能关闭窗口。用 `onClose` 响应玩家正常关闭。在组件的 useEffect 返回清理函数，释放计时器或监听。重要数据在操作成功时保存，不能指望换脚本时一定执行窗口关闭回调。
- 需要多步流程时尽量复用同一根，避免在关闭堆栈时马上重开。确需新建时先挂载新窗口，等一刻，再关闭旧窗口。
- 列表限定高度并使用 `OreUI.Scrollbar`。预留关闭入口，标题、控件和按钮适应不同屏幕大小。CSS 支持取决于 FormUI，不应假设所有浏览器特性都可用。

## 事件数据

| 控件 | 推荐写法 |
| --- | --- |
| Button | `onClick={() => setOpen(true)}`，不要在渲染阶段执行点击函数 |
| Textfield | `defaultValue="" onInput={e => draft.current = e.target.value}`，draft 来自 useRef |
| Switch、Checkbox | `checked={on} onChange={e => setOn(e.target.checked)}` |
| Slider | `min={1} max={16} step={1} defaultValue={1} onInput={e => setN(Number(e.target.value))}` |
| Item | `identifier="minecraft:compass" width={18} height={18}` |

滑块的 onInput 跟随步进变化，onChange 适合松手后保存。输入框使用受控 value 时，须在输入回调里更新状态。JSX 中不能直接渲染游戏实体，显示名称、数字等可序列化数据即可。避免每次输入都触发持久化或全量计算。

## 挂到 HUD

`combineUI` 会挂在调用时的顶层界面。下面预留五秒让玩家关闭编辑器。独立窗口适合需要键鼠操作的复杂表单，HUD 适合少量信息和快捷操作。

```jsx
player.sendMessage("五秒内返回游戏画面，点按钮隐藏提示。");
await mc.wait(100);
const root = React.show(
    <OreUI.Button onClick={() => root.close()}>隐藏提示</OreUI.Button>,
    {combineUI: true, width: 100, height: 30, offset: [0, -55]}
);
```

功能库中的「潮汐生存仪表」使用自绘样式，展示相同的渲染器如何制作非 OreUI 界面。

## 另外两种表单

- 传统 FormUI 使用 `Form.create("标题", {}, "oreui")`，通过 `Observable.create(initial)` 绑定数据，然后 `form.show(player)`。详见 [FormUI 签名](https://modsapi.nekoawa.com/blocklysapi/formui.txt)。
- 需要游戏原生按钮表单时可以使用 `new ActionFormData()`，通过 `await form.show(player)` 获取回应，先判断 `result.canceled`。已有其他界面占用时可能被取消。见 [server-ui 签名](https://modsapi.nekoawa.com/blocklysapi/server-ui.txt)。

[React API](https://modsapi.nekoawa.com/blocklysapi/react.txt) · [OreUI 组件和属性](https://modsapi.nekoawa.com/blocklysapi/oreui.txt) · [完整示例](https://modsapi.nekoawa.com/blocklysapi/examples.txt)
