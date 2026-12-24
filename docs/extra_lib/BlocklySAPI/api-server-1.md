---
slug: /blocklysapi/api-server-1
sidebar_position: 11
title: "@minecraft/server · 1"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/server.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 类 · BiomeType

```text
[type] BiomeType  生物群系类型
[get] BiomeType.id: string  生物群系类型：读取标识符
```

## 类 · Block

```text
[type] Block  方块
[call] Block.above(steps?: number): Block | undefined  方块：上方
[call] Block.below(steps?: number): Block | undefined  方块：下方
[call] Block.bottomCenter(): Vector3  方块：底部中心
[call] Block.canBeDestroyedByLiquidSpread(liquidType: LiquidType): boolean  方块：是否会被液体冲毁
[call] Block.canContainLiquid(liquidType: LiquidType): boolean  方块：是否可以含液体
[call] Block.center(): Vector3  方块：中心
[get] Block.dimension: Dimension  方块：读取维度
[call] Block.east(steps?: number): Block | undefined  方块：东
[call] Block.getComponent(componentId: T): BlockComponentReturnType<T> | undefined  方块：获取组件
[call] Block.getItemStack(amount?: number, withData?: boolean): ItemStack | undefined  方块：获取物品堆
[call] Block.getLightLevel(): number  方块：获取光照等级
[call] Block.getRedstonePower(): number | undefined  方块：获取红石能量
[call] Block.getSkyLightLevel(): number  方块：获取天空光照等级
[call] Block.getTags(): string[]  方块：获取全部标签
[call] Block.hasTag(tag: string): boolean  方块：是否具有标签
[get] Block.isAir: boolean  方块：读取是否空气
[get] Block.isLiquid: boolean  方块：读取是否液体
[call] Block.isLiquidBlocking(liquidType: LiquidType): boolean  方块：是否阻挡液体
[get] Block.isValid: boolean  方块：读取是否有效
[get] Block.isWaterlogged: boolean  方块：读取是否含水
[call] Block.liquidCanFlowFromDirection(liquidType: LiquidType, flowDirection: Direction): boolean  方块：液体能否从指定方向流入
[call] Block.liquidSpreadCausesSpawn(liquidType: LiquidType): boolean  方块：是否被液体冲毁并掉落物品
[get] Block.localizationKey: string  方块：读取本地化键
[get] Block.location: Vector3  方块：读取位置
[call] Block.matches(blockName: string, states?: Record<string, boolean | number | string>): boolean  方块：匹配
[call] Block.north(steps?: number): Block | undefined  方块：北
[call] Block.offset(offset: Vector3): Block | undefined  方块：偏移
[get] Block.permutation: BlockPermutation  方块：读取状态组合
[call] Block.setPermutation(permutation: BlockPermutation): void  方块：设置状态组合
[call] Block.setType(blockType: BlockType | string): void  方块：设置类型
[call] Block.setWaterlogged(isWaterlogged: boolean): void  方块：设置含水
[call] Block.south(steps?: number): Block | undefined  方块：南
[get] Block.type: BlockType  方块：读取类型
[get] Block.typeId: string  方块：读取类型标识符
[call] Block.west(steps?: number): Block | undefined  方块：西
[get] Block.x: number  方块：读取横坐标
[get] Block.y: number  方块：读取高度
[get] Block.z: number  方块：读取纵坐标
```

## 类 · BlockComponent

```text
继承自 Component
[type] BlockComponent  方块组件
[get] BlockComponent.block: Block  方块组件：读取方块
```

## 类 · BlockComponentBlockBreakEvent

```text
继承自 BlockEvent
[type] BlockComponentBlockBreakEvent  方块组件方块破坏事件
[get] BlockComponentBlockBreakEvent.blockDestructionSource: Block  方块组件方块破坏事件：读取方块破坏来源
[get] BlockComponentBlockBreakEvent.brokenBlockPermutation: BlockPermutation  方块组件方块破坏事件：读取已损坏方块状态组合
[get] BlockComponentBlockBreakEvent.entitySource: Entity  方块组件方块破坏事件：读取实体来源
```

