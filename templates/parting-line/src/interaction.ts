// Each fragment is a real static destination. Back and Forward choose the same
// record without a private route table or remounting the page.
const articles = [...document.querySelectorAll<HTMLElement>('[data-work]')];
const choices = [...document.querySelectorAll<HTMLAnchorElement>('[data-project]')];
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const rail = document.querySelector<HTMLElement>('.numbers')!;
const browserTitle = document.title;
let current: HTMLElement | undefined;
let rootLink: HTMLAnchorElement | undefined;

function assemble(panel: HTMLElement, open: boolean) {
  const trigger = panel.querySelector<HTMLButtonElement>('[data-extract]')!;
  trigger.setAttribute('aria-expanded', String(open));
  trigger.querySelector('span')!.textContent = open ? 'Reassemble' : 'Show my part';
  panel.toggleAttribute('data-open', open);
  panel.querySelector<HTMLElement>('[data-part]')!.hidden = !open;
  panel.querySelector<HTMLElement>('.intro')!.hidden = open;
}

for (const panel of articles) {
  assemble(panel, false);
  const trigger = panel.querySelector<HTMLButtonElement>('[data-extract]')!;
  trigger.hidden = false;
  trigger.addEventListener('click', event => {
    assemble(panel, !panel.hasAttribute('data-open'));
    // The contribution can wrap to another line on a narrow screen.
    if (event.detail === 0 && document.activeElement === trigger) {
      trigger.scrollIntoView({ block: 'nearest' });
    }
  });
}

function show(first = false) {
  const target = document.getElementById(location.hash.slice(1));
  const selected = target?.closest<HTMLElement>('[data-work]') || (location.hash ? current : undefined) || articles[0];
  const change = selected !== current;
  if (change) {
    for (const panel of articles) panel.hidden = panel !== selected;
    if (current) assemble(current, false);
    current = selected;
    let active: HTMLAnchorElement | undefined;
    for (const link of choices) {
      if (link.hash === '#' + selected.id) {
        link.setAttribute('aria-current', 'true');
        active = link;
      } else link.removeAttribute('aria-current');
    }
    if (active) {
      rail.scrollLeft = active.offsetLeft - (rail.clientWidth - active.clientWidth) / 2;
      rail.scrollTop = active.offsetTop - (rail.clientHeight - active.clientHeight) / 2;
    }
    document.title = selected.querySelector('h2')!.textContent + ' — ' + browserTitle;
    selected.classList.toggle('enter', !first && !motion.matches);
  }
  // Back to the fragment-free entry has no target to focus. Restore the
  // actual link used there, including the link inside the open coupling.
  if (!location.hash && rootLink) {
    const origin = rootLink.getClientRects().length && getComputedStyle(rootLink).visibility === 'visible'
      ? rootLink : selected.querySelector<HTMLButtonElement>('[data-extract]')!;
    origin.focus({ preventScroll: true });
    origin.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  if (target?.id === selected.id + '-part') assemble(selected, true);
  if (target === selected || target?.id === selected.id + '-part') {
    window.scrollTo(0,0);
    if (!first) selected.querySelector('h2')!.focus({ preventScroll: true });
  } else if (target && (first || change || selected.contains(target))) {
    if (target instanceof HTMLDetailsElement) {
      target.open = true;
      if (!first) target.querySelector('summary')?.focus({ preventScroll: true });
    }
    target.scrollIntoView({ block: 'start' });
    if (!first && target.hasAttribute('tabindex')) target.focus({ preventScroll: true });
  }
}

show(true);
window.addEventListener('hashchange', () => show());
for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
  // Clicking a link to the current fragment does not fire hashchange.
  link.addEventListener('click', e => {
    if (e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return;
    if (!location.hash) rootLink = link;
    if (link.hash === location.hash) {
      e.preventDefault();
      const target = document.getElementById(link.hash.slice(1));
      if (target && !target.closest('[data-work]')) target.scrollIntoView();
      else show();
    }
  });
}
