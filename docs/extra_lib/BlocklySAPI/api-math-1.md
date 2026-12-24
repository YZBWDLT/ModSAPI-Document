---
slug: /blocklysapi/api-math-1
sidebar_position: 23
title: "@minecraft/math · 1"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/math.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 类 · AABBInvalidExtentError

```text
[new] new AABBInvalidExtentError(extent: Vector3)  创建轴对齐包围盒无效范围错误
```

## 类 · AABBUtils

```text
[static call] AABBUtils.createFromCornerPoints(pointA: Vector3, pointB: Vector3): AABB  轴对齐包围盒工具：创建来自角点点
[static call] AABBUtils.dilate(aabb: AABB, size: Vector3): AABB  轴对齐包围盒工具：扩张
[static get] AABBUtils.EPSILON: number  轴对齐包围盒工具：读取误差容限
[static set] AABBUtils.EPSILON = number  轴对齐包围盒工具：设置误差容限
[static call] AABBUtils.equals(aabb: AABB, other: AABB): boolean  轴对齐包围盒工具：等于
[static call] AABBUtils.expand(aabb: AABB, other: AABB): AABB  轴对齐包围盒工具：扩展
[static call] AABBUtils.getBlockVolume(aabb: AABB): BlockVolume  轴对齐包围盒工具：获取方块体积
[static call] AABBUtils.getIntersection(aabb: AABB, other: AABB): AABB | undefined  轴对齐包围盒工具：获取交集
[static call] AABBUtils.getMax(aabb: AABB): Vector3  轴对齐包围盒工具：获取最大
[static call] AABBUtils.getMin(aabb: AABB): Vector3  轴对齐包围盒工具：获取最小
[static call] AABBUtils.getSpan(aabb: AABB): Vector3  轴对齐包围盒工具：获取跨度
[static call] AABBUtils.intersects(aabb: AABB, other: AABB): boolean  轴对齐包围盒工具：相交
[static call] AABBUtils.isInside(aabb: AABB, pos: Vector3): boolean  轴对齐包围盒工具：是否在内部
[static call] AABBUtils.isValid(aabb: AABB): boolean  轴对齐包围盒工具：是否有效
[static call] AABBUtils.throwErrorIfInvalid(aabb: AABB): void  轴对齐包围盒工具：抛出错误如果无效
[static call] AABBUtils.translate(aabb: AABB, delta: Vector3): AABB  轴对齐包围盒工具：翻译
```

## 类 · Vector2Builder

```text
[new] new Vector2Builder(vecStr: string, delim?: string)  创建向量2构建器
[new] new Vector2Builder(vec: Vector2, arg?: never)  创建向量2构建器
[new] new Vector2Builder(x: number, y: number)  创建向量2构建器
[call] Vector2Builder.add(v: Partial<Vector2>): Vector2Builder  向量2构建器：添加
[call] Vector2Builder.assign(vec: Vector2): Vector2Builder  向量2构建器：赋值
[call] Vector2Builder.clamp(limits: {
                        min?: Partial<Vector2>;
                        max?: Partial<Vector2>;
                    }): Vector2Builder  向量2构建器：限制范围
[call] Vector2Builder.distance(vec: Vector2): number  向量2构建器：距离
[call] Vector2Builder.dot(vec: Vector2): number  向量2构建器：点积
[call] Vector2Builder.equals(v: Vector2): boolean  向量2构建器：等于
[call] Vector2Builder.floor(): Vector2Builder  向量2构建器：向下取整
[call] Vector2Builder.lerp(vec: Vector2, t: number): Vector2Builder  向量2构建器：线性插值
[call] Vector2Builder.magnitude(): number  向量2构建器：模长
[call] Vector2Builder.multiply(vec: Vector2): Vector2Builder  向量2构建器：相乘
[call] Vector2Builder.normalize(): Vector2Builder  向量2构建器：归一化
[call] Vector2Builder.scale(val: number): Vector2Builder  向量2构建器：缩放
[call] Vector2Builder.slerp(vec: Vector2, t: number): Vector2Builder  向量2构建器：球面插值
[call] Vector2Builder.subtract(v: Partial<Vector2>): Vector2Builder  向量2构建器：减去
[call] Vector2Builder.toString(options?: {
                        decimals?: number;
                        delimiter?: string;
                    }): string  向量2构建器：到文本
[get] Vector2Builder.x: number  向量2构建器：读取横坐标
[set] Vector2Builder.x = number  向量2构建器：设置横坐标
[get] Vector2Builder.y: number  向量2构建器：读取高度
[set] Vector2Builder.y = number  向量2构建器：设置高度
```

