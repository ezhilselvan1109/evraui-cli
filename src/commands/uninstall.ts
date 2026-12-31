import type {Command} from 'commander';

import {EVRAUI_PACKAGES_LABEL} from 'src/constants/required';

import {uninstallAction} from '../actions/uninstall-action';

export function registerUninstallCommand(cmd: Command) {
  cmd
    .command('uninstall')
    .description(`Uninstalls ${EVRAUI_PACKAGES_LABEL} from the project`)
    .option('-p, --packagePath [string]', 'Specify the path to the package.json file')
    .action(uninstallAction);
}
