/* Optional enhancements. All page content and navigation also work without JS. */
(() => {
  'use strict';
  const search = document.querySelector('#publication-search');
  if (search) {
    document.querySelector('.search-field').hidden = false;
    const publications = Array.from(document.querySelectorAll('.publication'));
    const sections = Array.from(document.querySelectorAll('.publication-year'));
    const navLinks = Array.from(document.querySelectorAll('.year-nav a'));
    const searchableText = publications.map(paper => paper.textContent.toLocaleLowerCase());
    const filter = () => {
      const words = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
      let visible = 0;
      publications.forEach((paper, index) => {
        paper.hidden = !words.every(word => searchableText[index].includes(word));
        if (!paper.hidden) visible++;
      });
      sections.forEach(section => {
        const matching = section.querySelectorAll('.publication:not([hidden])').length;
        section.hidden = matching === 0;
        section.querySelector('.year-heading > span').textContent = `${matching} ${matching === 1 ? 'Publication' : 'Publications'}`;
      });
      navLinks.forEach(anchor => {
        const section = document.getElementById(anchor.hash.slice(1));
        anchor.hidden = section.hidden;
      });
      document.querySelector('.publication-count').textContent = words.length ? `${visible} of ${publications.length} publications` : `${publications.length} publications`;
      document.querySelector('.empty-state').hidden = visible !== 0;
      updateYear();
    };
    const updateYear = () => {
      const visibleSections = sections.filter(section => !section.hidden);
      let active = visibleSections[0];
      for (const section of visibleSections) {
        if (section.getBoundingClientRect().top <= 165) active = section;
      }
      navLinks.forEach(anchor => {
        if (active && anchor.hash === `#${active.id}`) anchor.setAttribute('aria-current', 'location');
        else anchor.removeAttribute('aria-current');
      });
    };
    search.addEventListener('input', filter);
    document.querySelector('#clear-search').addEventListener('click', () => {
      search.value = '';
      filter();
      search.focus();
    });
    let scheduled = false;
    window.addEventListener('scroll', () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(() => { updateYear(); scheduled = false; });
      }
    }, { passive: true });
    filter();
  }

  const dialog = document.querySelector('.image-dialog');
  if (dialog && typeof dialog.showModal === 'function') {
    let trigger = null;
    document.querySelectorAll('[data-image]').forEach(button => {
      button.addEventListener('click', () => {
        trigger = button;
        const image = dialog.querySelector('.dialog-image');
        image.src = button.dataset.image;
        image.alt = button.dataset.caption;
        dialog.querySelector('#figure-caption').textContent = button.dataset.caption;
        dialog.showModal();
        document.body.classList.add('dialog-open');
        dialog.querySelector('.dialog-close').focus();
      });
    });
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      if (trigger) trigger.focus({ preventScroll: true });
    });
  } else {
    document.querySelectorAll('[data-image]').forEach(button => {
      button.addEventListener('click', () => window.open(button.dataset.image, '_blank', 'noopener'));
    });
  }
})();
