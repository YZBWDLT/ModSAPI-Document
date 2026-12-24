---
slug: /blocklysapi/api-formui-1
sidebar_position: 25
title: "FormUI · 1"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/formui.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 类 · Button

```text
[new] new Button(onCreate?: null, labelPaths?: any, buttonPath?: any)  创建按钮
[get] Button.buttonPath: any  按钮：读取按钮路径
[set] Button.buttonPath = any  按钮：设置按钮路径
[get] Button.labelPaths: any  按钮：读取标签路径
[set] Button.labelPaths = any  按钮：设置标签路径
[get] Button.onCreate: null  按钮：读取在创建
[set] Button.onCreate = null  按钮：设置在创建
```

## 类 · Control

```text
[static call] Control.register(identifier: string, controlPath: string, control: any): void  注册内置表单控件模板
[static call] Control.registerButton(identifier: string, path: string, options?: FormStyle): void  控制：注册按钮
[static call] Control.registerCustom(identifier: string, path: string, options?: FormStyle): void  控制：注册自定义
[static call] Control.registerDivider(identifier: string, path: string, options?: FormStyle): void  控制：注册分隔线
[static call] Control.registerDropdown(identifier: string, path: string, options?: FormStyle): void  控制：注册下拉选择
[static call] Control.registerGroup(identifier: string, path: string, options?: FormStyle): void  控制：注册组合
[static call] Control.registerLabel(identifier: string, path: string, options?: FormStyle): void  控制：注册标签
[static call] Control.registerListView(identifier: string, path: string, options?: FormStyle): void  控制：注册列表视角
[static call] Control.registerPanel(identifier: string, path: string, options?: FormStyle): void  注册固定面板
[static call] Control.registerScrollingPanel(identifier: string, path: string, options?: FormStyle): void  控制：注册滚动面板
[static call] Control.registerSlider(identifier: string, path: string, options?: FormStyle): void  控制：注册滑块
[static call] Control.registerTextfield(identifier: string, path: string, options?: FormStyle): void  控制：注册输入框
[static call] Control.registerToggle(identifier: string, path: string, options?: FormStyle): void  控制：注册开关
```

## 类 · ControlType

```text
[static get] ControlType.Button: "button"  控制类型：读取按钮
[static get] ControlType.Custom: "custom"  控制类型：读取自定义
[static get] ControlType.Divider: "divider"  控制类型：读取分隔线
[static get] ControlType.Dropdown: "dropdown"  控制类型：读取下拉选择
[static get] ControlType.Group: "group"  控制类型：读取组合
[static get] ControlType.Label: "label"  控制类型：读取标签
[static get] ControlType.ListView: "listview"  控制类型：读取列表视角
[static get] ControlType.Panel: "panel"  控制类型：读取面板
[static get] ControlType.ScrollingPanel: "scrolling_panel"  控制类型：读取滚动面板
[static get] ControlType.Slider: "slider"  控制类型：读取滑块
[static get] ControlType.Textfield: "textfield"  控制类型：读取输入框
[static get] ControlType.Toggle: "toggle"  控制类型：读取开关
```

## 类 · Custom

```text
[new] new Custom(onCreate?: null, onObservableUpdate?: null)  创建自定义
[get] Custom.onCreate: null  自定义：读取在创建
[set] Custom.onCreate = null  自定义：设置在创建
[get] Custom.onObservableUpdate: null  自定义：读取在可观察更新
[set] Custom.onObservableUpdate = null  自定义：设置在可观察更新
```

## 类 · Divider

```text
[new] new Divider(onCreate?: null)  创建分隔线
[get] Divider.onCreate: null  分隔线：读取在创建
[set] Divider.onCreate = null  分隔线：设置在创建
```

## 类 · Dropdown

```text
[new] new Dropdown(onCreate?: null, dropdownPath?: any, labelPaths?: any, boxLabelPaths?: any, itemLabelPaths?: any, contentPath?: any, itemControl?: any)  创建下拉选择
[get] Dropdown.boxLabelPaths: any  下拉选择：读取盒标签路径
[set] Dropdown.boxLabelPaths = any  下拉选择：设置盒标签路径
[get] Dropdown.contentPath: any  下拉选择：读取内容控件路径
[set] Dropdown.contentPath = any  下拉选择：设置内容控件路径
[get] Dropdown.dropdownPath: any  下拉选择：读取下拉选择路径
[set] Dropdown.dropdownPath = any  下拉选择：设置下拉选择路径
[get] Dropdown.itemControl: any  下拉选择：读取物品控制
[set] Dropdown.itemControl = any  下拉选择：设置物品控制
[get] Dropdown.itemLabelPaths: any  下拉选择：读取物品标签路径
[set] Dropdown.itemLabelPaths = any  下拉选择：设置物品标签路径
[get] Dropdown.labelPaths: any  下拉选择：读取标签路径
[set] Dropdown.labelPaths = any  下拉选择：设置标签路径
[get] Dropdown.onCreate: null  下拉选择：读取在创建
[set] Dropdown.onCreate = null  下拉选择：设置在创建
```

