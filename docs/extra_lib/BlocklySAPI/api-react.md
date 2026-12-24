---
slug: /blocklysapi/api-react
sidebar_position: 27
title: "react"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/react.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 类 · Component

```text
[static get] React.Component: any  组件基类
```

## 类 · PureComponent

```text
[static get] React.PureComponent: any  纯组件基类
```

## 类 · ReactRoot

```text
[call] ReactRoot.close(): void  关闭组件窗口
[get] ReactRoot.mounted: boolean  窗口是否已挂载
[get] ReactRoot.ready: Promise<void>  等待窗口就绪
[call] ReactRoot.render(element: any): ReactRoot  更新组件窗口
[call] ReactRoot.unmount(): void  卸载组件窗口
```

## 函数 · cache

```text
[static call] React.cache(fn: any): any  缓存函数
```

## 函数 · cacheSignal

```text
[static call] React.cacheSignal(): any  读取缓存信号
```

## 函数 · cloneElement

```text
[static call] React.cloneElement(element: any, props?: any, children?: any): any  复制元素
```

## 函数 · createContext

```text
[static call] React.createContext(defaultValue: any): any  创建上下文
```

## 函数 · createElement

```text
[function] createElement(type: any, props?: any, element?: any): any  创建组件节点
[static call] React.createElement(type: any, props?: any, element?: any): any  创建组件节点
```

## 函数 · createRef

```text
[static call] React.createRef(): any  创建引用
```

## 函数 · createRoot

```text
[function] createRoot(options?: any): ReactRoot  创建组件窗口
[static call] React.createRoot(options?: any): ReactRoot  创建组件窗口
```

## 函数 · forwardRef

```text
[static call] React.forwardRef(render: any): any  转发引用
```

## 函数 · html

```text
[static call] React.html(source: string, handlers?: any): any  创建网页片段
```

## 函数 · isValidElement

```text
[static call] React.isValidElement(value: any): any  判断是否为元素
```

## 函数 · lazy

```text
[static call] React.lazy(load: any): any  延迟加载组件
```

## 函数 · memo

```text
[static call] React.memo(component: any, compare?: any): any  缓存组件
```

## 函数 · render

```text
[static call] React.render(element: any, options?: any): ReactRoot  显示组件界面
```

## 函数 · renderApp

```text
[function] renderApp(element: any, options?: any): ReactRoot  显示组件界面
```

## 函数 · show

```text
[static call] React.show(element: any, css?: string, options?: any): ReactRoot  显示样式和动画界面
```

## 函数 · startTransition

```text
[static call] React.startTransition(action: any): any  启动过渡
```

## 变量 · Children

```text
[static get] React.Children: any  子节点工具
```

## 变量 · version

```text
[static get] React.version: any  版本号
```

## 组件 · Activity

```text
[static get] React.Activity: any  活动区域
```

## 组件 · Fragment

```text
[static get] React.Fragment: any  片段
```

## 组件 · Profiler

```text
[static get] React.Profiler: any  性能分析器
```

## 组件 · StrictMode

```text
[static get] React.StrictMode: any  严格模式
```

## 组件 · Suspense

```text
[static get] React.Suspense: any  等待边界
```

## Hook · unstable_useCacheRefresh

```text
[static call] React.unstable_useCacheRefresh(): any  获取刷新缓存函数
```

## Hook · use

```text
[static call] React.use(resource: any): any  读取资源
```

## Hook · useActionState

```text
[static call] React.useActionState(action: any, initialState: any, permalink?: any): any  管理操作状态
```

## Hook · useCallback

```text
[function] useCallback(fn: () => any, deps?: any[]): any  缓存回调函数
[static call] React.useCallback(fn: () => any, deps?: any[]): any  缓存回调函数
```

## Hook · useContext

```text
[static call] React.useContext(context: any): any  读取上下文
```

## Hook · useDebugValue

```text
[static call] React.useDebugValue(value: any, format?: any): any  显示调试值
```

## Hook · useDeferredValue

```text
[static call] React.useDeferredValue(value: any, initialValue?: any): any  延迟更新值
```

## Hook · useEffect

```text
[function] useEffect(fn: () => any, deps?: any[]): void  管理组件副作用
[static call] React.useEffect(fn: () => any, deps?: any[]): void  管理组件副作用
```

## Hook · useEffectEvent

```text
[static call] React.useEffectEvent(callback: any): any  创建副作用事件
```

## Hook · useId

```text
[static call] React.useId(): any  生成稳定标识
```

## Hook · useImperativeHandle

```text
[static call] React.useImperativeHandle(ref: any, createHandle: any, deps?: any): any  自定义引用
```

## Hook · useInsertionEffect

```text
[static call] React.useInsertionEffect(effect: any, deps?: any): any  注册插入副作用
```

## Hook · useLayoutEffect

```text
[static call] React.useLayoutEffect(effect: any, deps?: any): any  注册布局副作用
```

## Hook · useMemo

```text
[function] useMemo(fn: () => any, deps?: any[]): any  缓存计算结果
[static call] React.useMemo(fn: () => any, deps?: any[]): any  缓存计算结果
```

## Hook · useObservable

```text
[function] useObservable(source: Observable): any  订阅表单变量
[static call] React.useObservable(source: Observable): any  订阅表单变量
```

## Hook · useOptimistic

```text
[static call] React.useOptimistic(state: any, reducer?: any): any  管理乐观更新
```

## Hook · useReducer

```text
[function] useReducer(fn: () => any, initial: any): any[]  按操作更新状态
[static call] React.useReducer(fn: () => any, initial: any): any[]  按操作更新状态
```

## Hook · useRef

```text
[function] useRef(initial?: any): any  保存组件引用
[static call] React.useRef(initial?: any): any  保存组件引用
```

## Hook · useState

```text
[function] useState(initial: any): any[]  保存组件状态
[static call] React.useState(initial: any): any[]  保存组件状态
```

## Hook · useSyncExternalStore

```text
[static call] React.useSyncExternalStore(subscribe: any, getSnapshot: any, getServerSnapshot?: any): any  订阅外部数据
```

## Hook · useTransition

```text
[static call] React.useTransition(): any  管理过渡状态
```
