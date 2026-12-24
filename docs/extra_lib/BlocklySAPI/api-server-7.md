---
slug: /blocklysapi/api-server-7
sidebar_position: 17
title: "@minecraft/server · 7"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/server.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 类 · TripWireTripAfterEvent

```text
继承自 BlockEvent
[type] TripWireTripAfterEvent  绊线导线绊线之后事件
[get] TripWireTripAfterEvent.isPowered: boolean  绊线导线绊线之后事件：读取是否充能
[get] TripWireTripAfterEvent.sources: Entity[]  绊线导线绊线之后事件：读取来源
```

## 类 · TripWireTripAfterEventSignal

```text
[type] TripWireTripAfterEventSignal  绊线导线绊线之后事件信号
```

## 类 · UnloadedChunksError

```text
继承自 Error
[type] UnloadedChunksError  未加载区块错误
```

## 类 · WeatherChangeAfterEvent

```text
[type] WeatherChangeAfterEvent  天气变化之后事件
[get] WeatherChangeAfterEvent.dimension: string  天气变化之后事件：读取维度
[get] WeatherChangeAfterEvent.newWeather: WeatherType  天气变化之后事件：读取新建天气
[get] WeatherChangeAfterEvent.previousWeather: WeatherType  天气变化之后事件：读取上一个天气
```

## 类 · WeatherChangeAfterEventSignal

```text
[type] WeatherChangeAfterEventSignal  天气变化之后事件信号
```

## 类 · WeatherChangeBeforeEvent

```text
[type] WeatherChangeBeforeEvent  天气变化之前事件
[get] WeatherChangeBeforeEvent.cancel: boolean  天气变化之前事件：读取取消
[set] WeatherChangeBeforeEvent.cancel = boolean  天气变化之前事件：设置取消
[get] WeatherChangeBeforeEvent.duration: number  天气变化之前事件：读取持续时间
[set] WeatherChangeBeforeEvent.duration = number  天气变化之前事件：设置持续时间
[get] WeatherChangeBeforeEvent.newWeather: WeatherType  天气变化之前事件：读取新建天气
[set] WeatherChangeBeforeEvent.newWeather = WeatherType  天气变化之前事件：设置新建天气
[get] WeatherChangeBeforeEvent.previousWeather: WeatherType  天气变化之前事件：读取上一个天气
```

## 类 · WeatherChangeBeforeEventSignal

```text
[type] WeatherChangeBeforeEventSignal  天气变化之前事件信号
```

## 类 · World

```text
[type] World  世界
[call] World.clearDynamicProperties(): void  世界：清除动态属性
[get] World.gameRules: GameRules  世界：读取游戏规则
[call] World.getAbsoluteTime(): number  世界：获取绝对时间
[call] World.getAllPlayers(): Player[]  获取全部玩家
[call] World.getDay(): number  世界：获取世界天数
[call] World.getDefaultSpawnLocation(): Vector3  世界：获取默认出生位置
[call] World.getDifficulty(): Difficulty  世界：获取难度
[call] World.getDimension(dimensionId: string): Dimension  世界：获取维度
[call] World.getDynamicProperty(identifier: string): boolean | number | string | Vector3 | undefined  世界：获取动态属性
[call] World.getDynamicPropertyIds(): string[]  世界：获取动态属性标识符列表
[call] World.getDynamicPropertyTotalByteCount(): number  世界：获取动态属性总字节数
[call] World.getEntity(id: string): Entity | undefined  世界：获取实体
[call] World.getLootTableManager(): LootTableManager  世界：获取战利品表管理器
[call] World.getMoonPhase(): MoonPhase  世界：获取月相
[call] World.getPlayers(options?: EntityQueryOptions): Player[]  查找世界玩家
[call] World.getTimeOfDay(): number  世界：获取一天中的时刻
[get] World.isHardcore: boolean  世界：读取是否极限
[call] World.playMusic(trackId: string, musicOptions?: MusicOptions): void  世界：播放音乐
[call] World.queueMusic(trackId: string, musicOptions?: MusicOptions): void  世界：将音乐加入播放队列
[get] World.scoreboard: Scoreboard  世界：读取记分板
[call] World.sendMessage(message: (RawMessage | string)[] | RawMessage | string): void  向全体玩家发送消息
[call] World.setAbsoluteTime(absoluteTime: number): void  世界：设置绝对时间
[call] World.setDefaultSpawnLocation(spawnLocation: Vector3): void  世界：设置默认出生位置
[call] World.setDifficulty(difficulty: Difficulty): void  世界：设置难度
[call] World.setDynamicProperties(values: Record<string, boolean | number | string | Vector3 | undefined>): void  世界：批量设置动态属性
[call] World.setDynamicProperty(identifier: string, value?: boolean | number | string | Vector3): void  世界：设置动态属性
[call] World.setTimeOfDay(timeOfDay: number | TimeOfDay): void  世界：设置一天中的时刻
[call] World.stopMusic(): void  世界：停止音乐
[get] World.structureManager: StructureManager  世界：读取结构管理器
```