## 类 · Vector2Utils

```text
[new] new Vector2Utils()  创建向量2工具
[static call] Vector2Utils.add(v1: Vector2, v2: Partial<Vector2>): Vector2  向量2工具：添加
[static call] Vector2Utils.clamp(v: Vector2, limits?: {
                        min?: Partial<Vector2>;
                        max?: Partial<Vector2>;
                    }): Vector2  向量2工具：限制范围
[static call] Vector2Utils.distance(a: Vector2, b: Vector2): number  向量2工具：距离
[static call] Vector2Utils.dot(a: Vector2, b: Vector2): number  向量2工具：点积
[static call] Vector2Utils.equals(v1: Vector2, v2: Vector2): boolean  向量2工具：等于
[static call] Vector2Utils.floor(v: Vector2): Vector2  向量2工具：向下取整
[static call] Vector2Utils.fromString(str: string, delimiter?: string): Vector2 | undefined  向量2工具：来自文本
[static call] Vector2Utils.lerp(a: Vector2, b: Vector2, t: number): Vector2  向量2工具：线性插值
[static call] Vector2Utils.magnitude(v: Vector2): number  向量2工具：模长
[static call] Vector2Utils.multiply(a: Vector2, b: Vector2): Vector2  向量2工具：相乘
[static call] Vector2Utils.normalize(v: Vector2): Vector2  向量2工具：归一化
[static call] Vector2Utils.scale(v1: Vector2, scale: number): Vector2  向量2工具：缩放
[static call] Vector2Utils.slerp(a: Vector2, b: Vector2, t: number): Vector2  向量2工具：球面插值
[static call] Vector2Utils.subtract(v1: Vector2, v2: Partial<Vector2>): Vector2  向量2工具：减去
[static call] Vector2Utils.toString(v: Vector2, options?: {
                        decimals?: number;
                        delimiter?: string;
                    }): string  向量2工具：到文本
```

## 类 · Vector3Builder

```text
[new] new Vector3Builder(vecStr: string, delim?: string, arg2?: never)  创建向量3构建器
[new] new Vector3Builder(vec: Vector3, arg?: never, arg2?: never)  创建向量3构建器
[new] new Vector3Builder(x: number, y: number, z: number)  创建向量3构建器
[call] Vector3Builder.add(v: Partial<Vector3>): Vector3Builder  向量3构建器：添加
[call] Vector3Builder.assign(vec: Vector3): Vector3Builder  向量3构建器：赋值
[call] Vector3Builder.ceil(): Vector3Builder  向量3构建器：向上取整
[call] Vector3Builder.clamp(limits: {
                        min?: Partial<Vector3>;
                        max?: Partial<Vector3>;
                    }): Vector3Builder  向量3构建器：限制范围
[call] Vector3Builder.cross(vec: Vector3): Vector3Builder  向量3构建器：叉积
[call] Vector3Builder.distance(vec: Vector3): number  向量3构建器：距离
[call] Vector3Builder.dot(vec: Vector3): number  向量3构建器：点积
[call] Vector3Builder.equals(v: Vector3): boolean  向量3构建器：等于
[call] Vector3Builder.floor(): Vector3Builder  向量3构建器：向下取整
[call] Vector3Builder.lerp(vec: Vector3, t: number): Vector3Builder  向量3构建器：线性插值
[call] Vector3Builder.magnitude(): number  向量3构建器：模长
[call] Vector3Builder.max(vec: Vector3): Vector3Builder  向量3构建器：最大
[call] Vector3Builder.min(vec: Vector3): Vector3Builder  向量3构建器：最小
[call] Vector3Builder.multiply(vec: Vector3): Vector3Builder  向量3构建器：相乘
[call] Vector3Builder.normalize(): Vector3Builder  向量3构建器：归一化
[call] Vector3Builder.rotateX(a: number): Vector3Builder  向量3构建器：旋转横坐标
[call] Vector3Builder.rotateY(a: number): Vector3Builder  向量3构建器：旋转高度
[call] Vector3Builder.rotateZ(a: number): Vector3Builder  向量3构建器：旋转纵坐标
[call] Vector3Builder.scale(val: number): Vector3Builder  向量3构建器：缩放
[call] Vector3Builder.slerp(vec: Vector3, t: number): Vector3Builder  向量3构建器：球面插值
[call] Vector3Builder.subtract(v: Partial<Vector3>): Vector3Builder  向量3构建器：减去
[call] Vector3Builder.toString(options?: {
                        decimals?: number;
                        delimiter?: string;
                    }): string  向量3构建器：到文本
[get] Vector3Builder.x: number  向量3构建器：读取横坐标
[set] Vector3Builder.x = number  向量3构建器：设置横坐标
[get] Vector3Builder.y: number  向量3构建器：读取高度
[set] Vector3Builder.y = number  向量3构建器：设置高度
[get] Vector3Builder.z: number  向量3构建器：读取纵坐标
[set] Vector3Builder.z = number  向量3构建器：设置纵坐标
```