## 类 · FluentStyles

```text
[static get] FluentStyles.DangerBtn: "fluent:danger_button"  流畅样式：读取危险按钮
[static get] FluentStyles.DarkDangerBtn: "fluent:dark_danger_button"  流畅样式：读取深色危险按钮
[static get] FluentStyles.DarkDivider: "fluent:dark_divider"  流畅样式：读取深色分隔线
[static get] FluentStyles.DarkDropdown: "fluent:dark_dropdown"  流畅样式：读取深色下拉选择
[static get] FluentStyles.DarkHyperlinkBtn: "fluent:dark_hyperlink_button"  流畅样式：读取深色超链接按钮
[static get] FluentStyles.DarkLabel: "fluent:dark_label"  流畅样式：读取深色标签
[static get] FluentStyles.DarkListView: "fluent:dark_listview"  流畅样式：读取深色列表视角
[static get] FluentStyles.DarkNormalBtn: "fluent:dark_button"  流畅样式：读取深色普通按钮
[static get] FluentStyles.DarkOutlinedBtn: "fluent:dark_outlined_button"  流畅样式：读取深色描边按钮
[static get] FluentStyles.DarkPanel: "fluent:dark_panel"  流畅样式：读取深色面板
[static get] FluentStyles.DarkPrimaryBtn: "fluent:dark_primary_button"  流畅样式：读取深色主要按钮
[static get] FluentStyles.DarkSlider: "fluent:dark_slider"  流畅样式：读取深色滑块
[static get] FluentStyles.DarkTextfield: "fluent:dark_textfield"  流畅样式：读取深色输入框
[static get] FluentStyles.DarkToggle: "fluent:dark_toggle"  流畅样式：读取深色开关
[static get] FluentStyles.Divider: "fluent:divider"  流畅样式：读取分隔线
[static get] FluentStyles.Dropdown: "fluent:dropdown"  流畅样式：读取下拉选择
[static get] FluentStyles.HyperlinkBtn: "fluent:hyperlink_button"  流畅样式：读取超链接按钮
[static get] FluentStyles.Label: "fluent:label"  流畅样式：读取标签
[static get] FluentStyles.LightPanel: "fluent:light_panel"  流畅样式：读取光照面板
[static get] FluentStyles.ListView: "fluent:listview"  流畅样式：读取列表视角
[static get] FluentStyles.NormalBtn: "fluent:button"  流畅样式：读取普通按钮
[static get] FluentStyles.OutlinedBtn: "fluent:outlined_button"  流畅样式：读取描边按钮
[static get] FluentStyles.PrimaryBtn: "fluent:primary_button"  流畅样式：读取主要按钮
[static get] FluentStyles.Slider: "fluent:slider"  流畅样式：读取滑块
[static get] FluentStyles.Textfield: "fluent:textfield"  流畅样式：读取输入框
[static get] FluentStyles.Toggle: "fluent:toggle"  流畅样式：读取开关
```

## 类 · FlutterStyles

