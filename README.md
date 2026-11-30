# 我的知识库

这是一个全新的 GitHub Pages 知识库仓库。六篇知识卡片保存在 `_notes/`，网页由 GitHub Pages 的 Jekyll 构建。之前本机的“我的知识库”站点不会被修改；它存在浏览器本地存储中的笔记不会自动出现在此仓库。

## 浏览器更新

1. 打开网站中的知识卡片，点击“在 GitHub 编辑此页”。
2. 在 GitHub 编辑 Markdown，点击 **Commit changes** 提交到 `main`。
3. 等待 GitHub Pages 完成发布，再刷新网页。

新增卡片时，在 `_notes/` 中新建 `.md` 文件，参考已有文件的 YAML 页头填写 `title`、`summary`、`category`、`tags`、`order`、`updated`、`status`。正文使用 Markdown。首页会自动列出新卡片。

## 首次发布

建议仓库名为 `personal-knowledge-base`，与 `_config.yml` 中的 `baseurl` 一致。创建公开仓库后，将本目录提交并推送到 `main`。在仓库 **Settings → Pages** 中选择 **Deploy from a branch**，分支为 `main`，目录为 `/ (root)`。网站地址为 `https://<GitHub 用户名>.github.io/personal-knowledge-base/`。

如果更改仓库名，同时修改 `_config.yml` 的 `baseurl`。如果改用 `<用户名>.github.io` 作为仓库名，则将 `baseurl` 改成空字符串。

## 内容边界

卡片是从本机项目资料提炼的知识摘要，不包含完整厂商手册或原始项目源码。涉及固件版本、接线、实际运行与安全阈值的操作，应以当前设备和原始文档再次核对。待验证方案应保留状态标记，完成实机验证后再更新。
