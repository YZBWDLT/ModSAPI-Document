---
slug: /blocklysapi/api-server-9
sidebar_position: 19
title: "@minecraft/server · 9"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/server.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 接口 · JigsawPlaceOptions

```text
[object] JigsawPlaceOptions = { includeEntities?: boolean, keepJigsaws?: boolean, liquidSettings?: LiquidSettings }  构造拼图放置选项
[get] JigsawPlaceOptions.includeEntities: boolean  拼图放置选项：读取包含实体
[set] JigsawPlaceOptions.includeEntities = boolean  拼图放置选项：设置包含实体
[get] JigsawPlaceOptions.keepJigsaws: boolean  拼图放置选项：读取保留拼图
[set] JigsawPlaceOptions.keepJigsaws = boolean  拼图放置选项：设置保留拼图
[get] JigsawPlaceOptions.liquidSettings: LiquidSettings  拼图放置选项：读取液体设置
[set] JigsawPlaceOptions.liquidSettings = LiquidSettings  拼图放置选项：设置液体设置
```

## 接口 · JigsawStructurePlaceOptions

```text
[object] JigsawStructurePlaceOptions = { ignoreStartHeight?: boolean, includeEntities?: boolean, keepJigsaws?: boolean, liquidSettings?: LiquidSettings }  构造拼图结构放置选项
[get] JigsawStructurePlaceOptions.ignoreStartHeight: boolean  拼图结构放置选项：读取忽略开始高度
[set] JigsawStructurePlaceOptions.ignoreStartHeight = boolean  拼图结构放置选项：设置忽略开始高度
[get] JigsawStructurePlaceOptions.includeEntities: boolean  拼图结构放置选项：读取包含实体
[set] JigsawStructurePlaceOptions.includeEntities = boolean  拼图结构放置选项：设置包含实体
[get] JigsawStructurePlaceOptions.keepJigsaws: boolean  拼图结构放置选项：读取保留拼图
[set] JigsawStructurePlaceOptions.keepJigsaws = boolean  拼图结构放置选项：设置保留拼图
[get] JigsawStructurePlaceOptions.liquidSettings: LiquidSettings  拼图结构放置选项：读取液体设置
[set] JigsawStructurePlaceOptions.liquidSettings = LiquidSettings  拼图结构放置选项：设置液体设置
```

## 接口 · LessThanComparison

```text
[object] LessThanComparison = { lessThan: number }  构造小于于比较
[get] LessThanComparison.lessThan: number  小于于比较：读取小于于
[set] LessThanComparison.lessThan = number  小于于比较：设置小于于
```

## 接口 · LessThanOrEqualsComparison

```text
[object] LessThanOrEqualsComparison = { lessThanOrEquals: number }  构造小于于或等于比较
[get] LessThanOrEqualsComparison.lessThanOrEquals: number  小于于或等于比较：读取小于于或等于
[set] LessThanOrEqualsComparison.lessThanOrEquals = number  小于于或等于比较：设置小于于或等于
```

## 接口 · MusicOptions

```text
[object] MusicOptions = { fade?: number, loop?: boolean, volume?: number }  构造音乐选项
[get] MusicOptions.fade: number  音乐选项：读取淡入淡出
[set] MusicOptions.fade = number  音乐选项：设置淡入淡出
[get] MusicOptions.loop: boolean  音乐选项：读取循环
[set] MusicOptions.loop = boolean  音乐选项：设置循环
[get] MusicOptions.volume: number  音乐选项：读取音量
[set] MusicOptions.volume = number  音乐选项：设置音量
```

## 接口 · NotEqualsComparison

```text
[object] NotEqualsComparison = { notEquals: boolean | number | string }  构造非等于比较
[get] NotEqualsComparison.notEquals: boolean | number | string  非等于比较：读取非等于
[set] NotEqualsComparison.notEquals = boolean | number | string  非等于比较：设置非等于
```

## 接口 · PlayAnimationOptions

