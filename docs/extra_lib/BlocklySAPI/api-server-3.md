---
slug: /blocklysapi/api-server-3
sidebar_position: 13
title: "@minecraft/server · 3"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/server.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 类 · EntityFrictionModifierComponent

```text
继承自 EntityComponent
[static get] EntityFrictionModifierComponent.componentId: any  实体摩擦修饰值组件：读取组件标识符
[get] EntityFrictionModifierComponent.value: number  实体摩擦修饰值组件：读取值
```

## 类 · EntityHasMarkVariantCondition

```text
继承自 LootItemCondition
[type] EntityHasMarkVariantCondition  实体是否具有标记变种条件
[get] EntityHasMarkVariantCondition.value: number  实体是否具有标记变种条件：读取值
```

## 类 · EntityHasVariantCondition

```text
继承自 LootItemCondition
[type] EntityHasVariantCondition  实体是否具有变种条件
[get] EntityHasVariantCondition.value: number  实体是否具有变种条件：读取值
```

## 类 · EntityHealableComponent

```text
继承自 EntityComponent
[static get] EntityHealableComponent.componentId: any  实体可治疗组件：读取组件标识符
[get] EntityHealableComponent.forceUse: boolean  实体可治疗组件：读取强制使用
[call] EntityHealableComponent.getFeedItems(): FeedItem[]  实体可治疗组件：获取喂食物品
```

## 类 · EntityHealthChangedAfterEvent

```text
[type] EntityHealthChangedAfterEvent  实体生命值已变化之后事件
[get] EntityHealthChangedAfterEvent.entity: Entity  实体生命值已变化之后事件：读取实体
[get] EntityHealthChangedAfterEvent.newValue: number  实体生命值已变化之后事件：读取新建值
[get] EntityHealthChangedAfterEvent.oldValue: number  实体生命值已变化之后事件：读取旧值
```

## 类 · EntityHealthChangedAfterEventSignal

```text
[type] EntityHealthChangedAfterEventSignal  实体生命值已变化之后事件信号
```

## 类 · EntityHealthComponent

```text
继承自 EntityAttributeComponent
[static get] EntityHealthComponent.componentId: any  实体生命值组件：读取组件标识符
```

## 类 · EntityHitBlockAfterEvent

```text
[type] EntityHitBlockAfterEvent  实体命中方块之后事件
[get] EntityHitBlockAfterEvent.blockFace: Direction  实体命中方块之后事件：读取方块面
[get] EntityHitBlockAfterEvent.damagingEntity: Entity  实体命中方块之后事件：读取伤害来源实体
[get] EntityHitBlockAfterEvent.hitBlock: Block  实体命中方块之后事件：读取命中方块
[get] EntityHitBlockAfterEvent.hitBlockPermutation: BlockPermutation  实体命中方块之后事件：读取命中方块状态组合
```

## 类 · EntityHitBlockAfterEventSignal

```text
[type] EntityHitBlockAfterEventSignal  实体命中方块之后事件信号
```

## 类 · EntityHitEntityAfterEvent

```text
[type] EntityHitEntityAfterEvent  实体命中实体之后事件
[get] EntityHitEntityAfterEvent.damagingEntity: Entity  实体命中实体之后事件：读取伤害来源实体
[get] EntityHitEntityAfterEvent.hitEntity: Entity  实体命中实体之后事件：读取命中实体
```

## 类 · EntityHitEntityAfterEventSignal

```text
[type] EntityHitEntityAfterEventSignal  实体命中实体之后事件信号
```

## 类 · EntityHungerComponent

```text
继承自 EntityAttributeComponent
[static get] EntityHungerComponent.componentId: any  实体饥饿组件：读取组件标识符
```

## 类 · EntityHurtAfterEvent

