---
slug: /blocklysapi/api-server-11
sidebar_position: 21
title: "@minecraft/server · 11"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/server.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 枚举 · InputMode

```text
[enum] InputMode.Gamepad: InputMode  输入模式：手柄
[enum] InputMode.KeyboardAndMouse: InputMode  输入模式：键盘与鼠标
[enum] InputMode.MotionController: InputMode  输入模式：运动控制器
[enum] InputMode.Touch: InputMode  输入模式：触摸
```

## 枚举 · InputPermissionCategory

```text
[enum] InputPermissionCategory.Camera: InputPermissionCategory  输入权限分类：摄像机
[enum] InputPermissionCategory.Dismount: InputPermissionCategory  输入权限分类：下坐骑
[enum] InputPermissionCategory.Jump: InputPermissionCategory  输入权限分类：跳跃
[enum] InputPermissionCategory.LateralMovement: InputPermissionCategory  输入权限分类：横向移动
[enum] InputPermissionCategory.Mount: InputPermissionCategory  输入权限分类：坐骑
[enum] InputPermissionCategory.MoveBackward: InputPermissionCategory  输入权限分类：移动向后
[enum] InputPermissionCategory.MoveForward: InputPermissionCategory  输入权限分类：移动向前
[enum] InputPermissionCategory.MoveLeft: InputPermissionCategory  输入权限分类：移动左
[enum] InputPermissionCategory.Movement: InputPermissionCategory  输入权限分类：移动
[enum] InputPermissionCategory.MoveRight: InputPermissionCategory  输入权限分类：移动右
[enum] InputPermissionCategory.Sneak: InputPermissionCategory  输入权限分类：潜行
```

## 枚举 · ItemComponentTypes

```text
[enum] ItemComponentTypes.Book: ItemComponentTypes  物品组件类型：书
[enum] ItemComponentTypes.Compostable: ItemComponentTypes  物品组件类型：可堆肥
[enum] ItemComponentTypes.Cooldown: ItemComponentTypes  物品组件类型：冷却
[enum] ItemComponentTypes.Durability: ItemComponentTypes  物品组件类型：耐久度
[enum] ItemComponentTypes.Dyeable: ItemComponentTypes  物品组件类型：可染色
[enum] ItemComponentTypes.Enchantable: ItemComponentTypes  物品组件类型：可附魔
[enum] ItemComponentTypes.Food: ItemComponentTypes  物品组件类型：食物
[enum] ItemComponentTypes.Inventory: ItemComponentTypes  物品组件类型：物品栏
[enum] ItemComponentTypes.Potion: ItemComponentTypes  物品组件类型：药水
```

## 枚举 · ItemLockMode

```text
[enum] ItemLockMode.inventory: ItemLockMode  物品锁定模式：物品栏
[enum] ItemLockMode.none: ItemLockMode  物品锁定模式：无
[enum] ItemLockMode.slot: ItemLockMode  物品锁定模式：槽位
```

## 枚举 · LiquidSettings

```text
[enum] LiquidSettings.ApplyWaterlogging: LiquidSettings  液体设置：应用含水
[enum] LiquidSettings.IgnoreWaterlogging: LiquidSettings  液体设置：忽略含水
```

## 枚举 · LiquidType

```text
[enum] LiquidType.Water: LiquidType  液体类型：水
```

## 枚举 · MemoryTier

```text
[enum] MemoryTier.High: MemoryTier  内存层级：高
[enum] MemoryTier.Low: MemoryTier  内存层级：低
[enum] MemoryTier.Mid: MemoryTier  内存层级：中间
[enum] MemoryTier.SuperHigh: MemoryTier  内存层级：超级高
[enum] MemoryTier.SuperLow: MemoryTier  内存层级：超级低
```

## 枚举 · MoonPhase

```text
[enum] MoonPhase.FirstQuarter: MoonPhase  月亮阶段：第一项四分之一
[enum] MoonPhase.FullMoon: MoonPhase  月亮阶段：完整月亮
[enum] MoonPhase.LastQuarter: MoonPhase  月亮阶段：最后四分之一
[enum] MoonPhase.NewMoon: MoonPhase  月亮阶段：新建月亮
[enum] MoonPhase.WaningCrescent: MoonPhase  月亮阶段：亏蛾眉月
[enum] MoonPhase.WaningGibbous: MoonPhase  月亮阶段：亏凸月
[enum] MoonPhase.WaxingCrescent: MoonPhase  月亮阶段：盈蛾眉月
[enum] MoonPhase.WaxingGibbous: MoonPhase  月亮阶段：盈凸月
```

