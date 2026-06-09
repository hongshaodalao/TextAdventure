---
title: 孤岛
author: AI
description: 你在一座荒岛上醒来，身边只有一把刀...
estimatedTime: 5min
---

## 场景: start

你在沙滩上醒来。阳光刺眼，海浪拍打着岸边。

你身边只有一把刀和一个空水壶。

<!-- set visited_start = true -->

- [查看四周](#look-around)
- [检查刀](#check-knife)
- [站起来](#stand-up)

## 场景: look-around

你环顾四周。这座岛不大，被蓝色的海水包围。

远处有一片椰子林，另一边有一座小山。

<!-- set explored_beach = true -->

- [走向椰子林](#coconut-grove)
- [走向小山](#hill)
- [检查沙滩](#check-beach)

## 场景: check-knife

你拿起刀。刀刃锋利，刀柄上刻着一个符号。

也许这把刀是留给你的。

- [把刀别在腰上](#take-knife)
- [查看四周](#look-around)

## 场景: stand-up

你站起来，感到头晕。

你已经很久没有吃东西了。

- [走向椰子林](#coconut-grove)
- [走向小山](#hill)

## 场景: coconut-grove

你走进椰子林。椰子树上挂满了椰子。

你用刀砍下一个椰子，喝到了甘甜的椰汁。

<!-- set drank_coconut = true -->

- [继续探索](#explore-island)
- [在椰子林休息](#rest-grove)

## 场景: hill

你爬上小山。从山顶上，你看到了整座岛。

岛的另一端有一艘搁浅的船。

<!-- set saw_ship = true -->

- [走向搁浅的船](#ship)
- [下山继续探索](#explore-island)

## 场景: check-beach

你检查沙滩。你发现了一些脚印——但不是你的。

有人比你先来到这座岛。

<!-- set found_footprints = true -->

- [跟着脚印走](#follow-footprints)
- [走向椰子林](#coconut-grove)

## 场景: take-knife

你把刀别在腰上。有了武器，你感觉安全多了。

- [查看四周](#look-around)

## 场景: explore-island

你继续探索岛屿。你发现了一个洞穴的入口。

洞口有被遮挡的痕迹——有人在这里住过。

- [进入洞穴](#cave)
- [继续探索](#continue-explore)

## 场景: rest-grove

你在椰子林里休息。

你听到远处有声音——像是有人在唱歌。

- [寻找声音的来源](#find-sound)
- [继续休息](#keep-resting)

## 场景: ship

你走向搁浅的船。船已经破旧不堪，但船舱里还有一些物资。

你找到了一些罐头和一瓶水。

<!-- set found_supplies = true -->

- [检查船舱](#check-cabin)
- [继续探索](#explore-island)

## 场景: follow-footprints

你跟着脚印走。脚印通向了岛的另一端。

你看到了一个人——一个女人，坐在石头上看着大海。

<!-- set met_woman = true -->

- [走向她](#approach-woman)
- [躲在树后观察](#watch-woman)

## 场景: cave

你走进洞穴。洞穴里很暗，但你看到了一些东西。

墙壁上画着画——画的是一座岛和一个人。

<!-- set found_cave_art = true -->

- [继续深入](#deeper-cave)
- [离开洞穴](#leave-cave)

## 场景: continue-explore

你继续探索。你发现了一个淡水泉。

有了水和食物，你可以在这座岛上生存下去。

**结局：岛上的生活**

## 场景: find-sound

你寻找声音的来源。声音来自海边的一个小屋。

小屋的门是开着的。

- [进入小屋](#enter-hut)
- [敲门](#knock-hut)

## 场景: keep-resting

你继续休息。你做了一个梦。

梦里你回到了家，一切都很好。

醒来时，你发现身边多了一瓶水。

**结局：梦中的礼物**

## 场景: check-cabin

你检查船舱。你找到了一本航海日志。

日志的最后一页写着：

*"我终于找到了这座岛。但我回不去了。"*

**结局：航海日志**

## 场景: approach-woman

你走向那个女人。她看到你，微笑了。

"你终于来了。" 她说。

"我在这里等了很久。"

- [问她是谁](#who-is-she)
- [问她为什么在这里](#why-here)

## 场景: watch-woman

你躲在树后观察。她看起来很平静，像是在等什么人。

过了一会儿，她站起来，走向了海边。

- [跟着她](#follow-her)
- [继续探索](#explore-island)

## 场景: deeper-cave

你继续深入。洞穴越来越暗。

突然，你看到了光——洞穴的另一端有出口。

- [走向出口](#cave-exit)
- [返回](#leave-cave)

## 场景: leave-cave

你离开洞穴。阳光再次照在你脸上。

你感到一种奇怪的感觉——你不想离开这座岛了。

**结局：不想离开**

## 场景: enter-hut

你进入小屋。小屋里很整洁，像是有人住。

桌上放着一张地图和一封信。

- [读信](#read-letter)
- [看地图](#look-map)

## 场景: knock-hut

你敲门。没有人应。

你推开门，发现里面是空的。

但桌上放着一张地图。

- [看地图](#look-map)

## 场景: who-is-she

"我是这座岛的守护者。"

"每一个来到这座岛的人，我都会在这里等他们。"

"因为这座岛会选择它的居民。"

- [问她这座岛有什么特别](#island-special)
- [告辞离开](#leave-woman)

## 场景: why-here

"因为这是我的使命。"

"我在这里等待那些需要这座岛的人。"

"而你，就是那个人。"

- [问她怎么知道](#how-know)
- [告辞离开](#leave-woman)

## 场景: follow-her

你跟着她走到海边。她站在水边，看着远方。

"这座岛会告诉你一切。" 她说。

然后，她走进了海里，消失了。

**结局：海中的女人**

## 场景: cave-exit

你走出洞穴。你发现自己来到了岛的另一端。

这里有一艘小船，看起来还可以用。

**结局：逃离孤岛**

## 场景: read-letter

你读信：

*"亲爱的旅行者，如果你找到这封信，说明这座岛选择了你。留下来吧，这里就是你的家。"*

**结局：岛的选择**

## 场景: look-map

你看着地图。地图上标记了岛上的所有地点——包括你所在的位置。

在地图的边缘，你看到了一行字：

*"出口在你心中。"*

**结局：心中的出口**

## 场景: island-special

"这座岛存在于时间之外。"

"在这里，你可以忘记一切，重新开始。"

"这就是它特别的地方。"

- [决定留下来](#stay-island)
- [告辞离开](#leave-woman)

## 场景: how-know

"因为这座岛告诉了我。"

"它告诉我，有一个人需要这里。"

"而你，就是那个人。"

- [决定留下来](#stay-island)
- [告辞离开](#leave-woman)

## 场景: leave-woman

你告辞离开。

你回到沙滩，看着大海。

也许明天你会离开，也许不会。

**结局：海边的思考**

## 场景: stay-island

你决定留下来。

你找到了一个好地方，建了一个小屋。

你成为了这座岛的新守护者。

**结局：新的守护者**
