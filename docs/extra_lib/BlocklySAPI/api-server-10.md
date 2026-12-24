---
slug: /blocklysapi/api-server-10
sidebar_position: 20
title: "@minecraft/server · 10"
---

[返回接口索引](/docs/blocklysapi/api/) · [完整模块文本](https://modsapi.nekoawa.com/blocklysapi/server.txt)

BlocklySAPI 0.1.0 · 网易基岩版 1.21.130 · 游戏内编辑器
签名只说明类型。源码用 JS/JSX，不写类型标注。问号代表可省略。实例成员必须在对象上调用。
以下为编辑器索引，包含类型、枚举、属性和重载。按运行场景核对权限、对象与客户端支持。


## 枚举 · Difficulty

```text
[enum] Difficulty.Easy: Difficulty  难度：简单
[enum] Difficulty.Hard: Difficulty  难度：困难
[enum] Difficulty.Normal: Difficulty  难度：普通
[enum] Difficulty.Peaceful: Difficulty  难度：和平
```

## 枚举 · Direction

```text
[enum] Direction.Down: Direction  方向：下
[enum] Direction.East: Direction  方向：东
[enum] Direction.North: Direction  方向：北
[enum] Direction.South: Direction  方向：南
[enum] Direction.Up: Direction  方向：上
[enum] Direction.West: Direction  方向：西
```

## 枚举 · DisplaySlotId

```text
[enum] DisplaySlotId.BelowName: DisplaySlotId  显示槽位标识符：下方名称
[enum] DisplaySlotId.List: DisplaySlotId  显示槽位标识符：列表
[enum] DisplaySlotId.Sidebar: DisplaySlotId  显示槽位标识符：侧边栏
```

## 枚举 · DyeColor

```text
[enum] DyeColor.Black: DyeColor  染料颜色：黑色
[enum] DyeColor.Blue: DyeColor  染料颜色：蓝色
[enum] DyeColor.Brown: DyeColor  染料颜色：棕色
[enum] DyeColor.Cyan: DyeColor  染料颜色：青色
[enum] DyeColor.Gray: DyeColor  染料颜色：灰色
[enum] DyeColor.Green: DyeColor  染料颜色：绿色
[enum] DyeColor.LightBlue: DyeColor  染料颜色：光照蓝色
[enum] DyeColor.Lime: DyeColor  染料颜色：黄绿色
[enum] DyeColor.Magenta: DyeColor  染料颜色：品红色
[enum] DyeColor.Orange: DyeColor  染料颜色：橙色
[enum] DyeColor.Pink: DyeColor  染料颜色：粉色
[enum] DyeColor.Purple: DyeColor  染料颜色：紫色
[enum] DyeColor.Red: DyeColor  染料颜色：红色
[enum] DyeColor.Silver: DyeColor  染料颜色：银色
[enum] DyeColor.White: DyeColor  染料颜色：白色
[enum] DyeColor.Yellow: DyeColor  染料颜色：黄色
```

## 枚举 · EasingType

```text
[enum] EasingType.InBack: EasingType  缓动类型：进入背部
[enum] EasingType.InBounce: EasingType  缓动类型：进入弹跳
[enum] EasingType.InCirc: EasingType  缓动类型：进入圆形
[enum] EasingType.InCubic: EasingType  缓动类型：进入三次
[enum] EasingType.InElastic: EasingType  缓动类型：进入弹性
[enum] EasingType.InExpo: EasingType  缓动类型：进入指数
[enum] EasingType.InOutBack: EasingType  缓动类型：进入退出背部
[enum] EasingType.InOutBounce: EasingType  缓动类型：进入退出弹跳
[enum] EasingType.InOutCirc: EasingType  缓动类型：进入退出圆形
[enum] EasingType.InOutCubic: EasingType  缓动类型：进入退出三次
[enum] EasingType.InOutElastic: EasingType  缓动类型：进入退出弹性
[enum] EasingType.InOutExpo: EasingType  缓动类型：进入退出指数
[enum] EasingType.InOutQuad: EasingType  缓动类型：进入退出二次
[enum] EasingType.InOutQuart: EasingType  缓动类型：进入退出四次
[enum] EasingType.InOutQuint: EasingType  缓动类型：进入退出五次
[enum] EasingType.InOutSine: EasingType  缓动类型：进入退出正弦
[enum] EasingType.InQuad: EasingType  缓动类型：进入二次
[enum] EasingType.InQuart: EasingType  缓动类型：进入四次
[enum] EasingType.InQuint: EasingType  缓动类型：进入五次
[enum] EasingType.InSine: EasingType  缓动类型：进入正弦
[enum] EasingType.Linear: EasingType  缓动类型：线性
[enum] EasingType.OutBack: EasingType  缓动类型：退出背部
[enum] EasingType.OutBounce: EasingType  缓动类型：退出弹跳
[enum] EasingType.OutCirc: EasingType  缓动类型：退出圆形
[enum] EasingType.OutCubic: EasingType  缓动类型：退出三次
[enum] EasingType.OutElastic: EasingType  缓动类型：退出弹性
[enum] EasingType.OutExpo: EasingType  缓动类型：退出指数
[enum] EasingType.OutQuad: EasingType  缓动类型：退出二次
[enum] EasingType.OutQuart: EasingType  缓动类型：退出四次
[enum] EasingType.OutQuint: EasingType  缓动类型：退出五次
[enum] EasingType.OutSine: EasingType  缓动类型：退出正弦
[enum] EasingType.Spring: EasingType  缓动类型：弹簧
```

## 枚举 · EnchantmentSlot

```text
[enum] EnchantmentSlot.ArmorFeet: EnchantmentSlot  附魔槽位：护甲脚部
[enum] EnchantmentSlot.ArmorHead: EnchantmentSlot  附魔槽位：护甲头部
[enum] EnchantmentSlot.ArmorLegs: EnchantmentSlot  附魔槽位：护甲腿部
[enum] EnchantmentSlot.ArmorTorso: EnchantmentSlot  附魔槽位：护甲躯干
[enum] EnchantmentSlot.Axe: EnchantmentSlot  附魔槽位：斧
[enum] EnchantmentSlot.Bow: EnchantmentSlot  附魔槽位：弓
[enum] EnchantmentSlot.CarrotStick: EnchantmentSlot  附魔槽位：胡萝卜棍
[enum] EnchantmentSlot.CosmeticHead: EnchantmentSlot  附魔槽位：外观头部
[enum] EnchantmentSlot.Crossbow: EnchantmentSlot  附魔槽位：弩
[enum] EnchantmentSlot.Elytra: EnchantmentSlot  附魔槽位：鞘翅
[enum] EnchantmentSlot.FishingRod: EnchantmentSlot  附魔槽位：钓鱼竿
[enum] EnchantmentSlot.Flintsteel: EnchantmentSlot  附魔槽位：打火石
[enum] EnchantmentSlot.Hoe: EnchantmentSlot  附魔槽位：锄
[enum] EnchantmentSlot.MeleeSpear: EnchantmentSlot  附魔槽位：近战矛
[enum] EnchantmentSlot.Pickaxe: EnchantmentSlot  附魔槽位：镐
[enum] EnchantmentSlot.Shears: EnchantmentSlot  附魔槽位：剪刀
[enum] EnchantmentSlot.Shield: EnchantmentSlot  附魔槽位：盾牌
[enum] EnchantmentSlot.Shovel: EnchantmentSlot  附魔槽位：锹
[enum] EnchantmentSlot.Spear: EnchantmentSlot  附魔槽位：矛
[enum] EnchantmentSlot.Sword: EnchantmentSlot  附魔槽位：剑
```

## 枚举 · EntityComponentTypes

```text
[enum] EntityComponentTypes.AddRider: EntityComponentTypes  实体组件类型：添加骑乘者
[enum] EntityComponentTypes.Ageable: EntityComponentTypes  实体组件类型：成长
[enum] EntityComponentTypes.Breathable: EntityComponentTypes  实体组件类型：呼吸组件
[enum] EntityComponentTypes.CanClimb: EntityComponentTypes  实体组件类型：可否攀爬
[enum] EntityComponentTypes.CanFly: EntityComponentTypes  实体组件类型：可否飞行
[enum] EntityComponentTypes.CanPowerJump: EntityComponentTypes  实体组件类型：可否能量跳跃
[enum] EntityComponentTypes.Color: EntityComponentTypes  实体组件类型：颜色
[enum] EntityComponentTypes.Color2: EntityComponentTypes  实体组件类型：颜色2
[enum] EntityComponentTypes.CursorInventory: EntityComponentTypes  实体组件类型：光标物品栏
[enum] EntityComponentTypes.Equippable: EntityComponentTypes  实体组件类型：可装备
[enum] EntityComponentTypes.Exhaustion: EntityComponentTypes  实体组件类型：消耗度
[enum] EntityComponentTypes.FireImmune: EntityComponentTypes  实体组件类型：火焰免疫
[enum] EntityComponentTypes.FloatsInLiquid: EntityComponentTypes  实体组件类型：浮动进入液体
[enum] EntityComponentTypes.FlyingSpeed: EntityComponentTypes  实体组件类型：飞行速度
[enum] EntityComponentTypes.FrictionModifier: EntityComponentTypes  实体组件类型：摩擦修饰值
[enum] EntityComponentTypes.Healable: EntityComponentTypes  实体组件类型：可治疗
[enum] EntityComponentTypes.Health: EntityComponentTypes  实体组件类型：生命值
[enum] EntityComponentTypes.Hunger: EntityComponentTypes  实体组件类型：饥饿
[enum] EntityComponentTypes.Inventory: EntityComponentTypes  实体组件类型：物品栏
[enum] EntityComponentTypes.IsBaby: EntityComponentTypes  实体组件类型：是否幼年
[enum] EntityComponentTypes.IsCharged: EntityComponentTypes  实体组件类型：是否充能
[enum] EntityComponentTypes.IsChested: EntityComponentTypes  实体组件类型：是否携带箱子
[enum] EntityComponentTypes.IsDyeable: EntityComponentTypes  实体组件类型：是否可染色
[enum] EntityComponentTypes.IsHiddenWhenInvisible: EntityComponentTypes  实体组件类型：是否隐藏当隐形
[enum] EntityComponentTypes.IsIgnited: EntityComponentTypes  实体组件类型：是否点燃
[enum] EntityComponentTypes.IsIllagerCaptain: EntityComponentTypes  实体组件类型：是否灾厄村民队长
[enum] EntityComponentTypes.IsSaddled: EntityComponentTypes  实体组件类型：是否装备鞍
[enum] EntityComponentTypes.IsShaking: EntityComponentTypes  实体组件类型：是否摇晃
[enum] EntityComponentTypes.IsSheared: EntityComponentTypes  实体组件类型：是否已剪毛
[enum] EntityComponentTypes.IsStackable: EntityComponentTypes  实体组件类型：是否可堆叠
[enum] EntityComponentTypes.IsStunned: EntityComponentTypes  实体组件类型：是否眩晕
[enum] EntityComponentTypes.IsTamed: EntityComponentTypes  实体组件类型：是否已驯服
[enum] EntityComponentTypes.Item: EntityComponentTypes  实体组件类型：物品
[enum] EntityComponentTypes.LavaMovement: EntityComponentTypes  实体组件类型：熔岩移动
[enum] EntityComponentTypes.Leashable: EntityComponentTypes  实体组件类型：可拴绳
[enum] EntityComponentTypes.MarkVariant: EntityComponentTypes  实体组件类型：标记变种
[enum] EntityComponentTypes.Movement: EntityComponentTypes  实体组件类型：移动
[enum] EntityComponentTypes.MovementAmphibious: EntityComponentTypes  实体组件类型：移动两栖
[enum] EntityComponentTypes.MovementBasic: EntityComponentTypes  实体组件类型：移动基本
[enum] EntityComponentTypes.MovementFly: EntityComponentTypes  实体组件类型：移动飞行
[enum] EntityComponentTypes.MovementGeneric: EntityComponentTypes  实体组件类型：移动通用
[enum] EntityComponentTypes.MovementGlide: EntityComponentTypes  实体组件类型：移动滑翔
[enum] EntityComponentTypes.MovementHover: EntityComponentTypes  实体组件类型：移动悬停
[enum] EntityComponentTypes.MovementJump: EntityComponentTypes  实体组件类型：移动跳跃
[enum] EntityComponentTypes.MovementSkip: EntityComponentTypes  实体组件类型：移动跳过
[enum] EntityComponentTypes.MovementSway: EntityComponentTypes  实体组件类型：移动摇摆
[enum] EntityComponentTypes.NavigationClimb: EntityComponentTypes  实体组件类型：导航攀爬
[enum] EntityComponentTypes.NavigationFloat: EntityComponentTypes  实体组件类型：导航浮点数
[enum] EntityComponentTypes.NavigationFly: EntityComponentTypes  实体组件类型：导航飞行
[enum] EntityComponentTypes.NavigationGeneric: EntityComponentTypes  实体组件类型：导航通用
[enum] EntityComponentTypes.NavigationHover: EntityComponentTypes  实体组件类型：导航悬停
[enum] EntityComponentTypes.NavigationWalk: EntityComponentTypes  实体组件类型：导航行走
[enum] EntityComponentTypes.OnFire: EntityComponentTypes  实体组件类型：在火焰
[enum] EntityComponentTypes.Projectile: EntityComponentTypes  实体组件类型：投射物
[enum] EntityComponentTypes.PushThrough: EntityComponentTypes  实体组件类型：推动穿过
[enum] EntityComponentTypes.Rideable: EntityComponentTypes  实体组件类型：可骑乘
[enum] EntityComponentTypes.Riding: EntityComponentTypes  实体组件类型：骑乘
[enum] EntityComponentTypes.Saturation: EntityComponentTypes  实体组件类型：饱和度
[enum] EntityComponentTypes.Scale: EntityComponentTypes  实体组件类型：缩放
[enum] EntityComponentTypes.SkinId: EntityComponentTypes  实体组件类型：皮肤标识符
[enum] EntityComponentTypes.Strength: EntityComponentTypes  实体组件类型：强度
[enum] EntityComponentTypes.Tameable: EntityComponentTypes  实体组件类型：可驯服
[enum] EntityComponentTypes.TameMount: EntityComponentTypes  实体组件类型：驯服坐骑
[enum] EntityComponentTypes.TypeFamily: EntityComponentTypes  实体组件类型：类型族
[enum] EntityComponentTypes.UnderwaterMovement: EntityComponentTypes  实体组件类型：水下移动
[enum] EntityComponentTypes.Variant: EntityComponentTypes  实体组件类型：变种
[enum] EntityComponentTypes.WantsJockey: EntityComponentTypes  实体组件类型：想要骑乘者
```

## 枚举 · EntityDamageCause

```text
[enum] EntityDamageCause.anvil: EntityDamageCause  实体伤害原因：铁砧
[enum] EntityDamageCause.blockExplosion: EntityDamageCause  实体伤害原因：方块爆炸
[enum] EntityDamageCause.campfire: EntityDamageCause  实体伤害原因：营火
[enum] EntityDamageCause.charging: EntityDamageCause  实体伤害原因：蓄力
[enum] EntityDamageCause.contact: EntityDamageCause  实体伤害原因：接触
[enum] EntityDamageCause.dehydration: EntityDamageCause  实体伤害原因：脱水
[enum] EntityDamageCause.drowning: EntityDamageCause  实体伤害原因：溺水
[enum] EntityDamageCause.entityAttack: EntityDamageCause  实体伤害原因：实体攻击
[enum] EntityDamageCause.entityExplosion: EntityDamageCause  实体伤害原因：实体爆炸
[enum] EntityDamageCause.fall: EntityDamageCause  实体伤害原因：摔落
[enum] EntityDamageCause.fallingBlock: EntityDamageCause  实体伤害原因：下落方块
[enum] EntityDamageCause.fire: EntityDamageCause  实体伤害原因：火焰
[enum] EntityDamageCause.fireTick: EntityDamageCause  实体伤害原因：火焰游戏刻
[enum] EntityDamageCause.fireworks: EntityDamageCause  实体伤害原因：烟花
[enum] EntityDamageCause.flyIntoWall: EntityDamageCause  实体伤害原因：飞行进入墙
[enum] EntityDamageCause.freezing: EntityDamageCause  实体伤害原因：冰冻
[enum] EntityDamageCause.lava: EntityDamageCause  实体伤害原因：熔岩
[enum] EntityDamageCause.lightning: EntityDamageCause  实体伤害原因：闪电
[enum] EntityDamageCause.maceSmash: EntityDamageCause  实体伤害原因：重锤猛击
[enum] EntityDamageCause.magic: EntityDamageCause  实体伤害原因：魔法
[enum] EntityDamageCause.magma: EntityDamageCause  实体伤害原因：岩浆
[enum] EntityDamageCause.none: EntityDamageCause  实体伤害原因：无
[enum] EntityDamageCause.override: EntityDamageCause  实体伤害原因：覆盖
[enum] EntityDamageCause.piston: EntityDamageCause  实体伤害原因：活塞
[enum] EntityDamageCause.projectile: EntityDamageCause  实体伤害原因：投射物
[enum] EntityDamageCause.ramAttack: EntityDamageCause  实体伤害原因：撞击攻击
[enum] EntityDamageCause.selfDestruct: EntityDamageCause  实体伤害原因：自身毁灭
[enum] EntityDamageCause.sonicBoom: EntityDamageCause  实体伤害原因：音波悬臂
[enum] EntityDamageCause.soulCampfire: EntityDamageCause  实体伤害原因：灵魂营火
[enum] EntityDamageCause.stalactite: EntityDamageCause  实体伤害原因：钟乳石
[enum] EntityDamageCause.stalagmite: EntityDamageCause  实体伤害原因：石笋
[enum] EntityDamageCause.starve: EntityDamageCause  实体伤害原因：饥饿
[enum] EntityDamageCause.suffocation: EntityDamageCause  实体伤害原因：窒息
[enum] EntityDamageCause.temperature: EntityDamageCause  实体伤害原因：温度
[enum] EntityDamageCause.thorns: EntityDamageCause  实体伤害原因：荆棘
[enum] EntityDamageCause.void: EntityDamageCause  实体伤害原因：无返回值
[enum] EntityDamageCause.wither: EntityDamageCause  实体伤害原因：凋零
```

## 枚举 · EntityInitializationCause

```text
[enum] EntityInitializationCause.Born: EntityInitializationCause  实体初始化原因：出生
[enum] EntityInitializationCause.Event: EntityInitializationCause  实体初始化原因：事件
[enum] EntityInitializationCause.Loaded: EntityInitializationCause  实体初始化原因：已载入
[enum] EntityInitializationCause.Spawned: EntityInitializationCause  实体初始化原因：已生成
[enum] EntityInitializationCause.Transformed: EntityInitializationCause  实体初始化原因：已变形
```

## 枚举 · EquipmentSlot

```text
[enum] EquipmentSlot.Chest: EquipmentSlot  装备槽位：箱子
[enum] EquipmentSlot.Feet: EquipmentSlot  装备槽位：脚部
[enum] EquipmentSlot.Head: EquipmentSlot  装备槽位：头部
[enum] EquipmentSlot.Legs: EquipmentSlot  装备槽位：腿部
[enum] EquipmentSlot.Mainhand: EquipmentSlot  装备槽位：主手
[enum] EquipmentSlot.Offhand: EquipmentSlot  装备槽位：副手
```

## 枚举 · FluidType

```text
[enum] FluidType.Lava: FluidType  流体类型：熔岩
[enum] FluidType.Potion: FluidType  流体类型：药水
[enum] FluidType.PowderSnow: FluidType  流体类型：细雪雪
[enum] FluidType.Water: FluidType  流体类型：水
```

## 枚举 · GameMode

```text
[enum] GameMode.Adventure: GameMode  游戏模式：冒险
[enum] GameMode.Creative: GameMode  游戏模式：创造
[enum] GameMode.Spectator: GameMode  游戏模式：旁观
[enum] GameMode.Survival: GameMode  游戏模式：生存
```

## 枚举 · GameRule

```text
[enum] GameRule.CommandBlockOutput: GameRule  游戏规则：命令方块输出
[enum] GameRule.CommandBlocksEnabled: GameRule  游戏规则：命令方块已启用
[enum] GameRule.DoDayLightCycle: GameRule  游戏规则：启用天光照循环
[enum] GameRule.DoEntityDrops: GameRule  游戏规则：启用实体掉落物
[enum] GameRule.DoFireTick: GameRule  游戏规则：启用火焰游戏刻
[enum] GameRule.DoImmediateRespawn: GameRule  游戏规则：启用立即重生
[enum] GameRule.DoInsomnia: GameRule  游戏规则：启用失眠
[enum] GameRule.DoLimitedCrafting: GameRule  游戏规则：启用有限合成
[enum] GameRule.DoMobLoot: GameRule  游戏规则：启用生物战利品
[enum] GameRule.DoMobSpawning: GameRule  游戏规则：启用生物生成
[enum] GameRule.DoTileDrops: GameRule  游戏规则：启用方块掉落物
[enum] GameRule.DoWeatherCycle: GameRule  游戏规则：启用天气循环
[enum] GameRule.DrowningDamage: GameRule  游戏规则：溺水伤害
[enum] GameRule.FallDamage: GameRule  游戏规则：摔落伤害
[enum] GameRule.FireDamage: GameRule  游戏规则：火焰伤害
[enum] GameRule.FreezeDamage: GameRule  游戏规则：冻结伤害
[enum] GameRule.FunctionCommandLimit: GameRule  游戏规则：函数命令限制
[enum] GameRule.KeepInventory: GameRule  游戏规则：保留物品栏
[enum] GameRule.MaxCommandChainLength: GameRule  游戏规则：最大命令连锁长度
[enum] GameRule.MobGriefing: GameRule  游戏规则：生物破坏环境
[enum] GameRule.NaturalRegeneration: GameRule  游戏规则：自然再生
[enum] GameRule.PlayersSleepingPercentage: GameRule  游戏规则：玩家睡眠百分比
[enum] GameRule.ProjectilesCanBreakBlocks: GameRule  游戏规则：投射物可否破坏方块
[enum] GameRule.Pvp: GameRule  游戏规则：玩家互相伤害
[enum] GameRule.RandomTickSpeed: GameRule  游戏规则：随机游戏刻速度
[enum] GameRule.RecipesUnlock: GameRule  游戏规则：配方解锁
[enum] GameRule.RespawnBlocksExplode: GameRule  游戏规则：重生方块爆炸
[enum] GameRule.SendCommandFeedback: GameRule  游戏规则：发送命令反馈
[enum] GameRule.ShowBorderEffect: GameRule  游戏规则：显示边界效果
[enum] GameRule.ShowCoordinates: GameRule  游戏规则：显示坐标
[enum] GameRule.ShowDaysPlayed: GameRule  游戏规则：显示天已游玩
[enum] GameRule.ShowDeathMessages: GameRule  游戏规则：显示死亡消息
[enum] GameRule.ShowRecipeMessages: GameRule  游戏规则：显示配方消息
[enum] GameRule.ShowTags: GameRule  游戏规则：显示标签
[enum] GameRule.SpawnRadius: GameRule  游戏规则：生成半径
[enum] GameRule.TntExplodes: GameRule  游戏规则：炸药爆炸
[enum] GameRule.TntExplosionDropDecay: GameRule  游戏规则：炸药爆炸掉落衰减
```

## 枚举 · GraphicsMode

```text
[enum] GraphicsMode.Deferred: GraphicsMode  图形模式：延后
[enum] GraphicsMode.Fancy: GraphicsMode  图形模式：精美
[enum] GraphicsMode.RayTraced: GraphicsMode  图形模式：射线追踪
[enum] GraphicsMode.Simple: GraphicsMode  图形模式：简单
```

## 枚举 · HudElement

```text
[enum] HudElement.AirBubbles: HudElement  抬头显示元素：空气气泡
[enum] HudElement.Armor: HudElement  抬头显示元素：护甲
[enum] HudElement.Crosshair: HudElement  抬头显示元素：准星
[enum] HudElement.Health: HudElement  抬头显示元素：生命值
[enum] HudElement.HorseHealth: HudElement  抬头显示元素：马生命值
[enum] HudElement.Hotbar: HudElement  抬头显示元素：快捷栏
[enum] HudElement.Hunger: HudElement  抬头显示元素：饥饿
[enum] HudElement.ItemText: HudElement  抬头显示元素：物品文本
[enum] HudElement.PaperDoll: HudElement  抬头显示元素：纸娃娃人偶
[enum] HudElement.ProgressBar: HudElement  抬头显示元素：进度栏
[enum] HudElement.StatusEffects: HudElement  抬头显示元素：状态效果
[enum] HudElement.ToolTips: HudElement  抬头显示元素：工具提示
[enum] HudElement.TouchControls: HudElement  抬头显示元素：触摸控制
```

## 枚举 · HudVisibility

```text
[enum] HudVisibility.Hide: HudVisibility  抬头显示可见性：隐藏
[enum] HudVisibility.Reset: HudVisibility  抬头显示可见性：重置
```

## 枚举 · InputButton

```text
[enum] InputButton.Jump: InputButton  输入按钮：跳跃
[enum] InputButton.Sneak: InputButton  输入按钮：潜行
```
