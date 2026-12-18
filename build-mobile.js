// 打包脚本：把 three.js + 配置 + 照片全部内联，生成可直接发微信的手机单文件 mobile.html
// 用法：node build-mobile.js
const fs = require("fs");
const path = require("path");

const root = __dirname;
const read = (p) => fs.readFileSync(path.join(root, p));

// 1) 读模板
let html = read("mobile.template.html").toString("utf8");

// 2) 内联 three.js（转义可能出现的 </script，防止提前闭合标签）
let three = read(path.join("libs", "three.min.js")).toString("utf8");
three = three.split("</script").join("<\\/script");
html = html.split("__THREE_JS__").join(three);

// 3) 读配置（config.js 里是 window.TREE_CONFIG = {...}）
const win = {};
new Function("window", read("config.js").toString("utf8"))(win);
const cfg = win.TREE_CONFIG || {};
html = html.split("__CONFIG_JSON__").join(JSON.stringify(cfg));

// 4) 照片转 base64 数据 URI（单文件才能离线打开）
const MIME = { ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp" };
const photos = [];
for (const p of cfg.photos || []) {
  try {
    const file = path.join(root, p.src);
    const buf = fs.readFileSync(file);
    const ext = path.extname(p.src).toLowerCase();
    photos.push("data:" + (MIME[ext] || "application/octet-stream") + ";base64," + buf.toString("base64"));
  } catch (e) {
    photos.push(null); // 缺图时手机端自动用内置插画兜底
    console.log("  ⚠️ 照片不存在，将用内置插画兜底:", p.src);
  }
}
html = html.split("__PHOTOS_JSON__").join(JSON.stringify(photos));

// 5) 检查有没有漏替换的占位符
for (const marker of ["__THREE_JS__", "__CONFIG_JSON__", "__PHOTOS_JSON__"]) {
  if (html.includes(marker)) throw new Error("占位符没替换掉: " + marker);
}

fs.writeFileSync(path.join(root, "mobile.html"), html);
console.log("✅ mobile.html 打包完成，大小:", (html.length / 1024).toFixed(0), "KB");
console.log("   直接把这一个小文件发到微信，对方点开就能看（无需联网、无需摄像头）");