## 类 · WorldAfterEvents

```text
[type] WorldAfterEvents  世界之后事件
```

## 类 · WorldBeforeEvents

```text
[type] WorldBeforeEvents  世界之前事件
```

## 类 · WorldLoadAfterEvent

```text
[type] WorldLoadAfterEvent  世界载入之后事件
```

## 类 · WorldLoadAfterEventSignal

```text
[type] WorldLoadAfterEventSignal  世界载入之后事件信号
```

## 接口 · AABB

```text
[object] AABB = { center: Vector3, extent: Vector3 }  构造轴对齐包围盒
[get] AABB.center: Vector3  轴对齐包围盒：读取中心
[set] AABB.center = Vector3  轴对齐包围盒：设置中心
[get] AABB.extent: Vector3  轴对齐包围盒：读取范围
[set] AABB.extent = Vector3  轴对齐包围盒：设置范围
```

## 接口 · BlockBoundingBox

```text
[object] BlockBoundingBox = { max: Vector3, min: Vector3 }  构造方块包围盒
[get] BlockBoundingBox.max: Vector3  方块包围盒：读取最大
[set] BlockBoundingBox.max = Vector3  方块包围盒：设置最大
[get] BlockBoundingBox.min: Vector3  方块包围盒：读取最小
[set] BlockBoundingBox.min = Vector3  方块包围盒：设置最小
```

## 接口 · BlockCustomComponent

