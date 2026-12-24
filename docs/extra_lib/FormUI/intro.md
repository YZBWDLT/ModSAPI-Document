---
title: FormUI
sidebar_label: FormUI
sidebar_position: 1
---

# FormUI

FormUI 是网易《我的世界》ModSDK 的 Python 界面库。它包含行为包、资源包和开发时使用的编译工具。可以单独接入模组，不需要安装 ModSAPI。

[源码仓库](https://github.com/jincarrot/FormUI) · [快速接入](quickstart.md) · [示例工程](examples.md) · [MITNC-1.0 许可协议](https://github.com/jincarrot/FormUI/blob/main/LICENSE)

## 选择开发方式

| 你的界面 | 从这里开始 |
| --- | --- |
| 客户端设置、服务端菜单、玩家间同步的表单 | [Form 与 Observable](api-design.md) |
| 背包、筛选列表、网格布局或自定义控件 | [ListView](listview.md) · [主题和网格](themes-grid.md) · [组合控件](group-controls.md) |
| 组件状态、自绘文字、物品、CSS 布局、动画和着色器 | [FormUI React](react.md) |
| 减少进入页面时逐个创建控件的开销 | [预编译 React 组件](react-compiled.md) · [预编译表单](compiled-forms.md) |
| 已有 JSX、TSX 和 CSS | [用 Skill 移植到 Python](skill-usage.md) · [JSX 转换库](jsx.md) |

## 开发与发布

开发过程中可以直接通过 `React.show()` 查看组件。发布时推荐预编译。工具在桌面 Python 中载入同一个组件，按指定的尺寸和交互状态统计所需控件，把模板写入 JSON UI，并转换本地图片。游戏端继续使用原 Python 文件处理状态、布局、动画和事件。屏幕尺寸变化、文本换行和新增数据仍可触发动态补建。

FormUI React 实现了常用的 HTML、CSS 和组件接口。涉及浏览器专用行为或第三方组件的 JavaScript 逻辑时，先核对[样式和交互支持范围](react.md)，再决定哪些部分需要移植。

## 与 ModSAPI.ui 的关系

本站同时收录了 ModSAPI 内置的界面模块。已有 `client.ui`、`system.ui` 或 `from ModSAPI.ui import Form` 的项目，请参阅 [ModSAPI.ui 接口](../../packs/ui/intro.md)和[界面管理教程](../../packs/guides/managed-ui.md)。本节以下页面采用独立库的导入路径和玩家参数。

## 许可

FormUI 采用 MITNC-1.0（MIT + NO CLAUDE）。除协议第 2 条列明的 Anthropic 等排除对象外，获许可者可商用、修改和收费分发。再分发时须保留版权声明、许可声明与第 2 条，衍生作品也受该条约束。第三方资源遵循各自的许可。
