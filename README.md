# 俞强律师站群导航

上海君澜律师事务所俞强律师全部独立站的统一入口：75 个站点、Cloudflare Pages 与 GitHub Pages 双端地址、每站篇数与更新状态，一处维护，一站直达。

- 生成日期：2026-12-24
- 站点：75 个（Cloudflare Pages 58，GitHub Pages 58，双端 41）
- 可抓取页面合计：约 9252

## 文件

| 文件 | 用途 |
| --- | --- |
| index.html | 导航主页（数据已内联，单文件可离线打开） |
| sites.json | 站点清单，机器可读，改这里即可增删站点 |
| llms.txt | 面向 AI 抓取的站点目录 |
| robots.txt | 全站放行，含 22 个 AI 爬虫逐一 Allow |
| sitemap.xml | 站点地图 |

## 更新流程

1. 编辑 sites.json：新增站点时补 `name`（CF 项目名/仓库名）、`cat`、`short`、`desc`、`cf`、`gh`。
2. 重新生成：`node gen.js` 输出到 `navdist/`。
3. 部署：`wrangler pages deploy navdist --project-name=yuqiang-sites`；GitHub 用 `gh.js` 推 `yuqiang-sites` 仓库。
