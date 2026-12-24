---
slug: /blocklysapi/api-server-6
sidebar_position: 16
title: "@minecraft/server · 6"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/server.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 类 · PlayerInteractWithBlockBeforeEventSignal

```text
[type] PlayerInteractWithBlockBeforeEventSignal  玩家交互带有方块之前事件信号
```

## 类 · PlayerInteractWithEntityAfterEvent

```text
[type] PlayerInteractWithEntityAfterEvent  玩家交互带有实体之后事件
[get] PlayerInteractWithEntityAfterEvent.beforeItemStack: ItemStack  玩家交互带有实体之后事件：读取之前物品堆叠
[get] PlayerInteractWithEntityAfterEvent.itemStack: ItemStack  玩家交互带有实体之后事件：读取物品堆叠
[get] PlayerInteractWithEntityAfterEvent.player: Player  玩家交互带有实体之后事件：读取玩家
[get] PlayerInteractWithEntityAfterEvent.target: Entity  玩家交互带有实体之后事件：读取目标
```

## 类 · PlayerInteractWithEntityAfterEventSignal

```text
[type] PlayerInteractWithEntityAfterEventSignal  玩家交互带有实体之后事件信号
```

## 类 · PlayerInteractWithEntityBeforeEvent

```text
[type] PlayerInteractWithEntityBeforeEvent  玩家交互带有实体之前事件
[get] PlayerInteractWithEntityBeforeEvent.cancel: boolean  玩家交互带有实体之前事件：读取取消
[set] PlayerInteractWithEntityBeforeEvent.cancel = boolean  玩家交互带有实体之前事件：设置取消
[get] PlayerInteractWithEntityBeforeEvent.itemStack: ItemStack  玩家交互带有实体之前事件：读取物品堆叠
[get] PlayerInteractWithEntityBeforeEvent.player: Player  玩家交互带有实体之前事件：读取玩家
[get] PlayerInteractWithEntityBeforeEvent.target: Entity  玩家交互带有实体之前事件：读取目标
```

## 类 · PlayerInteractWithEntityBeforeEventSignal

```text
[type] PlayerInteractWithEntityBeforeEventSignal  玩家交互带有实体之前事件信号
```

## 类 · PlayerInventoryItemChangeAfterEvent

```text
[type] PlayerInventoryItemChangeAfterEvent  玩家物品栏物品变化之后事件
[get] PlayerInventoryItemChangeAfterEvent.beforeItemStack: ItemStack  玩家物品栏物品变化之后事件：读取之前物品堆叠
[get] PlayerInventoryItemChangeAfterEvent.inventoryType: PlayerInventoryType  玩家物品栏物品变化之后事件：读取物品栏类型
[get] PlayerInventoryItemChangeAfterEvent.itemStack: ItemStack  玩家物品栏物品变化之后事件：读取物品堆叠
[get] PlayerInventoryItemChangeAfterEvent.player: Player  玩家物品栏物品变化之后事件：读取玩家
[get] PlayerInventoryItemChangeAfterEvent.slot: number  玩家物品栏物品变化之后事件：读取槽位
```

## 类 · PlayerInventoryItemChangeAfterEventSignal

```text
[type] PlayerInventoryItemChangeAfterEventSignal  玩家物品栏物品变化之后事件信号
```

## 类 · PlayerJoinAfterEvent

```text
[type] PlayerJoinAfterEvent  玩家加入之后事件
[get] PlayerJoinAfterEvent.playerId: string  玩家加入之后事件：读取玩家标识符
[get] PlayerJoinAfterEvent.playerName: string  玩家加入之后事件：读取玩家名称
```

## 类 · PlayerJoinAfterEventSignal

```text
[type] PlayerJoinAfterEventSignal  玩家加入之后事件信号
```

## 类 · PlayerLeaveAfterEvent

