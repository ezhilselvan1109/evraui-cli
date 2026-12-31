export const EVRAUI_CLI = 'evraui-cli';
export const TAILWINDCSS = 'tailwindcss';

export const EVRA_UI = '@evraui/react';
export const EVRAUI_STYLES = '@evraui/styles';
export const EVRAUI_PACKAGES = [EVRA_UI, EVRAUI_STYLES] as const;
/** Human-readable package list, so command copy stays in sync with EVRAUI_PACKAGES */
export const EVRAUI_PACKAGES_LABEL = EVRAUI_PACKAGES.join(' and ');
export const DOCS_INSTALLED = 'https://evraui.com/docs/react/getting-started/quick-start';
