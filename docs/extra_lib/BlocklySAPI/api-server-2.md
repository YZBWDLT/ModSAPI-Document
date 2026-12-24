---
slug: /blocklysapi/api-server-2
sidebar_position: 12
title: "@minecraft/server · 2"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/server.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 类 · CustomCommandError

```text
继承自 Error
[type] CustomCommandError  自定义命令错误
[get] CustomCommandError.reason: CustomCommandErrorReason  自定义命令错误：读取原因
[set] CustomCommandError.reason = CustomCommandErrorReason  自定义命令错误：设置原因
```

## 类 · CustomCommandOrigin

```text
[type] CustomCommandOrigin  自定义命令原点
[get] CustomCommandOrigin.initiator: Entity  自定义命令原点：读取发起者
[get] CustomCommandOrigin.sourceBlock: Block  自定义命令原点：读取来源方块
[get] CustomCommandOrigin.sourceEntity: Entity  自定义命令原点：读取来源实体
[get] CustomCommandOrigin.sourceType: CustomCommandSource  自定义命令原点：读取来源类型
```

## 类 · CustomCommandRegistry

```text
[type] CustomCommandRegistry  自定义命令注册表
[call] CustomCommandRegistry.registerCommand(customCommand: CustomCommand, callback: (origin: CustomCommandOrigin, ...args: any[]) => CustomCommandResult | undefined): void  自定义命令注册表：注册命令
[call] CustomCommandRegistry.registerEnum(name: string, values: string[]): void  自定义命令注册表：注册枚举
```

## 类 · CustomComponentInvalidRegistryError

```text
继承自 Error
[type] CustomComponentInvalidRegistryError  自定义组件无效注册表错误
```

## 类 · CustomComponentNameError

```text
继承自 Error
[type] CustomComponentNameError  自定义组件名称错误
[get] CustomComponentNameError.reason: CustomComponentNameErrorReason  自定义组件名称错误：读取原因
[set] CustomComponentNameError.reason = CustomComponentNameErrorReason  自定义组件名称错误：设置原因
```

## 类 · CustomComponentParameters

```text
[type] CustomComponentParameters  自定义组件参数
[get] CustomComponentParameters.params: unknown  自定义组件参数：读取参数
```

## 类 · DamagedByEntityCondition

```text
继承自 LootItemCondition
[type] DamagedByEntityCondition  受伤按实体条件
[get] DamagedByEntityCondition.entityType: string  受伤按实体条件：读取实体类型
```

## 类 · DataDrivenEntityTriggerAfterEvent

```text
[type] DataDrivenEntityTriggerAfterEvent  数据驱动实体触发之后事件
[get] DataDrivenEntityTriggerAfterEvent.entity: Entity  数据驱动实体触发之后事件：读取实体
[get] DataDrivenEntityTriggerAfterEvent.eventId: string  数据驱动实体触发之后事件：读取事件标识符
[call] DataDrivenEntityTriggerAfterEvent.getModifiers(): DefinitionModifier[]  数据驱动实体触发之后事件：获取修饰值
```

## 类 · DataDrivenEntityTriggerAfterEventSignal

```text
[type] DataDrivenEntityTriggerAfterEventSignal  数据驱动实体触发之后事件信号
```

## 类 · Dimension

