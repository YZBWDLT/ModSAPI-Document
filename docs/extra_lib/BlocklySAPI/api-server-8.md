---
slug: /blocklysapi/api-server-8
sidebar_position: 18
title: "@minecraft/server · 8"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/server.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 接口 · CustomCommandParameter

```text
[object] CustomCommandParameter = { name: string, type: CustomCommandParamType }  构造自定义命令参数
[get] CustomCommandParameter.name: string  自定义命令参数：读取名称
[set] CustomCommandParameter.name = string  自定义命令参数：设置名称
[get] CustomCommandParameter.type: CustomCommandParamType  自定义命令参数：读取类型
[set] CustomCommandParameter.type = CustomCommandParamType  自定义命令参数：设置类型
```

## 接口 · CustomCommandResult

```text
[object] CustomCommandResult = { message?: string, status: CustomCommandStatus }  构造自定义命令结果
[get] CustomCommandResult.message: string  自定义命令结果：读取消息
[set] CustomCommandResult.message = string  自定义命令结果：设置消息
[get] CustomCommandResult.status: CustomCommandStatus  自定义命令结果：读取状态
[set] CustomCommandResult.status = CustomCommandStatus  自定义命令结果：设置状态
```

## 接口 · DefinitionModifier

```text
[object] DefinitionModifier = { addedComponentGroups: string[], removedComponentGroups: string[] }  构造定义修饰值
[get] DefinitionModifier.addedComponentGroups: string[]  定义修饰值：读取已添加组件分组
[set] DefinitionModifier.addedComponentGroups = string[]  定义修饰值：设置已添加组件分组
[get] DefinitionModifier.removedComponentGroups: string[]  定义修饰值：读取已移除组件分组
[set] DefinitionModifier.removedComponentGroups = string[]  定义修饰值：设置已移除组件分组
```

## 接口 · DimensionLocation

```text
[object] DimensionLocation = { dimension: Dimension, x: number, y: number, z: number }  构造维度位置
[get] DimensionLocation.dimension: Dimension  维度位置：读取维度
[set] DimensionLocation.dimension = Dimension  维度位置：设置维度
[get] DimensionLocation.x: number  维度位置：读取横坐标
[set] DimensionLocation.x = number  维度位置：设置横坐标
[get] DimensionLocation.y: number  维度位置：读取高度
[set] DimensionLocation.y = number  维度位置：设置高度
[get] DimensionLocation.z: number  维度位置：读取纵坐标
[set] DimensionLocation.z = number  维度位置：设置纵坐标
```

## 接口 · EaseOptions

```text
[object] EaseOptions = { easeTime?: number, easeType?: EasingType }  构造缓动选项
[get] EaseOptions.easeTime: number  缓动选项：读取缓动时间
[set] EaseOptions.easeTime = number  缓动选项：设置缓动时间
[get] EaseOptions.easeType: EasingType  缓动选项：读取缓动类型
[set] EaseOptions.easeType = EasingType  缓动选项：设置缓动类型
```

## 接口 · Enchantment

```text
[object] Enchantment = { level: number, type: EnchantmentType }  构造附魔
[get] Enchantment.level: number  附魔：读取等级
[set] Enchantment.level = number  附魔：设置等级
[get] Enchantment.type: EnchantmentType  附魔：读取类型
[set] Enchantment.type = EnchantmentType  附魔：设置类型
```

## 接口 · EntityApplyDamageByProjectileOptions

```text
[object] EntityApplyDamageByProjectileOptions = { damagingEntity?: Entity, damagingProjectile: Entity }  构造实体应用伤害按投射物选项
[get] EntityApplyDamageByProjectileOptions.damagingEntity: Entity  实体应用伤害按投射物选项：读取伤害来源实体
[set] EntityApplyDamageByProjectileOptions.damagingEntity = Entity  实体应用伤害按投射物选项：设置伤害来源实体
[get] EntityApplyDamageByProjectileOptions.damagingProjectile: Entity  实体应用伤害按投射物选项：读取伤害来源投射物
[set] EntityApplyDamageByProjectileOptions.damagingProjectile = Entity  实体应用伤害按投射物选项：设置伤害来源投射物
```

## 接口 · EntityApplyDamageOptions