```text
[type] EntityHurtAfterEvent  实体受伤之后事件
[get] EntityHurtAfterEvent.damage: number  实体受伤之后事件：读取伤害
[get] EntityHurtAfterEvent.damageSource: EntityDamageSource  实体受伤之后事件：读取伤害来源
[get] EntityHurtAfterEvent.hurtEntity: Entity  实体受伤之后事件：读取受伤实体
```

## 类 · EntityHurtAfterEventSignal

```text
[type] EntityHurtAfterEventSignal  实体受伤之后事件信号
```

## 类 · EntityInventoryComponent

```text
继承自 EntityComponent
[get] EntityInventoryComponent.additionalSlotsPerStrength: number  实体物品栏组件：读取额外槽位每强度
[get] EntityInventoryComponent.canBeSiphonedFrom: boolean  实体物品栏组件：读取可否被抽取来自
[static get] EntityInventoryComponent.componentId: any  实体物品栏组件：读取组件标识符
[get] EntityInventoryComponent.container: Container  实体物品栏组件：读取容器
[get] EntityInventoryComponent.containerType: string  实体物品栏组件：读取容器类型
[get] EntityInventoryComponent.inventorySize: number  实体物品栏组件：读取物品栏大小
[get] EntityInventoryComponent.private: boolean  实体物品栏组件：读取私有
[get] EntityInventoryComponent.restrictToOwner: boolean  实体物品栏组件：读取限制到所属对象
```

## 类 · EntityIsBabyComponent

```text
继承自 EntityComponent
[static get] EntityIsBabyComponent.componentId: any  实体是否幼年组件：读取组件标识符
```

## 类 · EntityIsChargedComponent

```text
继承自 EntityComponent
[static get] EntityIsChargedComponent.componentId: any  实体是否充能组件：读取组件标识符
```

## 类 · EntityIsChestedComponent

```text
继承自 EntityComponent
[static get] EntityIsChestedComponent.componentId: any  实体是否携带箱子组件：读取组件标识符
```

## 类 · EntityIsDyeableComponent

```text
继承自 EntityComponent
[static get] EntityIsDyeableComponent.componentId: any  实体是否可染色组件：读取组件标识符
```

## 类 · EntityIsHiddenWhenInvisibleComponent

```text
继承自 EntityComponent
[static get] EntityIsHiddenWhenInvisibleComponent.componentId: any  实体是否隐藏当隐形组件：读取组件标识符
```

## 类 · EntityIsIgnitedComponent

```text
继承自 EntityComponent
[static get] EntityIsIgnitedComponent.componentId: any  实体是否点燃组件：读取组件标识符
```

## 类 · EntityIsIllagerCaptainComponent

```text
继承自 EntityComponent
[static get] EntityIsIllagerCaptainComponent.componentId: any  实体是否灾厄村民队长组件：读取组件标识符
```

## 类 · EntityIsSaddledComponent

```text
继承自 EntityComponent
[static get] EntityIsSaddledComponent.componentId: any  实体是否装备鞍组件：读取组件标识符
```

## 类 · EntityIsShakingComponent

```text
继承自 EntityComponent
[static get] EntityIsShakingComponent.componentId: any  实体是否摇晃组件：读取组件标识符
```

## 类 · EntityIsShearedComponent

```text
继承自 EntityComponent
[static get] EntityIsShearedComponent.componentId: any  实体是否已剪毛组件：读取组件标识符
```

## 类 · EntityIsStackableComponent

```text
继承自 EntityComponent
[static get] EntityIsStackableComponent.componentId: any  实体是否可堆叠组件：读取组件标识符
```

## 类 · EntityIsStunnedComponent

```text
继承自 EntityComponent
[static get] EntityIsStunnedComponent.componentId: any  实体是否眩晕组件：读取组件标识符
```

## 类 · EntityIsTamedComponent

```text
继承自 EntityComponent
[static get] EntityIsTamedComponent.componentId: any  实体是否已驯服组件：读取组件标识符
```

## 类 · EntityItemComponent