## 枚举 · MovementType

```text
[enum] MovementType.Immovable: MovementType  移动类型：不可移动
[enum] MovementType.Popped: MovementType  移动类型：已弹出
[enum] MovementType.Push: MovementType  移动类型：推动
[enum] MovementType.PushPull: MovementType  移动类型：推动拉动
```

## 枚举 · NamespaceNameErrorReason

```text
[enum] NamespaceNameErrorReason.DisallowedNamespace: NamespaceNameErrorReason  命名空间名称错误原因：不允许命名空间
[enum] NamespaceNameErrorReason.NoNamespace: NamespaceNameErrorReason  命名空间名称错误原因：无命名空间
```

## 枚举 · ObjectiveSortOrder

```text
[enum] ObjectiveSortOrder.Ascending: ObjectiveSortOrder  目标排序顺序：升序
[enum] ObjectiveSortOrder.Descending: ObjectiveSortOrder  目标排序顺序：降序
```

## 枚举 · PaletteColor

```text
[enum] PaletteColor.Black: PaletteColor  调色板颜色：黑色
[enum] PaletteColor.Blue: PaletteColor  调色板颜色：蓝色
[enum] PaletteColor.Brown: PaletteColor  调色板颜色：棕色
[enum] PaletteColor.Cyan: PaletteColor  调色板颜色：青色
[enum] PaletteColor.Gray: PaletteColor  调色板颜色：灰色
[enum] PaletteColor.Green: PaletteColor  调色板颜色：绿色
[enum] PaletteColor.LightBlue: PaletteColor  调色板颜色：光照蓝色
[enum] PaletteColor.Lime: PaletteColor  调色板颜色：黄绿色
[enum] PaletteColor.Magenta: PaletteColor  调色板颜色：品红色
[enum] PaletteColor.Orange: PaletteColor  调色板颜色：橙色
[enum] PaletteColor.Pink: PaletteColor  调色板颜色：粉色
[enum] PaletteColor.Purple: PaletteColor  调色板颜色：紫色
[enum] PaletteColor.Red: PaletteColor  调色板颜色：红色
[enum] PaletteColor.Silver: PaletteColor  调色板颜色：银色
[enum] PaletteColor.White: PaletteColor  调色板颜色：白色
[enum] PaletteColor.Yellow: PaletteColor  调色板颜色：黄色
```

## 枚举 · PlatformType

```text
[enum] PlatformType.Console: PlatformType  平台类型：控制台
[enum] PlatformType.Desktop: PlatformType  平台类型：桌面端
[enum] PlatformType.Mobile: PlatformType  平台类型：移动端
```

## 枚举 · PlayerInventoryType

```text
[enum] PlayerInventoryType.Hotbar: PlayerInventoryType  玩家物品栏类型：快捷栏
[enum] PlayerInventoryType.Inventory: PlayerInventoryType  玩家物品栏类型：物品栏
```

## 枚举 · PlayerPermissionLevel

```text
[enum] PlayerPermissionLevel.Custom: PlayerPermissionLevel  玩家权限等级：自定义
[enum] PlayerPermissionLevel.Member: PlayerPermissionLevel  玩家权限等级：成员
[enum] PlayerPermissionLevel.Operator: PlayerPermissionLevel  玩家权限等级：操作员
[enum] PlayerPermissionLevel.Visitor: PlayerPermissionLevel  玩家权限等级：访客
```

## 枚举 · ScoreboardIdentityType

```text
[enum] ScoreboardIdentityType.Entity: ScoreboardIdentityType  记分板身份类型：实体
[enum] ScoreboardIdentityType.FakePlayer: ScoreboardIdentityType  记分板身份类型：虚拟玩家
[enum] ScoreboardIdentityType.Player: ScoreboardIdentityType  记分板身份类型：玩家
```

## 枚举 · ScriptEventSource