```text
[object] EntityApplyDamageOptions = { cause: EntityDamageCause, damagingEntity?: Entity }  构造实体应用伤害选项
[get] EntityApplyDamageOptions.cause: EntityDamageCause  实体应用伤害选项：读取原因
[set] EntityApplyDamageOptions.cause = EntityDamageCause  实体应用伤害选项：设置原因
[get] EntityApplyDamageOptions.damagingEntity: Entity  实体应用伤害选项：读取伤害来源实体
[set] EntityApplyDamageOptions.damagingEntity = Entity  实体应用伤害选项：设置伤害来源实体
```

## 接口 · EntityDamageSource

```text
[object] EntityDamageSource = { cause: EntityDamageCause, damagingEntity?: Entity, damagingProjectile?: Entity }  构造实体伤害来源
[get] EntityDamageSource.cause: EntityDamageCause  实体伤害来源：读取原因
[set] EntityDamageSource.cause = EntityDamageCause  实体伤害来源：设置原因
[get] EntityDamageSource.damagingEntity: Entity  实体伤害来源：读取伤害来源实体
[set] EntityDamageSource.damagingEntity = Entity  实体伤害来源：设置伤害来源实体
[get] EntityDamageSource.damagingProjectile: Entity  实体伤害来源：读取伤害来源投射物
[set] EntityDamageSource.damagingProjectile = Entity  实体伤害来源：设置伤害来源投射物
```

## 接口 · EntityDataDrivenTriggerEventOptions

```text
[get] EntityDataDrivenTriggerEventOptions.entities: Entity[]  实体数据驱动触发事件选项：读取实体
[set] EntityDataDrivenTriggerEventOptions.entities = Entity[]  实体数据驱动触发事件选项：设置实体
[get] EntityDataDrivenTriggerEventOptions.entityTypes: string[]  实体数据驱动触发事件选项：读取实体类型
[set] EntityDataDrivenTriggerEventOptions.entityTypes = string[]  实体数据驱动触发事件选项：设置实体类型
[get] EntityDataDrivenTriggerEventOptions.eventTypes: string[]  实体数据驱动触发事件选项：读取事件类型
[set] EntityDataDrivenTriggerEventOptions.eventTypes = string[]  实体数据驱动触发事件选项：设置事件类型
```

## 接口 · EntityEffectOptions

```text
[object] EntityEffectOptions = { amplifier?: number, showParticles?: boolean }  构造实体效果选项
[get] EntityEffectOptions.amplifier: number  实体效果选项：读取等级
[set] EntityEffectOptions.amplifier = number  实体效果选项：设置等级
[get] EntityEffectOptions.showParticles: boolean  实体效果选项：读取显示粒子
[set] EntityEffectOptions.showParticles = boolean  实体效果选项：设置显示粒子
```

## 接口 · EntityEventOptions

```text
[get] EntityEventOptions.entities: Entity[]  实体事件选项：读取实体
[set] EntityEventOptions.entities = Entity[]  实体事件选项：设置实体
[get] EntityEventOptions.entityTypes: string[]  实体事件选项：读取实体类型
[set] EntityEventOptions.entityTypes = string[]  实体事件选项：设置实体类型
```

## 接口 · EntityFilter

