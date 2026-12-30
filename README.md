# CQUPT ACM Home (`ACM-Home`)

重庆邮电大学 ACM 协会宣传官网（纯黑终端风格 · React + TypeScript + Vite + Yarn）。

## 特性

- **纯黑终端 TUI 视觉**：零圆角直角方块、Tmux 顶栏/底栏、低透明度终端字符流背景。
- **TTY 启动开屏动画**：ASCII Banner、系统服务启动日志流与字符进度条（支持 `ESC` 跳过）。
- **首页 Neovim + Tmux 动态代码评测动画**：支持多 C++20 竞赛模板切换、实时语法高亮键入、模拟 `g++ -O2` 编译与 `#01..#10` 测试点 AC 评测流水线。
- **交互式招新终端**：支持输入 `help` / `qq` / `oj` / `whoami` / `clear` 命令与一键复制招新群号。
- **全端响应适配**：适配桌面端与移动端视口。

## 本地开发

```bash
yarn install
yarn dev
```

## 构建与预览

```bash
yarn build
yarn preview
```

自定义协会信息（招新 QQ 群号、OJ 地址、荣誉列表、代码模板等）请编辑 `src/data/acmData.ts`。