```text
[type] Dimension  维度
[call] Dimension.containsBlock(volume: BlockVolumeBase, filter: BlockFilter, allowUnloadedChunks?: boolean): boolean  维度：包含方块
[call] Dimension.createExplosion(location: Vector3, radius: number, explosionOptions?: ExplosionOptions): boolean  维度：创建爆炸
[call] Dimension.fillBlocks(volume: BlockVolumeBase, block: BlockPermutation | BlockType | string, options?: BlockFillOptions): ListBlockVolume  维度：填充方块
[call] Dimension.getBiome(location: Vector3): BiomeType  维度：获取生物群系
[call] Dimension.getBlock(location: Vector3): Block | undefined  维度：获取方块
[call] Dimension.getBlockAbove(location: Vector3, options?: BlockRaycastOptions): Block | undefined  维度：获取上方方块
[call] Dimension.getBlockBelow(location: Vector3, options?: BlockRaycastOptions): Block | undefined  维度：获取下方方块
[call] Dimension.getBlockFromRay(location: Vector3, direction: Vector3, options?: BlockRaycastOptions): BlockRaycastHit | undefined  维度：检测射线指向的方块
[call] Dimension.getBlocks(volume: BlockVolumeBase, filter: BlockFilter, allowUnloadedChunks?: boolean): ListBlockVolume  维度：获取区域内的方块
[call] Dimension.getEntities(options?: EntityQueryOptions): Entity[]  维度：查找实体
[call] Dimension.getEntitiesAtBlockLocation(location: Vector3): Entity[]  维度：获取指定方块位置的实体
[call] Dimension.getEntitiesFromRay(location: Vector3, direction: Vector3, options?: EntityRaycastOptions): EntityRaycastHit[]  维度：检测射线上的实体
[call] Dimension.getLightLevel(location: Vector3): number  维度：获取光照等级
[call] Dimension.getPlayers(options?: EntityQueryOptions): Player[]  维度：查找玩家
[call] Dimension.getSkyLightLevel(location: Vector3): number  维度：获取天空光照等级
[call] Dimension.getTopmostBlock(locationXZ: VectorXZ, minHeight?: number): Block | undefined  维度：获取最顶部方块
[get] Dimension.heightRange: NumberRange  维度：读取高度范围
[get] Dimension.id: string  维度：读取标识符
[call] Dimension.isChunkLoaded(location: Vector3): boolean  维度：区块是否已加载
[get] Dimension.localizationKey: string  维度：读取本地化键
[call] Dimension.placeFeature(featureName: string, location: Vector3, shouldThrow?: boolean): boolean  维度：放置特征
[call] Dimension.placeFeatureRule(featureRuleName: string, location: Vector3): boolean  维度：放置特征规则
[call] Dimension.playSound(soundId: string, location: Vector3, soundOptions?: WorldSoundOptions): void  维度：播放声音
[call] Dimension.runCommand(commandString: string): CommandResult  维度：执行命令
[call] Dimension.setBlockPermutation(location: Vector3, permutation: BlockPermutation): void  维度：设置方块状态组合
[call] Dimension.setBlockType(location: Vector3, blockType: BlockType | string): void  维度：设置方块类型
[call] Dimension.setWeather(weatherType: WeatherType, duration?: number): void  维度：设置天气
[call] Dimension.spawnEntity(identifier: EntityType | string, location: Vector3, options?: SpawnEntityOptions): Entity  维度：生成实体
[call] Dimension.spawnItem(itemStack: ItemStack, location: Vector3): Entity  维度：生成物品
[call] Dimension.spawnParticle(effectName: string, location: Vector3, molangVariables?: MolangVariableMap): void  维度：生成粒子
```

## 类 · DimensionType

```text
[type] DimensionType  维度类型
[get] DimensionType.typeId: string  维度类型：读取类型标识符
```

## 类 · DimensionTypes

```text
[static call] DimensionTypes.get(dimensionTypeId: string): DimensionType | undefined  维度类型：获取
[static call] DimensionTypes.getAll(): DimensionType[]  维度类型：获取全部
```

## 类 · Effect

```text
[type] Effect  效果
[get] Effect.amplifier: number  效果：读取等级
[get] Effect.displayName: string  效果：读取显示名称
[get] Effect.duration: number  效果：读取持续时间
[get] Effect.isValid: boolean  效果：读取是否有效
[get] Effect.typeId: string  效果：读取类型标识符
```

## 类 · EffectAddAfterEvent

```text
[type] EffectAddAfterEvent  效果添加之后事件
[get] EffectAddAfterEvent.effect: Effect  效果添加之后事件：读取效果
[get] EffectAddAfterEvent.entity: Entity  效果添加之后事件：读取实体
```

## 类 · EffectAddAfterEventSignal

```text
[type] EffectAddAfterEventSignal  效果添加之后事件信号
```

## 类 · EffectAddBeforeEvent