```text
[object] EntityFilter = { excludeFamilies?: string[], excludeGameModes?: GameMode[], excludeNames?: string[], excludeTags?: string[], excludeTypes?: string[], families?: string[], gameMode?: GameMode, maxHorizontalRotation?: number, maxLevel?: number, maxVerticalRotation?: number, minHorizontalRotation?: number, minLevel?: number, minVerticalRotation?: number, name?: string, propertyOptions?: EntityQueryPropertyOptions[], scoreOptions?: EntityQueryScoreOptions[], tags?: string[], type?: string }  构造实体筛选
[get] EntityFilter.excludeFamilies: string[]  实体筛选：读取排除族
[set] EntityFilter.excludeFamilies = string[]  实体筛选：设置排除族
[get] EntityFilter.excludeGameModes: GameMode[]  实体筛选：读取排除游戏模式
[set] EntityFilter.excludeGameModes = GameMode[]  实体筛选：设置排除游戏模式
[get] EntityFilter.excludeNames: string[]  实体筛选：读取排除名称
[set] EntityFilter.excludeNames = string[]  实体筛选：设置排除名称
[get] EntityFilter.excludeTags: string[]  实体筛选：读取排除标签
[set] EntityFilter.excludeTags = string[]  实体筛选：设置排除标签
[get] EntityFilter.excludeTypes: string[]  实体筛选：读取排除类型
[set] EntityFilter.excludeTypes = string[]  实体筛选：设置排除类型
[get] EntityFilter.families: string[]  实体筛选：读取族
[set] EntityFilter.families = string[]  实体筛选：设置族
[get] EntityFilter.gameMode: GameMode  实体筛选：读取游戏模式
[set] EntityFilter.gameMode = GameMode  实体筛选：设置游戏模式
[get] EntityFilter.maxHorizontalRotation: number  实体筛选：读取最大水平转角
[set] EntityFilter.maxHorizontalRotation = number  实体筛选：设置最大水平转角
[get] EntityFilter.maxLevel: number  实体筛选：读取最大等级
[set] EntityFilter.maxLevel = number  实体筛选：设置最大等级
[get] EntityFilter.maxVerticalRotation: number  实体筛选：读取最大垂直转角
[set] EntityFilter.maxVerticalRotation = number  实体筛选：设置最大垂直转角
[get] EntityFilter.minHorizontalRotation: number  实体筛选：读取最小水平转角
[set] EntityFilter.minHorizontalRotation = number  实体筛选：设置最小水平转角
[get] EntityFilter.minLevel: number  实体筛选：读取最小等级
[set] EntityFilter.minLevel = number  实体筛选：设置最小等级
[get] EntityFilter.minVerticalRotation: number  实体筛选：读取最小垂直转角
[set] EntityFilter.minVerticalRotation = number  实体筛选：设置最小垂直转角
[get] EntityFilter.name: string  实体筛选：读取名称
[set] EntityFilter.name = string  实体筛选：设置名称
[get] EntityFilter.propertyOptions: EntityQueryPropertyOptions[]  实体筛选：读取属性选项
[set] EntityFilter.propertyOptions = EntityQueryPropertyOptions[]  实体筛选：设置属性选项
[get] EntityFilter.scoreOptions: EntityQueryScoreOptions[]  实体筛选：读取分数选项
[set] EntityFilter.scoreOptions = EntityQueryScoreOptions[]  实体筛选：设置分数选项
[get] EntityFilter.tags: string[]  实体筛选：读取标签
[set] EntityFilter.tags = string[]  实体筛选：设置标签
[get] EntityFilter.type: string  实体筛选：读取类型
[set] EntityFilter.type = string  实体筛选：设置类型
```

## 接口 · EntityHitInformation

```text
[object] EntityHitInformation = { entity?: Entity }  构造实体命中信息
[get] EntityHitInformation.entity: Entity  实体命中信息：读取实体
[set] EntityHitInformation.entity = Entity  实体命中信息：设置实体
```

## 接口 · EntityQueryOptions

```text
继承自 EntityFilter
[object] EntityQueryOptions = { excludeFamilies?: string[], excludeGameModes?: GameMode[], excludeNames?: string[], excludeTags?: string[], excludeTypes?: string[], families?: string[], gameMode?: GameMode, maxHorizontalRotation?: number, maxLevel?: number, maxVerticalRotation?: number, minHorizontalRotation?: number, minLevel?: number, minVerticalRotation?: number, name?: string, propertyOptions?: EntityQueryPropertyOptions[], scoreOptions?: EntityQueryScoreOptions[], tags?: string[], type?: string, closest?: number, farthest?: number, location?: Vector3, maxDistance?: number, minDistance?: number, volume?: Vector3 }  构造实体查询选项
[get] EntityQueryOptions.closest: number  实体查询选项：读取最近
[set] EntityQueryOptions.closest = number  实体查询选项：设置最近
[get] EntityQueryOptions.farthest: number  实体查询选项：读取最远
[set] EntityQueryOptions.farthest = number  实体查询选项：设置最远
[get] EntityQueryOptions.location: Vector3  实体查询选项：读取位置
[set] EntityQueryOptions.location = Vector3  实体查询选项：设置位置
[get] EntityQueryOptions.maxDistance: number  实体查询选项：读取最大距离
[set] EntityQueryOptions.maxDistance = number  实体查询选项：设置最大距离
[get] EntityQueryOptions.minDistance: number  实体查询选项：读取最小距离
[set] EntityQueryOptions.minDistance = number  实体查询选项：设置最小距离
[get] EntityQueryOptions.volume: Vector3  实体查询选项：读取音量
[set] EntityQueryOptions.volume = Vector3  实体查询选项：设置音量
```

## 接口 · EntityQueryPropertyOptions

