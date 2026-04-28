#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { addCommand } from './commands/add';

const program = new Command();

program
  .name('cocos-agent')
  .description('AI Agent CLI tool for adding common systems to Cocos Creator games.')
  .version('1.0.0');

// Register commands
program.addCommand(addCommand);

// Parse arguments
program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
