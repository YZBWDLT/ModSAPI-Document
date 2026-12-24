---
slug: /blocklysapi/api-server-5
sidebar_position: 15
title: "@minecraft/server · 5"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/server.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 类 · ItemStartUseAfterEvent

```text
[type] ItemStartUseAfterEvent  物品开始使用之后事件
[get] ItemStartUseAfterEvent.itemStack: ItemStack  物品开始使用之后事件：读取物品堆叠
[get] ItemStartUseAfterEvent.source: Player  物品开始使用之后事件：读取来源
[get] ItemStartUseAfterEvent.useDuration: number  物品开始使用之后事件：读取使用持续时间
```

## 类 · ItemStartUseAfterEventSignal

```text
[type] ItemStartUseAfterEventSignal  物品开始使用之后事件信号
```

## 类 · ItemStartUseOnAfterEvent

```text
[type] ItemStartUseOnAfterEvent  物品开始使用在之后事件
[get] ItemStartUseOnAfterEvent.block: Block  物品开始使用在之后事件：读取方块
[get] ItemStartUseOnAfterEvent.blockFace: Direction  物品开始使用在之后事件：读取方块面
[get] ItemStartUseOnAfterEvent.itemStack: ItemStack  物品开始使用在之后事件：读取物品堆叠
[get] ItemStartUseOnAfterEvent.source: Player  物品开始使用在之后事件：读取来源
```

## 类 · ItemStartUseOnAfterEventSignal

```text
[type] ItemStartUseOnAfterEventSignal  物品开始使用在之后事件信号
```

## 类 · ItemStopUseAfterEvent

```text
[type] ItemStopUseAfterEvent  物品停止使用之后事件
[get] ItemStopUseAfterEvent.itemStack: ItemStack  物品停止使用之后事件：读取物品堆叠
[get] ItemStopUseAfterEvent.source: Player  物品停止使用之后事件：读取来源
[get] ItemStopUseAfterEvent.useDuration: number  物品停止使用之后事件：读取使用持续时间
```

## 类 · ItemStopUseAfterEventSignal

```text
[type] ItemStopUseAfterEventSignal  物品停止使用之后事件信号
```

## 类 · ItemStopUseOnAfterEvent

```text
[type] ItemStopUseOnAfterEvent  物品停止使用在之后事件
[get] ItemStopUseOnAfterEvent.block: Block  物品停止使用在之后事件：读取方块
[get] ItemStopUseOnAfterEvent.itemStack: ItemStack  物品停止使用在之后事件：读取物品堆叠
[get] ItemStopUseOnAfterEvent.source: Player  物品停止使用在之后事件：读取来源
```

## 类 · ItemStopUseOnAfterEventSignal

```text
[type] ItemStopUseOnAfterEventSignal  物品停止使用在之后事件信号
```

## 类 · ItemType

```text
[type] ItemType  物品类型
[get] ItemType.id: string  物品类型：读取标识符
```

## 类 · ItemTypes

```text
[static call] ItemTypes.get(itemId: string): ItemType | undefined  物品类型：获取
[static call] ItemTypes.getAll(): ItemType[]  物品类型：获取全部
```

## 类 · ItemUseAfterEvent

```text
[type] ItemUseAfterEvent  物品使用之后事件
[get] ItemUseAfterEvent.itemStack: ItemStack  物品使用之后事件：读取物品堆叠
[set] ItemUseAfterEvent.itemStack = ItemStack  物品使用之后事件：设置物品堆叠
[get] ItemUseAfterEvent.source: Player  物品使用之后事件：读取来源
```

## 类 · ItemUseAfterEventSignal

```text
[type] ItemUseAfterEventSignal  物品使用之后事件信号
```

## 类 · ItemUseBeforeEvent

```text
继承自 ItemUseAfterEvent
[type] ItemUseBeforeEvent  物品使用之前事件
[get] ItemUseBeforeEvent.cancel: boolean  物品使用之前事件：读取取消
[set] ItemUseBeforeEvent.cancel = boolean  物品使用之前事件：设置取消
```

## 类 · ItemUseBeforeEventSignal