```text
继承自 EntityComponent
[static get] EntityItemComponent.componentId: any  实体物品组件：读取组件标识符
[get] EntityItemComponent.itemStack: ItemStack  实体物品组件：读取物品堆叠
```

## 类 · EntityKilledCondition

```text
继承自 LootItemCondition
[type] EntityKilledCondition  实体被杀条件
[get] EntityKilledCondition.entityType: string  实体被杀条件：读取实体类型
```

## 类 · EntityLavaMovementComponent

```text
继承自 EntityAttributeComponent
[static get] EntityLavaMovementComponent.componentId: any  实体熔岩移动组件：读取组件标识符
```

## 类 · EntityLeashableComponent

```text
继承自 EntityComponent
[get] EntityLeashableComponent.canBeStolen: boolean  实体可拴绳组件：读取可否被偷取
[static get] EntityLeashableComponent.componentId: any  实体可拴绳组件：读取组件标识符
[get] EntityLeashableComponent.hardDistance: number  实体可拴绳组件：读取困难距离
[get] EntityLeashableComponent.isLeashed: boolean  实体可拴绳组件：读取是否已拴绳
[get] EntityLeashableComponent.leashHolder: Entity  实体可拴绳组件：读取拴绳持有者
[get] EntityLeashableComponent.leashHolderEntityId: string  实体可拴绳组件：读取拴绳持有者实体标识符
[call] EntityLeashableComponent.leashTo(leashHolder: Entity): void  实体可拴绳组件：拴到指定实体
[get] EntityLeashableComponent.maxDistance: number  实体可拴绳组件：读取最大距离
[get] EntityLeashableComponent.softDistance: number  实体可拴绳组件：读取柔和距离
[call] EntityLeashableComponent.unleash(): void  实体可拴绳组件：解开拴绳
```

## 类 · EntityLoadAfterEvent

```text
[type] EntityLoadAfterEvent  实体载入之后事件
[get] EntityLoadAfterEvent.entity: Entity  实体载入之后事件：读取实体
[set] EntityLoadAfterEvent.entity = Entity  实体载入之后事件：设置实体
```

## 类 · EntityLoadAfterEventSignal

```text
[type] EntityLoadAfterEventSignal  实体载入之后事件信号
```

## 类 · EntityMarkVariantComponent

```text
继承自 EntityComponent
[static get] EntityMarkVariantComponent.componentId: any  实体标记变种组件：读取组件标识符
[get] EntityMarkVariantComponent.value: number  实体标记变种组件：读取值
```

## 类 · EntityMovementAmphibiousComponent

```text
继承自 EntityBaseMovementComponent
[static get] EntityMovementAmphibiousComponent.componentId: any  实体移动两栖组件：读取组件标识符
```

## 类 · EntityMovementBasicComponent

```text
继承自 EntityBaseMovementComponent
[static get] EntityMovementBasicComponent.componentId: any  实体移动基本组件：读取组件标识符
```

## 类 · EntityMovementComponent

```text
继承自 EntityAttributeComponent
[static get] EntityMovementComponent.componentId: any  实体移动组件：读取组件标识符
```

## 类 · EntityMovementFlyComponent

```text
继承自 EntityBaseMovementComponent
[static get] EntityMovementFlyComponent.componentId: any  实体移动飞行组件：读取组件标识符
```

## 类 · EntityMovementGenericComponent

```text
继承自 EntityBaseMovementComponent
[static get] EntityMovementGenericComponent.componentId: any  实体移动通用组件：读取组件标识符
```

## 类 · EntityMovementGlideComponent

```text
继承自 EntityBaseMovementComponent
[static get] EntityMovementGlideComponent.componentId: any  实体移动滑翔组件：读取组件标识符
[get] EntityMovementGlideComponent.speedWhenTurning: number  实体移动滑翔组件：读取速度当转向
[get] EntityMovementGlideComponent.startSpeed: number  实体移动滑翔组件：读取开始速度
```

## 类 · EntityMovementHoverComponent

