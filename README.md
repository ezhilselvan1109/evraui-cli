<p align="center">
  <a href="https://evraui.com">
      <img width="20%" src="https://raw.githubusercontent.com/ezhilselvan1109/evraui/main/apps/docs/public/icons/readme-logo.png" alt="evraui (previously nextui)" />
      <h1 align="center">EvraUI CLI</h1>
  </a>
</p>
<br />
<p align="center">
  <a href="https://github.com/ezhilselvan1109/evraui-cli/blob/main/license">
    <img src="https://img.shields.io/npm/l/evraui-cli?style=flat" alt="License">
  </a>
  <a href="https://www.npmjs.com/package/evraui-cli">
    <img src="https://img.shields.io/npm/dm/evraui-cli.svg?style=flat-round" alt="npm downloads">
  </a>
</p>

The CLI offers a suite of commands to initialize, manage, and improve your EvraUI projects. It enables you to `install`, `uninstall`, or `upgrade` EvraUI packages, assess the health of your project, and more.

## Quick Start

> **Note**: The EvraUI CLI requires [Node.js](https://nodejs.org/en) _22.22.0_ or later

You can choose the following ways to start the EvraUI CLI.

### Npx

```bash
npx evraui-cli@latest
```

### Global Installation

```bash
npm install -g evraui-cli
```

## Usage

```bash
Usage: evraui [command]

Options:
  -v, --version                  Output the current version
  --no-cache                     Disable cache, by default data will be cached for 30m after the first request
  -d, --debug                    Debug mode will not install dependencies
  --json                         Output the result as JSON
  -h, --help                     Display help for command

Commands:
  init [options] [projectName]   Initializes a new project
  install [options]              Installs @evraui/react and @evraui/styles in your project
  upgrade [options]              Upgrades @evraui/react and @evraui/styles to the latest versions
  uninstall [options]            Uninstalls @evraui/react and @evraui/styles from the project
  list [options]                 Lists installed EvraUI packages (@evraui/react, @evraui/styles)
  info <component>               Shows the API Reference for a EvraUI React component
  doc <component>                Shows the documentation for a EvraUI React component
  env                            Displays debugging information for the local environment
  doctor [options]               Checks for issues in the project
  agents-md [options]            Downloads EvraUI documentation for AI coding agents
  design-md [options]            Downloads EvraUI design guidance for AI coding agents
  help [command]                 Display help for command
```

## JSON output

`--json` prints one JSON object and skips prompts. `install`, `upgrade`, and `uninstall` continue without asking for confirmation.

`init` and `agents-md` still need the answers a prompt would collect:

```bash
evraui init my-evraui-app --template app --package pnpm --json
evraui agents-md --react --output AGENTS.md --json
```

`agents-md --json` also needs `--react`, `--native`, or `--migration` when the project has both `@evraui/react` and `evraui-native`, or neither of them.

`design-md --json` needs `--react` or `--native` when platform detection is ambiguous. Existing destination files are replaced without confirmation:

```bash
evraui design-md --react --json
```

## Cache

Registry lookups are cached for 30 minutes in a per-user cache directory:

| Platform | Location                                              |
| -------- | ----------------------------------------------------- |
| macOS    | `~/Library/Caches/evraui-cli`                         |
| Linux    | `$XDG_CACHE_HOME/evraui-cli` or `~/.cache/evraui-cli` |
| Windows  | `%LOCALAPPDATA%\evraui-cli\Cache`                     |

`XDG_CACHE_HOME` is checked on every platform, including macOS and Windows, before the default in the table. Set `EVRAUI_CACHE_DIR` to store the cache somewhere else, or pass `--no-cache` to skip it. When no location is writable, the CLI keeps working without caching.

## Analytics

The `agents-md` and `design-md` commands collect anonymous usage data.

**What we collect:** The selected docs (`react`, `native`, or `migration`), the output paths passed to the command, how many files were written, how long the command took, and whether it succeeded. A failure also includes the error message. Project contents are not collected.

**Opt out:** Set `EVRAUI_ANALYTICS_DISABLED=1` in your environment or shell profile.

## Commands

### Init

Initialize a new EvraUI project with official templates.

```bash
evraui init [projectName] [options]
```

#### Init Options

- `-t, --template [string]` The template to use for the new project e.g. app, pages, vite, react-router
- `-p, --package [string]` The package manager to use for the new project

##### Example

```bash
# Initialize a new EvraUI project with the app template, named my-evraui-app using pnpm
evraui init my-evraui-app -t app -p pnpm
```

Alternatively, you can run `init` without any flags and select an option from the prompt.

```bash
evraui init
```

output:

```bash
EvraUI CLI <version>

┌  Create a new project
│
◇  Select a template (Enter to select)
│  ● App (A Next.js 16 with app directory template pre-configured with EvraUI (v3) and Tailwind CSS.)
│  ○ Pages (A Next.js 16 with pages directory template pre-configured with EvraUI (v3) and Tailwind CSS.)
│  ○ Vite (A Vite template pre-configured with EvraUI (v3) and Tailwind CSS.)
│  ○ React Router (A React Router template pre-configured with EvraUI (v3) and Tailwind CSS.)
│
◇  New project name (Enter to skip with default name)
│  my-evraui-app
│
◇  Select a package manager (Enter to select)
│  ● npm
│  ○ yarn
│  ○ pnpm
│  ○ bun
│
◇  Template created successfully!
│
◇  Next steps ───────╮
│                    │
│  cd my-evraui-app  │
│  npm install       │
│                    │
├────────────────────╯
│
└  🚀 Get started with npm run dev
```

### Install

Install `@evraui/react` and `@evraui/styles` in your project, along with peer dependencies that are missing or below the required range. If both packages are already installed, the command prints a confirmation and exits.

```bash
evraui install [options]
```

#### Install Options

- `-p, --packagePath` [string] The path to the package.json file

##### Example

```bash
evraui install
```

Output:

```bash
EvraUI CLI <version>

📦 Packages to be installed:
╭─────────────────────────────────────────────────────────────────────────────╮
│   Package          │   Version        │   Status   │   Docs                 │
│─────────────────────────────────────────────────────────────────────────────│
│   @evraui/react    │   3.0.0          │   stable   │   https://evraui.com   │
│   @evraui/styles   │   3.0.0          │   stable   │   https://evraui.com   │
╰─────────────────────────────────────────────────────────────────────────────╯

╭─────────────── PeerDependencies ────────────────╮
│  react@^19.1.0                     latest       │
│  react-dom@^19.1.0                 latest       │
│  tailwindcss@^4.1.11               latest       │
╰─────────────────────────────────────────────────╯
? Proceed with installation? › - Use arrow-keys. Return to submit.
❯   Yes
    No

✅ @evraui/react and @evraui/styles installed successfully
```

### Upgrade

Upgrade `@evraui/react` and `@evraui/styles` to the latest versions. An installed peer dependency is included only when it is below the range those packages require. When nothing needs upgrading, the command prints `All packages are up to date` and does not prompt.

```bash
evraui upgrade [options]
```

#### Upgrade Options

- `-p, --packagePath` [string] The path to the package.json file

##### Example

```bash
evraui upgrade
```

Output:

```bash
EvraUI CLI <version>

╭──────────────────────────── Upgrade ────────────────────────────╮
│  @evraui/react               ^3.0.0  ->  ^3.1.0                │
│  @evraui/styles              ^3.0.0  ->  ^3.1.0                │
╰─────────────────────────────────────────────────────────────────╯

? Would you like to proceed with the upgrade? › - Use arrow-keys. Return to submit.
❯   Yes
    No

✅ Upgrade complete
```

### Uninstall

Uninstall `@evraui/react` and `@evraui/styles` from your project. Peer dependencies will not be deleted.

```bash
evraui uninstall [options]
```

#### Uninstall Options

- `-p, --packagePath` [string] The path to the package.json file

##### Example

```bash
evraui uninstall
```

Output:

```bash
EvraUI CLI <version>

❗️ Packages slated for uninstallation:
╭──────────────────────────────────────────────────────────────────────────────────────╮
│   Package          │   Version   │   Status   │   Docs                               │
│──────────────────────────────────────────────────────────────────────────────────────│
│   @evraui/react    │   3.0.0     │   stable   │   https://evraui.com                 │
│   @evraui/styles   │   3.0.0     │   stable   │   https://evraui.com                 │
╰──────────────────────────────────────────────────────────────────────────────────────╯
? Confirm uninstallation of these packages: › - Use arrow-keys. Return to submit.
❯   Yes
    No

✅ Successfully uninstalled: @evraui/react, @evraui/styles
```

### List

List the installed EvraUI packages (`@evraui/react`, `@evraui/styles`).

```bash
evraui list [options]
```

#### List Options

- `-p, --packagePath` [string] The path to the package.json file

##### Example

```bash
evraui list
```

Output:

```bash
EvraUI CLI <version>

Installed EvraUI packages:

╭──────────────────────────────────────────────────────────────────────────────────────╮
│   Package          │   Version          │   Status   │   Docs                        │
│──────────────────────────────────────────────────────────────────────────────────────│
│   @evraui/react    │   3.0.0 🚀latest   │   stable   │   https://evraui.com          │
│   @evraui/styles   │   3.0.0 🚀latest   │   stable   │   https://evraui.com          │
╰──────────────────────────────────────────────────────────────────────────────────────╯
```

### Info

Show the API Reference section from the EvraUI React documentation for a component.

```bash
evraui info <component>
```

##### Example

```bash
evraui info button
```

`Button` and `button-group` are accepted as well. The command prints the `API Reference` section from the component page.

### Doc

Show the full documentation page for a EvraUI React component.

```bash
evraui doc <component>
```

##### Example

```bash
evraui doc button
```

`Button` and `button-group` are accepted as well. The command prints the component page as published in the docs.

### Doctor

Check for issues in your project.

```bash
evraui doctor [options]
```

#### Features

> 1. Check whether `@evraui/react` and `@evraui/styles` are installed
> 2. Check peer dependencies resolved from the installed EvraUI packages against their full version ranges; missing optional peers are skipped
> 3. Check whether Node.js meets the CLI's minimum version requirement
> 4. Check whether Tailwind CSS is installed, with Tailwind CSS v4 installation guidance when missing

#### Doctor Options

- `-p, --packagePath` [string] The path to the package.json file

##### Example

```bash
evraui doctor
```

Output:

If there is a problem in your project, the `doctor` command will display the problem information.

```bash
EvraUI CLI <version>

EvraUI CLI: ❌ Your project has 1 issue that requires attention

❗️Issue 1: missingEvraUIPackages

The following EvraUI packages are not installed:
- @evraui/styles

Run `evraui install` to install them.
```

Otherwise, the `doctor` command will display the following message.

```bash
EvraUI CLI <version>

✅ Your project has no detected issues.
```

The command exits with status `1` when it reports an issue, including when the project has no EvraUI packages installed.

### Env

Display debug information about the local environment.

```bash
evraui env
```

##### Example

```bash
evraui env
```

Output:

```bash
EvraUI CLI <version>

Environment Info:
  System:
    OS: macOS 26.3
    CPU: (8) arm64 Apple M1 Pro
  Binaries:
    Node: 26.8.1
    Yarn: 1.22.22
    npm: 11.19.0
    pnpm: 12.5.1
    bun: 1.3.12
  Browsers:
    Safari: 26.3
  npmPackages:
    @evraui/react: 3.2.6
    @evraui/styles: 3.2.6
    react-aria-components: 1.21.1
    tailwindcss: 4.1.11
```

### Design-md

Download the latest EvraUI React or Native design guidance for coding agents. The command saves the published Markdown unchanged, without requiring Git or installed EvraUI packages when a platform is explicitly selected.

```bash
evraui design-md [options]
```

#### Design-md Options

- `--react` Download React design guidance (one platform at a time).
- `--native` Download Native design guidance.
- `--output <file>` Destination path, defaulting to `DESIGN.md` in the current directory. Relative and absolute paths are supported; missing parent directories are created.
- `--json` Print one JSON result without prompts or human-readable logs.

Without platform flags, the command uses the same package and workspace detection as `agents-md`. Only `@evraui/react` selects React; only `evraui-native` selects Native. When both or neither are detected, it prompts interactively. JSON and non-interactive runs require an explicit platform in that case.

Each run replaces the entire destination file without confirmation, including in JSON and non-interactive mode. Local design customizations will be lost on a successful download. Cancelling platform selection or a failed download leaves the existing file unchanged.

```bash
# Detect the platform and save DESIGN.md
evraui design-md

# Explicitly download React guidance
evraui design-md --react

# Save Native guidance to a custom path
evraui design-md --native --output docs/DESIGN.md

# Refresh React guidance from a coding agent or script
evraui design-md --react --json
```

Downloads come directly from [React DESIGN.md](https://evraui.com/react/DESIGN.md) or [Native DESIGN.md](https://evraui.com/native/DESIGN.md), with a fresh request each time. These endpoints must be published before this command can download successfully.

The command only writes the destination file. It prints a suggested reference but does not edit `AGENTS.md`, `CLAUDE.md`, editor rules, or `.gitignore`. Add a reference to your agent instructions, adjusting the path when needed:

```md
Follow [DESIGN.md](./DESIGN.md) for all visual and interaction decisions.
```

JSON success includes `command`, `ok`, `selection`, the absolute `outputFile`, and `sourceUrl`. Failures return `command`, `ok: false`, and `error` with exit code 1.

### Agents-md

Download EvraUI documentation for AI coding agents (Claude, Cursor, etc.). This command downloads the latest documentation from the EvraUI repository and generates an index file that can be injected into markdown files like `AGENTS.md` or `CLAUDE.md` to help AI assistants understand your project's EvraUI setup.

```bash
evraui agents-md [options]
```

#### Features

> 1. Downloads latest EvraUI documentation from the `v3` branch
> 2. Supports React, Native, and Migration (v2→v3) documentation
> 3. Generates a section for the selected library (React, Native, or Migration) in the markdown file
> 4. Automatically adds `.evraui-docs/` to `.gitignore`

#### Agents-md Options

- `--react` [boolean] Include React docs only (one library at a time)
- `--native` [boolean] Include Native docs only
- `--migration` [boolean] Include EvraUI v2 to v3 migration docs only
- `--output <file...>` [string] Target file path(s). Pass more than one path to update several files, for example `AGENTS.md CLAUDE.md`
- `--ssh` [boolean] Use SSH instead of HTTPS for git clone

#### Example

With no library flags, the command checks the project. Only `@evraui/react` selects the React docs, and only `evraui-native` selects the Native docs. It then asks for the output file unless you pass `--output`. When both packages are installed, or neither is, it asks which docs to download.

```bash
evraui agents-md
```

Download React docs to a specific file:

```bash
evraui agents-md --react --output AGENTS.md
```

Download Native docs:

```bash
evraui agents-md --native --output CLAUDE.md
```

Download migration docs (v2→v3):

```bash
evraui agents-md --migration --output AGENTS.md
```

Use SSH for cloning (useful if HTTPS fails):

```bash
evraui agents-md --react --ssh --output AGENTS.md
```

#### How It Works

1. **Downloads Documentation**: Clones the EvraUI repository using git sparse-checkout to download only the documentation files
2. **Generates Index**: Creates a compact index of all documentation files organized by directory
3. **Injects into Markdown**: Injects the index into your specified markdown file (e.g., `AGENTS.md`) with special markers:
   - `<!-- EVRAUI-REACT-AGENTS-MD-START -->` / `<!-- EVRAUI-REACT-AGENTS-MD-END -->` for React docs
   - `<!-- EVRAUI-NATIVE-AGENTS-MD-START -->` / `<!-- EVRAUI-NATIVE-AGENTS-MD-END -->` for Native docs
   - `<!-- EVRAUI-MIGRATION-AGENTS-MD-START -->` / `<!-- EVRAUI-MIGRATION-AGENTS-MD-END -->` for Migration docs
4. **Single library**: Only one of React, Native, or Migration can be selected at a time

#### File Structure

After running the command, you'll have:

```
your-project/
├── .evraui-docs/          # Downloaded documentation (gitignored)
│   ├── react/            # React documentation files (if selected)
│   ├── native/           # Native documentation files (if selected)
│   └── migration/        # Migration docs (v2→v3, if selected)
├── AGENTS.md             # Your markdown file with injected index
└── .gitignore            # Updated to include .evraui-docs/
```

#### Notes

- The command always downloads the latest documentation from the `v3` branch
- Documentation is stored in `.evraui-docs/` which is automatically added to `.gitignore`

### Migrating from NextUI

[`@evraui/codemod`](./packages/codemod/README.md) renames `@nextui-org/*` packages and APIs to `@evraui/*`. It does not upgrade a project to EvraUI v3. For the v3 migration guides, run `evraui agents-md --migration`.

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

## Attribution

EvraUI CLI is based on [HeroUI CLI](https://github.com/heroui-inc/heroui-cli) (Copyright (c) 2024 Next UI). See [NOTICE](./NOTICE) for details.

## License

[MIT](https://github.com/ezhilselvan1109/evraui-cli/blob/main/license)
