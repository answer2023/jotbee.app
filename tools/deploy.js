#!/usr/bin/env node
// 把 _site/ 同步到仓库根目录（GitHub Pages 从 main 根目录发布）。
// 先删根目录里上次生成的文件，再整份拷贝。KEEP 里的旧文件绝不删除。
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");

// 源码与工具（顶层）
const KEEP_TOP = new Set([".git", "src", "tools", "node_modules", "_site", "shots", "package.json", "package-lock.json",
  ".eleventy.js", ".gitignore", "README.md", "docs", ".DS_Store"]);
// 与本次重做无关的旧文件：VoiceBee 隐私页及其样式、域名、原图（可含子路径）。voicebee.html 已改由 src/voicebee.njk 生成（2026-12-20）
const KEEP_FILES = [
  "voicebee-privacy.html", "styles.css", "tweaks-panel.js",
  "assets/favicon-voicebee.png", "assets/voicebee-icon.png", "assets/squircle.svg",
  "assets/jotbee-icon.png", "CNAME",
];
const keep = new Set(KEEP_FILES);
const keepDirs = new Set(KEEP_FILES.flatMap((f) => { const p = f.split("/"); return p.slice(0, -1).map((_, i) => p.slice(0, i + 1).join("/")); }));

function clean(rel) {
  const abs = path.join(root, rel);
  for (const name of fs.readdirSync(abs)) {
    const r = rel ? rel + "/" + name : name;
    if (!rel && KEEP_TOP.has(name)) continue;
    if (keep.has(r)) continue;
    if (keepDirs.has(r)) { clean(r); continue; }
    fs.rmSync(path.join(root, r), { recursive: true, force: true });
  }
}
clean("");
// 拷贝时不覆盖 KEEP 文件
fs.cpSync(path.join(root, "_site"), root, { recursive: true, filter: (src) => !keep.has(path.relative(path.join(root, "_site"), src)) });
console.log("已同步 _site/ 到仓库根目录。现在 git add -A && git commit && git push 即可上线。");
