// In a real portfolio every event needs a public URL. See profile.ts.
export type Step = 'Proposal' | 'Review' | 'Revision' | 'Report' | 'Merge' | 'Release';
export interface Event {
  id: string;
  step: Step;
  date: string;
  by: string;
  text: string;
  source: string;
  url?: string;
}
export interface Contribution {
  id: string;
  repository: string;
  role: string;
  title: string;
  part: string;
  correction?: { prefix?: string; from: string; to: string; suffix?: string };
  events: Event[];
}

export const contributions: Contribution[] = [
  {
    id: 'archive', repository: 'Foliofox / Editor', role: 'Copy reviewer',
    title: 'The draft was still there.',
    part: 'I flagged a menu label that suggested permanent deletion. Ivo renamed the action and linked the confirmation to the archive.',
    correction: { from: 'Delete', to: 'Archive', suffix: 'draft' },
    events: [
      { id: 'initial', step: 'Proposal', by: 'Ivo Lin', date: '2026-06-09', source: 'Patch #218 · first draft',
        text: 'The new “Delete draft” action moves a document out of the sidebar. Its contents stay in the archive.' },
      { id: 'verb', step: 'Review', by: 'Mara Bell', date: '2026-06-10', source: 'Review #218 · note 4',
        text: 'Could we say “Archive draft” here? Delete suggests the text is gone. Please also tell the writer where to find it again.' },
      { id: 'change', step: 'Revision', by: 'Ivo Lin', date: '2026-06-12', source: 'Patch #218 · revision 2',
        text: 'Changed the label to “Archive draft”. The confirmation now reads “Draft archived” with a link to the archive.' },
      { id: 'accepted', step: 'Merge', by: 'Nessa Park', date: '2026-06-14', source: 'Merge #218',
        text: 'Merged revision 2 into main after checking that the archive link returns to the saved draft.' },
    ],
  },
  {
    id: 'departure', repository: 'Waytable / Locales', role: 'Translator',
    title: 'The time the train leaves.',
    part: 'I corrected the English caption for the outbound timetable. The language review is complete. The project has yet to confirm a merge.',
    correction: { from: 'Arrives', to: 'Departs', suffix: 'at 18:02' },
    events: [
      { id: 'caption', step: 'Proposal', by: 'Mara Bell', date: '2026-04-23', source: 'Translation #74 · en',
        text: 'The outbound row for platform 3 still reads “Arrives at 18:02”. I changed the verb to “Departs” to match the departure field.' },
      { id: 'language', step: 'Review', by: 'Pia Rios', date: '2026-04-25', source: 'Review #74',
        text: 'Compared the timetable with the English station view. “Departs at 18:02” now refers to the same outbound service in both views.' },
    ],
  },
  {
    id: 'focus', repository: 'Mica / Notebook', role: 'Patch author',
    title: 'Return the cursor to the right line.',
    part: 'I fixed the focus jump after closing a footnote and wrote a keyboard regression test. Jo isolated the failure in a two-note document.',
    events: [
      { id: 'bug', step: 'Report', by: 'Jo Mensah', date: '2026-02-02', source: 'Issue #86',
        text: 'Opening the second footnote and pressing Escape returns the cursor to the first line of the page.' },
      { id: 'patch', step: 'Proposal', by: 'Mara Bell', date: '2026-02-04', source: 'Patch #91',
        text: 'Store the invoking link when the footnote opens. On Escape, return focus to that link if it still exists.' },
      { id: 'test', step: 'Review', by: 'Eda Voss', date: '2026-02-05', source: 'Review #91',
        text: 'Please test Escape after moving between the two notes as well. The second link should receive focus.' },
      { id: 'fixture', step: 'Revision', by: 'Mara Bell', date: '2026-02-06', source: 'Patch #91 · test 2',
        text: 'Added a two-note fixture and checked the active link after each Escape.' },
      { id: 'main', step: 'Merge', by: 'Ilan Ray', date: '2026-02-07', source: 'Merge #91',
        text: 'Merged the focus fix and keyboard test into main.' },
      { id: 'published', step: 'Release', by: 'Ilan Ray', date: '2026-02-19', source: 'Release 3.2.1',
        text: 'Version 3.2.1 includes patch #91. Closing a footnote returns focus to its link.' },
    ],
  },
];
