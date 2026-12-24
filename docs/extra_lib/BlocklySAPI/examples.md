---
slug: /blocklysapi/examples
sidebar_position: 5
title: "功能库与可导入项目"
---

在空槽位中粘贴源码，或复制对应项目 JSON 全文，在工作台点击「导入」。确认内容后再保存和运行。共享槽位可以由其他获授权玩家编辑。

## 完整项目

### 探索路标手册

给脚下的位置命名，收藏并导航到路标；跨维度时可查看传送门参考坐标，持续下蹲两秒结束导航。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/project_waypoints.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/project_waypoints.json.txt)

### 野外生物调查图鉴

调查周围十八格内的生物，翻阅六册图鉴并选择追踪目标；野外模式每三秒自动调查一次，持续五分钟。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/project_fieldguide.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/project_fieldguide.json.txt)

### 限时竞速赛道

在起点新建个人赛道，沿途站定下蹲一秒录入检查点和终点，再回到起点挑战自己的分段纪录。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/project_race.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/project_race.json.txt)

### 宝箱配货台

手持物品录入分类，调整每种物品的权重和份量，试抽后可在创造模式填充准星所指的空箱。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/project_loot.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/project_loot.json.txt)

### 建筑测量簿

对准两个角点，分次运行脚本取点，按实心、外壳、墙面、地板或棱框估算用料并核对背包。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/project_builder.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/project_builder.json.txt)

### 山谷采集公会

领取多目标采集委托，亲手挖掘指定方块即可积累声望与徽章，任务中在公开聊天发送「委托」可回到面板。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/project_contracts.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/project_contracts.json.txt)

### 驿站留言墙

在公开聊天中按提示发布署名短笺，全服分页阅读，作者可以撤回自己的留言。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/project_board.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/project_board.json.txt)

### 潮汐生存仪表

自绘 HUD 显示生命、饥饿、背包与方位，确认后请在 5 秒内回到游戏画面。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/project_dashboard.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/project_dashboard.json.txt)

### 营地训练钟

选专注与休息时长，分轮提醒、暂停续练、后台计时，自动保存个人进度与统计。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/project_timer.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/project_timer.json.txt)

### 营地议事厅

发起有期限的全服投票，玩家各自运行即可投票或改票，截止后查看最近八次结果。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/project_vote.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/project_vote.json.txt)

## 入门小功能

### 指令传话

手动运行会显示问候。若存入槽位 1，可用 /blockly 1 早上好 传入文字，只有执行者能看到。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/command_input.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/command_input.json.txt)

### 脚下坐标

在快捷栏上方显示当前维度和整数坐标。向下取整可以正确处理负坐标。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/position.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/position.json.txt)

### 给自己发送消息

向运行脚本的玩家发送聊天消息。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/message.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/message.json.txt)

## 玩家与世界

### 准星识别方块

看向八格内的方块，查看它的标识符与坐标。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/facing.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/facing.json.txt)

### 世界时钟

把一天的游戏刻换算成二十四小时制时间。游戏刻 0 对应早上六点。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/day_clock.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/day_clock.json.txt)

### 获取第一个在线玩家

先检查列表是否为空，再操作第一个玩家。第一项不保证是自己。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/players.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/players.json.txt)

### 按名字查找玩家

填写准确的玩家名字，查找并发送消息。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/find_player.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/find_player.json.txt)

### 传送到指定坐标

修改示例中的坐标后运行，在玩家当前维度内传送。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/teleport.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/teleport.json.txt)

### 查找附近实体

取得距离玩家十格以内的实体并输出数量。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/nearby.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/nearby.json.txt)

## 物品与背包

### 识别手持物品

读取当前快捷栏格子。空手时也会给出提示。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/hand.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/hand.json.txt)

### 背包面包计数

遍历背包，累加每一组面包的实际数量，不会消耗物品。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/food_count.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/food_count.json.txt)

### 给予物品

示例会给予一块石头；背包已满时在控制台提示。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/item.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/item.json.txt)

## 事件与计时

### 个人挖掘计数

只统计启动者挖掘的方块，累计到十个时解除监听。点击停止可提前结束。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/mining_count.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/mining_count.json.txt)

### 监听公开聊天

玩家发言后在控制台显示玩家名和消息。停止脚本即可解除订阅。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/chat_send.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/chat_send.json.txt)

### 等待后继续执行

等待一秒后继续；等待期间可以点击停止。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/wait.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/wait.json.txt)

### 有限次数的定时任务

每秒执行一次，执行五次后清理任务；停止脚本也会清理。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/repeat.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/repeat.json.txt)

### 保护钻石块

取消破坏钻石块的事前事件，并延后发送提示；停止脚本可解除监听。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/protect.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/protect.json.txt)

## 数据与存档

### 个人打卡簿

每位玩家拥有自己的累计次数。同一个游戏日重复运行不会重复计数。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/visits.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/visits.json.txt)

### 保存玩家偏好

用本地存储记住本机玩家上次选择的选项。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/local_prefs.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/local_prefs.json.txt)

### 保存世界自定义数据

使用自己的命名空间保存数字，关闭世界后仍保留。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/property.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/property.json.txt)

## 表单与界面

### 第一张交互卡片

使用 OreUI 按钮切换显示内容，再用窗口内的按钮关闭。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/welcome_card.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/welcome_card.json.txt)

### 表单动画与交互

使用 FormUI 显示带入场动画的计数器。用开关切换步长，点击按钮增加数量。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/form_react.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/form_react.json.txt)

### 矿石风格组件计数器

用 React 编写组件，由客户端 FormUI 渲染。点击按钮改变计数，勾选开关切换步长。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/ore_react.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/ore_react.json.txt)

### 显示内置自定义表单

使用内置矿石主题窗口、文本输入、按钮和双向变量；界面由内置表单库创建，关闭窗口后释放会话。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/embedded_form.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/embedded_form.json.txt)

### 内置下拉选择与开关

下拉选择保存选项的值；开关保存真假值，两者均通过可观测变量同步。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/embedded_dropdown.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/embedded_dropdown.json.txt)

### 显示按钮表单

运行后先关闭编辑器，三秒后显示表单；检查玩家是否取消。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/form.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/form.json.txt)

## 数学与列表

### 使用向量工具

直接调用内置向量工具计算偏移和距离，无需手动导入。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/vector_math.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/vector_math.json.txt)

### 计算两个位置的距离

根据三个坐标的差计算直线距离。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/distance.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/distance.json.txt)

### 生成随机整数

产生一至六之间的随机整数，包含一和六。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/random.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/random.json.txt)

### 分批处理列表

每处理十项暂停一个游戏刻，避免一次执行过多操作。

[查看源码](https://modsapi.nekoawa.com/blocklysapi/examples/batch.jsx.txt)　[可导入的项目 JSON](https://modsapi.nekoawa.com/blocklysapi/examples/batch.json.txt)