```text
继承自 EntityBaseMovementComponent
[static get] EntityMovementHoverComponent.componentId: any  实体移动悬停组件：读取组件标识符
```

## 类 · EntityMovementJumpComponent

```text
继承自 EntityBaseMovementComponent
[static get] EntityMovementJumpComponent.componentId: any  实体移动跳跃组件：读取组件标识符
```

## 类 · EntityMovementSkipComponent

```text
继承自 EntityBaseMovementComponent
[static get] EntityMovementSkipComponent.componentId: any  实体移动跳过组件：读取组件标识符
```

## 类 · EntityMovementSwayComponent

```text
继承自 EntityBaseMovementComponent
[static get] EntityMovementSwayComponent.componentId: any  实体移动摇摆组件：读取组件标识符
[get] EntityMovementSwayComponent.swayAmplitude: number  实体移动摇摆组件：读取摇摆振幅
[get] EntityMovementSwayComponent.swayFrequency: number  实体移动摇摆组件：读取摇摆频率
```

## 类 · EntityNavigationClimbComponent

```text
继承自 EntityNavigationComponent
[static get] EntityNavigationClimbComponent.componentId: any  实体导航攀爬组件：读取组件标识符
```

## 类 · EntityNavigationComponent

```text
继承自 EntityComponent
[type] EntityNavigationComponent  实体导航组件
[get] EntityNavigationComponent.avoidDamageBlocks: boolean  实体导航组件：读取避开伤害方块
[get] EntityNavigationComponent.avoidPortals: boolean  实体导航组件：读取避开传送门
[get] EntityNavigationComponent.avoidSun: boolean  实体导航组件：读取避开太阳
[get] EntityNavigationComponent.avoidWater: boolean  实体导航组件：读取避开水
[get] EntityNavigationComponent.canBreach: boolean  实体导航组件：读取可否突破
[get] EntityNavigationComponent.canBreakDoors: boolean  实体导航组件：读取可否破坏门
[get] EntityNavigationComponent.canFloat: boolean  实体导航组件：读取可否浮点数
[get] EntityNavigationComponent.canJump: boolean  实体导航组件：读取可否跳跃
[get] EntityNavigationComponent.canOpenDoors: boolean  实体导航组件：读取可否打开门
[get] EntityNavigationComponent.canOpenIronDoors: boolean  实体导航组件：读取可否打开铁门
[get] EntityNavigationComponent.canPassDoors: boolean  实体导航组件：读取可否通过门
[get] EntityNavigationComponent.canPathFromAir: boolean  实体导航组件：读取可否路径来自空气
[get] EntityNavigationComponent.canPathOverLava: boolean  实体导航组件：读取可否路径超过熔岩
[get] EntityNavigationComponent.canPathOverWater: boolean  实体导航组件：读取可否路径超过水
[get] EntityNavigationComponent.canSink: boolean  实体导航组件：读取可否下沉
[get] EntityNavigationComponent.canSwim: boolean  实体导航组件：读取可否游泳
[get] EntityNavigationComponent.canWalk: boolean  实体导航组件：读取可否行走
[get] EntityNavigationComponent.canWalkInLava: boolean  实体导航组件：读取可否行走进入熔岩
[get] EntityNavigationComponent.isAmphibious: boolean  实体导航组件：读取是否两栖
```

## 类 · EntityNavigationFloatComponent

```text
继承自 EntityNavigationComponent
[static get] EntityNavigationFloatComponent.componentId: any  实体导航浮点数组件：读取组件标识符
```

## 类 · EntityNavigationFlyComponent

```text
继承自 EntityNavigationComponent
[static get] EntityNavigationFlyComponent.componentId: any  实体导航飞行组件：读取组件标识符
```

## 类 · EntityNavigationGenericComponent

```text
继承自 EntityNavigationComponent
[static get] EntityNavigationGenericComponent.componentId: any  实体导航通用组件：读取组件标识符
```

