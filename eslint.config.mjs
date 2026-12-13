// Проверка кода: правила Next.js (Core Web Vitals) + TypeScript.
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      'no-console': ['error', { allow: ['error'] }], // в сданном коде нет console.log (next-js-code-standards §0)
      'no-debugger': 'error',
    },
  },
  {
    // Служебные Node-скрипты и конфиги: CommonJS и вывод в консоль — нормально.
    files: ['scripts/**', '*.config.js'],
    rules: { '@typescript-eslint/no-require-imports': 'off', 'no-console': 'off' },
  },
  globalIgnores(['.next/**', 'node_modules/**', 'deploy/**', 'vimari-github/**', 'next-env.d.ts', 'test-results/**']),
]);