```text
[type] ItemUseBeforeEventSignal  物品使用之前事件信号
```

## 类 · ItemUseOnEvent

```text
[type] ItemUseOnEvent  物品使用在事件
[get] ItemUseOnEvent.block: Block  物品使用在事件：读取方块
[get] ItemUseOnEvent.blockFace: Direction  物品使用在事件：读取方块面
[get] ItemUseOnEvent.faceLocation: Vector3  物品使用在事件：读取面位置
[get] ItemUseOnEvent.itemStack: ItemStack  物品使用在事件：读取物品堆叠
```

## 类 · KilledByEntityCondition

```text
继承自 LootItemCondition
[type] KilledByEntityCondition  被杀按实体条件
[get] KilledByEntityCondition.entityType: string  被杀按实体条件：读取实体类型
```

## 类 · KilledByPlayerCondition

```text
继承自 LootItemCondition
[type] KilledByPlayerCondition  被杀按玩家条件
```

## 类 · KilledByPlayerOrPetsCondition

```text
继承自 LootItemCondition
[type] KilledByPlayerOrPetsCondition  被杀按玩家或宠物条件
```

## 类 · LeverActionAfterEvent

```text
继承自 BlockEvent
[type] LeverActionAfterEvent  拉杆操作之后事件
[get] LeverActionAfterEvent.isPowered: boolean  拉杆操作之后事件：读取是否充能
[get] LeverActionAfterEvent.player: Player  拉杆操作之后事件：读取玩家
```

## 类 · LeverActionAfterEventSignal

```text
[type] LeverActionAfterEventSignal  拉杆操作之后事件信号
```

## 类 · ListBlockVolume

```text
继承自 BlockVolumeBase
[new] new ListBlockVolume(locations: Vector3[])  创建列表方块体积
[call] ListBlockVolume.add(locations: Vector3[]): void  列表方块体积：添加
[call] ListBlockVolume.remove(locations: Vector3[]): void  列表方块体积：移除
```

## 类 · LocationInUnloadedChunkError

```text
继承自 Error
[type] LocationInUnloadedChunkError  位置进入未加载区块错误
```

## 类 · LocationOutOfWorldBoundariesError

```text
继承自 Error
[type] LocationOutOfWorldBoundariesError  位置退出的世界边界错误
```

## 类 · LootingEnchantFunction

```text
继承自 LootItemFunction
[type] LootingEnchantFunction  抢夺附魔函数
[get] LootingEnchantFunction.count: NumberRange  抢夺附魔函数：读取数量
```

## 类 · LootItem

```text
继承自 LootPoolEntry
[type] LootItem  战利品物品
[get] LootItem.functions: LootItemFunction[]  战利品物品：读取函数
[get] LootItem.name: ItemType  战利品物品：读取名称
```

## 类 · LootItemCondition

```text
[type] LootItemCondition  战利品物品条件
```

## 类 · LootItemFunction

```text
[type] LootItemFunction  战利品物品函数
[get] LootItemFunction.conditions: LootItemCondition[]  战利品物品函数：读取条件
```

## 类 · LootPool

```text
[type] LootPool  战利品池
[get] LootPool.bonusRolls: NumberRange  战利品池：读取加成抽取次数
[get] LootPool.conditions: LootItemCondition[]  战利品池：读取条件
[get] LootPool.entries: LootPoolEntry[]  战利品池：读取条目
[get] LootPool.rolls: NumberRange  战利品池：读取抽取次数
[get] LootPool.tiers: LootPoolTiers  战利品池：读取层级
```

## 类 · LootPoolEntry

```text
[type] LootPoolEntry  战利品池条目
[get] LootPoolEntry.quality: number  战利品池条目：读取品质
[get] LootPoolEntry.subTable: LootPoolEntry  战利品池条目：读取子表
[get] LootPoolEntry.weight: number  战利品池条目：读取权重
```

## 类 · LootPoolTiers

```text
[type] LootPoolTiers  战利品池层级
[get] LootPoolTiers.bonusChance: number  战利品池层级：读取加成概率
[get] LootPoolTiers.bonusRolls: number  战利品池层级：读取加成抽取次数
[get] LootPoolTiers.initialRange: number  战利品池层级：读取初始范围
```