```text
[type] PlayerLeaveAfterEvent  玩家离开之后事件
[get] PlayerLeaveAfterEvent.playerId: string  玩家离开之后事件：读取玩家标识符
[get] PlayerLeaveAfterEvent.playerName: string  玩家离开之后事件：读取玩家名称
```

## 类 · PlayerLeaveAfterEventSignal

```text
[type] PlayerLeaveAfterEventSignal  玩家离开之后事件信号
```

## 类 · PlayerLeaveBeforeEvent

```text
[type] PlayerLeaveBeforeEvent  玩家离开之前事件
[get] PlayerLeaveBeforeEvent.player: Player  玩家离开之前事件：读取玩家
```

## 类 · PlayerLeaveBeforeEventSignal

```text
[type] PlayerLeaveBeforeEventSignal  玩家离开之前事件信号
```

## 类 · PlayerPlaceBlockAfterEvent

```text
继承自 BlockEvent
[type] PlayerPlaceBlockAfterEvent  玩家放置方块之后事件
[get] PlayerPlaceBlockAfterEvent.player: Player  玩家放置方块之后事件：读取玩家
```

## 类 · PlayerPlaceBlockAfterEventSignal

```text
[type] PlayerPlaceBlockAfterEventSignal  玩家放置方块之后事件信号
```

## 类 · PlayerSpawnAfterEvent

```text
[type] PlayerSpawnAfterEvent  玩家生成之后事件
[get] PlayerSpawnAfterEvent.initialSpawn: boolean  玩家生成之后事件：读取初始生成
[set] PlayerSpawnAfterEvent.initialSpawn = boolean  玩家生成之后事件：设置初始生成
[get] PlayerSpawnAfterEvent.player: Player  玩家生成之后事件：读取玩家
[set] PlayerSpawnAfterEvent.player = Player  玩家生成之后事件：设置玩家
```

## 类 · PlayerSpawnAfterEventSignal

```text
[type] PlayerSpawnAfterEventSignal  玩家生成之后事件信号
```

## 类 · PotionDeliveryType

```text
[type] PotionDeliveryType  药水投送类型
[get] PotionDeliveryType.id: string  药水投送类型：读取标识符
```

## 类 · PotionEffectType

```text
[type] PotionEffectType  药水效果类型
[get] PotionEffectType.durationTicks: number  药水效果类型：读取持续时间游戏刻
[get] PotionEffectType.id: string  药水效果类型：读取标识符
```

## 类 · Potions

```text
[static call] Potions.getAllDeliveryTypes(): PotionDeliveryType[]  药水：获取全部投送类型
[static call] Potions.getAllEffectTypes(): PotionEffectType[]  药水：获取全部效果类型
[static call] Potions.getDeliveryType(potionDeliveryId: string): PotionDeliveryType | undefined  药水：获取投送类型
[static call] Potions.getEffectType(potionEffectId: string): PotionEffectType | undefined  药水：获取效果类型
[static call] Potions.resolve(potionEffectType: PotionEffectType | string, potionDeliveryType: PotionDeliveryType | string): ItemStack  药水：解析
```

## 类 · PressurePlatePopAfterEvent

```text
继承自 BlockEvent
[type] PressurePlatePopAfterEvent  压力板弹出之后事件
[get] PressurePlatePopAfterEvent.previousRedstonePower: number  压力板弹出之后事件：读取上一个红石能量
[get] PressurePlatePopAfterEvent.redstonePower: number  压力板弹出之后事件：读取红石能量
```

## 类 · PressurePlatePopAfterEventSignal

```text
[type] PressurePlatePopAfterEventSignal  压力板弹出之后事件信号
```

## 类 · PressurePlatePushAfterEvent

```text
继承自 BlockEvent
[type] PressurePlatePushAfterEvent  压力板推动之后事件
[get] PressurePlatePushAfterEvent.previousRedstonePower: number  压力板推动之后事件：读取上一个红石能量
[get] PressurePlatePushAfterEvent.redstonePower: number  压力板推动之后事件：读取红石能量
[get] PressurePlatePushAfterEvent.source: Entity  压力板推动之后事件：读取来源
```

