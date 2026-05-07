---
name: portal-creator
description: 初始化portal项目，基于GitLab基础仓库派生新项目，设置依赖并验证构建/运行。当用户想要创建或设置portal项目时调用。
---

# Portal Creator (门户创建器)

此 Skill 用于初始化 portal 项目。它基于基础仓库 `base-project-trae`，通过用户提供的派生仓库地址拉取代码并配置环境。

**语言要求**: 请始终使用中文进行交互和输出。

## 执行步骤

1.  **确认项目信息与派生**
    - **基础仓库说明**: 本项目基于 `http://gitlab.id-cas.cn/base-support-front-end/base-project-trae.git`。
    - **派生操作**: 请先在 GitLab 上将该基础仓库 **Fork (派生)** 到你的目标 Namespace。
    - **获取信息**: 询问用户以下信息：
        - **新项目名称 (系统名)**: 用于本地目录命名。
        - **派生仓库地址 (Git URL)**: Fork 后新仓库的克隆地址。

2.  **克隆新仓库**
    - 使用用户提供的 **派生仓库地址** 克隆代码。
    - 将代码克隆到以 **新项目名称** 命名的目录中。
    - *示例命令*: `git clone <派生仓库地址> <新项目名称>`

3.  **初始化子模块**
    - 进入新创建的项目目录。
    - 运行：`git submodule update --init --recursive`

4.  **安装依赖**
    - 检测包管理器（检查 `pnpm-lock.yaml`, `yarn.lock`, 或 `package-lock.json`）。
    - 运行相应的安装命令（例如：`npm install`, `pnpm install`, `yarn`）。

5.  **验证服务**
    - 尝试启动开发服务器（例如：`npm run dev`）。
    - 验证服务是否无错误启动。
    - 验证完成后停止服务器。

6.  **验证构建**
    - 运行构建命令（例如：`npm run build`）。
    - 验证构建是否成功完成。

## 注意事项
- 确保你已经在 GitLab 上完成了 Fork 操作。
- 确保你有权限访问派生后的新仓库。
- 如果需要认证，请提示用户输入凭据或设置 SSH 密钥。
