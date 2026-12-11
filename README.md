# 动效展厅 · Motion Gallery

把 6 个 UI 动效项目放进同一张可以操作的组件墙。打开即能切换日夜开关、拖动弹簧、调整数字和触发通知。按项目或交互类型筛选，也可以搜索、重播、放大单张卡片。

## 在本机打开

macOS 用户下载并解压 [展厅源码包](https://github.com/LixiaoqunLxq/motion-gallery/archive/refs/heads/main.zip)，双击 `打开展厅.command`。首次运行需要 Node.js 22.12+、npm、Python 3.9+、curl 和 tar。启动器会安装依赖，并从原作者仓库下载固定版本。之后使用同一个启动器即可打开已构建的展厅。

macOS 或 Linux 也可以在仓库目录运行：

```sh
npm ci --legacy-peer-deps
npm run build
npm start
```

浏览器访问 [本地展厅](http://127.0.0.1:8734/)。服务仅监听本机地址。关闭服务后可用 `npm start` 再次启动。

## 收录项目

当前版本共 5,301 个可浏览条目，包含组件示例、交互变体和动态图标。

| 原项目 | 预览 | 体验 |
| --- | ---: | --- |
| [Uiverse Galaxy](https://github.com/uiverse-io/galaxy) | 3,802 | 按钮、开关、输入框、卡片、加载动画 |
| [Animate UI](https://github.com/imskyleen/animate-ui) | 921 | 148 个 React 演示、773 个图标 |
| [Lucide Animated](https://github.com/pqoqubbw/icons) | 469 | 悬停或点击触发的动态线条图标 |
| [Motion Primitives](https://github.com/ibelick/motion-primitives) | 94 | 卡片展开、磁吸、Dock、标签切换 |
| [Sonner](https://github.com/emilkowalski/sonner) | 9 | 成功、失败、异步和可撤销通知 |
| [NumberFlow](https://github.com/barvian/number-flow) | 6 | 数字滚动、步进器、活动计数、倒计时 |

## 来源与授权

展厅界面、索引及构建脚本采用 [MIT 许可证](LICENSE)。感谢六个原项目的维护者和 Uiverse 的组件作者。每张卡片标注来源，Uiverse 卡片同时显示作者名。

构建脚本按 [upstreams.json](upstreams.json) 记录的提交从 GitHub 获取原项目，将源码和各自的许可证保存在本机的 `sources/`。生成的页面位于 `dist/`。第三方组件、示例和图片沿用各自的授权。Animate UI 对原样成套再分发设有限制，Lucide Animated 的使用条款也单独说明了演示和教程的使用范围。[Animate UI 许可证](https://github.com/imskyleen/animate-ui/blob/5b7cd267e4da2bc0a62d22acce11b00a4205e1c4/LICENSE.md) · [Lucide Animated 使用条款](https://github.com/pqoqubbw/icons/blob/0f9920917a5d45d1d263299d56f9015c69c21b70/README.md#terms-of-use)