```text
[object] PlayAnimationOptions = { blendOutTime?: number, controller?: string, nextState?: string, players?: Player[], stopExpression?: string }  构造播放动画选项
[get] PlayAnimationOptions.blendOutTime: number  播放动画选项：读取混合退出时间
[set] PlayAnimationOptions.blendOutTime = number  播放动画选项：设置混合退出时间
[get] PlayAnimationOptions.controller: string  播放动画选项：读取控制器
[set] PlayAnimationOptions.controller = string  播放动画选项：设置控制器
[get] PlayAnimationOptions.nextState: string  播放动画选项：读取下一项状态
[set] PlayAnimationOptions.nextState = string  播放动画选项：设置下一项状态
[get] PlayAnimationOptions.players: Player[]  播放动画选项：读取玩家
[set] PlayAnimationOptions.players = Player[]  播放动画选项：设置玩家
[get] PlayAnimationOptions.stopExpression: string  播放动画选项：读取停止表达式
[set] PlayAnimationOptions.stopExpression = string  播放动画选项：设置停止表达式
```

## 接口 · PlayerSoundOptions

```text
[object] PlayerSoundOptions = { location?: Vector3, pitch?: number, volume?: number }  构造玩家声音选项
[get] PlayerSoundOptions.location: Vector3  玩家声音选项：读取位置
[set] PlayerSoundOptions.location = Vector3  玩家声音选项：设置位置
[get] PlayerSoundOptions.pitch: number  玩家声音选项：读取音高
[set] PlayerSoundOptions.pitch = number  玩家声音选项：设置音高
[get] PlayerSoundOptions.volume: number  玩家声音选项：读取音量
[set] PlayerSoundOptions.volume = number  玩家声音选项：设置音量
```

## 接口 · ProjectileShootOptions

```text
[object] ProjectileShootOptions = { uncertainty?: number }  构造投射物发射选项
[get] ProjectileShootOptions.uncertainty: number  投射物发射选项：读取不确定度
[set] ProjectileShootOptions.uncertainty = number  投射物发射选项：设置不确定度
```

## 接口 · RangeComparison

```text
[object] RangeComparison = { lowerBound: number, upperBound: number }  构造范围比较
[get] RangeComparison.lowerBound: number  范围比较：读取下限边界
[set] RangeComparison.lowerBound = number  范围比较：设置下限边界
[get] RangeComparison.upperBound: number  范围比较：读取上限边界
[set] RangeComparison.upperBound = number  范围比较：设置上限边界
```

## 接口 · RawMessage

```text
[object] RawMessage = { rawtext?: RawMessage[], score?: RawMessageScore, text?: string, translate?: string, with?: string[] | RawMessage }  构造富文本消息
[get] RawMessage.rawtext: RawMessage[]  富文本消息：读取原始文本
[set] RawMessage.rawtext = RawMessage[]  富文本消息：设置原始文本
[get] RawMessage.score: RawMessageScore  富文本消息：读取分数
[set] RawMessage.score = RawMessageScore  富文本消息：设置分数
[get] RawMessage.text: string  富文本消息：读取文本
[set] RawMessage.text = string  富文本消息：设置文本
[get] RawMessage.translate: string  富文本消息：读取翻译
[set] RawMessage.translate = string  富文本消息：设置翻译
[get] RawMessage.with: string[] | RawMessage  富文本消息：读取带有
[set] RawMessage.with = string[] | RawMessage  富文本消息：设置带有
```

## 接口 · RawMessageScore

```text
[object] RawMessageScore = { name?: string, objective?: string }  构造原始消息分数
[get] RawMessageScore.name: string  原始消息分数：读取名称
[set] RawMessageScore.name = string  原始消息分数：设置名称
[get] RawMessageScore.objective: string  原始消息分数：读取目标
[set] RawMessageScore.objective = string  原始消息分数：设置目标
```

## 接口 · RawText

```text
[object] RawText = { rawtext?: RawMessage[] }  构造富文本
[get] RawText.rawtext: RawMessage[]  富文本：读取原始文本
[set] RawText.rawtext = RawMessage[]  富文本：设置原始文本
```

## 接口 · RGB