```text
[object] EntityQueryPropertyOptions = { exclude?: boolean, propertyId: string, value?: | boolean
        | string
        | EqualsComparison
        | GreaterThanComparison
        | GreaterThanOrEqualsComparison
        | LessThanComparison
        | LessThanOrEqualsComparison
        | NotEqualsComparison
        | RangeComparison }  构造实体查询属性选项
[get] EntityQueryPropertyOptions.exclude: boolean  实体查询属性选项：读取排除
[set] EntityQueryPropertyOptions.exclude = boolean  实体查询属性选项：设置排除
[get] EntityQueryPropertyOptions.propertyId: string  实体查询属性选项：读取属性标识符
[set] EntityQueryPropertyOptions.propertyId = string  实体查询属性选项：设置属性标识符
[get] EntityQueryPropertyOptions.value: | boolean
        | string
        | EqualsComparison
        | GreaterThanComparison
        | GreaterThanOrEqualsComparison
        | LessThanComparison
        | LessThanOrEqualsComparison
        | NotEqualsComparison
        | RangeComparison  实体查询属性选项：读取值
[set] EntityQueryPropertyOptions.value = | boolean
        | string
        | EqualsComparison
        | GreaterThanComparison
        | GreaterThanOrEqualsComparison
        | LessThanComparison
        | LessThanOrEqualsComparison
        | NotEqualsComparison
        | RangeComparison  实体查询属性选项：设置值
```

## 接口 · EntityQueryScoreOptions

```text
[object] EntityQueryScoreOptions = { exclude?: boolean, maxScore?: number, minScore?: number, objective?: string }  构造实体分数筛选选项
[get] EntityQueryScoreOptions.exclude: boolean  实体分数筛选选项：读取排除
[set] EntityQueryScoreOptions.exclude = boolean  实体分数筛选选项：设置排除
[get] EntityQueryScoreOptions.maxScore: number  实体分数筛选选项：读取最大分数
[set] EntityQueryScoreOptions.maxScore = number  实体分数筛选选项：设置最大分数
[get] EntityQueryScoreOptions.minScore: number  实体分数筛选选项：读取最小分数
[set] EntityQueryScoreOptions.minScore = number  实体分数筛选选项：设置最小分数
[get] EntityQueryScoreOptions.objective: string  实体分数筛选选项：读取目标
[set] EntityQueryScoreOptions.objective = string  实体分数筛选选项：设置目标
```

## 接口 · EntityRaycastHit

```text
[object] EntityRaycastHit = { distance: number, entity: Entity }  构造实体射线检测命中
[get] EntityRaycastHit.distance: number  实体射线检测命中：读取距离
[set] EntityRaycastHit.distance = number  实体射线检测命中：设置距离
[get] EntityRaycastHit.entity: Entity  实体射线检测命中：读取实体
[set] EntityRaycastHit.entity = Entity  实体射线检测命中：设置实体
```

## 接口 · EntityRaycastOptions

```text
继承自 EntityFilter
[object] EntityRaycastOptions = { excludeFamilies?: string[], excludeGameModes?: GameMode[], excludeNames?: string[], excludeTags?: string[], excludeTypes?: string[], families?: string[], gameMode?: GameMode, maxHorizontalRotation?: number, maxLevel?: number, maxVerticalRotation?: number, minHorizontalRotation?: number, minLevel?: number, minVerticalRotation?: number, name?: string, propertyOptions?: EntityQueryPropertyOptions[], scoreOptions?: EntityQueryScoreOptions[], tags?: string[], type?: string, ignoreBlockCollision?: boolean, includeLiquidBlocks?: boolean, includePassableBlocks?: boolean, maxDistance?: number }  构造实体射线检测选项
[get] EntityRaycastOptions.ignoreBlockCollision: boolean  实体射线检测选项：读取忽略方块碰撞
[set] EntityRaycastOptions.ignoreBlockCollision = boolean  实体射线检测选项：设置忽略方块碰撞
[get] EntityRaycastOptions.includeLiquidBlocks: boolean  实体射线检测选项：读取包含液体方块
[set] EntityRaycastOptions.includeLiquidBlocks = boolean  实体射线检测选项：设置包含液体方块
[get] EntityRaycastOptions.includePassableBlocks: boolean  实体射线检测选项：读取包含可穿过方块
[set] EntityRaycastOptions.includePassableBlocks = boolean  实体射线检测选项：设置包含可穿过方块
[get] EntityRaycastOptions.maxDistance: number  实体射线检测选项：读取最大距离
[set] EntityRaycastOptions.maxDistance = number  实体射线检测选项：设置最大距离
```