## 类 · PressurePlatePushAfterEventSignal

```text
[type] PressurePlatePushAfterEventSignal  压力板推动之后事件信号
```

## 类 · ProjectileHitBlockAfterEvent

```text
[type] ProjectileHitBlockAfterEvent  投射物命中方块之后事件
[get] ProjectileHitBlockAfterEvent.dimension: Dimension  投射物命中方块之后事件：读取维度
[call] ProjectileHitBlockAfterEvent.getBlockHit(): BlockHitInformation  投射物命中方块之后事件：获取命中的方块
[get] ProjectileHitBlockAfterEvent.hitVector: Vector3  投射物命中方块之后事件：读取命中向量
[get] ProjectileHitBlockAfterEvent.location: Vector3  投射物命中方块之后事件：读取位置
[get] ProjectileHitBlockAfterEvent.projectile: Entity  投射物命中方块之后事件：读取投射物
[get] ProjectileHitBlockAfterEvent.source: Entity  投射物命中方块之后事件：读取来源
```

## 类 · ProjectileHitBlockAfterEventSignal

```text
[type] ProjectileHitBlockAfterEventSignal  投射物命中方块之后事件信号
```

## 类 · ProjectileHitEntityAfterEvent

```text
[type] ProjectileHitEntityAfterEvent  投射物命中实体之后事件
[get] ProjectileHitEntityAfterEvent.dimension: Dimension  投射物命中实体之后事件：读取维度
[call] ProjectileHitEntityAfterEvent.getEntityHit(): EntityHitInformation  投射物命中实体之后事件：获取命中的实体
[get] ProjectileHitEntityAfterEvent.hitVector: Vector3  投射物命中实体之后事件：读取命中向量
[get] ProjectileHitEntityAfterEvent.location: Vector3  投射物命中实体之后事件：读取位置
[get] ProjectileHitEntityAfterEvent.projectile: Entity  投射物命中实体之后事件：读取投射物
[get] ProjectileHitEntityAfterEvent.source: Entity  投射物命中实体之后事件：读取来源
```

## 类 · ProjectileHitEntityAfterEventSignal

```text
[type] ProjectileHitEntityAfterEventSignal  投射物命中实体之后事件信号
```

## 类 · RandomAuxValueFunction

```text
继承自 LootItemFunction
[type] RandomAuxValueFunction  随机附加值值函数
[get] RandomAuxValueFunction.values: NumberRange  随机附加值值函数：读取值
```

## 类 · RandomBlockStateFunction

```text
继承自 LootItemFunction
[type] RandomBlockStateFunction  随机方块状态函数
[get] RandomBlockStateFunction.blockState: string  随机方块状态函数：读取方块状态
[get] RandomBlockStateFunction.values: NumberRange  随机方块状态函数：读取值
```

## 类 · RandomChanceCondition

```text
继承自 LootItemCondition
[type] RandomChanceCondition  随机概率条件
[get] RandomChanceCondition.chance: number  随机概率条件：读取概率
```

## 类 · RandomChanceWithLootingCondition

```text
继承自 LootItemCondition
[type] RandomChanceWithLootingCondition  随机概率带有抢夺条件
[get] RandomChanceWithLootingCondition.chance: number  随机概率带有抢夺条件：读取概率
[get] RandomChanceWithLootingCondition.lootingMultiplier: number  随机概率带有抢夺条件：读取抢夺倍数
```

## 类 · RandomDifficultyChanceCondition

```text
继承自 LootItemCondition
[type] RandomDifficultyChanceCondition  随机难度概率条件
[get] RandomDifficultyChanceCondition.chances: number[]  随机难度概率条件：读取概率
```

## 类 · RandomDyeFunction

