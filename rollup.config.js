/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */

import summary from 'rollup-plugin-summary';
import {terser} from 'rollup-plugin-terser';
import resolve from '@rollup/plugin-node-resolve';
import replace from '@rollup/plugin-replace';

const input = process.env.INPUT;
console.log('Building file:', `${input}`.ts);

export default {
  input: `${input}.js`,
  output: {
    file: `dist/${input}.bundled.js`,
    format: 'iife',
    sourcemap: false,
  },
  onwarn(warning) {
    if (warning.code !== 'THIS_IS_UNDEFINED') {
      console.error(`(!) ${warning.message}`);
    }
  },
  plugins: [
    replace(),
    resolve(),
    terser(),
    summary(),
  ],
};