## 类 · BlockComponentEntityFallOnEvent

```text
继承自 BlockEvent
[type] BlockComponentEntityFallOnEvent  方块组件实体摔落在事件
[get] BlockComponentEntityFallOnEvent.entity: Entity  方块组件实体摔落在事件：读取实体
[get] BlockComponentEntityFallOnEvent.fallDistance: number  方块组件实体摔落在事件：读取摔落距离
```

## 类 · BlockComponentOnPlaceEvent

```text
继承自 BlockEvent
[type] BlockComponentOnPlaceEvent  方块组件在放置事件
[get] BlockComponentOnPlaceEvent.previousBlock: BlockPermutation  方块组件在放置事件：读取上一个方块
```

## 类 · BlockComponentPlayerBreakEvent

```text
继承自 BlockEvent
[type] BlockComponentPlayerBreakEvent  方块组件玩家破坏事件
[get] BlockComponentPlayerBreakEvent.brokenBlockPermutation: BlockPermutation  方块组件玩家破坏事件：读取已损坏方块状态组合
[get] BlockComponentPlayerBreakEvent.player: Player  方块组件玩家破坏事件：读取玩家
```

## 类 · BlockComponentPlayerInteractEvent

```text
继承自 BlockEvent
[type] BlockComponentPlayerInteractEvent  方块组件玩家交互事件
[get] BlockComponentPlayerInteractEvent.face: Direction  方块组件玩家交互事件：读取面
[get] BlockComponentPlayerInteractEvent.faceLocation: Vector3  方块组件玩家交互事件：读取面位置
[get] BlockComponentPlayerInteractEvent.player: Player  方块组件玩家交互事件：读取玩家
```

## 类 · BlockComponentPlayerPlaceBeforeEvent

```text
继承自 BlockEvent
[type] BlockComponentPlayerPlaceBeforeEvent  方块组件玩家放置之前事件
[get] BlockComponentPlayerPlaceBeforeEvent.cancel: boolean  方块组件玩家放置之前事件：读取取消
[set] BlockComponentPlayerPlaceBeforeEvent.cancel = boolean  方块组件玩家放置之前事件：设置取消
[get] BlockComponentPlayerPlaceBeforeEvent.face: Direction  方块组件玩家放置之前事件：读取面
[get] BlockComponentPlayerPlaceBeforeEvent.permutationToPlace: BlockPermutation  方块组件玩家放置之前事件：读取状态组合到放置
[set] BlockComponentPlayerPlaceBeforeEvent.permutationToPlace = BlockPermutation  方块组件玩家放置之前事件：设置状态组合到放置
[get] BlockComponentPlayerPlaceBeforeEvent.player: Player  方块组件玩家放置之前事件：读取玩家
```

## 类 · BlockComponentRandomTickEvent

```text
继承自 BlockEvent
[type] BlockComponentRandomTickEvent  方块组件随机游戏刻事件
```

## 类 · BlockComponentRegistry

```text
[type] BlockComponentRegistry  方块组件注册表
[call] BlockComponentRegistry.registerCustomComponent(name: string, customComponent: BlockCustomComponent): void  方块组件注册表：注册自定义组件
```

## 类 · BlockComponentStepOffEvent

```text
继承自 BlockEvent
[type] BlockComponentStepOffEvent  方块组件步长关闭事件
[get] BlockComponentStepOffEvent.entity: Entity  方块组件步长关闭事件：读取实体
```

## 类 · BlockComponentStepOnEvent

```text
继承自 BlockEvent
[type] BlockComponentStepOnEvent  方块组件步长在事件
[get] BlockComponentStepOnEvent.entity: Entity  方块组件步长在事件：读取实体
```

## 类 · BlockComponentTickEvent

```text
继承自 BlockEvent
[type] BlockComponentTickEvent  方块组件游戏刻事件
```