```text
继承自 LootItemFunction
[type] RandomDyeFunction  随机染料函数
```

## 类 · RandomRegionalDifficultyChanceCondition

```text
继承自 LootItemCondition
[type] RandomRegionalDifficultyChanceCondition  随机区域难度概率条件
[get] RandomRegionalDifficultyChanceCondition.maxChance: number  随机区域难度概率条件：读取最大概率
```

## 类 · RawMessageError

```text
继承自 Error
[type] RawMessageError  原始消息错误
```

## 类 · Scoreboard

```text
[type] Scoreboard  记分板
[call] Scoreboard.addObjective(objectiveId: string, displayName?: string): ScoreboardObjective  记分板：添加目标
[call] Scoreboard.clearObjectiveAtDisplaySlot(displaySlotId: DisplaySlotId): ScoreboardObjective | undefined  记分板：清除显示槽位中的目标
[call] Scoreboard.getObjective(objectiveId: string): ScoreboardObjective | undefined  记分板：获取目标
[call] Scoreboard.getObjectiveAtDisplaySlot(displaySlotId: DisplaySlotId): ScoreboardObjectiveDisplayOptions | undefined  记分板：获取显示槽位中的目标
[call] Scoreboard.getObjectives(): ScoreboardObjective[]  记分板：获取全部目标
[call] Scoreboard.getParticipants(): ScoreboardIdentity[]  记分板：获取全部参与者
[call] Scoreboard.removeObjective(objectiveId: ScoreboardObjective | string): boolean  记分板：移除目标
[call] Scoreboard.setObjectiveAtDisplaySlot(displaySlotId: DisplaySlotId, objectiveDisplaySetting: ScoreboardObjectiveDisplayOptions): ScoreboardObjective | undefined  记分板：设置显示槽位中的目标
```

## 类 · ScoreboardIdentity

```text
[type] ScoreboardIdentity  记分板身份
[get] ScoreboardIdentity.displayName: string  记分板身份：读取显示名称
[call] ScoreboardIdentity.getEntity(): Entity | undefined  记分板身份：获取实体
[get] ScoreboardIdentity.id: number  记分板身份：读取标识符
[get] ScoreboardIdentity.isValid: boolean  记分板身份：读取是否有效
[get] ScoreboardIdentity.type: ScoreboardIdentityType  记分板身份：读取类型
```

## 类 · ScoreboardObjective

```text
[type] ScoreboardObjective  记分板目标
[call] ScoreboardObjective.addScore(participant: Entity | ScoreboardIdentity | string, scoreToAdd: number): number  记分板目标：添加分数
[get] ScoreboardObjective.displayName: string  记分板目标：读取显示名称
[call] ScoreboardObjective.getParticipants(): ScoreboardIdentity[]  记分板目标：获取全部参与者
[call] ScoreboardObjective.getScore(participant: Entity | ScoreboardIdentity | string): number | undefined  记分板目标：获取分数
[call] ScoreboardObjective.getScores(): ScoreboardScoreInfo[]  记分板目标：获取全部分数
[call] ScoreboardObjective.hasParticipant(participant: Entity | ScoreboardIdentity | string): boolean  记分板目标：是否具有参与者
[get] ScoreboardObjective.id: string  记分板目标：读取标识符
[get] ScoreboardObjective.isValid: boolean  记分板目标：读取是否有效
[call] ScoreboardObjective.removeParticipant(participant: Entity | ScoreboardIdentity | string): boolean  记分板目标：移除参与者
[call] ScoreboardObjective.setScore(participant: Entity | ScoreboardIdentity | string, score: number): void  记分板目标：设置分数
```

## 类 · ScoreboardScoreInfo

```text
[type] ScoreboardScoreInfo  记分板分数信息
[get] ScoreboardScoreInfo.participant: ScoreboardIdentity  记分板分数信息：读取参与者
[get] ScoreboardScoreInfo.score: number  记分板分数信息：读取分数
```