```text
[object] RGB = { blue: number, green: number, red: number }  构造颜色
[get] RGB.blue: number  颜色：读取蓝色
[set] RGB.blue = number  颜色：设置蓝色
[get] RGB.green: number  颜色：读取绿色
[set] RGB.green = number  颜色：设置绿色
[get] RGB.red: number  颜色：读取红色
[set] RGB.red = number  颜色：设置红色
```

## 接口 · RGBA

```text
继承自 RGB
[object] RGBA = { blue: number, green: number, red: number, alpha: number }  构造带透明度的颜色
[get] RGBA.alpha: number  带透明度的颜色：读取透明度
[set] RGBA.alpha = number  带透明度的颜色：设置透明度
```

## 接口 · ScoreboardObjectiveDisplayOptions

```text
[object] ScoreboardObjectiveDisplayOptions = { objective: ScoreboardObjective, sortOrder?: ObjectiveSortOrder }  构造记分板目标显示选项
[get] ScoreboardObjectiveDisplayOptions.objective: ScoreboardObjective  记分板目标显示选项：读取目标
[set] ScoreboardObjectiveDisplayOptions.objective = ScoreboardObjective  记分板目标显示选项：设置目标
[get] ScoreboardObjectiveDisplayOptions.sortOrder: ObjectiveSortOrder  记分板目标显示选项：读取排序顺序
[set] ScoreboardObjectiveDisplayOptions.sortOrder = ObjectiveSortOrder  记分板目标显示选项：设置排序顺序
```

## 接口 · ScriptEventMessageFilterOptions

```text
[get] ScriptEventMessageFilterOptions.namespaces: string[]  脚本事件消息筛选选项：读取命名空间
[set] ScriptEventMessageFilterOptions.namespaces = string[]  脚本事件消息筛选选项：设置命名空间
```

## 接口 · SpawnEntityOptions

```text
[object] SpawnEntityOptions = { initialPersistence?: boolean, initialRotation?: number, spawnEvent?: string }  构造生成实体选项
[get] SpawnEntityOptions.initialPersistence: boolean  生成实体选项：读取初始持久化
[set] SpawnEntityOptions.initialPersistence = boolean  生成实体选项：设置初始持久化
[get] SpawnEntityOptions.initialRotation: number  生成实体选项：读取初始旋转
[set] SpawnEntityOptions.initialRotation = number  生成实体选项：设置初始旋转
[get] SpawnEntityOptions.spawnEvent: string  生成实体选项：读取生成事件
[set] SpawnEntityOptions.spawnEvent = string  生成实体选项：设置生成事件
```

## 接口 · StructureCreateOptions

```text
[object] StructureCreateOptions = { includeBlocks?: boolean, includeEntities?: boolean, saveMode?: StructureSaveMode }  构造结构创建选项
[get] StructureCreateOptions.includeBlocks: boolean  结构创建选项：读取包含方块
[set] StructureCreateOptions.includeBlocks = boolean  结构创建选项：设置包含方块
[get] StructureCreateOptions.includeEntities: boolean  结构创建选项：读取包含实体
[set] StructureCreateOptions.includeEntities = boolean  结构创建选项：设置包含实体
[get] StructureCreateOptions.saveMode: StructureSaveMode  结构创建选项：读取保存模式
[set] StructureCreateOptions.saveMode = StructureSaveMode  结构创建选项：设置保存模式
```

## 接口 · StructurePlaceOptions

