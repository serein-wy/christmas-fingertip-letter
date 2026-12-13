# 圣诞指尖情书

`development` 是后续开发分支；`gh-pages` 是 GitHub Pages 的公开发布分支。阶段性验收通过前，不要将开发中的改动推送或合并到 `gh-pages`。

`preview-1.0` 分支和提交 `c1aeab4cf11d25b2f39a0bc2f6e5ca27d4147bf2` 保存了阶段一预览版，可用于回退。

当前网页所需 Three.js 0.170.0 随仓库存放，许可证见 `THREE-LICENSE.txt`。手部识别和语音功能属于后续开发，尚未包含在阶段一网页中。

后续发布：先在 `development` 完成开发和测试，经创作者验收后将确认的提交更新至 `gh-pages`；GitHub Pages 将在同一个网址重新部署。发布前检查相对资源路径、HTTPS 与摄像头权限。

## 阶段二本地开发

在本目录执行 `python3 -m http.server 8000`，使用 Mac 浏览器打开 `http://localhost:8000/?dev=1`。点击信封、允许摄像头，等待过渡结束后显示双手骨架。右上角开发面板可即时调整骨架；图标和动画参数为后续预留。可恢复默认、复制 JSON 或下载 JSON。普通地址不显示面板，非 localhost 地址即使带 `?dev` 也不会显示。

摄像头和关键点处理在本机进行。手部模型与 WebAssembly 运行文件在 `vendor/mediapipe`，首次初始化需要加载本地资源；真实手机测试应使用 HTTPS 环境。本阶段尚未接入八个指尖语音和动画。