## 类 · LootTable

```text
[type] LootTable  战利品表
[get] LootTable.path: string  战利品表：读取路径
[get] LootTable.pools: LootPool[]  战利品表：读取池
```

## 类 · LootTableEntry

```text
继承自 LootPoolEntry
[type] LootTableEntry  战利品表条目
[get] LootTableEntry.lootTable: LootTable  战利品表条目：读取战利品表
```

## 类 · LootTableManager

```text
[type] LootTableManager  战利品表管理器
[call] LootTableManager.generateLootFromBlock(block: Block, tool?: ItemStack): ItemStack[] | undefined  战利品表管理器：生成方块战利品
[call] LootTableManager.generateLootFromBlockPermutation(blockPermutation: BlockPermutation, tool?: ItemStack): ItemStack[] | undefined  战利品表管理器：按方块状态生成战利品
[call] LootTableManager.generateLootFromBlockType(scriptBlockType: BlockType, tool?: ItemStack): ItemStack[] | undefined  战利品表管理器：按方块类型生成战利品
[call] LootTableManager.generateLootFromEntity(entity: Entity, tool?: ItemStack): ItemStack[] | undefined  战利品表管理器：生成实体战利品
[call] LootTableManager.generateLootFromEntityType(entityType: EntityType, tool?: ItemStack): ItemStack[] | undefined  战利品表管理器：按实体类型生成战利品
[call] LootTableManager.generateLootFromTable(lootTable: LootTable, tool?: ItemStack): ItemStack[] | undefined  战利品表管理器：按战利品表生成物品
[call] LootTableManager.getLootTable(path: string): LootTable | undefined  战利品表管理器：获取战利品表
```

## 类 · LootTableReference

```text
继承自 LootPoolEntry
[type] LootTableReference  战利品表引用
[get] LootTableReference.path: string  战利品表引用：读取路径
```

## 类 · MatchToolCondition

```text
继承自 LootItemCondition
[type] MatchToolCondition  匹配工具条件
[get] MatchToolCondition.count: NumberRange  匹配工具条件：读取数量
[get] MatchToolCondition.durability: NumberRange  匹配工具条件：读取耐久度
[get] MatchToolCondition.enchantments: EnchantInfo[]  匹配工具条件：读取附魔
[get] MatchToolCondition.itemName: string  匹配工具条件：读取物品名称
[get] MatchToolCondition.itemTagsAll: string[]  匹配工具条件：读取物品标签全部
[get] MatchToolCondition.itemTagsAny: string[]  匹配工具条件：读取物品标签任意值
[get] MatchToolCondition.itemTagsNone: string[]  匹配工具条件：读取物品标签无
```

## 类 · MolangVariableMap

```text
[new] new MolangVariableMap()  创建动画表达式变量映射
[call] MolangVariableMap.setColorRGB(variableName: string, color: RGB): void  动画表达式变量映射：设置颜色
[call] MolangVariableMap.setColorRGBA(variableName: string, color: RGBA): void  动画表达式变量映射：设置颜色与透明度
[call] MolangVariableMap.setFloat(variableName: string, number: number): void  动画表达式变量映射：设置浮点数
[call] MolangVariableMap.setSpeedAndDirection(variableName: string, speed: number, direction: Vector3): void  动画表达式变量映射：设置速度与方向
[call] MolangVariableMap.setVector3(variableName: string, vector: Vector3): void  动画表达式变量映射：设置三维向量
```

## 类 · NamespaceNameError

```text
继承自 Error
[type] NamespaceNameError  命名空间名称错误
[get] NamespaceNameError.reason: NamespaceNameErrorReason  命名空间名称错误：读取原因
[set] NamespaceNameError.reason = NamespaceNameErrorReason  命名空间名称错误：设置原因
```

## 类 · PassengerOfEntityCondition

```text
继承自 LootItemCondition
[type] PassengerOfEntityCondition  乘客的实体条件
[get] PassengerOfEntityCondition.entityType: string  乘客的实体条件：读取实体类型
```