## 类 · BlockCustomComponentAlreadyRegisteredError

```text
继承自 Error
[type] BlockCustomComponentAlreadyRegisteredError  方块自定义组件已经已注册错误
```

## 类 · BlockCustomComponentInstance

```text
继承自 BlockComponent
[type] BlockCustomComponentInstance  方块自定义组件实例
[get] BlockCustomComponentInstance.customComponentParameters: CustomComponentParameters  方块自定义组件实例：读取自定义组件参数
```

## 类 · BlockCustomComponentReloadNewComponentError

```text
继承自 Error
[type] BlockCustomComponentReloadNewComponentError  方块自定义组件重新加载新建组件错误
```

## 类 · BlockCustomComponentReloadNewEventError

```text
继承自 Error
[type] BlockCustomComponentReloadNewEventError  方块自定义组件重新加载新建事件错误
```

## 类 · BlockCustomComponentReloadVersionError

```text
继承自 Error
[type] BlockCustomComponentReloadVersionError  方块自定义组件重新加载版本错误
```

## 类 · BlockEvent

```text
[type] BlockEvent  方块事件
[get] BlockEvent.block: Block  方块事件：读取方块
[get] BlockEvent.dimension: Dimension  方块事件：读取维度
```

## 类 · BlockExplodeAfterEvent

```text
继承自 BlockEvent
[type] BlockExplodeAfterEvent  方块爆炸之后事件
[get] BlockExplodeAfterEvent.explodedBlockPermutation: BlockPermutation  方块爆炸之后事件：读取已爆炸方块状态组合
[get] BlockExplodeAfterEvent.source: Entity  方块爆炸之后事件：读取来源
```

## 类 · BlockExplodeAfterEventSignal

```text
[type] BlockExplodeAfterEventSignal  方块爆炸之后事件信号
```

## 类 · BlockFluidContainerComponent

```text
继承自 BlockComponent
[call] BlockFluidContainerComponent.addDye(dye: ItemType): void  方块流体容器组件：添加染料
[static get] BlockFluidContainerComponent.componentId: any  方块流体容器组件：读取组件标识符
[get] BlockFluidContainerComponent.fillLevel: number  方块流体容器组件：读取填充等级
[set] BlockFluidContainerComponent.fillLevel = number  方块流体容器组件：设置填充等级
[get] BlockFluidContainerComponent.fluidColor: RGBA  方块流体容器组件：读取流体颜色
[set] BlockFluidContainerComponent.fluidColor = RGBA  方块流体容器组件：设置流体颜色
[call] BlockFluidContainerComponent.getFluidType(): FluidType  方块流体容器组件：获取流体类型
[call] BlockFluidContainerComponent.setFluidType(fluidType: FluidType): void  方块流体容器组件：设置流体类型
[call] BlockFluidContainerComponent.setPotion(itemStack: ItemStack): void  方块流体容器组件：设置药水
```

## 类 · BlockInventoryComponent

```text
继承自 BlockComponent
[static get] BlockInventoryComponent.componentId: any  方块物品栏组件：读取组件标识符
[get] BlockInventoryComponent.container: Container  方块物品栏组件：读取容器
```

## 类 · BlockLocationIterator

```text
继承自 Iterable
[type] BlockLocationIterator  方块位置迭代器
[call] BlockLocationIterator[Symbol.iterator](): Iterator<Vector3>  方块位置迭代器：符号迭代器
[call] BlockLocationIterator.next(): IteratorResult<Vector3>  方块位置迭代器：下一项
```

## 类 · BlockMapColorComponent

```text
继承自 BlockComponent
[get] BlockMapColorComponent.color: RGBA  方块映射颜色组件：读取颜色
[static get] BlockMapColorComponent.componentId: any  方块映射颜色组件：读取组件标识符
[get] BlockMapColorComponent.tintedColor: RGBA  方块映射颜色组件：读取已染色颜色
[get] BlockMapColorComponent.tintMethod: TintMethod  方块映射颜色组件：读取染色方法
```

