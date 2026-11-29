import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });
const eslintConfig = [
  { ignores: ['.next/**', 'out/**', 'node_modules/**', 'next-env.d.ts', 'site-templates/**', '**/site-templates/**'] },
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  { files: ['app/**/*.{ts,tsx}', '*.{ts,tsx}'], ignores: ['site-templates/**'] },
];

export default eslintConfig;