## 接口 · EqualsComparison

```text
[object] EqualsComparison = { equals: boolean | number | string }  构造等于比较
[get] EqualsComparison.equals: boolean | number | string  等于比较：读取等于
[set] EqualsComparison.equals = boolean | number | string  等于比较：设置等于
```

## 接口 · ExplosionOptions

```text
[object] ExplosionOptions = { allowUnderwater?: boolean, breaksBlocks?: boolean, causesFire?: boolean, source?: Entity }  构造爆炸选项
[get] ExplosionOptions.allowUnderwater: boolean  爆炸选项：读取允许水下
[set] ExplosionOptions.allowUnderwater = boolean  爆炸选项：设置允许水下
[get] ExplosionOptions.breaksBlocks: boolean  爆炸选项：读取破坏方块
[set] ExplosionOptions.breaksBlocks = boolean  爆炸选项：设置破坏方块
[get] ExplosionOptions.causesFire: boolean  爆炸选项：读取原因火焰
[set] ExplosionOptions.causesFire = boolean  爆炸选项：设置原因火焰
[get] ExplosionOptions.source: Entity  爆炸选项：读取来源
[set] ExplosionOptions.source = Entity  爆炸选项：设置来源
```

## 接口 · GetBlocksStandingOnOptions

```text
[object] GetBlocksStandingOnOptions = { blockFilter?: BlockFilter, ignoreThinBlocks?: boolean }  构造获取方块站立在选项
[get] GetBlocksStandingOnOptions.blockFilter: BlockFilter  获取方块站立在选项：读取方块筛选
[set] GetBlocksStandingOnOptions.blockFilter = BlockFilter  获取方块站立在选项：设置方块筛选
[get] GetBlocksStandingOnOptions.ignoreThinBlocks: boolean  获取方块站立在选项：读取忽略薄方块
[set] GetBlocksStandingOnOptions.ignoreThinBlocks = boolean  获取方块站立在选项：设置忽略薄方块
```

## 接口 · GreaterThanComparison

```text
[object] GreaterThanComparison = { greaterThan: number }  构造大于于比较
[get] GreaterThanComparison.greaterThan: number  大于于比较：读取大于于
[set] GreaterThanComparison.greaterThan = number  大于于比较：设置大于于
```

## 接口 · GreaterThanOrEqualsComparison

```text
[object] GreaterThanOrEqualsComparison = { greaterThanOrEquals: number }  构造大于于或等于比较
[get] GreaterThanOrEqualsComparison.greaterThanOrEquals: number  大于于或等于比较：读取大于于或等于
[set] GreaterThanOrEqualsComparison.greaterThanOrEquals = number  大于于或等于比较：设置大于于或等于
```

## 接口 · HotbarEventOptions

```text
[get] HotbarEventOptions.allowedSlots: number[]  快捷栏事件选项：读取允许的槽位
[set] HotbarEventOptions.allowedSlots = number[]  快捷栏事件选项：设置允许的槽位
```

## 接口 · InputEventOptions

```text
[get] InputEventOptions.buttons: InputButton[]  输入事件选项：读取按钮
[set] InputEventOptions.buttons = InputButton[]  输入事件选项：设置按钮
[get] InputEventOptions.state: ButtonState  输入事件选项：读取状态
[set] InputEventOptions.state = ButtonState  输入事件选项：设置状态
```

## 接口 · InventoryItemEventOptions

