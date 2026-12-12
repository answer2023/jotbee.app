# jotbee.app

JotBee 中文官网。Eleventy 3 + Nunjucks，零 JavaScript、零第三方请求。`src/` 是输入，`_site/` 是输出，GitHub Pages 从 main 根目录发布。

## 日常怎么改

- **发新版本**：在 `src/changelog/` 新建 `1.5.4.md`，front matter 写 `version`、`date`（可选 `note`、`dateLabel`），正文写 `- **标题** — 说明`。首页版本号、JSON-LD、llms.txt、sitemap 日期都自动取最新一版。
- **改首页文案**：`src/index.njk`。FAQ 在 `src/_data/faq.json`，页面 `<dl>` 和 JSON-LD 同源。
- **改隐私政策**：`src/privacy.md`（改了记得更新文件头里的生效日期）。
- **改样式**：`src/css/site.css`（token 与主站一致，不要改 token）。
- **App Store 链接、邮箱**：`src/_data/site.json`。
- **图标**：`src/assets/jotbee-icon-192.png` / `-512.png`，由根目录 `assets/jotbee-icon.png`（原图）缩小而来。

## 构建与发布

```
npm install
npm run build        # eleventy 生成 _site/，再按页面实际用字切出宋体子集
npm start            # 本地预览
./tools/deploy.sh    # 构建后把 _site/ 拷到仓库根目录，然后 git add -A && git commit && git push
```

`tools/deploy.js` 的 KEEP 名单保护旧文件（VoiceBee 页面及依赖、`CNAME`、`assets/jotbee-icon.png` 等），deploy 时不会删除。新增不属于本站的旧文件时，先把它加进 KEEP。

## 字体

`tools/subset-fonts.py` 扫描 `_site` 里标题等宋体位置实际出现的字，生成 core 子集 + 8 片 GB2312 一级字扩展片到 `src/fonts/` 和 `src/css/fonts.css`（会提交进仓库）。源字体是系统的 Noto Serif CJK；没有源字体时自动跳过，沿用已生成的文件。

## 约束

页面无 JS（JSON-LD 除外）、无第三方请求；CSP 写在每页 `<meta>`；站内不出现「AI」字样；不写任何截止日期；不写真名，署名只用 ClearSky。
