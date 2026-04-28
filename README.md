# Cocos AI Agent - 通用系统集成工具

这是一个为 Cocos Creator 游戏开发的命令行工具 (CLI Agent)，其主要功能是快速将预先设计好的通用系统模板（如弹窗管理、公告系统、背包系统等）一键集成到你的 Cocos 项目中。

## 支持的通用系统

目前支持一键集成的系统包括：
- 🪟 **弹窗管理系统 (Popup System)**: 包含统一的弹窗栈管理、资源异步加载与弹窗生命周期控制。
- 📢 **公告系统 (Announcement System)**: 提供列表显示和详情查看的公告组件。
- 🎒 **背包系统 (Inventory System)**: 包含物品的增删改查逻辑和界面展示。
- 📊 **属性面板系统 (Attribute Panel System)**: 包含角色属性（HP、MP、攻击力等）的展示与升级成长逻辑。
- 🏆 **排行榜系统 (Leaderboard System)**: 支持获取和展示玩家排名的完整列表组件。

## 快速开始

### 1. 编译项目
如果你刚拉取代码，请先安装依赖并编译：
```bash
npm install
npm run build
```

### 2. 运行工具
在当前项目或你的 Cocos 项目根目录中执行该命令：
```bash
# 通过交互式菜单选择要添加的系统
npm run start add

# 或者使用快捷参数直接添加 (绕过交互式菜单)
npm run start add -s popup -d assets/scripts/systems
```

**参数说明:**
- `-s, --system <type>`: 指定要生成的系统 (可选值: `popup`, `announcement`, `inventory`, `attribute`, `leaderboard`)。
- `-d, --dir <path>`: 指定生成文件的相对路径 (默认为 `assets/scripts/systems`)。

### 3. 在 Cocos Creator 中使用
生成系统后，你将在指定的路径下找到生成的 TypeScript 脚本。
1. 在 Cocos Creator 中，为该系统创建相应的 UI 预制体 (Prefab) 或者是空节点。
2. 将生成的 `xxxSystem.ts` (如 `PopupManager.ts`) 挂载到对应的节点上。
3. 在属性检查器 (Inspector) 中，绑定好对应的 `Label`、`ScrollView`、`Prefab` 等组件，即可开始运行。

## 目录结构
- `src/index.ts`: 命令行入口文件。
- `src/commands/add.ts`: 核心命令逻辑，处理用户的输入和交互。
- `src/templates/`: 存放所有 Cocos 预设计系统代码的目录。
- `src/utils/generator.ts`: 负责将模板系统拷贝到目标项目的文件操作。

## 扩展新系统
要添加新的通用系统模板，只需：
1. 将你的 Cocos 脚本放入 `src/templates/` 目录。
2. 在 `src/utils/generator.ts` 的 `SYSTEM_TEMPLATES` 字典中注册该系统及其依赖的文件。
3. 在 `src/commands/add.ts` 中添加新的交互菜单选项。