```text
[type] EffectAddBeforeEvent  效果添加之前事件
[get] EffectAddBeforeEvent.cancel: boolean  效果添加之前事件：读取取消
[set] EffectAddBeforeEvent.cancel = boolean  效果添加之前事件：设置取消
[get] EffectAddBeforeEvent.duration: number  效果添加之前事件：读取持续时间
[set] EffectAddBeforeEvent.duration = number  效果添加之前事件：设置持续时间
[get] EffectAddBeforeEvent.effectType: string  效果添加之前事件：读取效果类型
[get] EffectAddBeforeEvent.entity: Entity  效果添加之前事件：读取实体
```

## 类 · EffectAddBeforeEventSignal

```text
[type] EffectAddBeforeEventSignal  效果添加之前事件信号
```

## 类 · EffectType

```text
[type] EffectType  效果类型
[call] EffectType.getName(): string  效果类型：获取名称
```

## 类 · EffectTypes

```text
[static call] EffectTypes.get(identifier: string): EffectType | undefined  效果类型：获取
[static call] EffectTypes.getAll(): EffectType[]  效果类型：获取全部
```

## 类 · EmptyLootItem

```text
继承自 LootPoolEntry
[type] EmptyLootItem  空战利品物品
```

## 类 · EnchantInfo

```text
[type] EnchantInfo  附魔信息
[get] EnchantInfo.enchantment: string  附魔信息：读取附魔
[get] EnchantInfo.range: NumberRange  附魔信息：读取范围
```

## 类 · EnchantmentLevelOutOfBoundsError

```text
继承自 Error
[type] EnchantmentLevelOutOfBoundsError  附魔等级退出的边界错误
```

## 类 · EnchantmentType

```text
[new] new EnchantmentType(enchantmentType: string)  创建附魔类型
[get] EnchantmentType.id: string  附魔类型：读取标识符
[get] EnchantmentType.maxLevel: number  附魔类型：读取最大等级
```

## 类 · EnchantmentTypeNotCompatibleError

```text
继承自 Error
[type] EnchantmentTypeNotCompatibleError  附魔类型非兼容错误
```

## 类 · EnchantmentTypes

```text
[static call] EnchantmentTypes.get(enchantmentId: string): EnchantmentType | undefined  附魔类型：获取
[static call] EnchantmentTypes.getAll(): EnchantmentType[]  附魔类型：获取全部
```

## 类 · EnchantmentTypeUnknownIdError

```text
继承自 Error
[type] EnchantmentTypeUnknownIdError  附魔类型未知标识符错误
```

## 类 · EnchantRandomEquipmentFunction

```text
继承自 LootItemFunction
[type] EnchantRandomEquipmentFunction  附魔随机装备函数
[get] EnchantRandomEquipmentFunction.chance: number  附魔随机装备函数：读取概率
```

## 类 · EnchantRandomlyFunction

```text
继承自 LootItemFunction
[type] EnchantRandomlyFunction  附魔随机函数
[get] EnchantRandomlyFunction.treasure: boolean  附魔随机函数：读取宝藏
```

## 类 · EnchantWithLevelsFunction

```text
继承自 LootItemFunction
[type] EnchantWithLevelsFunction  附魔带有等级函数
[get] EnchantWithLevelsFunction.levels: NumberRange  附魔带有等级函数：读取等级
[get] EnchantWithLevelsFunction.treasure: boolean  附魔带有等级函数：读取宝藏
```

## 类 · Entity

