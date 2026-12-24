---
slug: /blocklysapi/api-server-4
sidebar_position: 14
title: "@minecraft/server · 4"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/server.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 类 · EntityWantsJockeyComponent

```text
继承自 EntityComponent
[static get] EntityWantsJockeyComponent.componentId: any  实体想要骑乘者组件：读取组件标识符
```

## 类 · ExplorationMapFunction

```text
继承自 LootItemFunction
[type] ExplorationMapFunction  探索映射函数
[get] ExplorationMapFunction.destination: string  探索映射函数：读取目的地
```

## 类 · ExplosionAfterEvent

```text
[type] ExplosionAfterEvent  爆炸之后事件
[get] ExplosionAfterEvent.dimension: Dimension  爆炸之后事件：读取维度
[call] ExplosionAfterEvent.getImpactedBlocks(): Block[]  爆炸之后事件：获取受影响方块
[get] ExplosionAfterEvent.source: Entity  爆炸之后事件：读取来源
```

## 类 · ExplosionAfterEventSignal

```text
[type] ExplosionAfterEventSignal  爆炸之后事件信号
```

## 类 · ExplosionBeforeEvent

```text
继承自 ExplosionAfterEvent
[type] ExplosionBeforeEvent  爆炸之前事件
[get] ExplosionBeforeEvent.cancel: boolean  爆炸之前事件：读取取消
[set] ExplosionBeforeEvent.cancel = boolean  爆炸之前事件：设置取消
[call] ExplosionBeforeEvent.setImpactedBlocks(blocks: Block[]): void  爆炸之前事件：设置受影响方块
```

## 类 · ExplosionBeforeEventSignal

```text
[type] ExplosionBeforeEventSignal  爆炸之前事件信号
```

## 类 · ExplosionDecayFunction

```text
继承自 LootItemFunction
[type] ExplosionDecayFunction  爆炸衰减函数
```

## 类 · FeedItem

```text
[type] FeedItem  喂食物品
[call] FeedItem.getEffects(): FeedItemEffect[]  喂食物品：获取全部效果
[get] FeedItem.healAmount: number  喂食物品：读取治疗数量
[get] FeedItem.item: string  喂食物品：读取物品
```

## 类 · FeedItemEffect

```text
[type] FeedItemEffect  喂食物品效果
[get] FeedItemEffect.amplifier: number  喂食物品效果：读取等级
[get] FeedItemEffect.chance: number  喂食物品效果：读取概率
[get] FeedItemEffect.duration: number  喂食物品效果：读取持续时间
[get] FeedItemEffect.name: string  喂食物品效果：读取名称
```

## 类 · FillContainerFunction

```text
继承自 LootItemFunction
[type] FillContainerFunction  填充容器函数
[get] FillContainerFunction.lootTable: string  填充容器函数：读取战利品表
```

## 类 · FluidContainer

```text
[static get] FluidContainer.maxFillLevel: any  流体容器：读取最大填充等级
[static get] FluidContainer.minFillLevel: any  流体容器：读取最小填充等级
```

## 类 · GameRuleChangeAfterEvent

```text
[type] GameRuleChangeAfterEvent  游戏规则变化之后事件
[get] GameRuleChangeAfterEvent.rule: GameRule  游戏规则变化之后事件：读取规则
[get] GameRuleChangeAfterEvent.value: boolean | number  游戏规则变化之后事件：读取值
```

## 类 · GameRuleChangeAfterEventSignal

```text
[type] GameRuleChangeAfterEventSignal  游戏规则变化之后事件信号
```

## 类 · GameRules

