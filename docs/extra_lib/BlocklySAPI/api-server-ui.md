---
slug: /blocklysapi/api-server-ui
sidebar_position: 22
title: "@minecraft/server-ui"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/server-ui.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 类 · ActionFormData

```text
[new] new ActionFormData()  创建按钮表单
[call] ActionFormData.body(bodyText: RawMessage | string): ActionFormData  按钮表单：主体
[call] ActionFormData.button(text: RawMessage | string, iconPath?: string): ActionFormData  按钮表单：按钮
[call] ActionFormData.divider(): ActionFormData  按钮表单：分隔线
[call] ActionFormData.header(text: RawMessage | string): ActionFormData  按钮表单：小标题
[call] ActionFormData.label(text: RawMessage | string): ActionFormData  按钮表单：标签
[call] ActionFormData.show(player: Player): Promise<ActionFormResponse>  按钮表单：显示
[call] ActionFormData.title(titleText: RawMessage | string): ActionFormData  按钮表单：标题
```

## 类 · ActionFormResponse

```text
[type] ActionFormResponse  操作表单响应
[get] ActionFormResponse.selection: number  操作表单响应：读取选中项
```

## 类 · FormRejectError

```text
[type] FormRejectError  表单拒绝错误
[get] FormRejectError.reason: FormRejectReason  表单拒绝错误：读取原因
[set] FormRejectError.reason = FormRejectReason  表单拒绝错误：设置原因
```

## 类 · FormResponse

```text
[type] FormResponse  表单响应
[get] FormResponse.cancelationReason: FormCancelationReason  表单响应：读取取消原因
[get] FormResponse.canceled: boolean  表单响应：读取已取消
```

## 类 · MessageFormData

```text
[new] new MessageFormData()  创建双按钮消息表单
[call] MessageFormData.body(bodyText: RawMessage | string): MessageFormData  双按钮消息表单：主体
[call] MessageFormData.button1(text: RawMessage | string): MessageFormData  双按钮消息表单：按钮1
[call] MessageFormData.button2(text: RawMessage | string): MessageFormData  双按钮消息表单：按钮2
[call] MessageFormData.show(player: Player): Promise<MessageFormResponse>  双按钮消息表单：显示
[call] MessageFormData.title(titleText: RawMessage | string): MessageFormData  双按钮消息表单：标题
```

## 类 · MessageFormResponse

```text
[type] MessageFormResponse  消息表单响应
[get] MessageFormResponse.selection: number  消息表单响应：读取选中项
```

## 类 · ModalFormData

```text
[new] new ModalFormData()  创建自定义表单
[call] ModalFormData.divider(): ModalFormData  自定义表单：分隔线
[call] ModalFormData.dropdown(label: RawMessage | string, items: (RawMessage | string)[], dropdownOptions?: ModalFormDataDropdownOptions): ModalFormData  自定义表单：添加下拉选择
[call] ModalFormData.header(text: RawMessage | string): ModalFormData  自定义表单：小标题
[call] ModalFormData.label(text: RawMessage | string): ModalFormData  自定义表单：标签
[call] ModalFormData.show(player: Player): Promise<ModalFormResponse>  自定义表单：显示
[call] ModalFormData.slider(label: RawMessage | string, minimumValue: number, maximumValue: number, sliderOptions?: ModalFormDataSliderOptions): ModalFormData  自定义表单：滑块
[call] ModalFormData.submitButton(submitButtonText: RawMessage | string): ModalFormData  自定义表单：提交按钮
[call] ModalFormData.textField(label: RawMessage | string, placeholderText: RawMessage | string, textFieldOptions?: ModalFormDataTextFieldOptions): ModalFormData  自定义表单：文本字段
[call] ModalFormData.title(titleText: RawMessage | string): ModalFormData  自定义表单：标题
[call] ModalFormData.toggle(label: RawMessage | string, toggleOptions?: ModalFormDataToggleOptions): ModalFormData  自定义表单：开关
```

## 类 · ModalFormResponse

```text
[type] ModalFormResponse  自定义表单响应
[get] ModalFormResponse.formValues: (boolean | number | string | undefined)[]  自定义表单响应：读取表单值
```

