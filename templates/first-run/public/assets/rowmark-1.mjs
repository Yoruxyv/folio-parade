// Rowmark 1.4.0 • MIT • 2026 Portfolio Prototypes contributors
// A deliberately narrow header check for unquoted, comma-delimited text.
import { readFileSync } from 'node:fs';

const arg = process.argv[2];
if (arg === '--version') {
  console.log('1.4.0');
} else if (!arg || process.argv.length !== 3) {
  console.error('Usage: node rowmark-1.mjs sales.csv');
  process.exitCode = 1;
} else {
  try {
    const header = readFileSync(arg, 'utf8').split(/[\r\n]/, 1)[0];
    const fields = header.split(',').map(name => name.trim());
    if (header.includes('"') || fields.includes('')) {
      console.error('Expected unquoted, nonempty headers');
      process.exitCode = 1;
    } else {
      const i = fields.findIndex((name, index) => fields.indexOf(name) < index);
      if (i === -1) console.log('PASS · ' + fields.length + ' distinct fields');
      else {
        console.error('Repeated field "' + fields[i] + '"');
        process.exitCode = 2;
      }
    }
  } catch {
    console.error('Cannot read file');
    process.exitCode = 1;
  }
}