## 类 · EntityNavigationHoverComponent

```text
继承自 EntityNavigationComponent
[static get] EntityNavigationHoverComponent.componentId: any  实体导航悬停组件：读取组件标识符
```

## 类 · EntityNavigationWalkComponent

```text
继承自 EntityNavigationComponent
[static get] EntityNavigationWalkComponent.componentId: any  实体导航行走组件：读取组件标识符
```

## 类 · EntityOnFireComponent

```text
继承自 EntityComponent
[static get] EntityOnFireComponent.componentId: any  实体在火焰组件：读取组件标识符
[get] EntityOnFireComponent.onFireTicksRemaining: number  实体在火焰组件：读取在火焰游戏刻剩余
```

## 类 · EntityProjectileComponent

```text
继承自 EntityComponent
[get] EntityProjectileComponent.airInertia: number  实体投射物组件：读取空气惯性
[set] EntityProjectileComponent.airInertia = number  实体投射物组件：设置空气惯性
[get] EntityProjectileComponent.catchFireOnHurt: boolean  实体投射物组件：读取捕获火焰在受伤
[set] EntityProjectileComponent.catchFireOnHurt = boolean  实体投射物组件：设置捕获火焰在受伤
[static get] EntityProjectileComponent.componentId: any  实体投射物组件：读取组件标识符
[get] EntityProjectileComponent.critParticlesOnProjectileHurt: boolean  实体投射物组件：读取暴击粒子在投射物受伤
[set] EntityProjectileComponent.critParticlesOnProjectileHurt = boolean  实体投射物组件：设置暴击粒子在投射物受伤
[get] EntityProjectileComponent.destroyOnProjectileHurt: boolean  实体投射物组件：读取摧毁在投射物受伤
[set] EntityProjectileComponent.destroyOnProjectileHurt = boolean  实体投射物组件：设置摧毁在投射物受伤
[get] EntityProjectileComponent.gravity: number  实体投射物组件：读取重力
[set] EntityProjectileComponent.gravity = number  实体投射物组件：设置重力
[get] EntityProjectileComponent.hitEntitySound: string  实体投射物组件：读取命中实体声音
[set] EntityProjectileComponent.hitEntitySound = string  实体投射物组件：设置命中实体声音
[get] EntityProjectileComponent.hitGroundSound: string  实体投射物组件：读取命中地面声音
[set] EntityProjectileComponent.hitGroundSound = string  实体投射物组件：设置命中地面声音
[get] EntityProjectileComponent.hitParticle: string  实体投射物组件：读取命中粒子
[set] EntityProjectileComponent.hitParticle = string  实体投射物组件：设置命中粒子
[get] EntityProjectileComponent.lightningStrikeOnHit: boolean  实体投射物组件：读取闪电打击在命中
[set] EntityProjectileComponent.lightningStrikeOnHit = boolean  实体投射物组件：设置闪电打击在命中
[get] EntityProjectileComponent.liquidInertia: number  实体投射物组件：读取液体惯性
[set] EntityProjectileComponent.liquidInertia = number  实体投射物组件：设置液体惯性
[get] EntityProjectileComponent.onFireTime: number  实体投射物组件：读取在火焰时间
[set] EntityProjectileComponent.onFireTime = number  实体投射物组件：设置在火焰时间
[get] EntityProjectileComponent.owner: Entity  实体投射物组件：读取所属对象
[set] EntityProjectileComponent.owner = Entity  实体投射物组件：设置所属对象
[call] EntityProjectileComponent.shoot(velocity: Vector3, options?: ProjectileShootOptions): void  实体投射物组件：发射
[get] EntityProjectileComponent.shouldBounceOnHit: boolean  实体投射物组件：读取是否应弹跳在命中
[set] EntityProjectileComponent.shouldBounceOnHit = boolean  实体投射物组件：设置是否应弹跳在命中
[get] EntityProjectileComponent.stopOnHit: boolean  实体投射物组件：读取停止在命中
[set] EntityProjectileComponent.stopOnHit = boolean  实体投射物组件：设置停止在命中
```