## 类 · UIManager

```text
[type] UIManager  界面管理器
[call] UIManager.closeAllForms(player: Player): void  界面管理器：关闭全部表单
```

## 接口 · ModalFormDataDropdownOptions

```text
[object] ModalFormDataDropdownOptions = { defaultValueIndex?: number, tooltip?: RawMessage | string }  构造自定义表单数据下拉选择选项
[get] ModalFormDataDropdownOptions.defaultValueIndex: number  自定义表单数据下拉选择选项：读取默认值下标
[set] ModalFormDataDropdownOptions.defaultValueIndex = number  自定义表单数据下拉选择选项：设置默认值下标
[get] ModalFormDataDropdownOptions.tooltip: RawMessage | string  自定义表单数据下拉选择选项：读取悬浮提示
[set] ModalFormDataDropdownOptions.tooltip = RawMessage | string  自定义表单数据下拉选择选项：设置悬浮提示
```

## 接口 · ModalFormDataSliderOptions

```text
[object] ModalFormDataSliderOptions = { defaultValue?: number, tooltip?: RawMessage | string, valueStep?: number }  构造自定义表单数据滑块选项
[get] ModalFormDataSliderOptions.defaultValue: number  自定义表单数据滑块选项：读取默认值
[set] ModalFormDataSliderOptions.defaultValue = number  自定义表单数据滑块选项：设置默认值
[get] ModalFormDataSliderOptions.tooltip: RawMessage | string  自定义表单数据滑块选项：读取悬浮提示
[set] ModalFormDataSliderOptions.tooltip = RawMessage | string  自定义表单数据滑块选项：设置悬浮提示
[get] ModalFormDataSliderOptions.valueStep: number  自定义表单数据滑块选项：读取值步长
[set] ModalFormDataSliderOptions.valueStep = number  自定义表单数据滑块选项：设置值步长
```

## 接口 · ModalFormDataTextFieldOptions

```text
[object] ModalFormDataTextFieldOptions = { defaultValue?: string, tooltip?: RawMessage | string }  构造自定义表单数据文本字段选项
[get] ModalFormDataTextFieldOptions.defaultValue: string  自定义表单数据文本字段选项：读取默认值
[set] ModalFormDataTextFieldOptions.defaultValue = string  自定义表单数据文本字段选项：设置默认值
[get] ModalFormDataTextFieldOptions.tooltip: RawMessage | string  自定义表单数据文本字段选项：读取悬浮提示
[set] ModalFormDataTextFieldOptions.tooltip = RawMessage | string  自定义表单数据文本字段选项：设置悬浮提示
```

## 接口 · ModalFormDataToggleOptions

```text
[object] ModalFormDataToggleOptions = { defaultValue?: boolean, tooltip?: RawMessage | string }  构造自定义表单数据开关选项
[get] ModalFormDataToggleOptions.defaultValue: boolean  自定义表单数据开关选项：读取默认值
[set] ModalFormDataToggleOptions.defaultValue = boolean  自定义表单数据开关选项：设置默认值
[get] ModalFormDataToggleOptions.tooltip: RawMessage | string  自定义表单数据开关选项：读取悬浮提示
[set] ModalFormDataToggleOptions.tooltip = RawMessage | string  自定义表单数据开关选项：设置悬浮提示
```

## 枚举 · FormCancelationReason

```text
[enum] FormCancelationReason.UserBusy: FormCancelationReason  表单取消原因：用户忙碌
[enum] FormCancelationReason.UserClosed: FormCancelationReason  表单取消原因：用户已关闭
```

## 枚举 · FormRejectReason

```text
[enum] FormRejectReason.MalformedResponse: FormRejectReason  表单拒绝原因：格式错误响应
[enum] FormRejectReason.PlayerQuit: FormRejectReason  表单拒绝原因：玩家退出
[enum] FormRejectReason.ServerShutdown: FormRejectReason  表单拒绝原因：服务端关闭
```

## 变量 · uiManager

```text
[global] uiManager: UIManager  界面管理器
```