```text
[type] Entity  实体
[call] Entity.addEffect(effectType: EffectType | string, duration: number, options?: EntityEffectOptions): Effect | undefined  实体：添加效果
[call] Entity.addTag(tag: string): boolean  实体：添加标签
[call] Entity.applyDamage(amount: number, options?: EntityApplyDamageByProjectileOptions | EntityApplyDamageOptions): boolean  实体：应用伤害
[call] Entity.applyImpulse(vector: Vector3): void  实体：应用冲量
[call] Entity.applyKnockback(horizontalForce: VectorXZ, verticalStrength: number): void  实体：应用击退
[call] Entity.clearDynamicProperties(): void  实体：清除动态属性
[call] Entity.clearVelocity(): void  实体：清除速度
[get] Entity.dimension: Dimension  实体：读取维度
[call] Entity.extinguishFire(useEffects?: boolean): boolean  实体：熄灭火焰
[call] Entity.getAABB(): AABB  实体：获取轴对齐包围盒
[call] Entity.getAllBlocksStandingOn(options?: GetBlocksStandingOnOptions): Block[]  实体：获取脚下所有方块
[call] Entity.getBlockFromViewDirection(options?: BlockRaycastOptions): BlockRaycastHit | undefined  实体：检测视线指向的方块
[call] Entity.getBlockStandingOn(options?: GetBlocksStandingOnOptions): Block | undefined  实体：获取脚下方块
[call] Entity.getComponent(componentId: T): EntityComponentReturnType<T> | undefined  实体：获取组件
[call] Entity.getComponents(): EntityComponent[]  实体：获取全部组件
[call] Entity.getDynamicProperty(identifier: string): boolean | number | string | Vector3 | undefined  实体：获取动态属性
[call] Entity.getDynamicPropertyIds(): string[]  实体：获取动态属性标识符列表
[call] Entity.getDynamicPropertyTotalByteCount(): number  实体：获取动态属性总字节数
[call] Entity.getEffect(effectType: EffectType | string): Effect | undefined  实体：获取效果
[call] Entity.getEffects(): Effect[]  实体：获取全部效果
[call] Entity.getEntitiesFromViewDirection(options?: EntityRaycastOptions): EntityRaycastHit[]  实体：检测视线上的实体
[call] Entity.getHeadLocation(): Vector3  实体：获取头部位置
[call] Entity.getProperty(identifier: string): boolean | number | string | undefined  实体：获取属性
[call] Entity.getRotation(): Vector2  实体：获取朝向角度
[call] Entity.getTags(): string[]  实体：获取全部标签
[call] Entity.getVelocity(): Vector3  实体：获取速度
[call] Entity.getViewDirection(): Vector3  实体：获取视线方向
[call] Entity.hasComponent(componentId: string): boolean  实体：是否具有组件
[call] Entity.hasTag(tag: string): boolean  实体：是否具有标签
[get] Entity.id: string  实体：读取标识符
[get] Entity.isClimbing: boolean  实体：读取是否攀爬
[get] Entity.isFalling: boolean  实体：读取是否下落
[get] Entity.isInWater: boolean  实体：读取是否在水中
[get] Entity.isOnGround: boolean  实体：读取是否着地
[get] Entity.isSleeping: boolean  实体：读取是否睡眠
[get] Entity.isSneaking: boolean  实体：读取是否潜行
[set] Entity.isSneaking = boolean  实体：设置是否潜行
[get] Entity.isSprinting: boolean  实体：读取是否疾跑
[get] Entity.isSwimming: boolean  实体：读取是否游泳
[get] Entity.isValid: boolean  实体：读取是否有效
[call] Entity.kill(): boolean  实体：杀死
[get] Entity.localizationKey: string  实体：读取本地化键
[get] Entity.location: Vector3  实体：读取位置
[call] Entity.lookAt(targetLocation: Vector3): void  实体：看向指定位置
[call] Entity.matches(options: EntityQueryOptions): boolean  实体：匹配
[get] Entity.nameTag: string  实体：读取显示名称
[set] Entity.nameTag = string  实体：设置显示名称
[call] Entity.playAnimation(animationName: string, options?: PlayAnimationOptions): void  实体：播放动画
[call] Entity.remove(): void  实体：移除
[call] Entity.removeEffect(effectType: EffectType | string): boolean  实体：移除效果
[call] Entity.removeTag(tag: string): boolean  实体：移除标签
[call] Entity.resetProperty(identifier: string): boolean | number | string  实体：重置属性
[call] Entity.runCommand(commandString: string): CommandResult  实体：执行命令
[get] Entity.scoreboardIdentity: ScoreboardIdentity  实体：读取记分板身份
[call] Entity.setDynamicProperties(values: Record<string, boolean | number | string | Vector3 | undefined>): void  实体：批量设置动态属性
[call] Entity.setDynamicProperty(identifier: string, value?: boolean | number | string | Vector3): void  实体：设置动态属性
[call] Entity.setOnFire(seconds: number, useEffects?: boolean): boolean  实体：点燃
[call] Entity.setProperty(identifier: string, value: boolean | number | string): void  实体：设置属性
[call] Entity.setRotation(rotation: Vector2): void  实体：设置朝向角度
[call] Entity.teleport(location: Vector3, teleportOptions?: TeleportOptions): void  实体：传送
[call] Entity.triggerEvent(eventName: string): void  实体：触发事件
[call] Entity.tryTeleport(location: Vector3, teleportOptions?: TeleportOptions): boolean  实体：尝试传送
[get] Entity.typeId: string  实体：读取类型标识符
```

