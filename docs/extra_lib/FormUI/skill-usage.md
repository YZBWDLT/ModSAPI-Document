---
title: 用 Skill 编写界面
sidebar_label: 用 Skill 编写界面
sidebar_position: 19
---

# 用 Skill 编写界面

FormUI 仓库的 `.agents/skills/` 包含两个 Skill。可以直接在仓库中使用，或将所需的完整目录复制到宿主工程的 `.agents/skills/`。保留 `SKILL.md`、`references` 和 `agents` 的相对路径。使用编译功能还需要在本机保留匹配版本的 FormUI 与 `tools`。

## 组合表单

[netease-formui](https://github.com/jincarrot/FormUI/tree/main/.agents/skills/netease-formui) 适用于表单控件、Observable、主题、网格、Custom 和客户端或服务端的调用方式。描述业务时写明运行端、触发时机、目标玩家和数据来源。

> 使用 $netease-formui 编写客户端设置面板。界面初始化完成后，由现有菜单按钮打开。使用 Fluent 深色主题，滑块和文字共享音量值，点击保存时调用现有的 saveSettings 函数。

## JSX、TSX 与 Python 预编译

[formui-react-compile](https://github.com/jincarrot/FormUI/tree/main/.agents/skills/formui-react-compile) 用于把 React 界面移植为 Python 组件，或直接编译已有 Python 组件。将入口、样式表、依赖和本地图像提供给助手，指定输出资源包。Skill 中的 [usage.md](https://github.com/jincarrot/FormUI/blob/main/.agents/skills/formui-react-compile/references/usage.md) 包含函数和类两种写法。

> 使用 $formui-react-compile 将 web/Counter.jsx 和 web/styles.css 移植到 behavior/scripts/counter.py。保留计数状态、点击回调和自绘文字。用 fui_counter 作为命名空间，采样初始状态和点击 #add 后的状态，生成 JSON UI 并给出注册代码。标明需要单独处理的浏览器 API。

工具直接编译 Python 模块。JSX 或 TSX 的移植由助手完成。已有 Python 组件时，只需指定组件文件、入口名、样式和资源目录。检查生成的界面清单、纹理路径和注册名，再按[接入步骤](quickstart.md)加载。
