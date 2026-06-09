---
title: 无尽图书馆
author: AI
description: 你走进了一座永远走不到尽头的图书馆...
estimatedTime: 5min
---

## 场景: start

你推开一扇沉重的木门，走进了一座巨大的图书馆。

书架高耸入云，延伸到你看不到的地方。

<!-- set visited_start = true -->

- [查看最近的书架](#nearest-shelf)
- [向前走](#walk-forward)
- [回头看门](#look-back)

## 场景: nearest-shelf

你走向最近的书架。书脊上的文字你一个也不认识。

但有一本书在微微发光。

- [拿起发光的书](#glowing-book)
- [继续往前走](#walk-forward)

## 场景: walk-forward

你沿着书架之间的通道往前走。

走了很久，你发现通道没有尽头。

<!-- set walked_forward = true -->

- [继续走](#keep-walking)
- [停下来休息](#rest)
- [查看旁边的书](#side-books)

## 场景: look-back

你回头看，门已经消失了。

取而代之的是更多的书架。

- [查看最近的书架](#nearest-shelf)
- [向前走](#walk-forward)

## 场景: glowing-book

你拿起那本书。书自动翻开了。

书页上写着一个故事——你的故事。

<!-- set read_own_story = true -->

- [继续读](#read-more)
- [合上书](#close-book)

## 场景: keep-walking

你继续走。时间在这里变得没有意义。

你看到了一个分岔路口。

- [向左走](#turn-left)
- [向右走](#turn-right)
- [直走](#go-straight)

## 场景: rest

你坐在书架旁边休息。

你发现地上有一张纸条。

- [读纸条](#read-note)
- [继续走](#keep-walking)

## 场景: side-books

你查看旁边的书。

每本书的标题都是一个名字。你找到了自己的名字。

- [打开你的书](#my-book)
- [继续走](#keep-walking)

## 场景: read-more

你继续读你的故事。

故事写到了你现在正在做的事情——读这本书。

<!-- set read_future = true -->

- [继续读](#read-future)
- [合上书](#close-book)

## 场景: close-book

你合上书。

书消失了，取而代之的是一扇门。

- [打开门](#open-door)
- [继续探索图书馆](#keep-walking)

## 场景: turn-left

你向左走。

通道越来越窄，最后你来到了一个小房间。

房间里只有一本书，放在一张桌子上。

- [打开书](#final-book)
- [离开房间](#keep-walking)

## 场景: turn-right

你向右走。

通道越来越宽，最后你来到了一个巨大的圆形大厅。

大厅中央有一棵用书页做成的树。

- [走向树](#book-tree)
- [绕过树继续走](#keep-walking)

## 场景: go-straight

你直走。

通道一直延伸，没有尽头。

你开始感到疲惫。

**结局：无尽的走廊**

## 场景: read-note

你读纸条上的字：

*"这座图书馆收藏了所有可能的故事。包括你正在经历的这一个。"*

- [继续探索](#keep-walking)
- [寻找出口](#find-exit)

## 场景: my-book

你打开你的书。

书里写满了你的记忆。有些你记得，有些你已经忘记了。

在最后一页，你看到了一句话：

*"故事还没有结束。"*

**结局：未完的故事**

## 场景: read-future

你继续读。

书里描述了你读完这本书之后会发生的事。

*"他合上书，发现自己已经不在图书馆里了。"*

你合上书。

**结局：书中的预言**

## 场景: open-door

你打开门。

门后是一个花园。阳光明媚，鸟语花香。

你终于离开了图书馆。

**结局：花园之门**

## 场景: final-book

你打开那本书。

书里只有一句话：

*"你已经找到了答案。"*

你感到一阵眩晕。

**结局：答案之书**

## 场景: book-tree

你走向那棵树。

树上的每一片叶子都是一页书。

你摘下一片叶子，上面写着一个故事的开头。

**结局：故事之树**

## 场景: find-exit

你开始寻找出口。

你走了很久，终于看到了一扇门。

门上写着："出口"。

你推开门，发现自己回到了起点。

**结局：循环**
