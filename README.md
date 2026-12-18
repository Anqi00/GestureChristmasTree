# 🎄 GestureChristmasTree · 手势 3D 照片圣诞树

一个纯前端的 3D 粒子圣诞树：对着摄像头比手势，树能炸成星空、聚成爱心、跟着你的手转；照片挂在树上变成水晶球，点开还能看到悄悄话。

A pure front-end 3D particle Christmas tree controlled by hand gestures through your webcam (Three.js + MediaPipe Hands).

## 🌐 在线体验 / Live demo

- 电脑完整版（手势控制）：`https://Anqi00.github.io/GestureChristmasTree/`
- 手机礼物版（触屏划动）：`https://Anqi00.github.io/GestureChristmasTree/mobile.html`

> 打开电脑版后点「✨ 点击进入」，再打开右上角「🖐 隔空手势」开关并允许摄像头。
> 手势识别完全在浏览器本地运行，摄像头画面不会上传到任何服务器。

## ✋ 8 种隔空手势

| 手势 | 效果 |
| --- | --- |
| 🖐 五指张开，快速挥一下 | 整棵树炸成满屏星空，照片变水晶球飘在空中 |
| ✊ 握拳 | 聚回圣诞树 |
| 👌 OK | 聚成圣诞花环 |
| ✌️ 剪刀手 | 聚成爱心 |
| 🤚 手掌左右平移 | 树跟着手转 |
| 👍 大拇指 | 切换皮肤（浓绿黑金 → 冰晶蓝 → 粉雪星光心） |
| 🤏 对准照片球捏合 | 照片放大，显示悄悄话 |
| 🖐 手掌快速上推 | 启动 / 退出 18 秒演播 |

## 🎨 自定义

所有内容都在 [`config.js`](config.js) 里修改：皮肤、标题、4 句祝福、照片和悄悄话。
照片可放进 `photos/` 文件夹，然后在 `config.js` 里填路径。

改完后如需重新生成手机单文件版：

```bash
node build-mobile.js
```

## 💻 本地运行

- Windows：双击 `点我启动手势圣诞树.bat`
- 其他系统：`node server.js`，然后打开 http://localhost:8848

（摄像头只能在 `localhost` 或 HTTPS 网页上使用，所以不要直接双击 `index.html` 打开。）

## 📁 目录结构

```
├─ index.html              电脑完整版（8 种手势 + 演播 + 3 种皮肤）
├─ mobile.html             手机单文件礼物版（由 build-mobile.js 生成）
├─ mobile.template.html    手机版模板
├─ config.js               皮肤 / 标题 / 祝福 / 照片配置
├─ build-mobile.js         手机单文件打包脚本
├─ server.js / server.ps1  本地静态服务器
├─ libs/three.min.js       Three.js
└─ 示例照片/               6 张内置示例插画
```

更详细的中文说明见 [使用说明.md](使用说明.md)。

## 🙏 致谢

- [Three.js](https://threejs.org/)（MIT License）
- [MediaPipe Hands](https://github.com/google/mediapipe)（Apache-2.0 License）

## 📮 作者 / Authors

- LIU ANQI（[@Anqi00](https://github.com/Anqi00)）
- 520cxk1314abc（520cxk1314abc@gmail.com）

## 📄 License

[MIT](LICENSE)