## 类 · EntityAddRiderComponent

```text
继承自 EntityComponent
[static get] EntityAddRiderComponent.componentId: any  实体添加骑乘者组件：读取组件标识符
[get] EntityAddRiderComponent.entityType: string  实体添加骑乘者组件：读取实体类型
[get] EntityAddRiderComponent.spawnEvent: string  实体添加骑乘者组件：读取生成事件
```

## 类 · EntityAgeableComponent

```text
继承自 EntityComponent
[static get] EntityAgeableComponent.componentId: any  实体成长组件：读取组件标识符
[get] EntityAgeableComponent.duration: number  实体成长组件：读取持续时间
[call] EntityAgeableComponent.getDropItems(): string[]  实体成长组件：获取掉落物品
[call] EntityAgeableComponent.getFeedItems(): EntityDefinitionFeedItem[]  实体成长组件：获取喂食物品
[get] EntityAgeableComponent.growUp: Trigger  实体成长组件：读取生长上
[get] EntityAgeableComponent.transformToItem: string  实体成长组件：读取变形到物品
```

## 类 · EntityAttributeComponent

```text
继承自 EntityComponent
[type] EntityAttributeComponent  实体属性组件
[get] EntityAttributeComponent.currentValue: number  实体属性组件：读取当前值
[get] EntityAttributeComponent.defaultValue: number  实体属性组件：读取默认值
[get] EntityAttributeComponent.effectiveMax: number  实体属性组件：读取有效最大
[get] EntityAttributeComponent.effectiveMin: number  实体属性组件：读取有效最小
[call] EntityAttributeComponent.resetToDefaultValue(): void  实体属性组件：重置到默认值
[call] EntityAttributeComponent.resetToMaxValue(): void  实体属性组件：重置到最大值
[call] EntityAttributeComponent.resetToMinValue(): void  实体属性组件：重置到最小值
[call] EntityAttributeComponent.setCurrentValue(value: number): boolean  实体属性组件：设置当前值
```

## 类 · EntityBaseMovementComponent

```text
继承自 EntityComponent
[type] EntityBaseMovementComponent  实体基础移动组件
[get] EntityBaseMovementComponent.maxTurn: number  实体基础移动组件：读取最大转向
```

## 类 · EntityBreathableComponent

```text
继承自 EntityComponent
[get] EntityBreathableComponent.breathesAir: boolean  实体呼吸组件组件：读取呼吸空气
[get] EntityBreathableComponent.breathesLava: boolean  实体呼吸组件组件：读取呼吸熔岩
[get] EntityBreathableComponent.breathesSolids: boolean  实体呼吸组件组件：读取呼吸固体
[get] EntityBreathableComponent.breathesWater: boolean  实体呼吸组件组件：读取呼吸水
[static get] EntityBreathableComponent.componentId: any  实体呼吸组件组件：读取组件标识符
[get] EntityBreathableComponent.generatesBubbles: boolean  实体呼吸组件组件：读取生成气泡
[call] EntityBreathableComponent.getBreatheBlocks(): BlockPermutation[]  实体呼吸组件组件：获取可呼吸的方块列表
[call] EntityBreathableComponent.getNonBreatheBlocks(): BlockPermutation[]  实体呼吸组件组件：获取不可呼吸的方块列表
[get] EntityBreathableComponent.inhaleTime: number  实体呼吸组件组件：读取吸气时间
[get] EntityBreathableComponent.suffocateTime: number  实体呼吸组件组件：读取窒息时间
[get] EntityBreathableComponent.totalSupply: number  实体呼吸组件组件：读取总计供给
```