```text
[object] BlockCustomComponent = { beforeOnPlayerPlace?: (arg0: BlockComponentPlayerPlaceBeforeEvent, arg1: CustomComponentParameters) => void, onBreak?: (arg0: BlockComponentBlockBreakEvent, arg1: CustomComponentParameters) => void, onEntityFallOn?: (arg0: BlockComponentEntityFallOnEvent, arg1: CustomComponentParameters) => void, onPlace?: (arg0: BlockComponentOnPlaceEvent, arg1: CustomComponentParameters) => void, onPlayerBreak?: (arg0: BlockComponentPlayerBreakEvent, arg1: CustomComponentParameters) => void, onPlayerInteract?: (arg0: BlockComponentPlayerInteractEvent, arg1: CustomComponentParameters) => void, onRandomTick?: (arg0: BlockComponentRandomTickEvent, arg1: CustomComponentParameters) => void, onStepOff?: (arg0: BlockComponentStepOffEvent, arg1: CustomComponentParameters) => void, onStepOn?: (arg0: BlockComponentStepOnEvent, arg1: CustomComponentParameters) => void, onTick?: (arg0: BlockComponentTickEvent, arg1: CustomComponentParameters) => void }  构造方块自定义组件
[get] BlockCustomComponent.beforeOnPlayerPlace: (arg0: BlockComponentPlayerPlaceBeforeEvent, arg1: CustomComponentParameters) => void  方块自定义组件：读取之前在玩家放置
[set] BlockCustomComponent.beforeOnPlayerPlace = (arg0: BlockComponentPlayerPlaceBeforeEvent, arg1: CustomComponentParameters) => void  方块自定义组件：设置之前在玩家放置
[get] BlockCustomComponent.onBreak: (arg0: BlockComponentBlockBreakEvent, arg1: CustomComponentParameters) => void  方块自定义组件：读取在破坏
[set] BlockCustomComponent.onBreak = (arg0: BlockComponentBlockBreakEvent, arg1: CustomComponentParameters) => void  方块自定义组件：设置在破坏
[get] BlockCustomComponent.onEntityFallOn: (arg0: BlockComponentEntityFallOnEvent, arg1: CustomComponentParameters) => void  方块自定义组件：读取在实体摔落在
[set] BlockCustomComponent.onEntityFallOn = (arg0: BlockComponentEntityFallOnEvent, arg1: CustomComponentParameters) => void  方块自定义组件：设置在实体摔落在
[get] BlockCustomComponent.onPlace: (arg0: BlockComponentOnPlaceEvent, arg1: CustomComponentParameters) => void  方块自定义组件：读取在放置
[set] BlockCustomComponent.onPlace = (arg0: BlockComponentOnPlaceEvent, arg1: CustomComponentParameters) => void  方块自定义组件：设置在放置
[get] BlockCustomComponent.onPlayerBreak: (arg0: BlockComponentPlayerBreakEvent, arg1: CustomComponentParameters) => void  方块自定义组件：读取在玩家破坏
[set] BlockCustomComponent.onPlayerBreak = (arg0: BlockComponentPlayerBreakEvent, arg1: CustomComponentParameters) => void  方块自定义组件：设置在玩家破坏
[get] BlockCustomComponent.onPlayerInteract: (arg0: BlockComponentPlayerInteractEvent, arg1: CustomComponentParameters) => void  方块自定义组件：读取在玩家交互
[set] BlockCustomComponent.onPlayerInteract = (arg0: BlockComponentPlayerInteractEvent, arg1: CustomComponentParameters) => void  方块自定义组件：设置在玩家交互
[get] BlockCustomComponent.onRandomTick: (arg0: BlockComponentRandomTickEvent, arg1: CustomComponentParameters) => void  方块自定义组件：读取在随机游戏刻
[set] BlockCustomComponent.onRandomTick = (arg0: BlockComponentRandomTickEvent, arg1: CustomComponentParameters) => void  方块自定义组件：设置在随机游戏刻
[get] BlockCustomComponent.onStepOff: (arg0: BlockComponentStepOffEvent, arg1: CustomComponentParameters) => void  方块自定义组件：读取在步长关闭
[set] BlockCustomComponent.onStepOff = (arg0: BlockComponentStepOffEvent, arg1: CustomComponentParameters) => void  方块自定义组件：设置在步长关闭
[get] BlockCustomComponent.onStepOn: (arg0: BlockComponentStepOnEvent, arg1: CustomComponentParameters) => void  方块自定义组件：读取在步长在
[set] BlockCustomComponent.onStepOn = (arg0: BlockComponentStepOnEvent, arg1: CustomComponentParameters) => void  方块自定义组件：设置在步长在
[get] BlockCustomComponent.onTick: (arg0: BlockComponentTickEvent, arg1: CustomComponentParameters) => void  方块自定义组件：读取在游戏刻
[set] BlockCustomComponent.onTick = (arg0: BlockComponentTickEvent, arg1: CustomComponentParameters) => void  方块自定义组件：设置在游戏刻
```

## 接口 · BlockEventOptions

```text
[get] BlockEventOptions.blockTypes: string[]  方块事件选项：读取方块类型
[set] BlockEventOptions.blockTypes = string[]  方块事件选项：设置方块类型
[get] BlockEventOptions.permutations: BlockPermutation[]  方块事件选项：读取状态组合
[set] BlockEventOptions.permutations = BlockPermutation[]  方块事件选项：设置状态组合
```

## 接口 · BlockFillOptions

```text
[object] BlockFillOptions = { blockFilter?: BlockFilter, ignoreChunkBoundErrors?: boolean }  构造方块填充选项
[get] BlockFillOptions.blockFilter: BlockFilter  方块填充选项：读取方块筛选
[set] BlockFillOptions.blockFilter = BlockFilter  方块填充选项：设置方块筛选
[get] BlockFillOptions.ignoreChunkBoundErrors: boolean  方块填充选项：读取忽略区块边界错误
[set] BlockFillOptions.ignoreChunkBoundErrors = boolean  方块填充选项：设置忽略区块边界错误
```

## 接口 · BlockFilter

