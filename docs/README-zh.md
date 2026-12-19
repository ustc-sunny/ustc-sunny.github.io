# 孙贺的学术主页

[访问主页](https://sunhe.work/) · [English](../README.md)

主页使用 Jekyll 构建。GitHub Pages 从 `main` 分支发布网站，自定义域名见 [CNAME](../CNAME)。

## 常用修改位置

| 要更新的内容 | 对应文件 |
| --- | --- |
| 个人简介、经历、学术服务、荣誉和基金 | [`_pages/about.md`](../_pages/about.md) |
| 姓名、邮箱、头像和个人链接 | [`_config.yml`](../_config.yml) 和 [`hero.html`](../_includes/home/hero.html) |
| 导航和新闻 | [`navigation.yml`](../_data/navigation.yml) 和 [`news.yml`](../_data/news.yml) |
| 论文和预印本 | [`publications.yml`](../_data/publications.yml) 和 [`preprints.yml`](../_data/preprints.yml) |
| 会议报告、讲稿和海报 | [`talks.html`](../_includes/home/talks.html) 和 [`_public/`](../_public/) |
| 照片和说明 | [`images/`](../images/) 和 [`gallery.html`](../_includes/home/gallery.html) |
| AI 系统论文阅读清单 | [`GoodPapers.md`](../GoodPapers.md) |

新增报告时，把 PDF 放在 `_public/files/talks/会议名-年份/`，并在 `talks.html` 添加链接。网站发布时自动去掉 `_public/` 前缀。例如简历 `_public/resume_hesun.pdf` 的访问地址是 `/resume_hesun.pdf`。更新已有材料时保留原文件名和相对路径，以免影响已分享的链接和 Google 站点验证。

## 页面结构

- [`_layouts/`](../_layouts/) 定义主页和阅读清单的布局。[`_includes/`](../_includes/) 下的 `home/`、`default/`、`shared/` 分别存放主页组件、默认布局组件和两者共用的组件。
- [`homepage.css`](../assets/css/homepage.css) 控制主页样式。[`assets/js/`](../assets/js/) 负责导航、主题切换、相册、论文列表和背景动画。[`_sass/`](../_sass/) 提供默认布局的样式。
- [`_pages/sitemap.xml`](../_pages/sitemap.xml) 生成站点地图，收录页面和公开下载文件。独立的 [Scholar 工作流](../.github/workflows/google_scholar_crawler.yaml) 运行 [`google_scholar_crawler/`](../google_scholar_crawler/)，把引用数据写入 `google-scholar-stats` 分支。

## 本地预览

安装 Ruby 和 Bundler 后，在仓库根目录执行以下命令。

```sh
bundle install
bash run_server.sh
```

打开 [localhost:4000](http://127.0.0.1:4000/)。修改 `_config.yml` 后需要重启服务。单次构建可运行 `bundle exec jekyll build`，生成的 `_site/` 目录无需提交。

项目基于 [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io) 修改，许可与致谢见[英文文档](../README.md#credits)。