## 类 · Vector3Utils

```text
[new] new Vector3Utils()  创建向量3工具
[static call] Vector3Utils.add(v1: Vector3, v2: Partial<Vector3>): Vector3  向量3工具：添加
[static call] Vector3Utils.ceil(v: Vector3): Vector3  向量3工具：向上取整
[static call] Vector3Utils.clamp(v: Vector3, limits?: {
                        min?: Partial<Vector3>;
                        max?: Partial<Vector3>;
                    }): Vector3  向量3工具：限制范围
[static call] Vector3Utils.cross(a: Vector3, b: Vector3): Vector3  向量3工具：叉积
[static call] Vector3Utils.distance(a: Vector3, b: Vector3): number  向量3工具：距离
[static call] Vector3Utils.dot(a: Vector3, b: Vector3): number  向量3工具：点积
[static call] Vector3Utils.equals(v1: Vector3, v2: Vector3): boolean  向量3工具：等于
[static call] Vector3Utils.floor(v: Vector3): Vector3  向量3工具：向下取整
[static call] Vector3Utils.fromString(str: string, delimiter?: string): Vector3 | undefined  向量3工具：来自文本
[static call] Vector3Utils.lerp(a: Vector3, b: Vector3, t: number): Vector3  向量3工具：线性插值
[static call] Vector3Utils.magnitude(v: Vector3): number  向量3工具：模长
[static call] Vector3Utils.max(a: Vector3, b: Vector3): Vector3  向量3工具：最大
[static call] Vector3Utils.min(a: Vector3, b: Vector3): Vector3  向量3工具：最小
[static call] Vector3Utils.multiply(a: Vector3, b: Vector3): Vector3  向量3工具：相乘
[static call] Vector3Utils.normalize(v: Vector3): Vector3  向量3工具：归一化
[static call] Vector3Utils.rotateX(v: Vector3, a: number): Vector3  向量3工具：旋转横坐标
[static call] Vector3Utils.rotateY(v: Vector3, a: number): Vector3  向量3工具：旋转高度
[static call] Vector3Utils.rotateZ(v: Vector3, a: number): Vector3  向量3工具：旋转纵坐标
[static call] Vector3Utils.scale(v1: Vector3, scale: number): Vector3  向量3工具：缩放
[static call] Vector3Utils.slerp(a: Vector3, b: Vector3, t: number): Vector3  向量3工具：球面插值
[static call] Vector3Utils.subtract(v1: Vector3, v2: Partial<Vector3>): Vector3  向量3工具：减去
[static call] Vector3Utils.toString(v: Vector3, options?: {
                        decimals?: number;
                        delimiter?: string;
                    }): string  向量3工具：到文本
```

## 类 · VectorXZBuilder

