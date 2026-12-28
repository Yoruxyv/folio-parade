const stage = document.querySelector<HTMLElement>('[data-poster]');
if (stage) {
  const picks = Array.from(stage.querySelectorAll<HTMLAnchorElement>('[data-project]'));
  const panels = Array.from(stage.querySelectorAll<HTMLElement>('[data-panel]'));
  const status = stage.querySelector<HTMLElement>('[role=status]')!;
  const echo = stage.querySelector<HTMLElement>('[data-echo]')!;
  let active = 0;
  let lastCut = -Infinity;
  stage.classList.add('ready');

  function select(index: number, save = true, animate = true) {
    if (!stage || index < 0 || index === active) return;
    const target = picks[index];
    const focused = document.activeElement;
    const control = focused?.closest('[data-next]') ? '[data-next]' :
                    focused?.closest('[data-prev]') ? '[data-prev]' :
                    focused?.closest('[data-case]') ? '[data-case]' : null;
    const title = target.dataset.title!;
    stage.classList.remove('cutting', 'comparing');
    stage.dataset.reverse = String(index < active);
    picks[active].removeAttribute('aria-current');
    target.setAttribute('aria-current', 'true');
    panels[active].hidden = true;
    panels[index].hidden = false;
    active = index;
    if (save) history.pushState(null, '', '#work-' + target.dataset.project);
    if (control) panels[index].querySelector<HTMLElement>(control)?.focus({ preventScroll: true });
    if (focused?.closest('[data-swap]')) target.focus({ preventScroll: true });
    if (animate) {
      echo.textContent = title;
      const letters = target.querySelector<HTMLElement>('.type')!;
      echo.style.setProperty('--length', letters.style.getPropertyValue('--length'));
      status.textContent = title + '. ' + panels[index].querySelector('.words')?.textContent;
      // Rewind the cut, but skip the big title when comparing works rapidly.
      const now = performance.now();
      void stage.offsetWidth;
      stage.classList.add(now - lastCut < 670 ? 'comparing' : 'cutting');
      lastCut = now;
    }
  }

  function sync(animate = true) {
    const hash = location.hash;
    if (!hash) select(0, false, animate);
    else select(picks.findIndex(p => hash === '#work-' + p.dataset.project), false, animate);
  }

  function revealProof() {
    if (!stage) return;
    const art = panels[active].querySelector<HTMLElement>('.art')!;
    if (art.getBoundingClientRect().top < -8) stage.scrollIntoView({ block: 'start' });
  }

  picks.forEach((pick, index) => {
    pick.addEventListener('click', (event) => {
      if (index === active || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button) return;
      event.preventDefault();
      select(index);
      revealProof();
    });
    pick.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.shiftKey || event.metaKey || picks.length < 2) return;
      const delta = ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 :
                    ['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : 0;
      if (!delta) return;
      event.preventDefault();
      const next = (index + picks.length + delta) % picks.length;
      select(next);
      picks[next].focus();
    });
  });
  stage.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLElement>('button');
    if (button?.matches('[data-swap]')) {
      const changed = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(changed));
      status.textContent = changed ? 'Cobalt and turquoise inks on ivory paper.' : 'Black and red inks on ivory paper.';
    } else if (button?.matches('[data-next], [data-prev]')) {
      select((active + picks.length + (button.hasAttribute('data-next') ? 1 : -1)) % picks.length);
    }
  });
  sync(false);
  window.addEventListener('hashchange', () => sync());
  window.addEventListener('pageshow', () => sync(false));
}