```text
[static get] FlutterStyles.DangerBtn: "flutter:danger_button"  灵动样式：读取危险按钮
[static get] FlutterStyles.DarkDangerBtn: "flutter:dark_danger_button"  灵动样式：读取深色危险按钮
[static get] FlutterStyles.DarkDivider: "flutter:dark_divider"  灵动样式：读取深色分隔线
[static get] FlutterStyles.DarkDropdown: "flutter:dark_dropdown"  灵动样式：读取深色下拉选择
[static get] FlutterStyles.DarkFilledBtn: "flutter:dark_filled_button"  灵动样式：读取深色填充按钮
[static get] FlutterStyles.DarkLabel: "flutter:dark_label"  灵动样式：读取深色标签
[static get] FlutterStyles.DarkListView: "flutter:dark_listview"  灵动样式：读取深色列表视角
[static get] FlutterStyles.DarkOutlinedBtn: "flutter:dark_outlined_button"  灵动样式：读取深色描边按钮
[static get] FlutterStyles.DarkPanel: "flutter:dark_panel"  灵动样式：读取深色面板
[static get] FlutterStyles.DarkSlider: "flutter:dark_slider"  灵动样式：读取深色滑块
[static get] FlutterStyles.DarkTextBtn: "flutter:dark_text_button"  灵动样式：读取深色文本按钮
[static get] FlutterStyles.DarkTextfield: "flutter:dark_textfield"  灵动样式：读取深色输入框
[static get] FlutterStyles.DarkToggle: "flutter:dark_toggle"  灵动样式：读取深色开关
[static get] FlutterStyles.DarkTonalBtn: "flutter:dark_tonal_button"  灵动样式：读取深色柔色按钮
[static get] FlutterStyles.Divider: "flutter:divider"  灵动样式：读取分隔线
[static get] FlutterStyles.Dropdown: "flutter:dropdown"  灵动样式：读取下拉选择
[static get] FlutterStyles.FilledBtn: "flutter:filled_button"  灵动样式：读取填充按钮
[static get] FlutterStyles.Label: "flutter:label"  灵动样式：读取标签
[static get] FlutterStyles.LightPanel: "flutter:light_panel"  灵动样式：读取光照面板
[static get] FlutterStyles.ListView: "flutter:listview"  灵动样式：读取列表视角
[static get] FlutterStyles.OutlinedBtn: "flutter:outlined_button"  灵动样式：读取描边按钮
[static get] FlutterStyles.Slider: "flutter:slider"  灵动样式：读取滑块
[static get] FlutterStyles.TextBtn: "flutter:text_button"  灵动样式：读取文本按钮
[static get] FlutterStyles.Textfield: "flutter:textfield"  灵动样式：读取输入框
[static get] FlutterStyles.Toggle: "flutter:toggle"  灵动样式：读取开关
[static get] FlutterStyles.TonalBtn: "flutter:tonal_button"  灵动样式：读取柔色按钮
```

## 类 · Form

```text
[call] Form.bindTemplate(name?: string | null): Form  内置表单：绑定界面模板
[call] Form.button(label: any, callbacks?: ((playerId: string) => void) | Record<string, (playerId: string) => void>, style?: FormStyle, params?: FormStyle, grid?: FormStyle): Form  表单：按钮
[call] Form.close(target?: FormTarget): void  内置表单：关闭
[static call] Form.create(title?: any, style?: FormStyle, theme?: string, grid?: FormStyle, layout?: FormStyle | false, root?: string | null): Form  创建内置表单
[call] Form.custom(params?: FormStyle, style?: FormStyle, grid?: FormStyle): Form  表单：自定义
[call] Form.dispose(): void  内置表单：关闭并释放
[call] Form.divider(style?: FormStyle, params?: FormStyle, grid?: FormStyle): Form  表单：分隔线
[call] Form.dropdown(label: any, items: {label: any; value: any}[], value: Observable, style?: FormStyle, params?: FormStyle, grid?: FormStyle): Form  表单：下拉选择
[call] Form.getShowingPlayers(): string[]  内置表单：获取显示玩家
[call] Form.group(children?: FormStyle, style?: FormStyle, params?: FormStyle, grid?: FormStyle): Form  表单：组合
[get] Form.identifier: string  表单：读取标识符
[set] Form.identifier = string  表单：设置标识符
[call] Form.isAnyShowing(): boolean  表单：是否任意值显示中
[call] Form.isShowing(playerId?: FormTarget): boolean  表单：是否显示中
[call] Form.label(text: any, style?: FormStyle, params?: FormStyle, grid?: FormStyle): Form  表单：标签
[call] Form.listview(label: any, items: any[] | Observable, value?: Observable | null, style?: FormStyle, params?: FormStyle, grid?: FormStyle): Form  表单：列表视图
[call] Form.show(target?: FormTarget, onClose?: (args: FormCloseArgs) => void): FormShowResult  内置表单：显示
[call] Form.slider(label: any, value: Observable, minValue?: any, maxValue?: any, step?: any, style?: FormStyle, params?: FormStyle, grid?: FormStyle): Form  表单：滑块
[call] Form.textfield(label: any, value: Observable, style?: FormStyle, params?: FormStyle, grid?: FormStyle): Form  表单：输入框
[call] Form.toggle(label: any, state: Observable, style?: FormStyle, params?: FormStyle, grid?: FormStyle): Form  表单：开关
[call] Form.toJsonUI(name: string): Promise<Record<string, any>>  内置表单：生成界面模板
```

## 类 · FormShowResult

```text
[type] FormShowResult  表单显示结果
[call] FormShowResult.onClose(callback?: ((args: FormCloseArgs) => void) | null): void  表单显示结果：在关闭
[get] FormShowResult.ready: Promise<void>  表单显示结果：读取就绪
```