```text
[object] StructurePlaceOptions = { animationMode?: StructureAnimationMode, animationSeconds?: number, includeBlocks?: boolean, includeEntities?: boolean, integrity?: number, integritySeed?: string, mirror?: StructureMirrorAxis, rotation?: StructureRotation, waterlogged?: boolean }  构造结构放置选项
[get] StructurePlaceOptions.animationMode: StructureAnimationMode  结构放置选项：读取动画模式
[set] StructurePlaceOptions.animationMode = StructureAnimationMode  结构放置选项：设置动画模式
[get] StructurePlaceOptions.animationSeconds: number  结构放置选项：读取动画秒
[set] StructurePlaceOptions.animationSeconds = number  结构放置选项：设置动画秒
[get] StructurePlaceOptions.includeBlocks: boolean  结构放置选项：读取包含方块
[set] StructurePlaceOptions.includeBlocks = boolean  结构放置选项：设置包含方块
[get] StructurePlaceOptions.includeEntities: boolean  结构放置选项：读取包含实体
[set] StructurePlaceOptions.includeEntities = boolean  结构放置选项：设置包含实体
[get] StructurePlaceOptions.integrity: number  结构放置选项：读取完整度
[set] StructurePlaceOptions.integrity = number  结构放置选项：设置完整度
[get] StructurePlaceOptions.integritySeed: string  结构放置选项：读取完整度种子
[set] StructurePlaceOptions.integritySeed = string  结构放置选项：设置完整度种子
[get] StructurePlaceOptions.mirror: StructureMirrorAxis  结构放置选项：读取镜像
[set] StructurePlaceOptions.mirror = StructureMirrorAxis  结构放置选项：设置镜像
[get] StructurePlaceOptions.rotation: StructureRotation  结构放置选项：读取旋转
[set] StructurePlaceOptions.rotation = StructureRotation  结构放置选项：设置旋转
[get] StructurePlaceOptions.waterlogged: boolean  结构放置选项：读取含水
[set] StructurePlaceOptions.waterlogged = boolean  结构放置选项：设置含水
```

## 接口 · TeleportOptions

```text
[object] TeleportOptions = { checkForBlocks?: boolean, dimension?: Dimension, facingLocation?: Vector3, keepVelocity?: boolean, rotation?: Vector2 }  构造传送选项
[get] TeleportOptions.checkForBlocks: boolean  传送选项：读取检查用于方块
[set] TeleportOptions.checkForBlocks = boolean  传送选项：设置检查用于方块
[get] TeleportOptions.dimension: Dimension  传送选项：读取维度
[set] TeleportOptions.dimension = Dimension  传送选项：设置维度
[get] TeleportOptions.facingLocation: Vector3  传送选项：读取朝向位置
[set] TeleportOptions.facingLocation = Vector3  传送选项：设置朝向位置
[get] TeleportOptions.keepVelocity: boolean  传送选项：读取保留速度
[set] TeleportOptions.keepVelocity = boolean  传送选项：设置保留速度
[get] TeleportOptions.rotation: Vector2  传送选项：读取旋转
[set] TeleportOptions.rotation = Vector2  传送选项：设置旋转
```

## 接口 · TitleDisplayOptions

```text
[object] TitleDisplayOptions = { fadeInDuration: number, fadeOutDuration: number, stayDuration: number, subtitle?: (RawMessage | string)[] | RawMessage | string }  构造标题显示选项
[get] TitleDisplayOptions.fadeInDuration: number  标题显示选项：读取淡入淡出进入持续时间
[set] TitleDisplayOptions.fadeInDuration = number  标题显示选项：设置淡入淡出进入持续时间
[get] TitleDisplayOptions.fadeOutDuration: number  标题显示选项：读取淡入淡出退出持续时间
[set] TitleDisplayOptions.fadeOutDuration = number  标题显示选项：设置淡入淡出退出持续时间
[get] TitleDisplayOptions.stayDuration: number  标题显示选项：读取保持持续时间
[set] TitleDisplayOptions.stayDuration = number  标题显示选项：设置保持持续时间
[get] TitleDisplayOptions.subtitle: (RawMessage | string)[] | RawMessage | string  标题显示选项：读取副标题
[set] TitleDisplayOptions.subtitle = (RawMessage | string)[] | RawMessage | string  标题显示选项：设置副标题
```

## 接口 · Vector2

```text
[object] Vector2 = { x: number, y: number }  构造二维向量
[get] Vector2.x: number  二维向量：读取横坐标
[set] Vector2.x = number  二维向量：设置横坐标
[get] Vector2.y: number  二维向量：读取高度
[set] Vector2.y = number  二维向量：设置高度
```

## 接口 · Vector3