## 类 · BlockMovableComponent

```text
继承自 BlockComponent
[static get] BlockMovableComponent.componentId: any  方块可移动组件：读取组件标识符
[get] BlockMovableComponent.movementType: MovementType  方块可移动组件：读取移动类型
[get] BlockMovableComponent.stickyType: StickyType  方块可移动组件：读取黏性类型
```

## 类 · BlockPermutation

```text
[call] BlockPermutation.canBeDestroyedByLiquidSpread(liquidType: LiquidType): boolean  方块状态组合：是否会被液体冲毁
[call] BlockPermutation.canContainLiquid(liquidType: LiquidType): boolean  方块状态组合：是否可以含液体
[call] BlockPermutation.getAllStates(): Record<string, boolean | number | string>  方块状态组合：获取全部状态
[call] BlockPermutation.getItemStack(amount?: number): ItemStack | undefined  方块状态组合：获取物品堆
[call] BlockPermutation.getState(stateName: T): BlockStateSuperset[T] | undefined  方块状态组合：获取状态
[call] BlockPermutation.getTags(): string[]  方块状态组合：获取全部标签
[call] BlockPermutation.hasTag(tag: string): boolean  方块状态组合：是否具有标签
[call] BlockPermutation.isLiquidBlocking(liquidType: LiquidType): boolean  方块状态组合：是否阻挡液体
[call] BlockPermutation.liquidSpreadCausesSpawn(liquidType: LiquidType): boolean  方块状态组合：是否被液体冲毁并掉落物品
[call] BlockPermutation.matches(blockName: T, states?: BlockStateArg<T>): boolean  方块状态组合：匹配
[static call] BlockPermutation.resolve(blockName: T, states?: BlockStateArg<T>): BlockPermutation  方块状态组合：解析
[get] BlockPermutation.type: BlockType  方块状态组合：读取类型
[call] BlockPermutation.withState(name: T, value: BlockStateSuperset[T]): BlockPermutation  方块状态组合：带有状态
```

## 类 · BlockPistonComponent

```text
继承自 BlockComponent
[static get] BlockPistonComponent.componentId: any  方块活塞组件：读取组件标识符
[call] BlockPistonComponent.getAttachedBlocks(): Block[]  方块活塞组件：获取已附加方块
[call] BlockPistonComponent.getAttachedBlocksLocations(): Vector3[]  方块活塞组件：获取已附加方块位置
[get] BlockPistonComponent.isMoving: boolean  方块活塞组件：读取是否移动
[get] BlockPistonComponent.state: BlockPistonState  方块活塞组件：读取状态
```

## 类 · BlockPrecipitationInteractionsComponent

```text
继承自 BlockComponent
[call] BlockPrecipitationInteractionsComponent.accumulatesSnow(): boolean  方块降水交互组件：是否会积雪
[static get] BlockPrecipitationInteractionsComponent.componentId: any  方块降水交互组件：读取组件标识符
[call] BlockPrecipitationInteractionsComponent.obstructsRain(): boolean  方块降水交互组件：是否遮挡雨水
```

## 类 · BlockRecordPlayerComponent

```text
继承自 BlockComponent
[static get] BlockRecordPlayerComponent.componentId: any  方块记录玩家组件：读取组件标识符
[call] BlockRecordPlayerComponent.ejectRecord(): void  方块记录玩家组件：弹出唱片
[call] BlockRecordPlayerComponent.getRecord(): ItemStack | undefined  方块记录玩家组件：获取唱片
[call] BlockRecordPlayerComponent.isPlaying(): boolean  方块记录玩家组件：是否播放中
[call] BlockRecordPlayerComponent.pauseRecord(): void  方块记录玩家组件：暂停唱片
[call] BlockRecordPlayerComponent.playRecord(): void  方块记录玩家组件：播放唱片
[call] BlockRecordPlayerComponent.setRecord(recordItemType?: ItemType | string, startPlaying?: boolean): void  方块记录玩家组件：设置唱片
```

