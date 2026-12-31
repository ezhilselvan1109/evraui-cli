<p align="center">
  <a href="https://evraui.com">
      <img width="20%" src="https://raw.githubusercontent.com/ezhilselvan1109/evraui/main/apps/docs/public/icons/readme-logo.png" alt="evraui" />
      <h1 align="center">@evraui/codemod</h1>
  </a>
</p>

<br />

The CLI provides a comprehensive suite of tools to migrate your codebase from NextUI to EvraUI. It renames `@nextui-org/*` packages and APIs to `@evraui/*`. It does not upgrade a project to EvraUI v3. For the v3 migration guides, run `evraui agents-md --migration`.

## Quick Start

> **Note**: `@evraui/codemod` requires [Node.js](https://nodejs.org/en) 22.22.0 or later
>
> **Note**: If running in monorepo, you need to run the command in the root of your monorepo

You can start using @evraui/codemod in one of the following ways:

### Npx

```bash
npx @evraui/codemod@latest
```

### Global Installation

```bash
npm install -g @evraui/codemod
```

## Usage

```bash
Usage: @evraui/codemod [command]

EvraUI Codemod provides transformations to help migrate your codebase from NextUI to EvraUI

Arguments:
  codemod                Specify which codemod to run
                         Codemods: import-evraui, package-json-package-name, evraui-provider, tailwindcss-evraui, css-variables, npmrc

Options:
  -v, --version          Output the current version
  -d, --debug            Enable debug mode
  -h, --help             Display help for command
  -f, --format           Format the affected files with Prettier

Commands:
  migrate [projectPath] Migrates your codebase to use the evraui
```

## Codemod Arguments

### import-evraui

Updates all import statements from `@nextui-org/*` packages to their `@evraui/*` equivalents.

```bash
evraui-codemod import-evraui
```

Example:

1. `import { Button } from "@nextui-org/button"` to `import { Button } from "@evraui/button"`

### package-json-package-name

Renames `@nextui-org/*` entries in `dependencies` and `devDependencies` to `@evraui/*`, and sets each version to the latest release. If that lookup fails, the version is set to `latest`.

```bash
evraui-codemod package-json-package-name
```

Example:

1. `"@nextui-org/button": "2.4.8"` to `"@evraui/button": "<latest>"`

### evraui-provider

Migrate `NextUIProvider` to `EvraUIProvider`.

```bash
evraui-codemod evraui-provider
```

Example:

1. `import { NextUIProvider } from "@nextui-org/react"` to `import { EvraUIProvider } from "@evraui/react"`

2. `<NextUIProvider>...</NextUIProvider>` to `<EvraUIProvider>...</EvraUIProvider>`

### tailwindcss-evraui

Updates `tailwind.config.js` and `tailwind.config.ts` to use the `@evraui` package.

```bash
evraui-codemod tailwindcss-evraui
```

Example:

1. `const {nextui} = require('@nextui-org/theme')` to `const {evraui} = require('@evraui/theme')`

2. `plugins: [nextui({...})]` to `plugins: [evraui({...})]`

3. `content: ['./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}']` to `content: ['./node_modules/@evraui/theme/dist/**/*.{js,ts,jsx,tsx}']`

### css-variables

Rewrites CSS variables that start with `--nextui-` to `--evraui-` in the scanned source files.

```bash
evraui-codemod css-variables
```

Example:

1. `className="text-[var(--nextui-primary-500)]"` to `className="text-[var(--evraui-primary-500)]"`

### npmrc (Pnpm only)

Migrate the `.npmrc` file to use the `@evraui` package.

```bash
evraui-codemod npmrc
```

Example:

1. `public-hoist-pattern[]=*@nextui-org/theme*` to `public-hoist-pattern[]=*@evraui/theme*`

## Migrate Command

Migrate your entire codebase from NextUI to EvraUI. Each step asks before it changes files.

```bash
evraui-codemod migrate [projectPath] [--format]
```

Example:

```bash
evraui-codemod migrate ./my-nextui-app
```

The npmrc step runs only for pnpm. Remaining `@nextui-org` references are offered when any are left. Formatting is offered unless you pass `--format`, which formats without asking. Dependencies are reinstalled only after `package.json` changes.

Output:

```bash
EvraUI Codemod <version>

┌  Starting to migrate NextUI to EvraUI
│
◇  1. Migrating "package.json"
│
◇  Do you want to migrate package.json?
│  Yes
│
◇  2. Migrating import "nextui" to "evraui"
│
◇  Do you want to migrate import nextui to evraui?
│  Yes
│
◇  3. Migrating "NextUIProvider" to "EvraUIProvider"
│
◇  Do you want to migrate NextUIProvider to EvraUIProvider?
│  Yes
│
◇  4. Migrating "tailwindcss"
│
◇  Do you want to migrate tailwindcss?
│  Yes
│
◇  5. Migrating "css variables"
│
◇  Do you want to migrate css variables?
│  Yes
│
◇  6. Migrating "npmrc" (Pnpm only)
│
◇  Do you want to migrate npmrc (Pnpm only) ?
│  Yes
│
◇  7. Remaining files with "@nextui-org" (1)
│
│  src/theme.ts
│
◇  Do you want to replace all remaining instances of "@nextui-org" with "@evraui"?
│  Yes
│
◇  8. Formatting affected files (Optional)
│
◇  Do you want to format affected files? (12)
│  Yes
│
◇  9. Reinstalling the dependencies
│
◇  Do you want to reinstall the dependencies?
│  Yes
│
└  ✅ Migration completed!
```

### Community

We're excited to see the community adopt EvraUI CLI, raise issues, and provide feedback.
Whether it's a feature request, bug report, or a project to showcase, please get involved!

- [Discord](https://discord.gg/9b6yyZKmH4)
- [X](https://x.com/evra_ui)
- [GitHub Discussions](https://github.com/ezhilselvan1109/evraui-cli/discussions)

## Contributing

Contributions are always welcome!

See [CONTRIBUTING.md](https://github.com/ezhilselvan1109/evraui-cli/blob/main/CONTRIBUTING.md) for ways to get started.

Please adhere to this project's [CODE_OF_CONDUCT](https://github.com/ezhilselvan1109/evraui-cli/blob/main/CODE_OF_CONDUCT.md).

## License

[MIT](https://github.com/ezhilselvan1109/evraui-cli/blob/main/license)