## 类 · EntityPushThroughComponent

```text
继承自 EntityComponent
[static get] EntityPushThroughComponent.componentId: any  实体推动穿过组件：读取组件标识符
[get] EntityPushThroughComponent.value: number  实体推动穿过组件：读取值
```

## 类 · EntityRemoveAfterEvent

```text
[type] EntityRemoveAfterEvent  实体移除之后事件
[get] EntityRemoveAfterEvent.removedEntityId: string  实体移除之后事件：读取已移除实体标识符
[get] EntityRemoveAfterEvent.typeId: string  实体移除之后事件：读取类型标识符
```

## 类 · EntityRemoveAfterEventSignal

```text
[type] EntityRemoveAfterEventSignal  实体移除之后事件信号
```

## 类 · EntityRemoveBeforeEvent

```text
[type] EntityRemoveBeforeEvent  实体移除之前事件
[get] EntityRemoveBeforeEvent.removedEntity: Entity  实体移除之前事件：读取已移除实体
```

## 类 · EntityRemoveBeforeEventSignal

```text
[type] EntityRemoveBeforeEventSignal  实体移除之前事件信号
```

## 类 · EntityRideableComponent

```text
继承自 EntityComponent
[call] EntityRideableComponent.addRider(rider: Entity): boolean  实体可骑乘组件：添加骑乘者
[static get] EntityRideableComponent.componentId: any  实体可骑乘组件：读取组件标识符
[get] EntityRideableComponent.controllingSeat: number  实体可骑乘组件：读取控制座位
[get] EntityRideableComponent.crouchingSkipInteract: boolean  实体可骑乘组件：读取潜行跳过交互
[call] EntityRideableComponent.ejectRider(rider: Entity): void  实体可骑乘组件：让指定骑乘者下坐骑
[call] EntityRideableComponent.ejectRiders(): void  实体可骑乘组件：让所有骑乘者下坐骑
[call] EntityRideableComponent.getFamilyTypes(): string[]  实体可骑乘组件：获取族类型
[call] EntityRideableComponent.getRiders(): Entity[]  实体可骑乘组件：获取骑乘者
[call] EntityRideableComponent.getSeats(): Seat[]  实体可骑乘组件：获取座位
[get] EntityRideableComponent.interactText: string  实体可骑乘组件：读取交互文本
[get] EntityRideableComponent.passengerMaxWidth: number  实体可骑乘组件：读取乘客最大宽度
[get] EntityRideableComponent.pullInEntities: boolean  实体可骑乘组件：读取拉动进入实体
[get] EntityRideableComponent.riderCanInteract: boolean  实体可骑乘组件：读取骑乘者可否交互
[get] EntityRideableComponent.seatCount: number  实体可骑乘组件：读取座位数量
```

## 类 · EntityRidingComponent

```text
继承自 EntityComponent
[static get] EntityRidingComponent.componentId: any  实体骑乘组件：读取组件标识符
[get] EntityRidingComponent.entityRidingOn: Entity  实体骑乘组件：读取实体骑乘在
```

## 类 · EntitySaturationComponent

```text
继承自 EntityAttributeComponent
[static get] EntitySaturationComponent.componentId: any  实体饱和度组件：读取组件标识符
```

## 类 · EntityScaleComponent

```text
继承自 EntityComponent
[static get] EntityScaleComponent.componentId: any  实体缩放组件：读取组件标识符
[get] EntityScaleComponent.value: number  实体缩放组件：读取值
```

## 类 · EntitySkinIdComponent

```text
继承自 EntityComponent
[static get] EntitySkinIdComponent.componentId: any  实体皮肤标识符组件：读取组件标识符
[get] EntitySkinIdComponent.value: number  实体皮肤标识符组件：读取值
```

## 类 · EntitySpawnAfterEvent

