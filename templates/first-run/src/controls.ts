const all = <T extends HTMLElement = HTMLElement>(selector: string) => Array.from(document.querySelectorAll<T>(selector));
const releases = all('[data-release]');
const notice = document.querySelector<HTMLElement>('#notice')!;
const firstRecording = (group: HTMLElement) =>
  group.querySelector<HTMLElement>('article[data-initial]') ?? group.querySelector('article')!;
let active = firstRecording(releases[0]);
const wrap = document.querySelector<HTMLInputElement>('#wrap')!;
const syncWrap = () => document.body.classList.toggle('unwrapped', !wrap.checked);
wrap.addEventListener('change', syncWrap);

// One anchor selects the whole recording, including its setup and downloads.
function render() {
  const target = document.getElementById(location.hash.slice(1));
  const release = target?.closest<HTMLElement>('[data-release]') ?? (location.hash ? active.parentElement! : releases[0]);
  active = target?.matches('article') ? target
    : release.contains(active) && location.hash ? active
    : firstRecording(release);
  const state = active.dataset.state!;
  const version = release.dataset.release!;
  for (const group of releases) group.hidden = group !== release;
  for (const article of all('article')) article.hidden = article !== active;
  for (const file of all('[data-download]')) file.hidden = file.dataset.download !== state;
  for (const a of all<HTMLAnchorElement>('[data-version],[data-choice]')) {
    if (a.dataset.version) a.href = '#' + a.dataset.version + '-' + state;
    if (a.dataset.version === version || a.dataset.choice === state) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  }
  for (const jump of all<HTMLAnchorElement>('[data-jump]')) jump.href = '#' + version + '-' + jump.dataset.jump;
  notice.textContent = active.querySelector('h2')!.textContent + '. ' + active.querySelector('.action p')!.textContent;
}

document.documentElement.classList.add('enhanced');
render();
syncWrap();
if (location.hash && document.getElementById(location.hash.slice(1)) === active) {
  // Keep the switch and context above a deep-linked recording.
  active.scrollIntoView({block:'nearest'});
}
window.addEventListener('hashchange', render);
window.addEventListener('pageshow', () => { render(); syncWrap(); });
for (const link of all<HTMLAnchorElement>('a[data-case]')) {
  link.addEventListener('click', event => {
    if (event.button || event.altKey || event.ctrlKey || event.shiftKey || event.metaKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) {
      try { history.pushState(null, '', link.hash); }
      catch { location.hash = link.hash; }
    }
    document.documentElement.classList.add('changed');
    const next = link.classList.contains('proceed');
    render();
    if (next) {
      active.focus({preventScroll:true});
      if (active.getBoundingClientRect().top < 0) active.scrollIntoView({block:'start'});
    }
  });
}
for (const button of all<HTMLButtonElement>('[data-copy]')) {
  const label = button.querySelector('span')!;
  const code = button.closest('.payload')!.querySelector('code')!;
  let restore: number;
  button.addEventListener('click', async () => {
    clearTimeout(restore);
    try {
      await navigator.clipboard.writeText(code.textContent!);
      label.textContent = 'Copied';
      notice.textContent = 'Copied to clipboard.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      label.textContent = 'Selected';
      notice.textContent = 'Text selected. Use your device’s copy command.';
    }
    restore = window.setTimeout(() => {label.textContent = 'Copy';}, 2200);
  });
}