## 类 · BlockRedstoneProducerComponent

```text
继承自 BlockComponent
[static get] BlockRedstoneProducerComponent.componentId: any  方块红石产生者组件：读取组件标识符
[call] BlockRedstoneProducerComponent.getConnectedFaces(): Direction[]  方块红石产生者组件：获取连接面
[call] BlockRedstoneProducerComponent.getStronglyPoweredFace(): Direction | undefined  方块红石产生者组件：获取强烈充能面
[get] BlockRedstoneProducerComponent.power: number  方块红石产生者组件：读取能量
```

## 类 · BlockSignComponent

```text
继承自 BlockComponent
[static get] BlockSignComponent.componentId: any  方块告示牌组件：读取组件标识符
[call] BlockSignComponent.getRawText(side?: SignSide): RawText | undefined  方块告示牌组件：获取原始文本
[call] BlockSignComponent.getText(side?: SignSide): string | undefined  方块告示牌组件：获取文本
[call] BlockSignComponent.getTextDyeColor(side?: SignSide): DyeColor | undefined  方块告示牌组件：获取文本染料颜色
[get] BlockSignComponent.isWaxed: boolean  方块告示牌组件：读取是否涂蜡
[call] BlockSignComponent.setText(message: RawMessage | string, side?: SignSide): void  方块告示牌组件：设置文本
[call] BlockSignComponent.setTextDyeColor(color?: DyeColor, side?: SignSide): void  方块告示牌组件：设置文本染料颜色
[call] BlockSignComponent.setWaxed(waxed: boolean): void  方块告示牌组件：设置涂蜡
```

## 类 · BlockStates

```text
[static call] BlockStates.get(stateName: string): BlockStateType | undefined  方块状态：获取
[static call] BlockStates.getAll(): BlockStateType[]  方块状态：获取全部
```

## 类 · BlockStateType

```text
[type] BlockStateType  方块状态类型
[get] BlockStateType.id: string  方块状态类型：读取标识符
[get] BlockStateType.validValues: (boolean | number | string)[]  方块状态类型：读取有效值
```

## 类 · BlockType

```text
[type] BlockType  方块类型
[get] BlockType.id: string  方块类型：读取标识符
```

## 类 · BlockTypes

```text
[static call] BlockTypes.get(typeName: string): BlockType | undefined  方块类型：获取
[static call] BlockTypes.getAll(): BlockType[]  方块类型：获取全部
```

## 类 · BlockVolume

```text
继承自 BlockVolumeBase
[new] new BlockVolume(from: Vector3, to: Vector3)  创建方块体积
[call] BlockVolume.doesLocationTouchFaces(pos: Vector3): boolean  方块体积：位置是否紧邻外表面
[call] BlockVolume.doesVolumeTouchFaces(other: BlockVolume): boolean  方块体积：区域是否紧邻外表面
[get] BlockVolume.from: Vector3  方块体积：读取来自
[set] BlockVolume.from = Vector3  方块体积：设置来自
[call] BlockVolume.intersects(other: BlockVolume): BlockVolumeIntersection  方块体积：相交
[get] BlockVolume.to: Vector3  方块体积：读取到
[set] BlockVolume.to = Vector3  方块体积：设置到
```

## 类 · BlockVolumeBase

```text
[type] BlockVolumeBase  方块体积基础
[call] BlockVolumeBase.getBlockLocationIterator(): BlockLocationIterator  方块体积基础：获取方块位置迭代器
[call] BlockVolumeBase.getCapacity(): number  方块体积基础：获取容量
[call] BlockVolumeBase.getMax(): Vector3  方块体积基础：获取最大
[call] BlockVolumeBase.getMin(): Vector3  方块体积基础：获取最小
[call] BlockVolumeBase.getSpan(): Vector3  方块体积基础：获取跨度
[call] BlockVolumeBase.isInside(location: Vector3): boolean  方块体积基础：是否在内部
[call] BlockVolumeBase.translate(delta: Vector3): void  方块体积基础：翻译
```