```text
[enum] ScriptEventSource.Block: ScriptEventSource  脚本事件来源：方块
[enum] ScriptEventSource.Entity: ScriptEventSource  脚本事件来源：实体
[enum] ScriptEventSource.NPCDialogue: ScriptEventSource  脚本事件来源：非玩家角色对话
[enum] ScriptEventSource.Server: ScriptEventSource  脚本事件来源：服务端
```

## 枚举 · SignSide

```text
[enum] SignSide.Back: SignSide  告示牌侧面：背部
[enum] SignSide.Front: SignSide  告示牌侧面：正面
```

## 枚举 · StickyType

```text
[enum] StickyType.None: StickyType  黏性类型：无
[enum] StickyType.Same: StickyType  黏性类型：相同
```

## 枚举 · StructureAnimationMode

```text
[enum] StructureAnimationMode.Blocks: StructureAnimationMode  结构动画模式：方块
[enum] StructureAnimationMode.Layers: StructureAnimationMode  结构动画模式：层
[enum] StructureAnimationMode.None: StructureAnimationMode  结构动画模式：无
```

## 枚举 · StructureMirrorAxis

```text
[enum] StructureMirrorAxis.None: StructureMirrorAxis  结构镜像轴：无
[enum] StructureMirrorAxis.X: StructureMirrorAxis  结构镜像轴：横坐标
[enum] StructureMirrorAxis.XZ: StructureMirrorAxis  结构镜像轴：水平面
[enum] StructureMirrorAxis.Z: StructureMirrorAxis  结构镜像轴：纵坐标
```

## 枚举 · StructureRotation

```text
[enum] StructureRotation.None: StructureRotation  结构旋转：无
[enum] StructureRotation.Rotate180: StructureRotation  结构旋转：旋转180
[enum] StructureRotation.Rotate270: StructureRotation  结构旋转：旋转270
[enum] StructureRotation.Rotate90: StructureRotation  结构旋转：旋转90
```

## 枚举 · StructureSaveMode

```text
[enum] StructureSaveMode.Memory: StructureSaveMode  结构保存模式：内存
[enum] StructureSaveMode.World: StructureSaveMode  结构保存模式：世界
```

## 枚举 · TimeOfDay

```text
[enum] TimeOfDay.Day: TimeOfDay  一天中的时刻：天
[enum] TimeOfDay.Midnight: TimeOfDay  一天中的时刻：午夜
[enum] TimeOfDay.Night: TimeOfDay  一天中的时刻：夜晚
[enum] TimeOfDay.Noon: TimeOfDay  一天中的时刻：正午
[enum] TimeOfDay.Sunrise: TimeOfDay  一天中的时刻：日出
[enum] TimeOfDay.Sunset: TimeOfDay  一天中的时刻：日落
```

## 枚举 · TintMethod

```text
[enum] TintMethod.BirchFoliage: TintMethod  染色方法：白桦树叶
[enum] TintMethod.DefaultFoliage: TintMethod  染色方法：默认树叶
[enum] TintMethod.DryFoliage: TintMethod  染色方法：干燥树叶
[enum] TintMethod.EvergreenFoliage: TintMethod  染色方法：常绿树叶
[enum] TintMethod.Grass: TintMethod  染色方法：草
[enum] TintMethod.None: TintMethod  染色方法：无
[enum] TintMethod.Water: TintMethod  染色方法：水
```

## 枚举 · WeatherType

```text
[enum] WeatherType.Clear: WeatherType  天气类型：清除
[enum] WeatherType.Rain: WeatherType  天气类型：下雨
[enum] WeatherType.Thunder: WeatherType  天气类型：雷暴
```

## 事件 · SystemAfterEvents

```text
[event] system.afterEvents.scriptEventReceive.subscribe((event: ScriptEventCommandMessageAfterEvent) => void)  当接收脚本事件之后
```

## 事件 · SystemBeforeEvents

```text
[event] system.beforeEvents.shutdown.subscribe((event: ShutdownEvent) => void)  当关闭之前
[event] system.beforeEvents.startup.subscribe((event: StartupEvent) => void)  当启动之前
```

## 事件 · WorldAfterEvents

