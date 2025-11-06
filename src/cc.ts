#!/usr/bin/env node
import { Command } from 'commander';

const program = new Command();

program
  .name('Canton CLI')
  .command('transfer', 'Transfer canton to another account')
  .parse(process.argv);