## 类 · PistonActivateAfterEvent

```text
继承自 BlockEvent
[type] PistonActivateAfterEvent  活塞激活之后事件
[get] PistonActivateAfterEvent.isExpanding: boolean  活塞激活之后事件：读取是否扩展
[get] PistonActivateAfterEvent.piston: BlockPistonComponent  活塞激活之后事件：读取活塞
```

## 类 · PistonActivateAfterEventSignal

```text
[type] PistonActivateAfterEventSignal  活塞激活之后事件信号
```

## 类 · PlaceJigsawError

```text
继承自 Error
[type] PlaceJigsawError  放置拼图错误
```

## 类 · Player

```text
继承自 Entity
[type] Player  玩家
[call] Player.addExperience(amount: number): number  玩家：添加经验
[call] Player.addLevels(amount: number): number  玩家：添加等级
[get] Player.camera: Camera  玩家：读取摄像机
[call] Player.clearPropertyOverridesForEntity(targetEntity: Entity | string): void  玩家：清除实体的全部属性覆盖
[get] Player.clientSystemInfo: ClientSystemInfo  玩家：读取客户端调度器信息
[get] Player.commandPermissionLevel: CommandPermissionLevel  玩家：读取命令权限等级
[set] Player.commandPermissionLevel = CommandPermissionLevel  玩家：设置命令权限等级
[call] Player.getControlScheme(): ControlScheme  玩家：获取控制方案
[call] Player.getGameMode(): GameMode  玩家：获取游戏模式
[call] Player.getItemCooldown(cooldownCategory: string): number  玩家：获取物品冷却
[call] Player.getSpawnPoint(): DimensionLocation | undefined  玩家：获取重生点
[call] Player.getTotalXp(): number  玩家：获取总经验
[get] Player.graphicsMode: GraphicsMode  玩家：读取图形模式
[get] Player.inputInfo: InputInfo  玩家：读取输入信息
[get] Player.inputPermissions: PlayerInputPermissions  玩家：读取输入权限
[get] Player.isEmoting: boolean  玩家：读取是否表情动作中
[get] Player.isFlying: boolean  玩家：读取是否飞行
[get] Player.isGliding: boolean  玩家：读取是否滑翔
[get] Player.isJumping: boolean  玩家：读取是否跳跃
[get] Player.level: number  玩家：读取等级
[get] Player.name: string  玩家：读取名称
[get] Player.onScreenDisplay: ScreenDisplay  玩家：读取屏幕显示
[get] Player.playerPermissionLevel: PlayerPermissionLevel  玩家：读取玩家权限等级
[call] Player.playMusic(trackId: string, musicOptions?: MusicOptions): void  玩家：播放音乐
[call] Player.playSound(soundId: string, soundOptions?: PlayerSoundOptions): void  玩家：播放声音
[call] Player.queueMusic(trackId: string, musicOptions?: MusicOptions): void  玩家：将音乐加入播放队列
[call] Player.removePropertyOverrideForEntity(targetEntity: Entity, identifier: string): void  玩家：移除实体的属性覆盖
[call] Player.resetLevel(): void  玩家：重置等级
[get] Player.selectedSlotIndex: number  玩家：读取选中槽位下标
[set] Player.selectedSlotIndex = number  玩家：设置选中槽位下标
[call] Player.sendMessage(message: (RawMessage | string)[] | RawMessage | string): void  玩家：发送聊天消息
[call] Player.setControlScheme(controlScheme?: ControlScheme): void  玩家：设置控制方案
[call] Player.setGameMode(gameMode?: GameMode): void  玩家：设置游戏模式
[call] Player.setPropertyOverrideForEntity(targetEntity: Entity, identifier: string, value: boolean | number | string): void  玩家：覆盖实体属性
[call] Player.setSpawnPoint(spawnPoint?: DimensionLocation): void  玩家：设置重生点
[call] Player.spawnParticle(effectName: string, location: Vector3, molangVariables?: MolangVariableMap): void  玩家：生成粒子
[call] Player.startItemCooldown(cooldownCategory: string, tickDuration: number): void  玩家：开始物品冷却
[call] Player.stopMusic(): void  玩家：停止音乐
[get] Player.totalXpNeededForNextLevel: number  玩家：读取总计经验所需用于下一项等级
[get] Player.xpEarnedAtCurrentLevel: number  玩家：读取经验获得位于当前等级
```