## 类 · ScreenDisplay

```text
[type] ScreenDisplay  屏幕显示
[call] ScreenDisplay.getHiddenHudElements(): HudElement[]  屏幕显示：获取隐藏抬头显示元素
[call] ScreenDisplay.hideAllExcept(hudElements?: HudElement[]): void  屏幕显示：只显示指定界面元素
[call] ScreenDisplay.isForcedHidden(hudElement: HudElement): boolean  屏幕显示：是否强制隐藏
[get] ScreenDisplay.isValid: boolean  屏幕显示：读取是否有效
[call] ScreenDisplay.resetHudElementsVisibility(): void  屏幕显示：重置抬头显示元素可见性
[call] ScreenDisplay.setActionBar(text: (RawMessage | string)[] | RawMessage | string): void  屏幕显示：显示快捷栏提示
[call] ScreenDisplay.setHudVisibility(visible: HudVisibility, hudElements?: HudElement[]): void  屏幕显示：设置抬头显示可见性
[call] ScreenDisplay.setTitle(title: (RawMessage | string)[] | RawMessage | string, options?: TitleDisplayOptions): void  屏幕显示：设置标题
[call] ScreenDisplay.updateSubtitle(subtitle: (RawMessage | string)[] | RawMessage | string): void  屏幕显示：更新副标题
```

## 类 · ScriptEventCommandMessageAfterEvent

```text
[type] ScriptEventCommandMessageAfterEvent  脚本事件命令消息之后事件
[get] ScriptEventCommandMessageAfterEvent.id: string  脚本事件命令消息之后事件：读取标识符
[get] ScriptEventCommandMessageAfterEvent.initiator: Entity  脚本事件命令消息之后事件：读取发起者
[get] ScriptEventCommandMessageAfterEvent.message: string  脚本事件命令消息之后事件：读取消息
[get] ScriptEventCommandMessageAfterEvent.sourceBlock: Block  脚本事件命令消息之后事件：读取来源方块
[get] ScriptEventCommandMessageAfterEvent.sourceEntity: Entity  脚本事件命令消息之后事件：读取来源实体
[get] ScriptEventCommandMessageAfterEvent.sourceType: ScriptEventSource  脚本事件命令消息之后事件：读取来源类型
```

## 类 · ScriptEventCommandMessageAfterEventSignal

```text
[type] ScriptEventCommandMessageAfterEventSignal  脚本事件命令消息之后事件信号
```

## 类 · Seat

```text
[type] Seat  座位
[get] Seat.lockRiderRotation: number  座位：读取锁定骑乘者旋转
[get] Seat.maxRiderCount: number  座位：读取最大骑乘者数量
[get] Seat.minRiderCount: number  座位：读取最小骑乘者数量
[get] Seat.position: Vector3  座位：读取位置
[get] Seat.seatRotation: number  座位：读取座位旋转
```

## 类 · SetArmorTrimFunction

```text
继承自 LootItemFunction
[type] SetArmorTrimFunction  设置护甲纹饰函数
[get] SetArmorTrimFunction.material: string  设置护甲纹饰函数：读取材质
[get] SetArmorTrimFunction.pattern: string  设置护甲纹饰函数：读取图案
```

## 类 · SetBannerDetailsFunction

```text
继承自 LootItemFunction
[type] SetBannerDetailsFunction  设置旗帜详情函数
[get] SetBannerDetailsFunction.type: number  设置旗帜详情函数：读取类型
```

## 类 · SetBookContentsFunction

```text
继承自 LootItemFunction
[type] SetBookContentsFunction  设置书内容函数
[get] SetBookContentsFunction.author: string  设置书内容函数：读取作者
[get] SetBookContentsFunction.pages: string[]  设置书内容函数：读取页
[get] SetBookContentsFunction.title: string  设置书内容函数：读取标题
```

## 类 · SetDataFromColorIndexFunction

