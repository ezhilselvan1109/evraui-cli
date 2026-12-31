import {getCommandDescAndLog} from '@helpers/utils';
import {Command} from 'commander';

import pkg from '../package.json';

import {codemodAction} from './actions/codemod-action';
import {migrateAction} from './actions/migrate-action';
import {handleCodemodParseError, runCodemodPreAction} from './program';
import {codemods} from './types';

const evraui = new Command();

evraui
  .name(pkg.name)
  .usage('[command]')
  .description(getCommandDescAndLog(`\nEvraUI Codemod v${pkg.version}\n`, pkg.description))
  .version(pkg.version, '-v, --version', 'Output the current version')
  .helpOption('-h, --help', 'Display help for command')
  .argument('[codemod]', `Specify which codemod to run\nCodemods: ${codemods.join(', ')}`)
  .allowUnknownOption()
  .option('-d, --debug', 'Enable debug mode')
  .option('-f, --format', 'Format the affected files with Prettier')
  .action(codemodAction);

evraui
  .command('migrate')
  .description('Migrates your codebase to use the evraui')
  .argument('[projectPath]', 'Path to the project to migrate')
  .action(migrateAction);

evraui.hook('preAction', async (command) => {
  await runCodemodPreAction(command);
});

evraui.parseAsync(process.argv).catch(async (reason) => {
  await handleCodemodParseError(reason);
});