## 类 · PlayerBreakBlockAfterEvent

```text
继承自 BlockEvent
[type] PlayerBreakBlockAfterEvent  玩家破坏方块之后事件
[get] PlayerBreakBlockAfterEvent.brokenBlockPermutation: BlockPermutation  玩家破坏方块之后事件：读取已损坏方块状态组合
[get] PlayerBreakBlockAfterEvent.itemStackAfterBreak: ItemStack  玩家破坏方块之后事件：读取物品堆叠之后破坏
[get] PlayerBreakBlockAfterEvent.itemStackBeforeBreak: ItemStack  玩家破坏方块之后事件：读取物品堆叠之前破坏
[get] PlayerBreakBlockAfterEvent.player: Player  玩家破坏方块之后事件：读取玩家
```

## 类 · PlayerBreakBlockAfterEventSignal

```text
[type] PlayerBreakBlockAfterEventSignal  玩家破坏方块之后事件信号
```

## 类 · PlayerBreakBlockBeforeEvent

```text
继承自 BlockEvent
[type] PlayerBreakBlockBeforeEvent  玩家破坏方块之前事件
[get] PlayerBreakBlockBeforeEvent.cancel: boolean  玩家破坏方块之前事件：读取取消
[set] PlayerBreakBlockBeforeEvent.cancel = boolean  玩家破坏方块之前事件：设置取消
[get] PlayerBreakBlockBeforeEvent.itemStack: ItemStack  玩家破坏方块之前事件：读取物品堆叠
[set] PlayerBreakBlockBeforeEvent.itemStack = ItemStack  玩家破坏方块之前事件：设置物品堆叠
[get] PlayerBreakBlockBeforeEvent.player: Player  玩家破坏方块之前事件：读取玩家
```

## 类 · PlayerBreakBlockBeforeEventSignal

```text
[type] PlayerBreakBlockBeforeEventSignal  玩家破坏方块之前事件信号
```

## 类 · PlayerButtonInputAfterEvent

```text
[type] PlayerButtonInputAfterEvent  玩家按钮输入之后事件
[get] PlayerButtonInputAfterEvent.button: InputButton  玩家按钮输入之后事件：读取按钮
[get] PlayerButtonInputAfterEvent.newButtonState: ButtonState  玩家按钮输入之后事件：读取新建按钮状态
[get] PlayerButtonInputAfterEvent.player: Player  玩家按钮输入之后事件：读取玩家
```

## 类 · PlayerButtonInputAfterEventSignal

```text
[type] PlayerButtonInputAfterEventSignal  玩家按钮输入之后事件信号
```

## 类 · PlayerCursorInventoryComponent

```text
继承自 EntityComponent
[call] PlayerCursorInventoryComponent.clear(): void  玩家光标物品栏组件：清除
[static get] PlayerCursorInventoryComponent.componentId: any  玩家光标物品栏组件：读取组件标识符
[get] PlayerCursorInventoryComponent.item: ItemStack  玩家光标物品栏组件：读取物品
```

## 类 · PlayerDimensionChangeAfterEvent

```text
[type] PlayerDimensionChangeAfterEvent  玩家维度变化之后事件
[get] PlayerDimensionChangeAfterEvent.fromDimension: Dimension  玩家维度变化之后事件：读取来自维度
[get] PlayerDimensionChangeAfterEvent.fromLocation: Vector3  玩家维度变化之后事件：读取来自位置
[get] PlayerDimensionChangeAfterEvent.player: Player  玩家维度变化之后事件：读取玩家
[get] PlayerDimensionChangeAfterEvent.toDimension: Dimension  玩家维度变化之后事件：读取到维度
[get] PlayerDimensionChangeAfterEvent.toLocation: Vector3  玩家维度变化之后事件：读取到位置
```