```text
[type] GameRules  游戏规则
[get] GameRules.commandBlockOutput: boolean  游戏规则：读取命令方块输出
[set] GameRules.commandBlockOutput = boolean  游戏规则：设置命令方块输出
[get] GameRules.commandBlocksEnabled: boolean  游戏规则：读取命令方块已启用
[set] GameRules.commandBlocksEnabled = boolean  游戏规则：设置命令方块已启用
[get] GameRules.doDayLightCycle: boolean  游戏规则：读取启用天光照循环
[set] GameRules.doDayLightCycle = boolean  游戏规则：设置启用天光照循环
[get] GameRules.doEntityDrops: boolean  游戏规则：读取启用实体掉落物
[set] GameRules.doEntityDrops = boolean  游戏规则：设置启用实体掉落物
[get] GameRules.doFireTick: boolean  游戏规则：读取启用火焰游戏刻
[set] GameRules.doFireTick = boolean  游戏规则：设置启用火焰游戏刻
[get] GameRules.doImmediateRespawn: boolean  游戏规则：读取启用立即重生
[set] GameRules.doImmediateRespawn = boolean  游戏规则：设置启用立即重生
[get] GameRules.doInsomnia: boolean  游戏规则：读取启用失眠
[set] GameRules.doInsomnia = boolean  游戏规则：设置启用失眠
[get] GameRules.doLimitedCrafting: boolean  游戏规则：读取启用有限合成
[set] GameRules.doLimitedCrafting = boolean  游戏规则：设置启用有限合成
[get] GameRules.doMobLoot: boolean  游戏规则：读取启用生物战利品
[set] GameRules.doMobLoot = boolean  游戏规则：设置启用生物战利品
[get] GameRules.doMobSpawning: boolean  游戏规则：读取启用生物生成
[set] GameRules.doMobSpawning = boolean  游戏规则：设置启用生物生成
[get] GameRules.doTileDrops: boolean  游戏规则：读取启用方块掉落物
[set] GameRules.doTileDrops = boolean  游戏规则：设置启用方块掉落物
[get] GameRules.doWeatherCycle: boolean  游戏规则：读取启用天气循环
[set] GameRules.doWeatherCycle = boolean  游戏规则：设置启用天气循环
[get] GameRules.drowningDamage: boolean  游戏规则：读取溺水伤害
[set] GameRules.drowningDamage = boolean  游戏规则：设置溺水伤害
[get] GameRules.fallDamage: boolean  游戏规则：读取摔落伤害
[set] GameRules.fallDamage = boolean  游戏规则：设置摔落伤害
[get] GameRules.fireDamage: boolean  游戏规则：读取火焰伤害
[set] GameRules.fireDamage = boolean  游戏规则：设置火焰伤害
[get] GameRules.freezeDamage: boolean  游戏规则：读取冻结伤害
[set] GameRules.freezeDamage = boolean  游戏规则：设置冻结伤害
[get] GameRules.functionCommandLimit: number  游戏规则：读取函数命令限制
[set] GameRules.functionCommandLimit = number  游戏规则：设置函数命令限制
[get] GameRules.keepInventory: boolean  游戏规则：读取保留物品栏
[set] GameRules.keepInventory = boolean  游戏规则：设置保留物品栏
[get] GameRules.maxCommandChainLength: number  游戏规则：读取最大命令连锁长度
[set] GameRules.maxCommandChainLength = number  游戏规则：设置最大命令连锁长度
[get] GameRules.mobGriefing: boolean  游戏规则：读取生物破坏环境
[set] GameRules.mobGriefing = boolean  游戏规则：设置生物破坏环境
[get] GameRules.naturalRegeneration: boolean  游戏规则：读取自然再生
[set] GameRules.naturalRegeneration = boolean  游戏规则：设置自然再生
[get] GameRules.playersSleepingPercentage: number  游戏规则：读取玩家睡眠百分比
[set] GameRules.playersSleepingPercentage = number  游戏规则：设置玩家睡眠百分比
[get] GameRules.projectilesCanBreakBlocks: boolean  游戏规则：读取投射物可否破坏方块
[set] GameRules.projectilesCanBreakBlocks = boolean  游戏规则：设置投射物可否破坏方块
[get] GameRules.pvp: boolean  游戏规则：读取玩家互相伤害
[set] GameRules.pvp = boolean  游戏规则：设置玩家互相伤害
[get] GameRules.randomTickSpeed: number  游戏规则：读取随机游戏刻速度
[set] GameRules.randomTickSpeed = number  游戏规则：设置随机游戏刻速度
[get] GameRules.recipesUnlock: boolean  游戏规则：读取配方解锁
[set] GameRules.recipesUnlock = boolean  游戏规则：设置配方解锁
[get] GameRules.respawnBlocksExplode: boolean  游戏规则：读取重生方块爆炸
[set] GameRules.respawnBlocksExplode = boolean  游戏规则：设置重生方块爆炸
[get] GameRules.sendCommandFeedback: boolean  游戏规则：读取发送命令反馈
[set] GameRules.sendCommandFeedback = boolean  游戏规则：设置发送命令反馈
[get] GameRules.showBorderEffect: boolean  游戏规则：读取显示边界效果
[set] GameRules.showBorderEffect = boolean  游戏规则：设置显示边界效果
[get] GameRules.showCoordinates: boolean  游戏规则：读取显示坐标
[set] GameRules.showCoordinates = boolean  游戏规则：设置显示坐标
[get] GameRules.showDaysPlayed: boolean  游戏规则：读取显示天已游玩
[set] GameRules.showDaysPlayed = boolean  游戏规则：设置显示天已游玩
[get] GameRules.showDeathMessages: boolean  游戏规则：读取显示死亡消息
[set] GameRules.showDeathMessages = boolean  游戏规则：设置显示死亡消息
[get] GameRules.showRecipeMessages: boolean  游戏规则：读取显示配方消息
[set] GameRules.showRecipeMessages = boolean  游戏规则：设置显示配方消息
[get] GameRules.showTags: boolean  游戏规则：读取显示标签
[set] GameRules.showTags = boolean  游戏规则：设置显示标签
[get] GameRules.spawnRadius: number  游戏规则：读取生成半径
[set] GameRules.spawnRadius = number  游戏规则：设置生成半径
[get] GameRules.tntExplodes: boolean  游戏规则：读取炸药爆炸
[set] GameRules.tntExplodes = boolean  游戏规则：设置炸药爆炸
[get] GameRules.tntExplosionDropDecay: boolean  游戏规则：读取炸药爆炸掉落衰减
[set] GameRules.tntExplosionDropDecay = boolean  游戏规则：设置炸药爆炸掉落衰减
```