## 类 · Group

```text
[new] new Group(controls?: any, onCreate?: null)  创建组合
[get] Group.controls: any  组合：读取控制
[set] Group.controls = any  组合：设置控制
[get] Group.onCreate: null  组合：读取在创建
[set] Group.onCreate = null  组合：设置在创建
```

## 类 · InnerStyles

```text
[static get] InnerStyles.fluent: typeof FluentStyles  内置样式：读取流畅
[static get] InnerStyles.flutter: typeof FlutterStyles  内置样式：读取灵动
[static get] InnerStyles.oreui: typeof OreUIStyles  内置样式：读取矿石界面
```

## 类 · Label

```text
[new] new Label(onCreate?: null)  创建标签
[get] Label.onCreate: null  标签：读取在创建
[set] Label.onCreate = null  标签：设置在创建
```

## 类 · ListView

```text
[new] new ListView(onCreate?: null, scrollingPanelPath?: any, labelPaths?: any, emptyLabelPath?: any, itemControl?: any, itemButtonPath?: any, itemLabelPaths?: any, selectedPath?: any)  创建列表视角
[get] ListView.emptyLabelPath: any  列表视角：读取空标签路径
[set] ListView.emptyLabelPath = any  列表视角：设置空标签路径
[get] ListView.itemButtonPath: any  列表视角：读取物品按钮路径
[set] ListView.itemButtonPath = any  列表视角：设置物品按钮路径
[get] ListView.itemControl: any  列表视角：读取物品控制
[set] ListView.itemControl = any  列表视角：设置物品控制
[get] ListView.itemLabelPaths: any  列表视角：读取物品标签路径
[set] ListView.itemLabelPaths = any  列表视角：设置物品标签路径
[get] ListView.labelPaths: any  列表视角：读取标签路径
[set] ListView.labelPaths = any  列表视角：设置标签路径
[get] ListView.onCreate: null  列表视角：读取在创建
[set] ListView.onCreate = null  列表视角：设置在创建
[get] ListView.scrollingPanelPath: any  列表视角：读取滚动面板路径
[set] ListView.scrollingPanelPath = any  列表视角：设置滚动面板路径
[get] ListView.selectedPath: any  列表视角：读取已选路径
[set] ListView.selectedPath = any  列表视角：设置已选路径
```

## 类 · Observable

```text
[static call] Observable.create(value: any): Observable  创建可观测变量
[call] Observable.dispose(): void  可观测变量：释放
[call] Observable.getData(): any  可观察：获取数据
[call] Observable.getValue(): any  可观察：获取值
[get] Observable.identifier: string  可观察：读取标识符
[set] Observable.identifier = string  可观察：设置标识符
[call] Observable.map(transform: (value: any) => any): Observable  可观测变量：创建派生值
[call] Observable.setData(value: any): void  可观察：设置数据
[call] Observable.setValue(value: any): void  可观测变量：设置值
[call] Observable.subscribe(callback: (value: any) => void): void  可观察：订阅
[call] Observable.unsubscribe(callback: (value: any) => void): void  可观察：取消订阅
[call] Observable.update(updater: (value: any) => any): void  可观察：更新
[call] Observable.watch(callback: (value: any) => void, immediate?: boolean): () => void  可观测变量：监听变化
```

## 类 · OreUIStyles

```text
[static get] OreUIStyles.DividerDark: "oreui:divider_dark"  矿石界面样式：读取分隔线深色
[static get] OreUIStyles.DividerIn: "oreui:divider_in"  矿石界面样式：读取分隔线进入
[static get] OreUIStyles.DividerLight: "oreui:divider_light"  矿石界面样式：读取分隔线光照
[static get] OreUIStyles.DividerOut: "oreui:divider_out"  矿石界面样式：读取分隔线退出
[static get] OreUIStyles.Dropdown: "oreui:dropdown"  矿石界面样式：读取下拉选择
[static get] OreUIStyles.GreenBtn: "oreui:green_btn_thin"  矿石界面样式：读取绿色按钮
[static get] OreUIStyles.GreenBtnBold: "oreui:green_btn"  矿石界面样式：读取绿色按钮粗边框
[static get] OreUIStyles.Label: "oreui:label"  矿石界面样式：读取标签
[static get] OreUIStyles.LightPanel: "oreui:light_panel_thin"  矿石界面样式：读取光照面板
[static get] OreUIStyles.ListView: "oreui:listview"  矿石界面样式：读取列表视角
[static get] OreUIStyles.NormalBtn: "oreui:normal_btn_thin"  矿石界面样式：读取普通按钮
[static get] OreUIStyles.NormalBtnBold: "oreui:normal_btn"  矿石界面样式：读取普通按钮粗边框
[static get] OreUIStyles.RedBtn: "oreui:red_btn_thin"  矿石界面样式：读取红色按钮
[static get] OreUIStyles.RedBtnBold: "oreui:red_btn"  矿石界面样式：读取红色按钮粗边框
[static get] OreUIStyles.Slider: "oreui:slider"  矿石界面样式：读取滑块
[static get] OreUIStyles.Textfield: "oreui:textfield"  矿石界面样式：读取输入框
```