```text
[object] BlockFilter = { excludePermutations?: BlockPermutation[], excludeTags?: string[], excludeTypes?: string[], includePermutations?: BlockPermutation[], includeTags?: string[], includeTypes?: string[] }  构造方块筛选
[get] BlockFilter.excludePermutations: BlockPermutation[]  方块筛选：读取排除状态组合
[set] BlockFilter.excludePermutations = BlockPermutation[]  方块筛选：设置排除状态组合
[get] BlockFilter.excludeTags: string[]  方块筛选：读取排除标签
[set] BlockFilter.excludeTags = string[]  方块筛选：设置排除标签
[get] BlockFilter.excludeTypes: string[]  方块筛选：读取排除类型
[set] BlockFilter.excludeTypes = string[]  方块筛选：设置排除类型
[get] BlockFilter.includePermutations: BlockPermutation[]  方块筛选：读取包含状态组合
[set] BlockFilter.includePermutations = BlockPermutation[]  方块筛选：设置包含状态组合
[get] BlockFilter.includeTags: string[]  方块筛选：读取包含标签
[set] BlockFilter.includeTags = string[]  方块筛选：设置包含标签
[get] BlockFilter.includeTypes: string[]  方块筛选：读取包含类型
[set] BlockFilter.includeTypes = string[]  方块筛选：设置包含类型
```

## 接口 · BlockHitInformation

```text
[object] BlockHitInformation = { block: Block, face: Direction, faceLocation: Vector3 }  构造方块命中信息
[get] BlockHitInformation.block: Block  方块命中信息：读取方块
[set] BlockHitInformation.block = Block  方块命中信息：设置方块
[get] BlockHitInformation.face: Direction  方块命中信息：读取面
[set] BlockHitInformation.face = Direction  方块命中信息：设置面
[get] BlockHitInformation.faceLocation: Vector3  方块命中信息：读取面位置
[set] BlockHitInformation.faceLocation = Vector3  方块命中信息：设置面位置
```

## 接口 · BlockRaycastHit

```text
[object] BlockRaycastHit = { block: Block, face: Direction, faceLocation: Vector3 }  构造方块射线检测命中
[get] BlockRaycastHit.block: Block  方块射线检测命中：读取方块
[set] BlockRaycastHit.block = Block  方块射线检测命中：设置方块
[get] BlockRaycastHit.face: Direction  方块射线检测命中：读取面
[set] BlockRaycastHit.face = Direction  方块射线检测命中：设置面
[get] BlockRaycastHit.faceLocation: Vector3  方块射线检测命中：读取面位置
[set] BlockRaycastHit.faceLocation = Vector3  方块射线检测命中：设置面位置
```

## 接口 · BlockRaycastOptions

```text
继承自 BlockFilter
[object] BlockRaycastOptions = { excludePermutations?: BlockPermutation[], excludeTags?: string[], excludeTypes?: string[], includePermutations?: BlockPermutation[], includeTags?: string[], includeTypes?: string[], includeLiquidBlocks?: boolean, includePassableBlocks?: boolean, maxDistance?: number }  构造方块射线检测选项
[get] BlockRaycastOptions.includeLiquidBlocks: boolean  方块射线检测选项：读取包含液体方块
[set] BlockRaycastOptions.includeLiquidBlocks = boolean  方块射线检测选项：设置包含液体方块
[get] BlockRaycastOptions.includePassableBlocks: boolean  方块射线检测选项：读取包含可穿过方块
[set] BlockRaycastOptions.includePassableBlocks = boolean  方块射线检测选项：设置包含可穿过方块
[get] BlockRaycastOptions.maxDistance: number  方块射线检测选项：读取最大距离
[set] BlockRaycastOptions.maxDistance = number  方块射线检测选项：设置最大距离
```

## 接口 · CameraFadeOptions

```text
[object] CameraFadeOptions = { fadeColor?: RGB, fadeTime?: CameraFadeTimeOptions }  构造摄像机淡入淡出选项
[get] CameraFadeOptions.fadeColor: RGB  摄像机淡入淡出选项：读取淡入淡出颜色
[set] CameraFadeOptions.fadeColor = RGB  摄像机淡入淡出选项：设置淡入淡出颜色
[get] CameraFadeOptions.fadeTime: CameraFadeTimeOptions  摄像机淡入淡出选项：读取淡入淡出时间
[set] CameraFadeOptions.fadeTime = CameraFadeTimeOptions  摄像机淡入淡出选项：设置淡入淡出时间
```

