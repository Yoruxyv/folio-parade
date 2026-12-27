export type State = 'valid' | 'duplicate' | 'corrected';
export interface Recording {
  label: string;
  input: string;
  mark?: string; // Underline the last occurrence in the input.
  output: string;
  exit: number;
  note: string;
  command?: string; // Override the version command if the invocation changes.
}
export interface Release {
  id: string;
  version: string;
  file: string; // Sample filename, also used for the plain-text download.
  command: string;
  setup: string;
  install: string;
  binary?: string; // Optional local demo file under public/assets
  reference: { title: string; body: string }[];
  cases: Record<State, Recording>;
}

export const releases: Release[] = [
  {
    id: 'v2', version: '2.1.0', file: 'sales.csv',
    command: 'node rowmark-2.mjs sales.csv',
    setup: 'Use Node.js 22 or later. Save the script and the selected CSV in the same folder. Open a terminal there and check the version before using the command above.',
    install: 'node rowmark-2.mjs --version',
    binary: 'rowmark-2.mjs',
    reference: [
      { title: 'What gets checked?', body: 'The first line of a UTF-8 file. Rowmark trims spaces and lowercases each name before comparing it. Tax and tax count as the same name. Version 1 compares case exactly.' },
      { title: 'Which files work?', body: 'Use unquoted headers separated by commas. Empty names and quoted headers are unsupported. The script reads the file into memory and skips validation of the data rows. It never writes to your file.' },
      { title: 'What do the exit codes mean?', body: '0 means all headers are unique. 1 means the file could not be read, the header format is unsupported or an argument is missing. 2 reports the first duplicate on standard error. Columns start at 1.' },
    ],
    cases: {
      valid: {
        label: 'Clean file', input: 'item,net,tax\nDesk,80,16\nLamp,30,6',
        output: 'OK · 3 unique headers', exit: 0,
        note: 'Each column has its own name. The first line passes the check.',
      },
      duplicate: {
        label: 'Duplicate header', input: 'item,net,net\nDesk,80,16\nLamp,30,6', mark: 'net',
        output: 'E02 · duplicate "net"\nLine 1, columns 2 and 3', exit: 2,
        note: 'Column 3 repeats “net” from column 2. Rename the third header to “tax” and keep both data rows.',
      },
      corrected: {
        label: 'Corrected input', input: 'item,net,tax\nDesk,80,16\nLamp,30,6', mark: 'tax',
        output: 'OK · 3 unique headers', exit: 0,
        note: 'Only the third header changed, from “net” to “tax”. All three names are now distinct.',
      },
    },
  },
  {
    id: 'v1', version: '1.4.0', file: 'sales.csv',
    command: 'node rowmark-1.mjs sales.csv',
    setup: 'Use Node.js 22 or later. Save the script and the selected CSV together. Open a terminal in that folder and confirm the version with the command below.',
    install: 'node rowmark-1.mjs --version',
    binary: 'rowmark-1.mjs',
    reference: [
      { title: 'What gets checked?', body: 'The first line of a UTF-8 file. This version trims spaces but distinguishes Tax from tax. Use version 2 if your importer ignores case or you need both column numbers.' },
      { title: 'Which files work?', body: 'Use unquoted, nonempty headers separated by commas. The script reads the file into memory and does not inspect the data rows or edit the file.' },
      { title: 'What do the exit codes mean?', body: '0 means unique names. 1 means an unreadable file, missing argument or unsupported header format. 2 reports a repeated name on standard error.' },
    ],
    cases: {
      valid: {
        label: 'Clean file', input: 'item,net,tax\nDesk,80,16\nLamp,30,6',
        output: 'PASS · 3 distinct fields', exit: 0,
        note: 'All three headers are distinct. This version treats uppercase and lowercase as different.',
      },
      duplicate: {
        label: 'Duplicate header', input: 'item,net,net\nDesk,80,16\nLamp,30,6', mark: 'net',
        output: 'Repeated field "net"', exit: 2,
        note: 'Version 1 gives the name only. Find the second “net” on line 1 and change it to “tax”.',
      },
      corrected: {
        label: 'Corrected input', input: 'item,net,tax\nDesk,80,16\nLamp,30,6', mark: 'tax',
        output: 'PASS · 3 distinct fields', exit: 0,
        note: 'The third field is now “tax”. Run the same command to verify the repair.',
      },
    },
  },
];
