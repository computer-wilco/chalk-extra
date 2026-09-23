import chalk from 'chalk';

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
};

let extra = {
  ...predefinedStyles,

  addStyle(name, fn) {
    if (typeof fn !== 'function') throw new Error('Style must be a function');
    if (chalkExtra[name]) throw new Error(`The stylename '${name}' already exists`);
    chalkExtra[name] = fn;
  }
};

Object.assign(chalkExtra, extra);

export { chalkExtra as default };