```text
[object] Vector3 = { x: number, y: number, z: number }  构造三维坐标
[get] Vector3.x: number  三维坐标：读取横坐标
[set] Vector3.x = number  三维坐标：设置横坐标
[get] Vector3.y: number  三维坐标：读取高度
[set] Vector3.y = number  三维坐标：设置高度
[get] Vector3.z: number  三维坐标：读取纵坐标
[set] Vector3.z = number  三维坐标：设置纵坐标
```

## 接口 · VectorXZ

```text
[object] VectorXZ = { x: number, z: number }  构造水平坐标
[get] VectorXZ.x: number  水平坐标：读取横坐标
[set] VectorXZ.x = number  水平坐标：设置横坐标
[get] VectorXZ.z: number  水平坐标：读取纵坐标
[set] VectorXZ.z = number  水平坐标：设置纵坐标
```

## 接口 · WorldSoundOptions

```text
[object] WorldSoundOptions = { pitch?: number, volume?: number }  构造世界声音选项
[get] WorldSoundOptions.pitch: number  世界声音选项：读取音高
[set] WorldSoundOptions.pitch = number  世界声音选项：设置音高
[get] WorldSoundOptions.volume: number  世界声音选项：读取音量
[set] WorldSoundOptions.volume = number  世界声音选项：设置音量
```

## 枚举 · BlockComponentTypes

```text
[enum] BlockComponentTypes.FluidContainer: BlockComponentTypes  方块组件类型：流体容器
[enum] BlockComponentTypes.Inventory: BlockComponentTypes  方块组件类型：物品栏
[enum] BlockComponentTypes.Piston: BlockComponentTypes  方块组件类型：活塞
[enum] BlockComponentTypes.RecordPlayer: BlockComponentTypes  方块组件类型：记录玩家
[enum] BlockComponentTypes.Sign: BlockComponentTypes  方块组件类型：告示牌
```

## 枚举 · BlockPistonState

```text
[enum] BlockPistonState.Expanded: BlockPistonState  方块活塞状态：已展开
[enum] BlockPistonState.Expanding: BlockPistonState  方块活塞状态：扩展
[enum] BlockPistonState.Retracted: BlockPistonState  方块活塞状态：已缩回
[enum] BlockPistonState.Retracting: BlockPistonState  方块活塞状态：缩回
```

## 枚举 · BlockVolumeIntersection

```text
[enum] BlockVolumeIntersection.Contains: BlockVolumeIntersection  方块体积交集：包含
[enum] BlockVolumeIntersection.Disjoint: BlockVolumeIntersection  方块体积交集：不相交
[enum] BlockVolumeIntersection.Intersects: BlockVolumeIntersection  方块体积交集：相交
```

## 枚举 · BookErrorReason

```text
[enum] BookErrorReason.ExceedsMaxPageLength: BookErrorReason  书错误原因：超出最大页长度
[enum] BookErrorReason.ExceedsMaxPages: BookErrorReason  书错误原因：超出最大页
[enum] BookErrorReason.ExceedsTitleLength: BookErrorReason  书错误原因：超出标题长度
```

## 枚举 · ButtonState

```text
[enum] ButtonState.Pressed: ButtonState  按钮状态：已按下
[enum] ButtonState.Released: ButtonState  按钮状态：已释放
```

## 枚举 · CommandPermissionLevel

```text
[enum] CommandPermissionLevel.Admin: CommandPermissionLevel  命令权限等级：管理员
[enum] CommandPermissionLevel.Any: CommandPermissionLevel  命令权限等级：任意值
[enum] CommandPermissionLevel.GameDirectors: CommandPermissionLevel  命令权限等级：游戏导演
[enum] CommandPermissionLevel.Host: CommandPermissionLevel  命令权限等级：主机
[enum] CommandPermissionLevel.Owner: CommandPermissionLevel  命令权限等级：所属对象
```

## 枚举 · ContainerRulesErrorReason

```text
[enum] ContainerRulesErrorReason.BannedItem: ContainerRulesErrorReason  容器规则错误原因：封禁物品
[enum] ContainerRulesErrorReason.NestedStorageItem: ContainerRulesErrorReason  容器规则错误原因：嵌套存储物品
[enum] ContainerRulesErrorReason.NotAllowedItem: ContainerRulesErrorReason  容器规则错误原因：非允许的物品
[enum] ContainerRulesErrorReason.OverWeightLimit: ContainerRulesErrorReason  容器规则错误原因：超过权重限制
[enum] ContainerRulesErrorReason.ZeroWeightItem: ContainerRulesErrorReason  容器规则错误原因：零权重物品
```