```text
[get] InventoryItemEventOptions.allowedSlots: number[]  物品栏物品事件选项：读取允许的槽位
[set] InventoryItemEventOptions.allowedSlots = number[]  物品栏物品事件选项：设置允许的槽位
[get] InventoryItemEventOptions.excludeItems: string[]  物品栏物品事件选项：读取排除物品
[set] InventoryItemEventOptions.excludeItems = string[]  物品栏物品事件选项：设置排除物品
[get] InventoryItemEventOptions.excludeTags: string[]  物品栏物品事件选项：读取排除标签
[set] InventoryItemEventOptions.excludeTags = string[]  物品栏物品事件选项：设置排除标签
[get] InventoryItemEventOptions.ignoreQuantityChange: boolean  物品栏物品事件选项：读取忽略数量变化
[set] InventoryItemEventOptions.ignoreQuantityChange = boolean  物品栏物品事件选项：设置忽略数量变化
[get] InventoryItemEventOptions.includeItems: string[]  物品栏物品事件选项：读取包含物品
[set] InventoryItemEventOptions.includeItems = string[]  物品栏物品事件选项：设置包含物品
[get] InventoryItemEventOptions.includeTags: string[]  物品栏物品事件选项：读取包含标签
[set] InventoryItemEventOptions.includeTags = string[]  物品栏物品事件选项：设置包含标签
[get] InventoryItemEventOptions.inventoryType: PlayerInventoryType  物品栏物品事件选项：读取物品栏类型
[set] InventoryItemEventOptions.inventoryType = PlayerInventoryType  物品栏物品事件选项：设置物品栏类型
```

## 接口 · ItemCustomComponent

```text
[object] ItemCustomComponent = { onBeforeDurabilityDamage?: (
        arg0: ItemComponentBeforeDurabilityDamageEvent,
        arg1: CustomComponentParameters,
    ) => void, onCompleteUse?: (arg0: ItemComponentCompleteUseEvent, arg1: CustomComponentParameters) => void, onConsume?: (arg0: ItemComponentConsumeEvent, arg1: CustomComponentParameters) => void, onHitEntity?: (arg0: ItemComponentHitEntityEvent, arg1: CustomComponentParameters) => void, onMineBlock?: (arg0: ItemComponentMineBlockEvent, arg1: CustomComponentParameters) => void, onUse?: (arg0: ItemComponentUseEvent, arg1: CustomComponentParameters) => void, onUseOn?: (arg0: ItemComponentUseOnEvent, arg1: CustomComponentParameters) => void }  构造物品自定义组件
[get] ItemCustomComponent.onBeforeDurabilityDamage: (
        arg0: ItemComponentBeforeDurabilityDamageEvent,
        arg1: CustomComponentParameters,
    ) => void  物品自定义组件：读取在之前耐久度伤害
[set] ItemCustomComponent.onBeforeDurabilityDamage = (
        arg0: ItemComponentBeforeDurabilityDamageEvent,
        arg1: CustomComponentParameters,
    ) => void  物品自定义组件：设置在之前耐久度伤害
[get] ItemCustomComponent.onCompleteUse: (arg0: ItemComponentCompleteUseEvent, arg1: CustomComponentParameters) => void  物品自定义组件：读取在完成使用
[set] ItemCustomComponent.onCompleteUse = (arg0: ItemComponentCompleteUseEvent, arg1: CustomComponentParameters) => void  物品自定义组件：设置在完成使用
[get] ItemCustomComponent.onConsume: (arg0: ItemComponentConsumeEvent, arg1: CustomComponentParameters) => void  物品自定义组件：读取在消耗
[set] ItemCustomComponent.onConsume = (arg0: ItemComponentConsumeEvent, arg1: CustomComponentParameters) => void  物品自定义组件：设置在消耗
[get] ItemCustomComponent.onHitEntity: (arg0: ItemComponentHitEntityEvent, arg1: CustomComponentParameters) => void  物品自定义组件：读取在命中实体
[set] ItemCustomComponent.onHitEntity = (arg0: ItemComponentHitEntityEvent, arg1: CustomComponentParameters) => void  物品自定义组件：设置在命中实体
[get] ItemCustomComponent.onMineBlock: (arg0: ItemComponentMineBlockEvent, arg1: CustomComponentParameters) => void  物品自定义组件：读取在挖掘方块
[set] ItemCustomComponent.onMineBlock = (arg0: ItemComponentMineBlockEvent, arg1: CustomComponentParameters) => void  物品自定义组件：设置在挖掘方块
[get] ItemCustomComponent.onUse: (arg0: ItemComponentUseEvent, arg1: CustomComponentParameters) => void  物品自定义组件：读取在使用
[set] ItemCustomComponent.onUse = (arg0: ItemComponentUseEvent, arg1: CustomComponentParameters) => void  物品自定义组件：设置在使用
[get] ItemCustomComponent.onUseOn: (arg0: ItemComponentUseOnEvent, arg1: CustomComponentParameters) => void  物品自定义组件：读取在使用在
[set] ItemCustomComponent.onUseOn = (arg0: ItemComponentUseOnEvent, arg1: CustomComponentParameters) => void  物品自定义组件：设置在使用在
```