```text
[type] EntitySpawnAfterEvent  实体生成之后事件
[get] EntitySpawnAfterEvent.cause: EntityInitializationCause  实体生成之后事件：读取原因
[get] EntitySpawnAfterEvent.entity: Entity  实体生成之后事件：读取实体
[set] EntitySpawnAfterEvent.entity = Entity  实体生成之后事件：设置实体
```

## 类 · EntitySpawnAfterEventSignal

```text
[type] EntitySpawnAfterEventSignal  实体生成之后事件信号
```

## 类 · EntitySpawnError

```text
继承自 Error
[type] EntitySpawnError  实体生成错误
```

## 类 · EntityStrengthComponent

```text
继承自 EntityComponent
[static get] EntityStrengthComponent.componentId: any  实体强度组件：读取组件标识符
[get] EntityStrengthComponent.max: number  实体强度组件：读取最大
[get] EntityStrengthComponent.value: number  实体强度组件：读取值
```

## 类 · EntityTameableComponent

```text
继承自 EntityComponent
[static get] EntityTameableComponent.componentId: any  实体可驯服组件：读取组件标识符
[get] EntityTameableComponent.getTameItems: ItemStack[]  实体可驯服组件：读取获取驯服物品
[get] EntityTameableComponent.isTamed: boolean  实体可驯服组件：读取是否已驯服
[get] EntityTameableComponent.probability: number  实体可驯服组件：读取概率
[call] EntityTameableComponent.tame(player: Player): boolean  实体可驯服组件：驯服
[get] EntityTameableComponent.tamedToPlayer: Player  实体可驯服组件：读取已驯服到玩家
[get] EntityTameableComponent.tamedToPlayerId: string  实体可驯服组件：读取已驯服到玩家标识符
```

## 类 · EntityTameMountComponent

```text
继承自 EntityComponent
[static get] EntityTameMountComponent.componentId: any  实体驯服坐骑组件：读取组件标识符
[get] EntityTameMountComponent.isTamed: boolean  实体驯服坐骑组件：读取是否已驯服
[get] EntityTameMountComponent.isTamedToPlayer: boolean  实体驯服坐骑组件：读取是否已驯服到玩家
[call] EntityTameMountComponent.tame(showParticles: boolean): void  实体驯服坐骑组件：驯服
[get] EntityTameMountComponent.tamedToPlayer: Player  实体驯服坐骑组件：读取已驯服到玩家
[get] EntityTameMountComponent.tamedToPlayerId: string  实体驯服坐骑组件：读取已驯服到玩家标识符
[call] EntityTameMountComponent.tameToPlayer(showParticles: boolean, player: Player): boolean  实体驯服坐骑组件：由指定玩家驯服
```

## 类 · EntityType

```text
[type] EntityType  实体类型
[get] EntityType.id: string  实体类型：读取标识符
```

## 类 · EntityTypeFamilyComponent

```text
继承自 EntityComponent
[static get] EntityTypeFamilyComponent.componentId: any  实体类型族组件：读取组件标识符
[call] EntityTypeFamilyComponent.getTypeFamilies(): string[]  实体类型族组件：获取类型族
[call] EntityTypeFamilyComponent.hasTypeFamily(typeFamily: string): boolean  实体类型族组件：是否具有类型族
```

## 类 · EntityTypes

```text
[static call] EntityTypes.get(identifier: string): EntityType | undefined  实体类型：获取
[static call] EntityTypes.getAll(): EntityType[]  实体类型：获取全部
```

## 类 · EntityUnderwaterMovementComponent

```text
继承自 EntityAttributeComponent
[static get] EntityUnderwaterMovementComponent.componentId: any  实体水下移动组件：读取组件标识符
```

## 类 · EntityVariantComponent

```text
继承自 EntityComponent
[static get] EntityVariantComponent.componentId: any  实体变种组件：读取组件标识符
[get] EntityVariantComponent.value: number  实体变种组件：读取值
```