## 类 · BookError

```text
继承自 Error
[type] BookError  书错误
[get] BookError.reason: BookErrorReason  书错误：读取原因
[set] BookError.reason = BookErrorReason  书错误：设置原因
```

## 类 · BookPageContentError

```text
继承自 Error
[type] BookPageContentError  书页内容错误
[get] BookPageContentError.pageIndex: number  书页内容错误：读取页下标
[set] BookPageContentError.pageIndex = number  书页内容错误：设置页下标
[get] BookPageContentError.reason: BookErrorReason  书页内容错误：读取原因
[set] BookPageContentError.reason = BookErrorReason  书页内容错误：设置原因
```

## 类 · ButtonPushAfterEvent

```text
继承自 BlockEvent
[type] ButtonPushAfterEvent  按钮推动之后事件
[get] ButtonPushAfterEvent.source: Entity  按钮推动之后事件：读取来源
```

## 类 · ButtonPushAfterEventSignal

```text
[type] ButtonPushAfterEventSignal  按钮推动之后事件信号
```

## 类 · Camera

```text
[type] Camera  摄像机
[call] Camera.clear(): void  摄像机：清除
[call] Camera.fade(fadeCameraOptions?: CameraFadeOptions): void  摄像机：淡入淡出
[get] Camera.isValid: boolean  摄像机：读取是否有效
[call] Camera.setCamera(cameraPreset: string, setOptions?: | CameraFixedBoomOptions
            | CameraSetFacingOptions
            | CameraSetLocationOptions
            | CameraSetPosOptions
            | CameraSetRotOptions
            | CameraTargetOptions): void  摄像机：设置摄像机
[call] Camera.setDefaultCamera(cameraPreset: string, easeOptions?: EaseOptions): void  摄像机：设置默认摄像机
[call] Camera.setFov(fovCameraOptions?: CameraFovOptions): void  摄像机：设置视野角度
```

## 类 · ClientSystemInfo

```text
继承自 SystemInfo
[type] ClientSystemInfo  客户端调度器信息
[get] ClientSystemInfo.maxRenderDistance: number  客户端调度器信息：读取最大渲染距离
[get] ClientSystemInfo.platformType: PlatformType  客户端调度器信息：读取平台类型
```

## 类 · CommandError

```text
继承自 Error
[type] CommandError  命令错误
```

## 类 · CommandResult

```text
[type] CommandResult  命令结果
[get] CommandResult.successCount: number  命令结果：读取成功数量
```

## 类 · Component

```text
[type] Component  组件
[get] Component.isValid: boolean  组件：读取是否有效
[get] Component.typeId: string  组件：读取类型标识符
```

## 类 · Container

```text
[type] Container  容器
[call] Container.addItem(itemStack: ItemStack): ItemStack | undefined  容器：添加物品
[call] Container.clearAll(): void  容器：清除全部
[get] Container.containerRules: ContainerRules  容器：读取容器规则
[call] Container.contains(itemStack: ItemStack): boolean  容器：包含
[get] Container.emptySlotsCount: number  容器：读取空槽位数量
[call] Container.find(itemStack: ItemStack): number | undefined  容器：查找
[call] Container.findLast(itemStack: ItemStack): number | undefined  容器：查找最后
[call] Container.firstEmptySlot(): number | undefined  容器：查找第一个空槽位
[call] Container.firstItem(): number | undefined  容器：获取第一个物品
[call] Container.getItem(slot: number): ItemStack | undefined  容器：获取槽位物品
[call] Container.getSlot(slot: number): ContainerSlot  容器：获取槽位
[get] Container.isValid: boolean  容器：读取是否有效
[call] Container.moveItem(fromSlot: number, toSlot: number, toContainer: Container): void  容器：移动物品
[call] Container.setItem(slot: number, itemStack?: ItemStack): void  容器：设置槽位物品
[get] Container.size: number  容器：读取大小
[call] Container.swapItems(slot: number, otherSlot: number, otherContainer: Container): void  容器：交换物品
[call] Container.transferItem(fromSlot: number, toContainer: Container): ItemStack | undefined  容器：转移物品
[get] Container.weight: number  容器：读取权重
```

