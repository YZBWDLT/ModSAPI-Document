---
title: 下载与使用示例
sidebar_label: 下载与使用示例
sidebar_position: 3
---

# 下载与使用示例

[下载示例包](/formui/FormUI-examples.zip) · [查看示例源码](https://github.com/YZBWDLT/ModSAPI-Document/tree/main/examples/FormUI) · [下载 FormUI](https://github.com/jincarrot/FormUI/archive/refs/heads/main.zip)

## 生成独立工程

分别解压两个压缩包。将 `FormUI-examples` 和 `FormUI-main` 放在同一级目录，在它们的上一级目录用 Python 3.8 或更新版本执行。

```console
python FormUI-examples/prepare.py FormUI-main FormUI-Demo
```

最后一个参数指定全新的输出目录。脚本复制库和示例，在新工程内合并 UI 清单及展示页材质。若目录已存在，换一个输出名即可。两个源目录都不会被改写。演示工程沿用库的包标识，请在单独的世界中只加载 `FormUI-Demo/behavior` 和 `FormUI-Demo/resource` 这一对包。

## 查看效果和源码

| 入口 | 效果 | 在演示工程中的位置 |
| --- | --- | --- |
| 聊天发送小写 `test` | [八页 React 展示](react.md#打开展示页)，含光影背景、交互、物品和字体 | `behavior/scripts/react_showcase/` |
| 攻击实体 | [Fluent 表单](test-examples.md)，包含滑块、开关、文本框和数据绑定 | `behavior/scripts/attack_form.py` |
| 在客户端调用 `react_example.show()` | 动态渲染采集进度，可用于学习[预编译](react-compiled.md) | `behavior/scripts/react_example.py` |
| 调用 `create_listview_form()` | [列表筛选与排序](compiled-forms.md) | `tools/examples/listview_form.py` |
| [在线 JSX 编辑器](/formui/react-ui/index.html) | 编辑 JSX 与 CSS，下载 JSON UI 和注册代码 | [JS 库用法](jsx.md) |

展示页与攻击事件只在演示工程注册。计数器和列表是独立的调用示例。在下文提到示例文件的编译命令中，请先切换到 `FormUI-Demo` 根目录。使用自己的组件时从 FormUI 源码目录执行即可。

## 开发辅助工具

示例工程的 `tools` 目录还包含风格生成器、预览脚本和字库工具。它们会写入当前工程的资源，按需使用。自定义字体见[字形图集](react-fonts.md)。常规界面发布只需业务脚本、库和对应资源。