```text
[event] world.afterEvents.blockExplode.subscribe((event: BlockExplodeAfterEvent) => void)  当方块爆炸之后
[event] world.afterEvents.buttonPush.subscribe((event: ButtonPushAfterEvent) => void)  当按钮推动之后
[event] world.afterEvents.dataDrivenEntityTrigger.subscribe((event: DataDrivenEntityTriggerAfterEvent) => void)  当数据驱动实体触发之后
[event] world.afterEvents.effectAdd.subscribe((event: EffectAddAfterEvent) => void)  当效果添加之后
[event] world.afterEvents.entityDie.subscribe((event: EntityDieAfterEvent) => void)  当实体死亡之后
[event] world.afterEvents.entityHealthChanged.subscribe((event: EntityHealthChangedAfterEvent) => void)  当实体生命值已变化之后
[event] world.afterEvents.entityHitBlock.subscribe((event: EntityHitBlockAfterEvent) => void)  当实体命中方块之后
[event] world.afterEvents.entityHitEntity.subscribe((event: EntityHitEntityAfterEvent) => void)  当实体命中实体之后
[event] world.afterEvents.entityHurt.subscribe((event: EntityHurtAfterEvent) => void)  当实体受伤之后
[event] world.afterEvents.entityLoad.subscribe((event: EntityLoadAfterEvent) => void)  当实体载入之后
[event] world.afterEvents.entityRemove.subscribe((event: EntityRemoveAfterEvent) => void)  当实体移除之后
[event] world.afterEvents.entitySpawn.subscribe((event: EntitySpawnAfterEvent) => void)  当实体生成之后
[event] world.afterEvents.explosion.subscribe((event: ExplosionAfterEvent) => void)  当爆炸之后
[event] world.afterEvents.gameRuleChange.subscribe((event: GameRuleChangeAfterEvent) => void)  当游戏规则变化之后
[event] world.afterEvents.itemCompleteUse.subscribe((event: ItemCompleteUseAfterEvent) => void)  当物品完成使用之后
[event] world.afterEvents.itemReleaseUse.subscribe((event: ItemReleaseUseAfterEvent) => void)  当物品释放使用之后
[event] world.afterEvents.itemStartUse.subscribe((event: ItemStartUseAfterEvent) => void)  当物品开始使用之后
[event] world.afterEvents.itemStartUseOn.subscribe((event: ItemStartUseOnAfterEvent) => void)  当物品开始使用在之后
[event] world.afterEvents.itemStopUse.subscribe((event: ItemStopUseAfterEvent) => void)  当物品停止使用之后
[event] world.afterEvents.itemStopUseOn.subscribe((event: ItemStopUseOnAfterEvent) => void)  当物品停止使用在之后
[event] world.afterEvents.itemUse.subscribe((event: ItemUseAfterEvent) => void)  当使用物品之后
[event] world.afterEvents.leverAction.subscribe((event: LeverActionAfterEvent) => void)  当拉杆操作之后
[event] world.afterEvents.pistonActivate.subscribe((event: PistonActivateAfterEvent) => void)  当活塞激活之后
[event] world.afterEvents.playerBreakBlock.subscribe((event: PlayerBreakBlockAfterEvent) => void)  当玩家破坏方块之后
[event] world.afterEvents.playerButtonInput.subscribe((event: PlayerButtonInputAfterEvent) => void)  当玩家按钮输入之后
[event] world.afterEvents.playerDimensionChange.subscribe((event: PlayerDimensionChangeAfterEvent) => void)  当玩家维度变化之后
[event] world.afterEvents.playerEmote.subscribe((event: PlayerEmoteAfterEvent) => void)  当玩家表情动作之后
[event] world.afterEvents.playerGameModeChange.subscribe((event: PlayerGameModeChangeAfterEvent) => void)  当玩家游戏模式变化之后
[event] world.afterEvents.playerHotbarSelectedSlotChange.subscribe((event: PlayerHotbarSelectedSlotChangeAfterEvent) => void)  当玩家快捷栏已选槽位变化之后
[event] world.afterEvents.playerInputModeChange.subscribe((event: PlayerInputModeChangeAfterEvent) => void)  当玩家输入模式变化之后
[event] world.afterEvents.playerInputPermissionCategoryChange.subscribe((event: PlayerInputPermissionCategoryChangeAfterEvent) => void)  当玩家输入权限分类变化之后
[event] world.afterEvents.playerInteractWithBlock.subscribe((event: PlayerInteractWithBlockAfterEvent) => void)  当玩家交互带有方块之后
[event] world.afterEvents.playerInteractWithEntity.subscribe((event: PlayerInteractWithEntityAfterEvent) => void)  当玩家交互带有实体之后
[event] world.afterEvents.playerInventoryItemChange.subscribe((event: PlayerInventoryItemChangeAfterEvent) => void)  当玩家物品栏物品变化之后
[event] world.afterEvents.playerJoin.subscribe((event: PlayerJoinAfterEvent) => void)  当玩家加入之后
[event] world.afterEvents.playerLeave.subscribe((event: PlayerLeaveAfterEvent) => void)  当玩家离开之后
[event] world.afterEvents.playerPlaceBlock.subscribe((event: PlayerPlaceBlockAfterEvent) => void)  当玩家放置方块之后
[event] world.afterEvents.playerSpawn.subscribe((event: PlayerSpawnAfterEvent) => void)  当玩家生成之后
[event] world.afterEvents.pressurePlatePop.subscribe((event: PressurePlatePopAfterEvent) => void)  当压力板弹出之后
[event] world.afterEvents.pressurePlatePush.subscribe((event: PressurePlatePushAfterEvent) => void)  当压力板推动之后
[event] world.afterEvents.projectileHitBlock.subscribe((event: ProjectileHitBlockAfterEvent) => void)  当投射物命中方块之后
[event] world.afterEvents.projectileHitEntity.subscribe((event: ProjectileHitEntityAfterEvent) => void)  当投射物命中实体之后
[event] world.afterEvents.targetBlockHit.subscribe((event: TargetBlockHitAfterEvent) => void)  当目标方块命中之后
[event] world.afterEvents.tripWireTrip.subscribe((event: TripWireTripAfterEvent) => void)  当绊线导线绊线之后
[event] world.afterEvents.weatherChange.subscribe((event: WeatherChangeAfterEvent) => void)  当天气变化之后
[event] world.afterEvents.worldLoad.subscribe((event: WorldLoadAfterEvent) => void)  当世界载入之后
```

