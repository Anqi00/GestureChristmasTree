// 本地静态服务器（Node 零依赖版）：由「点我启动手势圣诞树.bat」自动调用
const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = Number(process.argv[2]) || 8848;
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8"
};

http
  .createServer((req, res) => {
    try {
      let p = decodeURIComponent(req.url.split("?")[0]);
      if (p === "/") p = "/index.html";
      const file = path.normalize(path.join(root, p));
      if (!file.startsWith(root)) {
        res.writeHead(403);
        return res.end("403");
      }
      fs.stat(file, (err, st) => {
        if (err || !st.isFile()) {
          res.writeHead(404);
          return res.end("404 Not Found");
        }
        res.writeHead(200, {
          "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream",
          "Cache-Control": "no-store"
        });
        fs.createReadStream(file).pipe(res);
      });
    } catch (e) {
      res.writeHead(500);
      res.end("500");
    }
  })
  .listen(port, () => {
    console.log("");
    console.log("  🎄 手势3D照片圣诞树 · 本地服务器已启动");
    console.log(`  👉 浏览器打开: http://localhost:${port}`);
    console.log("  ⚠️  这个小黑窗别关，关了就打不开网页了");
    console.log("");
  });