## 接口 · CameraFadeTimeOptions

```text
[object] CameraFadeTimeOptions = { fadeInTime: number, fadeOutTime: number, holdTime: number }  构造摄像机淡入淡出时间选项
[get] CameraFadeTimeOptions.fadeInTime: number  摄像机淡入淡出时间选项：读取淡入淡出进入时间
[set] CameraFadeTimeOptions.fadeInTime = number  摄像机淡入淡出时间选项：设置淡入淡出进入时间
[get] CameraFadeTimeOptions.fadeOutTime: number  摄像机淡入淡出时间选项：读取淡入淡出退出时间
[set] CameraFadeTimeOptions.fadeOutTime = number  摄像机淡入淡出时间选项：设置淡入淡出退出时间
[get] CameraFadeTimeOptions.holdTime: number  摄像机淡入淡出时间选项：读取保持时间
[set] CameraFadeTimeOptions.holdTime = number  摄像机淡入淡出时间选项：设置保持时间
```

## 接口 · CameraFixedBoomOptions

```text
[object] CameraFixedBoomOptions = { entityOffset?: Vector3, viewOffset?: Vector2 }  构造摄像机固定悬臂选项
[get] CameraFixedBoomOptions.entityOffset: Vector3  摄像机固定悬臂选项：读取实体偏移
[set] CameraFixedBoomOptions.entityOffset = Vector3  摄像机固定悬臂选项：设置实体偏移
[get] CameraFixedBoomOptions.viewOffset: Vector2  摄像机固定悬臂选项：读取视角偏移
[set] CameraFixedBoomOptions.viewOffset = Vector2  摄像机固定悬臂选项：设置视角偏移
```

## 接口 · CameraFovOptions

```text
[object] CameraFovOptions = { easeOptions?: EaseOptions, fov?: number }  构造摄像机视野角度选项
[get] CameraFovOptions.easeOptions: EaseOptions  摄像机视野角度选项：读取缓动选项
[set] CameraFovOptions.easeOptions = EaseOptions  摄像机视野角度选项：设置缓动选项
[get] CameraFovOptions.fov: number  摄像机视野角度选项：读取视野角度
[set] CameraFovOptions.fov = number  摄像机视野角度选项：设置视野角度
```

## 接口 · CameraSetFacingOptions

```text
[object] CameraSetFacingOptions = { easeOptions?: EaseOptions, facingEntity: Entity, location?: Vector3 }  构造摄像机设置朝向选项
[get] CameraSetFacingOptions.easeOptions: EaseOptions  摄像机设置朝向选项：读取缓动选项
[set] CameraSetFacingOptions.easeOptions = EaseOptions  摄像机设置朝向选项：设置缓动选项
[get] CameraSetFacingOptions.facingEntity: Entity  摄像机设置朝向选项：读取朝向实体
[set] CameraSetFacingOptions.facingEntity = Entity  摄像机设置朝向选项：设置朝向实体
[get] CameraSetFacingOptions.location: Vector3  摄像机设置朝向选项：读取位置
[set] CameraSetFacingOptions.location = Vector3  摄像机设置朝向选项：设置位置
```

## 接口 · CameraSetLocationOptions

```text
[object] CameraSetLocationOptions = { easeOptions?: EaseOptions, location: Vector3 }  构造摄像机位置选项
[get] CameraSetLocationOptions.easeOptions: EaseOptions  摄像机位置选项：读取缓动选项
[set] CameraSetLocationOptions.easeOptions = EaseOptions  摄像机位置选项：设置缓动选项
[get] CameraSetLocationOptions.location: Vector3  摄像机位置选项：读取位置
[set] CameraSetLocationOptions.location = Vector3  摄像机位置选项：设置位置
```

## 接口 · CameraSetPosOptions