## 类 · InputInfo

```text
[type] InputInfo  输入信息
[call] InputInfo.getButtonState(button: InputButton): ButtonState  输入信息：获取按钮状态
[call] InputInfo.getMovementVector(): Vector2  输入信息：获取移动向量
[get] InputInfo.lastInputModeUsed: InputMode  输入信息：读取最后输入模式已使用
[get] InputInfo.touchOnlyAffectsHotbar: boolean  输入信息：读取触摸仅影响快捷栏
```

## 类 · InvalidBlockComponentError

```text
继承自 Error
[type] InvalidBlockComponentError  无效方块组件错误
```

## 类 · InvalidContainerError

```text
继承自 Error
[type] InvalidContainerError  无效容器错误
```

## 类 · InvalidContainerSlotError

```text
继承自 Error
[type] InvalidContainerSlotError  无效容器槽位错误
```

## 类 · InvalidEntityError

```text
继承自 Error
[type] InvalidEntityError  无效实体错误
[get] InvalidEntityError.id: string  无效实体错误：读取标识符
[set] InvalidEntityError.id = string  无效实体错误：设置标识符
[get] InvalidEntityError.type: string  无效实体错误：读取类型
[set] InvalidEntityError.type = string  无效实体错误：设置类型
```

## 类 · InvalidItemStackError

```text
继承自 Error
[type] InvalidItemStackError  无效物品堆叠错误
[get] InvalidItemStackError.itemType: ItemType  无效物品堆叠错误：读取物品类型
[set] InvalidItemStackError.itemType = ItemType  无效物品堆叠错误：设置物品类型
```

## 类 · InvalidIteratorError

```text
继承自 Error
[type] InvalidIteratorError  无效迭代器错误
```

## 类 · InvalidPotionDeliveryTypeError

```text
继承自 Error
[type] InvalidPotionDeliveryTypeError  无效药水投送类型错误
```

## 类 · InvalidPotionEffectTypeError

```text
继承自 Error
[type] InvalidPotionEffectTypeError  无效药水效果类型错误
```

## 类 · InvalidStructureError

```text
继承自 Error
[type] InvalidStructureError  无效结构错误
```

