import { defineConfig } from 'rollup';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import replace from '@rollup/plugin-replace';
import terser from '@rollup/plugin-terser';
import json from "@rollup/plugin-json";
import strip from 'strip-comments';
import MagicString from 'magic-string';
import { builtinModules } from 'module';

function preserveCopyrightComments() {
  return {
    name: 'preserve-copyright-comments',
    transform(code, id) {
      if (!id.endsWith('.js')) return null;

      const copyrightRegex = /\/\*![\s\S]*?\*\/|\/\*[\s\S]*?(?:@license|Copyright)[\s\S]*?\*\//g;
      const matches = code.match(copyrightRegex) || [];
      const stripped = strip(code);

      const ms = new MagicString(stripped);
      const banner = matches.join('\n') + '\n';
      const final = banner + stripped;

      return {
        code: final,
        map: ms.generateMap({ hires: true })
      };
    }
  };
}

export default defineConfig({
    input: 'lib/chalk-extra.js',
    output: [
      {
        file: 'dist/chalk-extra.js',
        format: 'es',
        exports: 'named'
      },
      {
        file: 'dist/chalk-extra.min.js',
        format: 'es',
        exports: 'named',
        plugins: [terser()]
      }
    ],
    external: [
      'chalk',
      ...builtinModules,
      ...builtinModules.map((m) => `node:${m}`)
    ],
    plugins: [
      nodeResolve({ preferBuiltins: false }),
      commonjs(),
      replace({
        preventAssignment: true,
        'process.env.NODE_ENV': JSON.stringify('production')
      }),
      json(),
      preserveCopyrightComments()
    ]
});