```text
继承自 LootItemFunction
[type] SetDataFromColorIndexFunction  设置数据来自颜色下标函数
```

## 类 · SetItemCountFunction

```text
继承自 LootItemFunction
[type] SetItemCountFunction  设置物品数量函数
[get] SetItemCountFunction.count: NumberRange  设置物品数量函数：读取数量
```

## 类 · SetItemDamageFunction

```text
继承自 LootItemFunction
[type] SetItemDamageFunction  设置物品伤害函数
[get] SetItemDamageFunction.damage: NumberRange  设置物品伤害函数：读取伤害
```

## 类 · SetItemDataFunction

```text
继承自 LootItemFunction
[type] SetItemDataFunction  设置物品数据函数
[get] SetItemDataFunction.data: NumberRange  设置物品数据函数：读取数据
```

## 类 · SetItemLoreFunction

```text
继承自 LootItemFunction
[type] SetItemLoreFunction  设置物品物品描述函数
[get] SetItemLoreFunction.lore: string[]  设置物品物品描述函数：读取物品描述
```

## 类 · SetItemNameFunction

```text
继承自 LootItemFunction
[type] SetItemNameFunction  设置物品名称函数
[get] SetItemNameFunction.name: string  设置物品名称函数：读取名称
```

## 类 · SetOminousBottleFunction

```text
继承自 LootItemFunction
[type] SetOminousBottleFunction  设置不祥瓶函数
[get] SetOminousBottleFunction.amplifier: NumberRange  设置不祥瓶函数：读取等级
```

## 类 · SetPotionFunction

```text
继承自 LootItemFunction
[type] SetPotionFunction  设置药水函数
[get] SetPotionFunction.id: string  设置药水函数：读取标识符
```

## 类 · SetSpawnEggFunction

```text
继承自 LootItemFunction
[type] SetSpawnEggFunction  设置生成蛋函数
[get] SetSpawnEggFunction.id: string  设置生成蛋函数：读取标识符
```

## 类 · SetStewEffectFunction

```text
继承自 LootItemFunction
[type] SetStewEffectFunction  设置炖菜效果函数
[get] SetStewEffectFunction.effects: number[]  设置炖菜效果函数：读取效果
```

## 类 · ShutdownBeforeEventSignal

```text
[type] ShutdownBeforeEventSignal  关闭之前事件信号
```

## 类 · ShutdownEvent

```text
[type] ShutdownEvent  关闭事件
```

## 类 · SmeltItemFunction

```text
继承自 LootItemFunction
[type] SmeltItemFunction  熔炼物品函数
```

## 类 · SpecificEnchantFunction

```text
继承自 LootItemFunction
[type] SpecificEnchantFunction  指定附魔函数
[get] SpecificEnchantFunction.enchantments: EnchantInfo[]  指定附魔函数：读取附魔
```

## 类 · StartupBeforeEventSignal

```text
[type] StartupBeforeEventSignal  启动之前事件信号
```

## 类 · StartupEvent

```text
[type] StartupEvent  启动事件
[get] StartupEvent.blockComponentRegistry: BlockComponentRegistry  启动事件：读取方块组件注册表
[get] StartupEvent.customCommandRegistry: CustomCommandRegistry  启动事件：读取自定义命令注册表
[get] StartupEvent.itemComponentRegistry: ItemComponentRegistry  启动事件：读取物品组件注册表
```

## 类 · Structure

```text
[type] Structure  结构
[call] Structure.getBlockPermutation(location: Vector3): BlockPermutation | undefined  结构：获取方块状态组合
[call] Structure.getIsWaterlogged(location: Vector3): boolean  结构：是否含水
[get] Structure.id: string  结构：读取标识符
[get] Structure.isValid: boolean  结构：读取是否有效
[call] Structure.saveAs(identifier: string, saveMode?: StructureSaveMode): Structure  结构：另存为
[call] Structure.saveToWorld(): void  结构：保存到世界
[call] Structure.setBlockPermutation(location: Vector3, blockPermutation?: BlockPermutation, waterlogged?: boolean): void  结构：设置方块状态组合
[get] Structure.size: Vector3  结构：读取大小
```

