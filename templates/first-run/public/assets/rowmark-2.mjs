// Rowmark 2.1.0 • MIT • 2026 Portfolio Prototypes contributors
// A deliberately narrow header check for unquoted, comma-delimited text.
import { readFileSync } from 'node:fs';

const arg = process.argv[2];
if (arg === '--version') {
  console.log('2.1.0');
} else if (!arg || process.argv.length !== 3) {
  console.error('Usage: node rowmark-2.mjs sales.csv');
  process.exitCode = 1;
} else {
  try {
    const header = readFileSync(arg, 'utf8').split(/[\r\n]/, 1)[0];
    const fields = header.split(',').map(name => name.trim().toLowerCase());
    if (header.includes('"') || fields.includes('')) {
      console.error('Expected unquoted, nonempty headers');
      process.exitCode = 1;
    } else {
      const i = fields.findIndex((name, index) => fields.indexOf(name) < index);
      if (i === -1) console.log('OK · ' + fields.length + ' unique headers');
      else {
        console.error('E02 · duplicate "' + fields[i] + '"\nLine 1, columns ' + (fields.indexOf(fields[i]) + 1) + ' and ' + (i + 1));
        process.exitCode = 2;
      }
    }
  } catch {
    console.error('Cannot read file');
    process.exitCode = 1;
  }
}