## 类 · PlayerDimensionChangeAfterEventSignal

```text
[type] PlayerDimensionChangeAfterEventSignal  玩家维度变化之后事件信号
```

## 类 · PlayerEmoteAfterEvent

```text
[type] PlayerEmoteAfterEvent  玩家表情动作之后事件
[get] PlayerEmoteAfterEvent.personaPieceId: string  玩家表情动作之后事件：读取角色外观部件标识符
[get] PlayerEmoteAfterEvent.player: Player  玩家表情动作之后事件：读取玩家
```

## 类 · PlayerEmoteAfterEventSignal

```text
[type] PlayerEmoteAfterEventSignal  玩家表情动作之后事件信号
```

## 类 · PlayerGameModeChangeAfterEvent

```text
[type] PlayerGameModeChangeAfterEvent  玩家游戏模式变化之后事件
[get] PlayerGameModeChangeAfterEvent.fromGameMode: GameMode  玩家游戏模式变化之后事件：读取来自游戏模式
[get] PlayerGameModeChangeAfterEvent.player: Player  玩家游戏模式变化之后事件：读取玩家
[get] PlayerGameModeChangeAfterEvent.toGameMode: GameMode  玩家游戏模式变化之后事件：读取到游戏模式
```

## 类 · PlayerGameModeChangeAfterEventSignal

```text
[type] PlayerGameModeChangeAfterEventSignal  玩家游戏模式变化之后事件信号
```

## 类 · PlayerGameModeChangeBeforeEvent

```text
[type] PlayerGameModeChangeBeforeEvent  玩家游戏模式变化之前事件
[get] PlayerGameModeChangeBeforeEvent.cancel: boolean  玩家游戏模式变化之前事件：读取取消
[set] PlayerGameModeChangeBeforeEvent.cancel = boolean  玩家游戏模式变化之前事件：设置取消
[get] PlayerGameModeChangeBeforeEvent.fromGameMode: GameMode  玩家游戏模式变化之前事件：读取来自游戏模式
[get] PlayerGameModeChangeBeforeEvent.player: Player  玩家游戏模式变化之前事件：读取玩家
[get] PlayerGameModeChangeBeforeEvent.toGameMode: GameMode  玩家游戏模式变化之前事件：读取到游戏模式
[set] PlayerGameModeChangeBeforeEvent.toGameMode = GameMode  玩家游戏模式变化之前事件：设置到游戏模式
```

## 类 · PlayerGameModeChangeBeforeEventSignal

```text
[type] PlayerGameModeChangeBeforeEventSignal  玩家游戏模式变化之前事件信号
```

## 类 · PlayerHotbarSelectedSlotChangeAfterEvent

```text
[type] PlayerHotbarSelectedSlotChangeAfterEvent  玩家快捷栏已选槽位变化之后事件
[get] PlayerHotbarSelectedSlotChangeAfterEvent.itemStack: ItemStack  玩家快捷栏已选槽位变化之后事件：读取物品堆叠
[get] PlayerHotbarSelectedSlotChangeAfterEvent.newSlotSelected: number  玩家快捷栏已选槽位变化之后事件：读取新建槽位已选
[get] PlayerHotbarSelectedSlotChangeAfterEvent.player: Player  玩家快捷栏已选槽位变化之后事件：读取玩家
[get] PlayerHotbarSelectedSlotChangeAfterEvent.previousSlotSelected: number  玩家快捷栏已选槽位变化之后事件：读取上一个槽位已选
```

## 类 · PlayerHotbarSelectedSlotChangeAfterEventSignal

```text
[type] PlayerHotbarSelectedSlotChangeAfterEventSignal  玩家快捷栏已选槽位变化之后事件信号
```

## 类 · PlayerInputModeChangeAfterEvent

```text
[type] PlayerInputModeChangeAfterEvent  玩家输入模式变化之后事件
[get] PlayerInputModeChangeAfterEvent.newInputModeUsed: InputMode  玩家输入模式变化之后事件：读取新建输入模式已使用
[get] PlayerInputModeChangeAfterEvent.player: Player  玩家输入模式变化之后事件：读取玩家
[get] PlayerInputModeChangeAfterEvent.previousInputModeUsed: InputMode  玩家输入模式变化之后事件：读取上一个输入模式已使用
```

