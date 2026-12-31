export const codemods = [
  'import-evraui',
  'package-json-package-name',
  'evraui-provider',
  'tailwindcss-evraui',
  'css-variables',
  'npmrc'
] as const;

export type Codemods = (typeof codemods)[number];