## 类 · IsBabyCondition

```text
继承自 LootItemCondition
[type] IsBabyCondition  是否幼年条件
```

## 类 · ItemBookComponent

```text
继承自 ItemComponent
[get] ItemBookComponent.author: string  物品书组件：读取作者
[static get] ItemBookComponent.componentId: any  物品书组件：读取组件标识符
[get] ItemBookComponent.contents: (string | undefined)[]  物品书组件：读取内容
[call] ItemBookComponent.getPageContent(pageIndex: number): string | undefined  物品书组件：获取页内容
[call] ItemBookComponent.getRawPageContent(pageIndex: number): RawMessage | undefined  物品书组件：获取原始页内容
[call] ItemBookComponent.insertPage(pageIndex: number, content: (RawMessage | string)[] | RawMessage | string): void  物品书组件：插入页
[get] ItemBookComponent.isSigned: boolean  物品书组件：读取是否有符号
[get] ItemBookComponent.pageCount: number  物品书组件：读取页数量
[get] ItemBookComponent.rawContents: (RawMessage | undefined)[]  物品书组件：读取原始内容
[call] ItemBookComponent.removePage(pageIndex: number): void  物品书组件：移除页
[call] ItemBookComponent.setContents(contents: ((RawMessage | string)[] | RawMessage | string)[]): void  物品书组件：设置内容
[call] ItemBookComponent.setPageContent(pageIndex: number, content: (RawMessage | string)[] | RawMessage | string): void  物品书组件：设置页内容
[call] ItemBookComponent.signBook(title: string, author: string): void  物品书组件：为书署名
[get] ItemBookComponent.title: string  物品书组件：读取标题
```

## 类 · ItemCompleteUseAfterEvent

```text
[type] ItemCompleteUseAfterEvent  物品完成使用之后事件
[get] ItemCompleteUseAfterEvent.itemStack: ItemStack  物品完成使用之后事件：读取物品堆叠
[get] ItemCompleteUseAfterEvent.source: Player  物品完成使用之后事件：读取来源
[get] ItemCompleteUseAfterEvent.useDuration: number  物品完成使用之后事件：读取使用持续时间
```

## 类 · ItemCompleteUseAfterEventSignal

```text
[type] ItemCompleteUseAfterEventSignal  物品完成使用之后事件信号
```

## 类 · ItemCompleteUseEvent

```text
[type] ItemCompleteUseEvent  物品完成使用事件
[get] ItemCompleteUseEvent.itemStack: ItemStack  物品完成使用事件：读取物品堆叠
[get] ItemCompleteUseEvent.source: Player  物品完成使用事件：读取来源
```

## 类 · ItemComponent

```text
继承自 Component
[type] ItemComponent  物品组件
```

## 类 · ItemComponentBeforeDurabilityDamageEvent

```text
[type] ItemComponentBeforeDurabilityDamageEvent  物品组件之前耐久度伤害事件
[get] ItemComponentBeforeDurabilityDamageEvent.attackingEntity: Entity  物品组件之前耐久度伤害事件：读取攻击者实体
[get] ItemComponentBeforeDurabilityDamageEvent.durabilityDamage: number  物品组件之前耐久度伤害事件：读取耐久度伤害
[set] ItemComponentBeforeDurabilityDamageEvent.durabilityDamage = number  物品组件之前耐久度伤害事件：设置耐久度伤害
[get] ItemComponentBeforeDurabilityDamageEvent.hitEntity: Entity  物品组件之前耐久度伤害事件：读取命中实体
[get] ItemComponentBeforeDurabilityDamageEvent.itemStack: ItemStack  物品组件之前耐久度伤害事件：读取物品堆叠
[set] ItemComponentBeforeDurabilityDamageEvent.itemStack = ItemStack  物品组件之前耐久度伤害事件：设置物品堆叠
```

## 类 · ItemComponentCompleteUseEvent

```text
继承自 ItemCompleteUseEvent
[type] ItemComponentCompleteUseEvent  物品组件完成使用事件
```

## 类 · ItemComponentConsumeEvent

