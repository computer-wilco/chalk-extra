import type * as chalk from 'chalk';
import type gradient from 'gradient-string';
import type chalkAnimation from 'chalk-animation';
import type ora from 'ora';
import type { Options as FigletOptions } from 'figlet';

type StyleFunction = (text: string) => string;

export interface ChalkExtra extends chalk.Chalk {
  rainbow: StyleFunction;
  zebra: StyleFunction;
  trap: StyleFunction;
  random: StyleFunction;
  gold: StyleFunction;
  lava: StyleFunction;
  neonBlue: StyleFunction;
  diamond: StyleFunction;
  neonGreen: StyleFunction;
  neonPink: StyleFunction;
  neonPurple: StyleFunction;
  neonRed: StyleFunction;
  neonYellow: StyleFunction;
  neonOrange: StyleFunction;
  water: StyleFunction;
  earth: StyleFunction;
  air: StyleFunction;
  fire: StyleFunction;
  ice: StyleFunction;
  shadow: StyleFunction;
  light: StyleFunction;
  poison: StyleFunction;
  electric: StyleFunction;
  cosmic: StyleFunction;
  void: StyleFunction;

  gradient: typeof gradient;
  animate: typeof chalkAnimation;
  spinner: typeof ora;

  ascii(text: string, options?: FigletOptions): string;

  addStyle(name: string, fn: StyleFunction): void;
}

declare const chalkExtra: ChalkExtra;

export default chalkExtra;