## 事件 · WorldBeforeEvents

```text
[event] world.beforeEvents.effectAdd.subscribe((event: EffectAddBeforeEvent) => void)  当效果添加之前
[event] world.beforeEvents.entityRemove.subscribe((event: EntityRemoveBeforeEvent) => void)  当实体移除之前
[event] world.beforeEvents.explosion.subscribe((event: ExplosionBeforeEvent) => void)  当爆炸之前
[event] world.beforeEvents.itemUse.subscribe((event: ItemUseBeforeEvent) => void)  当使用物品之前
[event] world.beforeEvents.playerBreakBlock.subscribe((event: PlayerBreakBlockBeforeEvent) => void)  当玩家破坏方块之前
[event] world.beforeEvents.playerGameModeChange.subscribe((event: PlayerGameModeChangeBeforeEvent) => void)  当玩家游戏模式变化之前
[event] world.beforeEvents.playerInteractWithBlock.subscribe((event: PlayerInteractWithBlockBeforeEvent) => void)  当玩家交互带有方块之前
[event] world.beforeEvents.playerInteractWithEntity.subscribe((event: PlayerInteractWithEntityBeforeEvent) => void)  当玩家交互带有实体之前
[event] world.beforeEvents.playerLeave.subscribe((event: PlayerLeaveBeforeEvent) => void)  当玩家离开之前
[event] world.beforeEvents.weatherChange.subscribe((event: WeatherChangeBeforeEvent) => void)  当天气变化之前
```

## 变量 · HudElementsCount

```text
[global] HudElementsCount: any  抬头显示元素数量
```

## 变量 · HudVisibilityCount

```text
[global] HudVisibilityCount: any  抬头显示可见性数量
```

## 变量 · MoonPhaseCount

```text
[global] MoonPhaseCount: any  月亮阶段数量
```

## 变量 · system

```text
[global] system: System  游戏调度器
```

## 变量 · TicksPerDay

```text
[global] TicksPerDay: any  每天游戏刻数
```

## 变量 · TicksPerSecond

```text
[global] TicksPerSecond: any  每秒游戏刻数
```

## 变量 · world

```text
[global] world: World  当前世界
```
