import { Command } from "commander";
import inquirer from "inquirer";
import chalk from "chalk";
import fs from "fs-extra";
import path from "path";
import { generateSystem } from "../utils/generator";
import { logger } from "../utils/logger";

export const addCommand = new Command("add")
  .description("Add a pre-designed common system to the current Cocos project")
  .option(
    "-s, --system <type>",
    "System to add (popup, announcement, inventory, attribute, leaderboard)"
  )
  .option(
    "-d, --dir <path>",
    "Target directory relative to current path",
    "assets/scripts/systems"
  )
  .action(async (options) => {
    console.log(chalk.cyan("🤖 欢迎使用 Cocos AI Agent - 通用系统集成工具"));

    const targetDir = process.cwd();
    let system = options.system;
    let targetPath = options.dir;

    logger.info(`当前工作目录: ${targetDir}`);

    if (!system) {
      const answers = await inquirer.prompt([
        {
          type: "list",
          name: "system",
          message: "请选择你想添加的通用系统:",
          choices: [
            { name: "弹窗管理系统 (Popup System)", value: "popup" },
            { name: "公告系统 (Announcement System)", value: "announcement" },
            { name: "背包系统 (Inventory System)", value: "inventory" },
            {
              name: "属性面板系统 (Attribute Panel System)",
              value: "attribute",
            },
            { name: "排行榜系统 (Leaderboard System)", value: "leaderboard" },
          ],
        },
      ]);
      system = answers.system;
      logger.info(`用户通过交互选择了系统: ${system}`);
    } else {
      logger.info(`用户通过参数指定了系统: ${system}`);
    }

    if (!options.dir && !options.system) {
      const dirAnswers = await inquirer.prompt([
        {
          type: "input",
          name: "targetPath",
          message: "请输入生成的相对路径 (默认: assets/scripts/systems):",
          default: "assets/scripts/systems",
        },
      ]);
      targetPath = dirAnswers.targetPath;
      logger.info(`用户通过交互选择了目标路径: ${targetPath}`);
    } else {
      logger.info(`用户使用了目标路径: ${targetPath}`);
    }

    console.log(
      chalk.blue(`\n🚀 正在为您生成 ${system} 到 ${targetPath}...\n`)
    );

    try {
      const fullPath = path.join(targetDir, targetPath);
      logger.info(`确保目标目录存在: ${fullPath}`);
      await fs.ensureDir(fullPath);

      await generateSystem(system, fullPath);

      console.log(
        chalk.green(`\n✅ 成功! ${system} 已成功添加到 ${targetPath}`)
      );
      console.log(
        chalk.yellow(
          "💡 提示: 接下来请在 Cocos Creator 中挂载该脚本并进行相关 UI 预制体的配置。"
        )
      );
    } catch (error: any) {
      logger.error(`生成过程中出现未捕获异常: ${error.message}`);
      console.error(chalk.red(`❌ 生成失败: ${error.message}`));
    }
  });