## 类 · ContainerRulesError

```text
继承自 Error
[type] ContainerRulesError  容器规则错误
[get] ContainerRulesError.reason: ContainerRulesErrorReason  容器规则错误：读取原因
[set] ContainerRulesError.reason = ContainerRulesErrorReason  容器规则错误：设置原因
```

## 类 · ContainerSlot

```text
[type] ContainerSlot  容器槽位
[get] ContainerSlot.amount: number  容器槽位：读取数量
[set] ContainerSlot.amount = number  容器槽位：设置数量
[call] ContainerSlot.clearDynamicProperties(): void  容器槽位：清除动态属性
[call] ContainerSlot.getCanDestroy(): string[]  容器槽位：获取可破坏的方块列表
[call] ContainerSlot.getCanPlaceOn(): string[]  容器槽位：获取可放置到的方块列表
[call] ContainerSlot.getDynamicProperty(identifier: string): boolean | number | string | Vector3 | undefined  容器槽位：获取动态属性
[call] ContainerSlot.getDynamicPropertyIds(): string[]  容器槽位：获取动态属性标识符列表
[call] ContainerSlot.getDynamicPropertyTotalByteCount(): number  容器槽位：获取动态属性总字节数
[call] ContainerSlot.getItem(): ItemStack | undefined  容器槽位：获取槽位物品
[call] ContainerSlot.getLore(): string[]  容器槽位：获取物品描述
[call] ContainerSlot.getRawLore(): RawMessage[]  容器槽位：获取原始物品描述
[call] ContainerSlot.getTags(): string[]  容器槽位：获取全部标签
[call] ContainerSlot.hasItem(): boolean  容器槽位：是否具有物品
[call] ContainerSlot.hasTag(tag: string): boolean  容器槽位：是否具有标签
[get] ContainerSlot.isStackable: boolean  容器槽位：读取是否可堆叠
[call] ContainerSlot.isStackableWith(itemStack: ItemStack): boolean  容器槽位：是否可以与物品合并
[get] ContainerSlot.isValid: boolean  容器槽位：读取是否有效
[get] ContainerSlot.keepOnDeath: boolean  容器槽位：读取保留在死亡
[set] ContainerSlot.keepOnDeath = boolean  容器槽位：设置保留在死亡
[get] ContainerSlot.lockMode: ItemLockMode  容器槽位：读取锁定模式
[set] ContainerSlot.lockMode = ItemLockMode  容器槽位：设置锁定模式
[get] ContainerSlot.maxAmount: number  容器槽位：读取最大数量
[get] ContainerSlot.nameTag: string  容器槽位：读取显示名称
[set] ContainerSlot.nameTag = string  容器槽位：设置显示名称
[call] ContainerSlot.setCanDestroy(blockIdentifiers?: string[]): void  容器槽位：设置可破坏的方块列表
[call] ContainerSlot.setCanPlaceOn(blockIdentifiers?: string[]): void  容器槽位：设置可放置到的方块列表
[call] ContainerSlot.setDynamicProperties(values: Record<string, boolean | number | string | Vector3 | undefined>): void  容器槽位：批量设置动态属性
[call] ContainerSlot.setDynamicProperty(identifier: string, value?: boolean | number | string | Vector3): void  容器槽位：设置动态属性
[call] ContainerSlot.setItem(itemStack?: ItemStack): void  容器槽位：设置槽位物品
[call] ContainerSlot.setLore(loreList?: (RawMessage | string)[]): void  容器槽位：设置物品描述
[get] ContainerSlot.type: ItemType  容器槽位：读取类型
[get] ContainerSlot.typeId: string  容器槽位：读取类型标识符
```