## 枚举 · ControlScheme

```text
[enum] ControlScheme.CameraRelative: ControlScheme  控制方案：摄像机相对
[enum] ControlScheme.CameraRelativeStrafe: ControlScheme  控制方案：摄像机相对横移
[enum] ControlScheme.LockedPlayerRelativeStrafe: ControlScheme  控制方案：锁定玩家相对横移
[enum] ControlScheme.PlayerRelative: ControlScheme  控制方案：玩家相对
[enum] ControlScheme.PlayerRelativeStrafe: ControlScheme  控制方案：玩家相对横移
```

## 枚举 · CustomCommandErrorReason

```text
[enum] CustomCommandErrorReason.AlreadyRegistered: CustomCommandErrorReason  自定义命令错误原因：已经已注册
[enum] CustomCommandErrorReason.EnumDependencyMissing: CustomCommandErrorReason  自定义命令错误原因：枚举依赖缺失
[enum] CustomCommandErrorReason.NamespaceMismatch: CustomCommandErrorReason  自定义命令错误原因：命名空间不匹配
[enum] CustomCommandErrorReason.ParameterLimit: CustomCommandErrorReason  自定义命令错误原因：参数限制
[enum] CustomCommandErrorReason.RegistryInvalid: CustomCommandErrorReason  自定义命令错误原因：注册表无效
[enum] CustomCommandErrorReason.RegistryReadOnly: CustomCommandErrorReason  自定义命令错误原因：注册表读取仅
```

## 枚举 · CustomCommandParamType

```text
[enum] CustomCommandParamType.BlockType: CustomCommandParamType  自定义命令参数类型：方块类型
[enum] CustomCommandParamType.Boolean: CustomCommandParamType  自定义命令参数类型：真假值
[enum] CustomCommandParamType.EntitySelector: CustomCommandParamType  自定义命令参数类型：实体选择器
[enum] CustomCommandParamType.EntityType: CustomCommandParamType  自定义命令参数类型：实体类型
[enum] CustomCommandParamType.Enum: CustomCommandParamType  自定义命令参数类型：枚举
[enum] CustomCommandParamType.Float: CustomCommandParamType  自定义命令参数类型：浮点数
[enum] CustomCommandParamType.Integer: CustomCommandParamType  自定义命令参数类型：整数
[enum] CustomCommandParamType.ItemType: CustomCommandParamType  自定义命令参数类型：物品类型
[enum] CustomCommandParamType.Location: CustomCommandParamType  自定义命令参数类型：位置
[enum] CustomCommandParamType.PlayerSelector: CustomCommandParamType  自定义命令参数类型：玩家选择器
[enum] CustomCommandParamType.String: CustomCommandParamType  自定义命令参数类型：文本
```

## 枚举 · CustomCommandSource

```text
[enum] CustomCommandSource.Block: CustomCommandSource  自定义命令来源：方块
[enum] CustomCommandSource.Entity: CustomCommandSource  自定义命令来源：实体
[enum] CustomCommandSource.NPCDialogue: CustomCommandSource  自定义命令来源：非玩家角色对话
[enum] CustomCommandSource.Server: CustomCommandSource  自定义命令来源：服务端
```

## 枚举 · CustomCommandStatus

```text
[enum] CustomCommandStatus.Failure: CustomCommandStatus  自定义命令状态：失败
[enum] CustomCommandStatus.Success: CustomCommandStatus  自定义命令状态：成功
```

## 枚举 · CustomComponentNameErrorReason

```text
[enum] CustomComponentNameErrorReason.DisallowedNamespace: CustomComponentNameErrorReason  自定义组件名称错误原因：不允许命名空间
[enum] CustomComponentNameErrorReason.NoNamespace: CustomComponentNameErrorReason  自定义组件名称错误原因：无命名空间
```
