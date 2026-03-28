import chalk from 'chalk';
import gradient from 'gradient-string';
import chalkAnimation from 'chalk-animation';
import figlet from 'figlet';
import ora from 'ora';

let chalkExtra = Object.create(chalk);

const predefinedStyles = {
  rainbow: (text) => text.split('').map((char, i) => {
    const colors = ['red', 'yellow', 'green', 'cyan', 'blue', 'magenta'];
    return chalk[colors[i % colors.length]](char);
  }).join(''),

  zebra: (text) => text.split('').map((char, i) => {
    return i % 2 === 0 ? chalk.white(char) : chalk.black.bgWhite(char);
  }).join(''),

  trap: (text) => text.toUpperCase().split('').map((char, i) => {
    return i % 2 === 0 ? chalk.bold.red(char) : chalk.italic.blue(char);
  }).join(''),

  random: (text) => text.split('').map((char) => {
    const colors = ['red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    return chalk[color](char);
  }).join(''),

  gold: (text) => chalk.hex('#FFD700')(text),
  lava: (text) => chalk.hex('#CF1020')(text),
  neonBlue: (text) => chalk.hex('#4D4DFF').bold(text),
  diamond: (text) => chalk.hex('#B9F2FF').bold(text),
  neonGreen: (text) => chalk.hex('#39FF14').bold(text),
  neonPink: (text) => chalk.hex('#FF6EC7').bold(text),
  neonPurple: (text) => chalk.hex('#9D00FF').bold(text),
  neonRed: (text) => chalk.hex('#FF073A').bold(text),
  neonYellow: (text) => chalk.hex('#FFFF33').bold(text),
  neonOrange: (text) => chalk.hex('#FF5F1F').bold(text),
  water: (text) => chalk.hex('#00BFFF')(text),
  earth: (text) => chalk.hex('#8B4513')(text),
  air: (text) => chalk.hex('#E0FFFF')(text),
  fire: (text) => chalk.hex('#FF4500')(text),
  ice: (text) => chalk.hex('#AFEEEE')(text),
  shadow: (text) => chalk.hex('#2F4F4F')(text),
  light: (text) => chalk.hex('#FFFACD')(text),
  poison: (text) => chalk.hex('#6B8E23')(text),
  electric: (text) => chalk.hex('#FFFF00').bold(text),
  cosmic: (text) => chalk.hex('#8A2BE2').bold(text),
  void: (text) => chalk.hex('#0D0D0D')(text)
};

let extra = {
  ...predefinedStyles,

  gradient,

  ascii(text, options = {}) {
    return figlet.textSync(text, options);
  },

  animate: chalkAnimation,

  spinner: ora,

  addStyle(name, fn) {
    if (typeof fn !== 'function') throw new Error('Style must be a function');
    if (chalkExtra[name]) throw new Error(`The stylename '${name}' already exists`);
    chalkExtra[name] = fn;
  }
};

Object.assign(chalkExtra, extra);

export { chalkExtra as default };