```text
[type] ItemComponentConsumeEvent  物品组件消耗事件
[get] ItemComponentConsumeEvent.itemStack: ItemStack  物品组件消耗事件：读取物品堆叠
[get] ItemComponentConsumeEvent.source: Entity  物品组件消耗事件：读取来源
```

## 类 · ItemComponentHitEntityEvent

```text
[type] ItemComponentHitEntityEvent  物品组件命中实体事件
[get] ItemComponentHitEntityEvent.attackingEntity: Entity  物品组件命中实体事件：读取攻击者实体
[get] ItemComponentHitEntityEvent.hadEffect: boolean  物品组件命中实体事件：读取曾有效果
[get] ItemComponentHitEntityEvent.hitEntity: Entity  物品组件命中实体事件：读取命中实体
[get] ItemComponentHitEntityEvent.itemStack: ItemStack  物品组件命中实体事件：读取物品堆叠
```

## 类 · ItemComponentMineBlockEvent

```text
[type] ItemComponentMineBlockEvent  物品组件挖掘方块事件
[get] ItemComponentMineBlockEvent.block: Block  物品组件挖掘方块事件：读取方块
[get] ItemComponentMineBlockEvent.itemStack: ItemStack  物品组件挖掘方块事件：读取物品堆叠
[get] ItemComponentMineBlockEvent.minedBlockPermutation: BlockPermutation  物品组件挖掘方块事件：读取已挖掘方块状态组合
[get] ItemComponentMineBlockEvent.source: Entity  物品组件挖掘方块事件：读取来源
```

## 类 · ItemComponentRegistry

```text
[type] ItemComponentRegistry  物品组件注册表
[call] ItemComponentRegistry.registerCustomComponent(name: string, itemCustomComponent: ItemCustomComponent): void  物品组件注册表：注册自定义组件
```

## 类 · ItemComponentUseEvent

```text
[type] ItemComponentUseEvent  物品组件使用事件
[get] ItemComponentUseEvent.itemStack: ItemStack  物品组件使用事件：读取物品堆叠
[get] ItemComponentUseEvent.source: Player  物品组件使用事件：读取来源
```

## 类 · ItemComponentUseOnEvent

```text
继承自 ItemUseOnEvent
[type] ItemComponentUseOnEvent  物品组件使用在事件
[get] ItemComponentUseOnEvent.source: Entity  物品组件使用在事件：读取来源
[get] ItemComponentUseOnEvent.usedOnBlockPermutation: BlockPermutation  物品组件使用在事件：读取已使用在方块状态组合
```

## 类 · ItemCompostableComponent

```text
继承自 ItemComponent
[static get] ItemCompostableComponent.componentId: any  物品可堆肥组件：读取组件标识符
[get] ItemCompostableComponent.compostingChance: number  物品可堆肥组件：读取堆肥概率
```

## 类 · ItemCooldownComponent

```text
继承自 ItemComponent
[static get] ItemCooldownComponent.componentId: any  物品冷却组件：读取组件标识符
[get] ItemCooldownComponent.cooldownCategory: string  物品冷却组件：读取冷却分类
[get] ItemCooldownComponent.cooldownTicks: number  物品冷却组件：读取冷却游戏刻
[call] ItemCooldownComponent.getCooldownTicksRemaining(player: Player): number  物品冷却组件：获取剩余冷却刻数
[call] ItemCooldownComponent.isCooldownCategory(cooldownCategory: string): boolean  物品冷却组件：是否冷却分类
[call] ItemCooldownComponent.startCooldown(player: Player): void  物品冷却组件：开始冷却
```

## 类 · ItemCustomComponentAlreadyRegisteredError

```text
继承自 Error
[type] ItemCustomComponentAlreadyRegisteredError  物品自定义组件已经已注册错误
```

## 类 · ItemCustomComponentInstance

```text
继承自 ItemComponent
[type] ItemCustomComponentInstance  物品自定义组件实例
[get] ItemCustomComponentInstance.customComponentParameters: CustomComponentParameters  物品自定义组件实例：读取自定义组件参数
```

## 类 · ItemCustomComponentReloadNewComponentError

