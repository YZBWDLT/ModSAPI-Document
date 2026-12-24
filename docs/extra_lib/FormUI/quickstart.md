---
title: 快速接入
sidebar_label: 快速接入
sidebar_position: 2
---

# 快速接入

[下载 FormUI](https://github.com/jincarrot/FormUI/archive/refs/heads/main.zip)。解压后的根目录包含 `behavior`、`resource`、`tools` 与 `.agents/skills`。想先看效果，可以直接[组装独立示例工程](examples.md)。

## 接入行为包和资源包

新项目可使用仓库的两份包作为起点。库的 `behavior/scripts/modMain.py` 在客户端和服务端初始化时导入公开入口，不会自动打开任何界面。

合并到已有模组时，先保留宿主的清单、包标识和系统入口，然后按下表合并相应内容。

| 内容 | 放置方式 |
| --- | --- |
| `behavior/scripts/FormUI/` | 放在宿主脚本包内。此处假定与调用它的模块同级 |
| `behavior/entities/client_entities/` | 合并配套实体定义。编号实体用于 React 自绘文字和图形 |
| `resource/ui/`、`resource/textures/` | 合并 UI 模板、贴图及字库。把 `_ui_defs.json` 的 `ui_defs` 条目追加到宿主同名数组，避免重复 |
| `entity`、`models`、`render_controllers`、`shaders`、`materials` | 保持资源包相对路径。已有材质文件时，将同版本库的材质定义合入宿主，保留原有项 |
| `tools/`、`.agents/` | 在开发机保留即可 |

分别在宿主的客户端和服务端初始化函数中导入一次公开入口。使用独立库自带的入口时已包含这一步。导入路径随脚本所在的包调整，整个项目保持相同前缀。

```python
from .FormUI import lib
```

## 用表单绑定状态

把下面的代码放在客户端业务模块中，在 FormUI 已处理 `UiInitFinished` 后调用 `showCounter()`。按钮与文字共用同一份状态。

```python
# -*- coding: utf-8 -*-
from .FormUI.lib import Form, Observable


def showCounter():
    count = Observable.create(0)
    form = Form.create('采集统计', theme='fluent-dark')
    form.label(count.map(lambda value: '已采集 %d 个' % value))
    form.button('采集', lambda playerId: count.update(lambda value: value + 1))
    form.button('完成', lambda playerId: form.close(playerId))
    form.show()
    return form
```

服务端可在自己的系统就绪后构建表单，显示时传入目标玩家的 `playerId`。独立库服务端的 `form.show()` 默认面向全部在线玩家。按钮回调收到触发者的 ID。详见[表单与状态](api-design.md)。

## 用 React 编写同一个计数器

在库根目录的 `behavior/scripts/counter.py` 保存以下内容。组件模块同样会被桌面编译器导入，把游戏接口调用留在业务回调中。

```python
# -*- coding: utf-8 -*-
from .FormUI import react as React


class Counter(React.UI):
    css = u'.action { padding: 8px; background: #3c8527; color: white; }'

    def render(self, props):
        count, setCount = React.useState(props.get('initial', 0))

        def add(event):
            setCount(lambda old: old + 1)

        return React.h('button', {'className': 'action', 'id': 'add', 'onClick': add},
                       u'已采集 %d 个' % count)
```

在仓库根目录用桌面 Python 3 运行。这里顺序传入源文件、组件名和 JSON UI 命名空间。

```console
python -B tools/compile_react.py behavior/scripts/counter.py Counter fui_counter --click "#add"
```

工具生成 `resource/ui/formui_generated/react/fui_counter.json` 并更新 `resource/ui/_ui_defs.json`。发布时同时携带原组件模块和更新后的资源包。另有本地图片时，还要带上生成的纹理目录。

```python
from .FormUI import react as React
from .counter import Counter

# 客户端 UI 就绪后注册
React.registerUI('Counter', 'fui_counter', controller=Counter)

# 在业务事件中打开
root = React.showUI('Counter', isHud=False, props={'initial': 2})
# 挂载完成后可用 root.getElementById('add') 查询按钮
# 关闭时调用 React.closeUI('Counter')
```

`Counter` 是业务侧注册名，`fui_counter` 必须与编译命令保持一致。使用 HUD 时传 `isHud=True`。自定义 CSS、图片路径、视口采样和动画时间见[编译说明](react-compiled.md)。
