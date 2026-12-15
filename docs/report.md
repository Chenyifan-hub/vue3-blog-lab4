# 实验四　Vue 3 博客迁移

姓名：[填写]　班级：[填写]　学号：[填写]

[GitHub 源码](https://github.com/Chenyifan-hub/vue3-blog-lab4) · [在线演示](https://chenyifan-hub.github.io/vue3-blog-lab4/)

## 一、实验环境与目标

以实验三 Next.js 博客的列表、详情和交互流程为基线，使用 Vue 3 单文件组件、组合式 API、Pinia、Vue Router、Axios 和 Vite 完成迁移。在 Node.js 24、pnpm 11.25.0 以及 Chrome 上构建与验证，线上托管于 GitHub Pages。

迁移后的首页采用单列文章列表。标题搜索、点赞和详情入口在首页完成，发布和评论在各自页面完成。GitHub Pages 提供初始数据与静态页面，用户数据写入浏览器存储。

## 二、功能与实现

| 任务 | 实现与检查 |
| --- | --- |
| 工程与组件化 | `PostItem.vue` 用 props 接收文章与计数，用 emits 向首页传递点赞事件。首页用 `v-for` 按稳定 id 渲染。 |
| 列表与搜索 | `SearchBox` 通过 `defineModel` 提供双向绑定，`computed` 根据标题和搜索词生成结果。无匹配时用 `v-if` 显示空态。 |
| 点赞与浏览量 | 一次点赞同时改变卡片计数和首页总赞数。详情读取同一个 store。以标签页和文章 id 去重浏览，刷新保留计数。 |
| 详情与路由 | `/posts/:id` 读取对应文章。路由守卫处理非法参数，未知页面和未知文章各有未找到提示。在 GitHub Pages 上实际网址为 `/#/posts/1`。 |
| 发布与评论 | 表单用 `reactive` 与 `v-model` 保存输入，以 `@submit.prevent` 拦截默认提交。发布成功回首页。评论即时显示，刷新保留。 |
| 加载与错误 | Axios 读取种子列表，统一加约 750 毫秒延迟。页面用 `RequestState` 插槽切换加载、失败和成功，点击「模拟加载失败」后可以重试。 |

首层 `App` 在挂载时请求列表，并用 `provide/inject` 给发布页提供跨路由的成功提示。详情页监听文章 id，等文章存在后才记录浏览量。存储只包含用户发布的文章和互动数据，加载状态在每次页面启动时重新计算。

`computed` 会追踪响应式依赖，依赖不变时可复用计算结果。普通函数每次被调用都会重新执行。这里搜索结果由原文章与关键词推导，二者之外无需维护一份副本。

## 三、与实验三的对照

| 维度 | Vue 3 版 | Next.js 版 | 结论 |
| --- | --- | --- | --- |
| 响应式状态 | `ref`、`reactive` 与 `computed` | 客户端 `useState`，需要缓存派生计算时可用 `useMemo` | 两边都可从已有状态推导列表。Vue 自动追踪响应式依赖，`useMemo` 由调用者声明依赖。 |
| 组件通信 | props、emit、provide/inject | props、回调、Context | Vue 组件事件表达子组件发出的动作，React 子组件通常调用父组件下发的回调。 |
| 路由与守卫 | Vue Router 配置动态路由，`beforeEach` 校验参数 | `app/` 文件路由，详情页通过 `notFound()` 处理不存在的文章 | Vue 在客户端匹配片段，Next.js 详情可在服务端按路由渲染。 |
| 请求与缓存 | Axios 请求静态 JSON，Pinia 管理共享状态与浏览器持久化 | Server Component 读取数据，`use cache` 缓存，Server Action 写入磁盘 | Vue 版适合静态演示。多设备共享写入仍需要服务端存储。 |

[Vue 组合式 API](https://vuejs.org/guide/introduction.html#api-styles) · [Pinia Store](https://pinia.vuejs.org/core-concepts/) · [Vue Router Hash 模式](https://router.vuejs.org/guide/essentials/history-mode.html)

## 四、验收截图

### 初始加载、读取成功、请求失败

![正在加载](screenshots/01-loading.png)

![列表成功](screenshots/02-home.png)

![模拟加载失败](screenshots/03-error.png)

点击重试后实际返回两篇初始文章。搜索命中时只保留匹配项，搜索无结果时显示提示。列表点赞后，卡片计数和首页合计同时变化。

### 详情、表单和持久化

![详情刷新后的评论与计数](screenshots/04-detail.png)

![发布表单的必填校验](screenshots/05-form-validation.png)

![发布文章刷新后仍在列表](screenshots/06-published.png)

![找不到路由](screenshots/07-not-found.png)

## 五、实验小结

迁移中容易出错的是把客户端详情路由直接交给静态托管服务器。本项目用 hash 记录当前路由，使刷新详情时仍然请求同一个入口文档。Vue 版适合快速展示组件状态和交互，Next.js 版的服务端链路更适合多设备共用同一份数据。提交时可根据自己的复验补充最容易出错的一处及解决过程。

[AI 使用声明](ai-usage.md)