```text
继承自 Error
[type] ItemCustomComponentReloadNewComponentError  物品自定义组件重新加载新建组件错误
```

## 类 · ItemCustomComponentReloadNewEventError

```text
继承自 Error
[type] ItemCustomComponentReloadNewEventError  物品自定义组件重新加载新建事件错误
```

## 类 · ItemCustomComponentReloadVersionError

```text
继承自 Error
[type] ItemCustomComponentReloadVersionError  物品自定义组件重新加载版本错误
```

## 类 · ItemDurabilityComponent

```text
继承自 ItemComponent
[static get] ItemDurabilityComponent.componentId: any  物品耐久度组件：读取组件标识符
[get] ItemDurabilityComponent.damage: number  物品耐久度组件：读取伤害
[set] ItemDurabilityComponent.damage = number  物品耐久度组件：设置伤害
[call] ItemDurabilityComponent.getDamageChance(unbreakingEnchantmentLevel?: number): number  物品耐久度组件：获取伤害概率
[call] ItemDurabilityComponent.getDamageChanceRange(): NumberRange  物品耐久度组件：获取伤害概率范围
[get] ItemDurabilityComponent.maxDurability: number  物品耐久度组件：读取最大耐久度
```

## 类 · ItemDyeableComponent

```text
继承自 ItemComponent
[get] ItemDyeableComponent.color: RGB  物品可染色组件：读取颜色
[set] ItemDyeableComponent.color = RGB  物品可染色组件：设置颜色
[static get] ItemDyeableComponent.componentId: any  物品可染色组件：读取组件标识符
[get] ItemDyeableComponent.defaultColor: RGB  物品可染色组件：读取默认颜色
```

## 类 · ItemEnchantableComponent

```text
继承自 ItemComponent
[call] ItemEnchantableComponent.addEnchantment(enchantment: Enchantment): void  物品可附魔组件：添加附魔
[call] ItemEnchantableComponent.addEnchantments(enchantments: Enchantment[]): void  物品可附魔组件：批量添加附魔
[call] ItemEnchantableComponent.canAddEnchantment(enchantment: Enchantment): boolean  物品可附魔组件：可否添加附魔
[static get] ItemEnchantableComponent.componentId: any  物品可附魔组件：读取组件标识符
[call] ItemEnchantableComponent.getEnchantment(enchantmentType: EnchantmentType | string): Enchantment | undefined  物品可附魔组件：获取附魔
[call] ItemEnchantableComponent.getEnchantments(): Enchantment[]  物品可附魔组件：获取全部附魔
[call] ItemEnchantableComponent.hasEnchantment(enchantmentType: EnchantmentType | string): boolean  物品可附魔组件：是否具有附魔
[call] ItemEnchantableComponent.removeAllEnchantments(): void  物品可附魔组件：移除全部附魔
[call] ItemEnchantableComponent.removeEnchantment(enchantmentType: EnchantmentType | string): void  物品可附魔组件：移除附魔
[get] ItemEnchantableComponent.slots: EnchantmentSlot[]  物品可附魔组件：读取槽位
```

## 类 · ItemFoodComponent

```text
继承自 ItemComponent
[get] ItemFoodComponent.canAlwaysEat: boolean  物品食物组件：读取可否始终食用
[static get] ItemFoodComponent.componentId: any  物品食物组件：读取组件标识符
[get] ItemFoodComponent.nutrition: number  物品食物组件：读取营养值
[get] ItemFoodComponent.saturationModifier: number  物品食物组件：读取饱和度修饰值
[get] ItemFoodComponent.usingConvertsTo: string  物品食物组件：读取使用中转化到
```

## 类 · ItemInventoryComponent

```text
继承自 ItemComponent
[static get] ItemInventoryComponent.componentId: any  物品物品栏组件：读取组件标识符
[get] ItemInventoryComponent.container: Container  物品物品栏组件：读取容器
```

## 类 · ItemPotionComponent

```text
继承自 ItemComponent
[static get] ItemPotionComponent.componentId: any  物品药水组件：读取组件标识符
[get] ItemPotionComponent.potionDeliveryType: PotionDeliveryType  物品药水组件：读取药水投送类型
[get] ItemPotionComponent.potionEffectType: PotionEffectType  物品药水组件：读取药水效果类型
```