## 类 · Panel

```text
[new] new Panel(contentPath?: any, titlePath?: any, closeBtnPath?: any)  创建固定面板描述
[get] Panel.closeBtnPath: any  面板：读取关闭按钮路径
[set] Panel.closeBtnPath = any  面板：设置关闭按钮路径
[get] Panel.contentPath: any  面板：读取内容控件路径
[set] Panel.contentPath = any  面板：设置内容控件路径
[get] Panel.titlePath: any  面板：读取标题控件路径
[set] Panel.titlePath = any  面板：设置标题控件路径
```

## 类 · Screen

```text
[static call] Screen.clearGrid(): void  屏幕：清除网格
[static call] Screen.closeAllForms(target?: FormTarget): void  关闭本次脚本的全部窗口
[static call] Screen.getDefaultStyle(controlType: string, defaultStyle?: FormStyle): FormStyle  屏幕：获取默认样式
[static call] Screen.getDefaultTheme(): string | null  屏幕：获取默认主题
[static call] Screen.getGrid(): FormStyle | null  屏幕：获取网格
[static call] Screen.setDefaultStyle(controlType: string, style: FormStyle): void  屏幕：设置默认样式
[static call] Screen.setDefaultTheme(name?: string | null): void  屏幕：设置默认主题
[static call] Screen.setGrid(columns?: number | number[], rows?: number | number[], gap?: number, padding?: number): void  屏幕：设置网格
```

## 类 · ScrollingPanel

```text
[new] new ScrollingPanel(onCreate?: null, scrollingPanelPath?: any, titlePath?: any, closeBtnPath?: any)  创建滚动面板
[get] ScrollingPanel.closeBtnPath: any  滚动面板：读取关闭按钮路径
[set] ScrollingPanel.closeBtnPath = any  滚动面板：设置关闭按钮路径
[get] ScrollingPanel.onCreate: null  滚动面板：读取在创建
[set] ScrollingPanel.onCreate = null  滚动面板：设置在创建
[get] ScrollingPanel.scrollingPanelPath: any  滚动面板：读取滚动面板路径
[set] ScrollingPanel.scrollingPanelPath = any  滚动面板：设置滚动面板路径
[get] ScrollingPanel.titlePath: any  滚动面板：读取标题控件路径
[set] ScrollingPanel.titlePath = any  滚动面板：设置标题控件路径
```

## 类 · Slider

```text
[new] new Slider(onCreate?: null, sliderPath?: any, labelPaths?: any, valuePaths?: any)  创建滑块
[get] Slider.labelPaths: any  滑块：读取标签路径
[set] Slider.labelPaths = any  滑块：设置标签路径
[get] Slider.onCreate: null  滑块：读取在创建
[set] Slider.onCreate = null  滑块：设置在创建
[get] Slider.sliderPath: any  滑块：读取滑块路径
[set] Slider.sliderPath = any  滑块：设置滑块路径
[get] Slider.valuePaths: any  滑块：读取值路径
[set] Slider.valuePaths = any  滑块：设置值路径
```

## 类 · Textfield

```text
[new] new Textfield(onCreate?: null, textfieldPath?: any, labelPaths?: any)  创建输入框
[get] Textfield.labelPaths: any  输入框：读取标签路径
[set] Textfield.labelPaths = any  输入框：设置标签路径
[get] Textfield.onCreate: null  输入框：读取在创建
[set] Textfield.onCreate = null  输入框：设置在创建
[get] Textfield.textfieldPath: any  输入框：读取输入框路径
[set] Textfield.textfieldPath = any  输入框：设置输入框路径
```

## 类 · Theme

```text
[static call] Theme.get(name: string): FormStyle  主题：获取
[static call] Theme.names(): string[]  主题：名称
[static call] Theme.register(name: string, styles: FormStyle, base?: string | null, replace?: boolean): void  主题：注册
[static call] Theme.unregister(name: string): void  主题：取消注册
```
