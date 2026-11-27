# 界面基础（字号 / UI 基线）

> uifont 0.2.4 · HydroOJ 插件

新版自研插件：界面基础（字号 + 公共 UI 基线）。在「个人偏好 → 显示偏好」加 整体字号（改 html 根字号，主题用 rem，等于整站等比放大）与 代码字号（代码块、在线提交的代码框、题目页草稿本编辑器）两项。覆盖了 `layout/html5.html`（全站唯一的公共布局），ui-default 升级后需重新对齐。

## 演示视频

> [观看中文配音介绍视频](https://github.com/robinchen12/hydro-addon-uifont/releases/tag/video)（1280×720，约 1 分钟）

## 功能

- 界面基础（字号 + 公共 UI 基线）
- 在「个人偏好 → 显示偏好」加 整体字号（改 html 根字号，主题用 rem，等于整站等比放大）与 代码字号（代码块、在线提交的代码框、题目页草稿本编辑器）两项
- 覆盖了 `layout/html5.html`（全站唯一的公共布局），ui-default 升级后需重新对齐

## 路由

偏好设置（无独立页面）；样式文件 `/uifont/ui-kit.css`

## 安装

```bash
# 1. 放进 Hydro 的 addons 目录
git clone https://github.com/robinchen12/hydro-addon-uifont.git /root/.hydro/addons/uifont

# 2. 登记到 /root/.hydro/addon.json 的 addons 数组
#    形如 "/root/.hydro/addons/uifont"

# 3. 重启
pm2 restart hydrooj
```

## 配置

安装后在「控制面板 → 系统设置」中搜索 `uifont` 对应的配置项。部分插件需要先安装同站点的其他插件（如宠物/课程依赖硬币系统），请按「功能」一节说明准备。

## 兼容

- HydroOJ 5.x Community
- Node.js 18+

## License

MIT，详见 [LICENSE](./LICENSE)
