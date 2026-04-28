import fs from "fs-extra";
import path from "path";
import chalk from "chalk";
import { logger } from "./logger";

// We map system types to their respective files inside the templates directory
const SYSTEM_TEMPLATES: Record<string, string[]> = {
  popup: ["PopupManager.ts", "PopupBase.ts"],
  announcement: ["AnnouncementSystem.ts", "AnnouncementItem.ts"],
  inventory: ["InventorySystem.ts", "ItemData.ts"],
  attribute: ["AttributePanel.ts", "AttributeConfig.ts"],
  leaderboard: ["LeaderboardSystem.ts", "LeaderboardItem.ts"],
};

export async function generateSystem(
  systemName: string,
  targetPath: string
): Promise<void> {
  logger.info(`开始生成系统模板: ${systemName}`);
  logger.info(`目标生成路径: ${targetPath}`);

  const templatesDir = path.join(__dirname, "..", "templates");
  logger.info(`模板源路径: ${templatesDir}`);

  const files = SYSTEM_TEMPLATES[systemName];
  if (!files) {
    logger.error(`找不到名为 ${systemName} 的系统模板映射`);
    throw new Error(`找不到名为 ${systemName} 的系统模板`);
  }

  logger.info(`将要生成的文件列表: [${files.join(", ")}]`);

  for (const file of files) {
    const sourcePath = path.join(templatesDir, file);
    const destPath = path.join(targetPath, file);

    logger.info(`正在检查源模板文件是否存在: ${sourcePath}`);
    // Check if template exists
    if (!(await fs.pathExists(sourcePath))) {
      logger.warn(`模板文件 ${file} 未找到，将使用默认占位内容生成`);
      try {
        await fs.writeFile(destPath, getFallbackTemplate(file, systemName));
        logger.info(`已成功写入占位文件 -> ${destPath}`);
      } catch (err: any) {
        logger.error(`写入占位文件失败: ${destPath}, 错误信息: ${err.message}`);
        throw err;
      }
    } else {
      logger.info(`源模板文件存在，开始拷贝...`);
      try {
        await fs.copy(sourcePath, destPath);
        logger.info(`已成功复制文件 -> ${destPath}`);
      } catch (err: any) {
        logger.error(
          `复制文件失败: 从 ${sourcePath} 到 ${destPath}, 错误信息: ${err.message}`
        );
        throw err;
      }
    }
  }

  logger.success(`系统 ${systemName} 所有文件生成完毕！`);
}

// Just in case templates aren't there yet, generate a basic class
function getFallbackTemplate(filename: string, systemName: string): string {
  const className = filename.replace(".ts", "");
  return `import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

/**
 * 自动生成的 AI Agent 代码 - ${className}
 * 所属系统: ${systemName}
 */
@ccclass('${className}')
export class ${className} extends Component {
    start() {
        // [AI Agent 提示]: 这里是 ${className} 的初始化逻辑
        console.log('${className} initialized');
    }

    update(deltaTime: number) {
        // [AI Agent 提示]: 这里处理每帧更新
    }
}
`;
}