```text
[object] CameraSetPosOptions = { easeOptions?: EaseOptions, facingLocation: Vector3, location?: Vector3 }  构造摄像机坐标选项
[get] CameraSetPosOptions.easeOptions: EaseOptions  摄像机坐标选项：读取缓动选项
[set] CameraSetPosOptions.easeOptions = EaseOptions  摄像机坐标选项：设置缓动选项
[get] CameraSetPosOptions.facingLocation: Vector3  摄像机坐标选项：读取朝向位置
[set] CameraSetPosOptions.facingLocation = Vector3  摄像机坐标选项：设置朝向位置
[get] CameraSetPosOptions.location: Vector3  摄像机坐标选项：读取位置
[set] CameraSetPosOptions.location = Vector3  摄像机坐标选项：设置位置
```

## 接口 · CameraSetRotOptions

```text
[object] CameraSetRotOptions = { easeOptions?: EaseOptions, location?: Vector3, rotation: Vector2 }  构造摄像机设置旋转选项
[get] CameraSetRotOptions.easeOptions: EaseOptions  摄像机设置旋转选项：读取缓动选项
[set] CameraSetRotOptions.easeOptions = EaseOptions  摄像机设置旋转选项：设置缓动选项
[get] CameraSetRotOptions.location: Vector3  摄像机设置旋转选项：读取位置
[set] CameraSetRotOptions.location = Vector3  摄像机设置旋转选项：设置位置
[get] CameraSetRotOptions.rotation: Vector2  摄像机设置旋转选项：读取旋转
[set] CameraSetRotOptions.rotation = Vector2  摄像机设置旋转选项：设置旋转
```

## 接口 · CameraTargetOptions

```text
[object] CameraTargetOptions = { offsetFromTargetCenter?: Vector3, targetEntity: Entity }  构造摄像机目标选项
[get] CameraTargetOptions.offsetFromTargetCenter: Vector3  摄像机目标选项：读取偏移来自目标中心
[set] CameraTargetOptions.offsetFromTargetCenter = Vector3  摄像机目标选项：设置偏移来自目标中心
[get] CameraTargetOptions.targetEntity: Entity  摄像机目标选项：读取目标实体
[set] CameraTargetOptions.targetEntity = Entity  摄像机目标选项：设置目标实体
```

## 接口 · ContainerRules

```text
[object] ContainerRules = { allowedItems: string[], allowNestedStorageItems: boolean, bannedItems: string[], weightLimit?: number }  构造容器规则
[get] ContainerRules.allowedItems: string[]  容器规则：读取允许的物品
[set] ContainerRules.allowedItems = string[]  容器规则：设置允许的物品
[get] ContainerRules.allowNestedStorageItems: boolean  容器规则：读取允许嵌套存储物品
[set] ContainerRules.allowNestedStorageItems = boolean  容器规则：设置允许嵌套存储物品
[get] ContainerRules.bannedItems: string[]  容器规则：读取封禁物品
[set] ContainerRules.bannedItems = string[]  容器规则：设置封禁物品
[get] ContainerRules.weightLimit: number  容器规则：读取权重限制
[set] ContainerRules.weightLimit = number  容器规则：设置权重限制
```

## 接口 · CustomCommand

```text
[object] CustomCommand = { cheatsRequired?: boolean, description: string, mandatoryParameters?: CustomCommandParameter[], name: string, optionalParameters?: CustomCommandParameter[], permissionLevel: CommandPermissionLevel }  构造自定义命令
[get] CustomCommand.cheatsRequired: boolean  自定义命令：读取作弊必需
[set] CustomCommand.cheatsRequired = boolean  自定义命令：设置作弊必需
[get] CustomCommand.description: string  自定义命令：读取描述
[set] CustomCommand.description = string  自定义命令：设置描述
[get] CustomCommand.mandatoryParameters: CustomCommandParameter[]  自定义命令：读取必填参数
[set] CustomCommand.mandatoryParameters = CustomCommandParameter[]  自定义命令：设置必填参数
[get] CustomCommand.name: string  自定义命令：读取名称
[set] CustomCommand.name = string  自定义命令：设置名称
[get] CustomCommand.optionalParameters: CustomCommandParameter[]  自定义命令：读取可选参数
[set] CustomCommand.optionalParameters = CustomCommandParameter[]  自定义命令：设置可选参数
[get] CustomCommand.permissionLevel: CommandPermissionLevel  自定义命令：读取权限等级
[set] CustomCommand.permissionLevel = CommandPermissionLevel  自定义命令：设置权限等级
```