## 类 · StructureManager

```text
[type] StructureManager  结构管理器
[call] StructureManager.createEmpty(identifier: string, size: Vector3, saveMode?: StructureSaveMode): Structure  结构管理器：创建空结构
[call] StructureManager.createFromWorld(identifier: string, dimension: Dimension, from: Vector3, to: Vector3, options?: StructureCreateOptions): Structure  结构管理器：从世界创建
[call] StructureManager.delete(structure: string | Structure): boolean  结构管理器：删除
[call] StructureManager.get(identifier: string): Structure | undefined  结构管理器：获取
[call] StructureManager.getWorldStructureIds(): string[]  结构管理器：获取世界结构标识符
[call] StructureManager.place(structure: string | Structure, dimension: Dimension, location: Vector3, options?: StructurePlaceOptions): void  结构管理器：放置
[call] StructureManager.placeJigsaw(pool: string, targetJigsaw: string, maxDepth: number, dimension: Dimension, location: Vector3, options?: JigsawPlaceOptions): BlockBoundingBox  结构管理器：放置拼图
[call] StructureManager.placeJigsawStructure(identifier: string, dimension: Dimension, location: Vector3, options?: JigsawStructurePlaceOptions): BlockBoundingBox  结构管理器：放置拼图结构
```

## 类 · System

```text
[type] System  调度器
[call] System.clearJob(jobId: number): void  调度器：取消分帧任务
[call] System.clearRun(runId: number): void  调度器：取消定时任务
[get] System.currentTick: number  调度器：读取当前游戏刻
[get] System.isEditorWorld: boolean  调度器：读取是否编辑器世界
[call] System.run(callback: () => void): number  调度器：下一游戏刻执行
[call] System.runInterval(callback: () => void, tickInterval?: number): number  调度器：定时重复执行
[call] System.runJob(generator: Generator<void, void, void>): number  调度器：运行分帧任务
[call] System.runTimeout(callback: () => void, tickDelay?: number): number  调度器：延迟执行
[call] System.sendScriptEvent(id: string, message: string): void  调度器：发送脚本事件
[get] System.serverSystemInfo: SystemInfo  调度器：读取服务端调度器信息
[call] System.waitTicks(ticks: number): Promise<void>  调度器：等待游戏刻
```

## 类 · SystemAfterEvents

```text
[type] SystemAfterEvents  调度器之后事件
```

## 类 · SystemBeforeEvents

```text
[type] SystemBeforeEvents  调度器之前事件
```

## 类 · SystemInfo

```text
[type] SystemInfo  调度器信息
[get] SystemInfo.memoryTier: MemoryTier  调度器信息：读取内存层级
```

## 类 · TargetBlockHitAfterEvent

```text
继承自 BlockEvent
[type] TargetBlockHitAfterEvent  目标方块命中之后事件
[get] TargetBlockHitAfterEvent.hitVector: Vector3  目标方块命中之后事件：读取命中向量
[get] TargetBlockHitAfterEvent.previousRedstonePower: number  目标方块命中之后事件：读取上一个红石能量
[get] TargetBlockHitAfterEvent.redstonePower: number  目标方块命中之后事件：读取红石能量
[get] TargetBlockHitAfterEvent.source: Entity  目标方块命中之后事件：读取来源
```

## 类 · TargetBlockHitAfterEventSignal

```text
[type] TargetBlockHitAfterEventSignal  目标方块命中之后事件信号
```

## 类 · Trigger

```text
[new] new Trigger(eventName: string)  创建触发
[get] Trigger.eventName: string  触发：读取事件名称
[set] Trigger.eventName = string  触发：设置事件名称
```