## 类 · EntityCanClimbComponent

```text
继承自 EntityComponent
[static get] EntityCanClimbComponent.componentId: any  实体可否攀爬组件：读取组件标识符
```

## 类 · EntityCanFlyComponent

```text
继承自 EntityComponent
[static get] EntityCanFlyComponent.componentId: any  实体可否飞行组件：读取组件标识符
```

## 类 · EntityCanPowerJumpComponent

```text
继承自 EntityComponent
[static get] EntityCanPowerJumpComponent.componentId: any  实体可否能量跳跃组件：读取组件标识符
```

## 类 · EntityColor2Component

```text
继承自 EntityComponent
[static get] EntityColor2Component.componentId: any  实体颜色2组件：读取组件标识符
[get] EntityColor2Component.value: PaletteColor  实体颜色2组件：读取值
```

## 类 · EntityColorComponent

```text
继承自 EntityComponent
[static get] EntityColorComponent.componentId: any  实体颜色组件：读取组件标识符
[get] EntityColorComponent.value: number  实体颜色组件：读取值
[set] EntityColorComponent.value = number  实体颜色组件：设置值
```

## 类 · EntityComponent

```text
继承自 Component
[type] EntityComponent  实体组件
[get] EntityComponent.entity: Entity  实体组件：读取实体
```

## 类 · EntityDefinitionFeedItem

```text
[type] EntityDefinitionFeedItem  实体定义喂食物品
[get] EntityDefinitionFeedItem.growth: number  实体定义喂食物品：读取生长
[get] EntityDefinitionFeedItem.item: string  实体定义喂食物品：读取物品
```

## 类 · EntityDieAfterEvent

```text
[type] EntityDieAfterEvent  实体死亡之后事件
[get] EntityDieAfterEvent.damageSource: EntityDamageSource  实体死亡之后事件：读取伤害来源
[get] EntityDieAfterEvent.deadEntity: Entity  实体死亡之后事件：读取死亡实体
```

## 类 · EntityDieAfterEventSignal

```text
[type] EntityDieAfterEventSignal  实体死亡之后事件信号
```

## 类 · EntityEquippableComponent

```text
继承自 EntityComponent
[static get] EntityEquippableComponent.componentId: any  实体可装备组件：读取组件标识符
[call] EntityEquippableComponent.getEquipment(equipmentSlot: EquipmentSlot): ItemStack | undefined  实体可装备组件：获取装备
[call] EntityEquippableComponent.getEquipmentSlot(equipmentSlot: EquipmentSlot): ContainerSlot  实体可装备组件：获取装备槽位
[call] EntityEquippableComponent.setEquipment(equipmentSlot: EquipmentSlot, itemStack?: ItemStack): boolean  实体可装备组件：设置装备
[get] EntityEquippableComponent.totalArmor: number  实体可装备组件：读取总计护甲
[get] EntityEquippableComponent.totalToughness: number  实体可装备组件：读取总计韧性
```

## 类 · EntityExhaustionComponent

```text
继承自 EntityAttributeComponent
[static get] EntityExhaustionComponent.componentId: any  实体消耗度组件：读取组件标识符
```

## 类 · EntityFireImmuneComponent

```text
继承自 EntityComponent
[static get] EntityFireImmuneComponent.componentId: any  实体火焰免疫组件：读取组件标识符
```

## 类 · EntityFloatsInLiquidComponent

```text
继承自 EntityComponent
[static get] EntityFloatsInLiquidComponent.componentId: any  实体浮动进入液体组件：读取组件标识符
```

## 类 · EntityFlyingSpeedComponent

```text
继承自 EntityComponent
[static get] EntityFlyingSpeedComponent.componentId: any  实体飞行速度组件：读取组件标识符
[get] EntityFlyingSpeedComponent.value: number  实体飞行速度组件：读取值
[set] EntityFlyingSpeedComponent.value = number  实体飞行速度组件：设置值
```
