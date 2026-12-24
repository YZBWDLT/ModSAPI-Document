# FormUI 示例工程

[下载示例包](https://modsapi.nekoawa.com/formui/FormUI-examples.zip) · [下载 FormUI](https://github.com/jincarrot/FormUI/archive/refs/heads/main.zip) · [完整文档](https://modsapi.nekoawa.com/docs/extra_lib/FormUI/intro/)

示例包只含演示脚本、演示资源和辅助工具。将两个压缩包分别解压，用 Python 3.8 或更高版本运行下列命令。第一个参数指向含有 `behavior`、`resource` 和 `tools` 的 FormUI 源码目录。第二个参数是一个全新的输出目录。

```console
python prepare.py ../FormUI-main ../FormUI-Demo
```

脚本只在新工程中替换示例入口、补充材质和 UI 清单。把新工程的行为包和资源包一起加载到一个独立的世界。示例沿用库的包标识，同一个世界只启用这一份。

- 聊天发送 `test` 打开光影、动画、控件、物品和字体展示页。源码在 `behavior/scripts/react_showcase/`。
- 攻击实体会在 HUD 上显示 Fluent 表单。源码在 `behavior/scripts/attack_form.py` 和 `attack_client.py`。
- 采集计数器在 `behavior/scripts/react_example.py`。列表工厂在 `tools/examples/listview_form.py`，这两个示例供单独调用。
- `tools/generate_*.py`、`react_symbols.py` 和 `preview_*.py` 用于维护字库和样式。常规编译不依赖这些工具。

示例采用 [MITNC-1.0 许可协议](LICENSE)。库内第三方资源遵循其原有授权。
