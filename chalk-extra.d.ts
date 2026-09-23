import type * as chalk from 'chalk';

type StyleFunction = (text: string) => string;

export interface ChalkExtra extends chalk.Chalk {
  rainbow: StyleFunction;
  zebra: StyleFunction;
  trap: StyleFunction;
  random: StyleFunction;

  addStyle(name: string, fn: StyleFunction): void;
}

declare const chalkExtra: ChalkExtra;

export default chalkExtra;