```text
[new] new VectorXZBuilder(vecStr: string, delim?: string)  创建向量水平面构建器
[new] new VectorXZBuilder(vec: VectorXZ, arg?: never)  创建向量水平面构建器
[new] new VectorXZBuilder(x: number, y: number)  创建向量水平面构建器
[call] VectorXZBuilder.add(v: Partial<VectorXZ>): VectorXZBuilder  向量水平面构建器：添加
[call] VectorXZBuilder.assign(vec: VectorXZ): VectorXZBuilder  向量水平面构建器：赋值
[call] VectorXZBuilder.clamp(limits: {
                        min?: Partial<VectorXZ>;
                        max?: Partial<VectorXZ>;
                    }): VectorXZBuilder  向量水平面构建器：限制范围
[call] VectorXZBuilder.distance(vec: VectorXZ): number  向量水平面构建器：距离
[call] VectorXZBuilder.dot(vec: VectorXZ): number  向量水平面构建器：点积
[call] VectorXZBuilder.equals(v: VectorXZ): boolean  向量水平面构建器：等于
[call] VectorXZBuilder.floor(): VectorXZBuilder  向量水平面构建器：向下取整
[call] VectorXZBuilder.lerp(vec: VectorXZ, t: number): VectorXZBuilder  向量水平面构建器：线性插值
[call] VectorXZBuilder.magnitude(): number  向量水平面构建器：模长
[call] VectorXZBuilder.multiply(vec: VectorXZ): VectorXZBuilder  向量水平面构建器：相乘
[call] VectorXZBuilder.normalize(): VectorXZBuilder  向量水平面构建器：归一化
[call] VectorXZBuilder.scale(val: number): VectorXZBuilder  向量水平面构建器：缩放
[call] VectorXZBuilder.slerp(vec: VectorXZ, t: number): VectorXZBuilder  向量水平面构建器：球面插值
[call] VectorXZBuilder.subtract(v: Partial<VectorXZ>): VectorXZBuilder  向量水平面构建器：减去
[call] VectorXZBuilder.toString(options?: {
                        decimals?: number;
                        delimiter?: string;
                    }): string  向量水平面构建器：到文本
[get] VectorXZBuilder.x: number  向量水平面构建器：读取横坐标
[set] VectorXZBuilder.x = number  向量水平面构建器：设置横坐标
[get] VectorXZBuilder.z: number  向量水平面构建器：读取纵坐标
[set] VectorXZBuilder.z = number  向量水平面构建器：设置纵坐标
```

## 类 · VectorXZUtils

```text
[new] new VectorXZUtils()  创建向量水平面工具
[static call] VectorXZUtils.add(v1: VectorXZ, v2: Partial<VectorXZ>): VectorXZ  向量水平面工具：添加
[static call] VectorXZUtils.clamp(v: VectorXZ, limits?: {
                        min?: Partial<VectorXZ>;
                        max?: Partial<VectorXZ>;
                    }): VectorXZ  向量水平面工具：限制范围
[static call] VectorXZUtils.distance(a: VectorXZ, b: VectorXZ): number  向量水平面工具：距离
[static call] VectorXZUtils.dot(a: VectorXZ, b: VectorXZ): number  向量水平面工具：点积
[static call] VectorXZUtils.equals(v1: VectorXZ, v2: VectorXZ): boolean  向量水平面工具：等于
[static call] VectorXZUtils.floor(v: VectorXZ): VectorXZ  向量水平面工具：向下取整
[static call] VectorXZUtils.fromString(str: string, delimiter?: string): VectorXZ | undefined  向量水平面工具：来自文本
[static call] VectorXZUtils.lerp(a: VectorXZ, b: VectorXZ, t: number): VectorXZ  向量水平面工具：线性插值
[static call] VectorXZUtils.magnitude(v: VectorXZ): number  向量水平面工具：模长
[static call] VectorXZUtils.multiply(a: VectorXZ, b: VectorXZ): VectorXZ  向量水平面工具：相乘
[static call] VectorXZUtils.normalize(v: VectorXZ): VectorXZ  向量水平面工具：归一化
[static call] VectorXZUtils.scale(v1: VectorXZ, scale: number): VectorXZ  向量水平面工具：缩放
[static call] VectorXZUtils.slerp(a: VectorXZ, b: VectorXZ, t: number): VectorXZ  向量水平面工具：球面插值
[static call] VectorXZUtils.subtract(v1: VectorXZ, v2: Partial<VectorXZ>): VectorXZ  向量水平面工具：减去
[static call] VectorXZUtils.toString(v: VectorXZ, options?: {
                        decimals?: number;
                        delimiter?: string;
                    }): string  向量水平面工具：到文本
```

## 函数 · clampNumber

```text
[function] clampNumber(val: number, min: number, max: number): number  限制范围数字
```

## 变量 · Colors

```text
[global] Colors: {
                    Black: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    Blue: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    Brown: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    Cyan: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    Gray: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    Green: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    LightBlue: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    Lime: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    Magenta: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    Orange: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    Pink: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    Purple: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    Red: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    Silver: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    White: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    Yellow: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    PureWhite: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    PureBlack: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    PureRed: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    PureGreen: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    PureBlue: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                    Transparent: {
                        red: number;
                        green: number;
                        blue: number;
                        alpha: number;
                    };
                }  颜色
```
