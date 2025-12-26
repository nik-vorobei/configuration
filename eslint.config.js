import globals from 'globals'
import { defineConfig } from 'eslint/config'

import prettierPlugin from 'eslint-plugin-prettier'
import prettierConfig from 'eslint-config-prettier'
import babelParser from '@babel/eslint-parser'

import tsEslint from 'typescript-eslint'

const ignores = [
  '**/node_modules/**',
  '**/dist/**',
  '**/build/**',
  '**/coverage/**',
  '**/*.log',
  '**/npm-debug.log*',
  '**/.git/**',
  '**/.idea/**',
  '**/.vscode/**',
  '**/.DS_Store',
]

const commonPlugins = {
  prettier: prettierPlugin,
}

const commonRules = {
  ...prettierConfig.rules,
  'no-console': 'warn',
  eqeqeq: 'warn',
  curly: 'warn',
  'no-else-return': 'warn',
  'comma-dangle': [
    'error',
    {
      arrays: 'always-multiline',
      objects: 'always-multiline',
      imports: 'always-multiline',
      exports: 'always-multiline',
      functions: 'never',
    },
  ],
}

export default defineConfig([
  // JS / Vue
  {
    files: ['**/*.{js,vue,mjs,cjs}'],
    ignores,
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
      globals: globals.browser,
    },
    plugins: commonPlugins,
    rules: commonRules,
  },
  // TS / Vue
  {
    files: ['**/*.{ts,tsx,vue}'],
    ignores,
    languageOptions: {
      parser: tsEslint.parser,
      parserOptions: {
        sourceType: 'module',
        ecmaVersion: 'latest',
        project: false,
      },
      globals: globals.browser,
    },
    plugins: {
      ...commonPlugins,
      '@typescript-eslint': tsEslint.plugin,
    },
    rules: {
      ...tsEslint.configs.recommended.rules,
      ...commonRules,
    },
  },
])