## 类 · PlayerInputModeChangeAfterEventSignal

```text
[type] PlayerInputModeChangeAfterEventSignal  玩家输入模式变化之后事件信号
```

## 类 · PlayerInputPermissionCategoryChangeAfterEvent

```text
[type] PlayerInputPermissionCategoryChangeAfterEvent  玩家输入权限分类变化之后事件
[get] PlayerInputPermissionCategoryChangeAfterEvent.category: InputPermissionCategory  玩家输入权限分类变化之后事件：读取分类
[get] PlayerInputPermissionCategoryChangeAfterEvent.enabled: boolean  玩家输入权限分类变化之后事件：读取已启用
[get] PlayerInputPermissionCategoryChangeAfterEvent.player: Player  玩家输入权限分类变化之后事件：读取玩家
```

## 类 · PlayerInputPermissionCategoryChangeAfterEventSignal

```text
[type] PlayerInputPermissionCategoryChangeAfterEventSignal  玩家输入权限分类变化之后事件信号
```

## 类 · PlayerInputPermissions

```text
[type] PlayerInputPermissions  玩家输入权限
[call] PlayerInputPermissions.isPermissionCategoryEnabled(permissionCategory: InputPermissionCategory): boolean  玩家输入权限：是否权限分类已启用
[call] PlayerInputPermissions.setPermissionCategory(permissionCategory: InputPermissionCategory, isEnabled: boolean): void  玩家输入权限：设置权限分类
```

## 类 · PlayerInteractWithBlockAfterEvent

```text
[type] PlayerInteractWithBlockAfterEvent  玩家交互带有方块之后事件
[get] PlayerInteractWithBlockAfterEvent.beforeItemStack: ItemStack  玩家交互带有方块之后事件：读取之前物品堆叠
[get] PlayerInteractWithBlockAfterEvent.block: Block  玩家交互带有方块之后事件：读取方块
[get] PlayerInteractWithBlockAfterEvent.blockFace: Direction  玩家交互带有方块之后事件：读取方块面
[get] PlayerInteractWithBlockAfterEvent.faceLocation: Vector3  玩家交互带有方块之后事件：读取面位置
[get] PlayerInteractWithBlockAfterEvent.isFirstEvent: boolean  玩家交互带有方块之后事件：读取是否第一项事件
[get] PlayerInteractWithBlockAfterEvent.itemStack: ItemStack  玩家交互带有方块之后事件：读取物品堆叠
[get] PlayerInteractWithBlockAfterEvent.player: Player  玩家交互带有方块之后事件：读取玩家
```

## 类 · PlayerInteractWithBlockAfterEventSignal

```text
[type] PlayerInteractWithBlockAfterEventSignal  玩家交互带有方块之后事件信号
```

## 类 · PlayerInteractWithBlockBeforeEvent

```text
[type] PlayerInteractWithBlockBeforeEvent  玩家交互带有方块之前事件
[get] PlayerInteractWithBlockBeforeEvent.block: Block  玩家交互带有方块之前事件：读取方块
[get] PlayerInteractWithBlockBeforeEvent.blockFace: Direction  玩家交互带有方块之前事件：读取方块面
[get] PlayerInteractWithBlockBeforeEvent.cancel: boolean  玩家交互带有方块之前事件：读取取消
[set] PlayerInteractWithBlockBeforeEvent.cancel = boolean  玩家交互带有方块之前事件：设置取消
[get] PlayerInteractWithBlockBeforeEvent.faceLocation: Vector3  玩家交互带有方块之前事件：读取面位置
[get] PlayerInteractWithBlockBeforeEvent.isFirstEvent: boolean  玩家交互带有方块之前事件：读取是否第一项事件
[get] PlayerInteractWithBlockBeforeEvent.itemStack: ItemStack  玩家交互带有方块之前事件：读取物品堆叠
[get] PlayerInteractWithBlockBeforeEvent.player: Player  玩家交互带有方块之前事件：读取玩家
```
