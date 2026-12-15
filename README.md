# 实验四　Vue 3 博客迁移

[在线博客](https://chenyifan-hub.github.io/vue3-blog-lab4/) · [实验报告与截图](docs/report.md) · [AI 使用声明](docs/ai-usage.md)

使用 Vue 3、Vue Router、Pinia 和 Axios 重新实现实验三博客的首页、详情与发布。功能包括标题搜索、点赞、浏览计数、评论、404、请求加载态和失败重试。

## 运行

```bash
pnpm install --frozen-lockfile
pnpm dev
```

本地构建用 `pnpm build`，预览产物用 `pnpm preview`。开发验证使用 Node.js 24 和 pnpm 11.25.0。

## 验收

1. 打开首页，搜索标题或在列表点赞。点击详情后，列表和详情显示同一份互动计数。
2. 在详情评论后刷新。回到首页再次进入详情，同一标签页不会重复增加浏览量。
3. 在写文章页留空提交，验证错误提示；填写内容发布后返回列表。刷新后文章仍在。
4. 在首页点击「模拟加载失败」，等待提示后点击「重试」。把链接中的片段改成 `#/posts/999`，可以检查缺失文章。

GitHub Pages 只托管静态文件。初始文章由 Axios 读取 `posts.json`，新增文章、评论、点赞和浏览量通过 Pinia 保存到当前浏览器的 `localStorage`，不同访问者的数据互相独立。路由采用 hash 模式，详情刷新仍可加载站点入口。 `main` 推送后由 GitHub Actions 构建并部署。