## 类 · ItemReleaseUseAfterEvent

```text
[type] ItemReleaseUseAfterEvent  物品释放使用之后事件
[get] ItemReleaseUseAfterEvent.itemStack: ItemStack  物品释放使用之后事件：读取物品堆叠
[get] ItemReleaseUseAfterEvent.source: Player  物品释放使用之后事件：读取来源
[get] ItemReleaseUseAfterEvent.useDuration: number  物品释放使用之后事件：读取使用持续时间
```

## 类 · ItemReleaseUseAfterEventSignal

```text
[type] ItemReleaseUseAfterEventSignal  物品释放使用之后事件信号
```

## 类 · ItemStack

```text
[new] new ItemStack(itemType: ItemType | string, amount?: number)  创建物品堆
[get] ItemStack.amount: number  物品堆：读取数量
[set] ItemStack.amount = number  物品堆：设置数量
[call] ItemStack.clearDynamicProperties(): void  物品堆：清除动态属性
[call] ItemStack.clone(): ItemStack  物品堆：复制
[call] ItemStack.getCanDestroy(): string[]  物品堆：获取可破坏的方块列表
[call] ItemStack.getCanPlaceOn(): string[]  物品堆：获取可放置到的方块列表
[call] ItemStack.getComponent(componentId: T): ItemComponentReturnType<T> | undefined  物品堆：获取组件
[call] ItemStack.getComponents(): ItemComponent[]  物品堆：获取全部组件
[call] ItemStack.getDynamicProperty(identifier: string): boolean | number | string | Vector3 | undefined  物品堆：获取动态属性
[call] ItemStack.getDynamicPropertyIds(): string[]  物品堆：获取动态属性标识符列表
[call] ItemStack.getDynamicPropertyTotalByteCount(): number  物品堆：获取动态属性总字节数
[call] ItemStack.getLore(): string[]  物品堆：获取物品描述
[call] ItemStack.getRawLore(): RawMessage[]  物品堆：获取原始物品描述
[call] ItemStack.getTags(): string[]  物品堆：获取全部标签
[call] ItemStack.hasComponent(componentId: string): boolean  物品堆：是否具有组件
[call] ItemStack.hasTag(tag: string): boolean  物品堆：是否具有标签
[get] ItemStack.isStackable: boolean  物品堆：读取是否可堆叠
[call] ItemStack.isStackableWith(itemStack: ItemStack): boolean  物品堆：是否可以与物品合并
[get] ItemStack.keepOnDeath: boolean  物品堆：读取保留在死亡
[set] ItemStack.keepOnDeath = boolean  物品堆：设置保留在死亡
[get] ItemStack.localizationKey: string  物品堆：读取本地化键
[get] ItemStack.lockMode: ItemLockMode  物品堆：读取锁定模式
[set] ItemStack.lockMode = ItemLockMode  物品堆：设置锁定模式
[call] ItemStack.matches(itemName: string, states?: Record<string, boolean | number | string>): boolean  物品堆：匹配
[get] ItemStack.maxAmount: number  物品堆：读取最大数量
[get] ItemStack.nameTag: string  物品堆：读取显示名称
[set] ItemStack.nameTag = string  物品堆：设置显示名称
[call] ItemStack.setCanDestroy(blockIdentifiers?: string[]): void  物品堆：设置可破坏的方块列表
[call] ItemStack.setCanPlaceOn(blockIdentifiers?: string[]): void  物品堆：设置可放置到的方块列表
[call] ItemStack.setDynamicProperties(values: Record<string, boolean | number | string | Vector3 | undefined>): void  物品堆：批量设置动态属性
[call] ItemStack.setDynamicProperty(identifier: string, value?: boolean | number | string | Vector3): void  物品堆：设置动态属性
[call] ItemStack.setLore(loreList?: (RawMessage | string)[]): void  物品堆：设置物品描述
[get] ItemStack.type: ItemType  物品堆：读取类型
[get] ItemStack.typeId: string  物品堆：读取类型标识符
[get] ItemStack.weight: number  物品堆：读取权重
```
