(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const themeIcon = document.querySelector('.theme-icon');
  const themeLabel = document.querySelector('.theme-label');
  const menuButton = document.querySelector('.menu-trigger');
  const navigation = document.querySelector('.nav-links');
  const progress = document.querySelector('.scroll-progress');
  const toast = document.querySelector('.toast');
  const palette = document.querySelector('.command-palette');
  const paletteInput = document.querySelector('.palette-input');
  const paletteList = document.querySelector('.palette-list');
  const paletteTrigger = document.querySelector('.palette-trigger');
  const backToTop = document.querySelector('.back-to-top');
  let toastTimeout;
  let activePaletteItem = 0;
  let paletteCommands = [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let revealObserver = null;
  const pendingRevealElements = new Set();

  const heroTitle = document.querySelector('#hero-title');
  heroTitle.setAttribute('aria-label', 'Muthu Pandi A');
  const wrapHeroCharacters = (node, startIndex = 0) => {
    let index = startIndex;
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const fragment = document.createDocumentFragment();
        [...child.textContent].forEach((character) => {
          const letter = document.createElement('span');
          letter.className = 'hero-char';
          letter.textContent = character === ' ' ? '\u00a0' : character;
          if (!reducedMotion) letter.style.animationDelay = `${80 + index * 12}ms`;
          fragment.append(letter);
          index += 1;
        });
        child.replaceWith(fragment);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        index = wrapHeroCharacters(child, index);
      }
    });
    return index;
  };
  wrapHeroCharacters(heroTitle);

  const sectionCommands = [
    ['Go to introduction', '#hero', 'home introduction'],
    ['Go to highlights', '#highlights', 'education award'],
    ['Go to about', '#about', 'bio learning'],
    ['Go to skills', '#skills', 'tools technology capabilities'],
    ['Go to projects', '#projects', 'work portfolio games utilities'],
    ['Go to achievements', '#achievements', 'milestones hackathon profiles'],
    ['Go to beyond code', '#beyond-code', 'ncc nss sports'],
    ['Go to services', '#services', 'freelance help'],
    ['Go to contact', '#contact', 'email hire freelance'],
    ['Toggle theme', 'theme', 'light dark appearance'],
    ['Copy email', 'copy-email', 'clipboard contact'],
  ];

  function setTheme(theme) {
    const isDark = theme === 'dark';
    root.classList.toggle('dark', isDark);
    themeButton.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
    themeIcon.textContent = isDark ? '☾' : '☀';
    themeLabel.textContent = `${isDark ? 'Dark' : 'Light'} mode`;
    try {
      localStorage.setItem('mp-theme', theme);
    } catch {
      showToast('Theme changed for this visit; browser storage is unavailable.', 'error');
    }
  }

  themeButton.addEventListener('click', () => {
    setTheme(root.classList.contains('dark') ? 'light' : 'dark');
  });

  function showToast(message, kind = 'success') {
    window.clearTimeout(toastTimeout);
    toast.textContent = message;
    toast.dataset.kind = kind;
    toast.classList.add('toast-visible');
    toastTimeout = window.setTimeout(() => toast.classList.remove('toast-visible'), 3200);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('muthupandi212008mp@gmail.com');
      showToast('Email copied to clipboard.');
    } catch {
      showToast('Could not access the clipboard. Use the email link instead.', 'error');
    }
  }

  document.querySelector('.copy-email').addEventListener('click', copyEmail);

  const phoneButton = document.querySelector('.phone-reveal');
  const phoneOutput = document.querySelector('.phone-number');
  let phoneRevealed = false;
  phoneButton.addEventListener('click', () => {
    phoneRevealed = !phoneRevealed;
    phoneOutput.textContent = phoneRevealed ? '+91 96779 39363' : 'Available on request';
    phoneButton.textContent = phoneRevealed ? 'Hide' : 'Reveal';
    phoneButton.setAttribute('aria-expanded', String(phoneRevealed));
  });

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    menuButton.querySelector('span').textContent = isOpen ? '☰' : '×';
    navigation.classList.toggle('nav-links-open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('nav-links-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation menu');
      menuButton.querySelector('span').textContent = '☰';
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation menu');
      menuButton.querySelector('span').textContent = '☰';
      navigation.classList.remove('nav-links-open');
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openPalette();
    }
  });

  const observedSections = ['hero', 'highlights', 'about', 'skills', 'projects', 'achievements', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
      if (visible && visible.target.id !== 'hero') {
        navigation.querySelectorAll('a').forEach((link) => {
          if (link.hash === `#${visible.target.id}`) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      } else if (visible) {
        navigation.querySelectorAll('a').forEach((link) => link.removeAttribute('aria-current'));
      }
    }, { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.2, 0.5, 1] });
    observedSections.forEach((section) => navObserver.observe(section));
  }

  let scrollFrame = 0;
  function updateProgress() {
    window.cancelAnimationFrame(scrollFrame);
    scrollFrame = window.requestAnimationFrame(() => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const value = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
      progress.style.transform = `scaleX(${value})`;
      document.querySelector('.site-header').classList.toggle('is-scrolled', window.scrollY > 18);
      const showBackToTop = window.scrollY > 520 || document.activeElement === backToTop;
      backToTop.classList.toggle('is-visible', showBackToTop);
      backToTop.setAttribute('aria-hidden', String(!showBackToTop));
      backToTop.tabIndex = showBackToTop ? 0 : -1;
      // Catch reveals a fast scroll can pass between observer callbacks.
      if (revealObserver && pendingRevealElements.size) {
        pendingRevealElements.forEach((element) => {
          if (element.closest('[hidden]')) return;
          if (element.getBoundingClientRect().top <= window.innerHeight) {
            element.classList.add('is-visible');
            revealObserver.unobserve(element);
            pendingRevealElements.delete(element);
          }
        });
      }
    });
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));
  backToTop.addEventListener('blur', updateProgress);

  document.querySelectorAll('.section-heading.reveal').forEach((heading) => heading.classList.add('reveal-down'));
  document.querySelectorAll('.about-bio.reveal').forEach((element) => element.classList.add('reveal-left'));
  document.querySelectorAll('.learning-journey.reveal, .contact-form-wrap.reveal').forEach((element) => element.classList.add('reveal-right'));
  document.querySelectorAll('.skills-panel.reveal, .contact-panel.reveal').forEach((element) => element.classList.add('reveal-scale'));
  document.querySelectorAll('.section-heading.reveal > *, .contact-copy > *, .contact-details > *, .contact-form-heading > *, .skill-group, .education-entry, .contact-details, .form-field, .footer-inner, .footer-inner > *').forEach((element) => element.classList.add('reveal'));

  const revealElements = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window && !reducedMotion) {
    revealElements.forEach((element) => {
      if (element.classList.contains('project-card') || element.classList.contains('focus-card') || element.classList.contains('bento-card') || element.classList.contains('achievement-card') || element.classList.contains('life-card') || element.classList.contains('service-card') || element.classList.contains('skill-group') || element.classList.contains('education-entry') || element.parentElement.matches('.section-heading, .contact-copy, .contact-details, .contact-form-heading, .footer-inner')) {
        const siblings = [...element.parentElement.children].filter((child) => child.classList.contains('reveal'));
        element.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(element), 5) * 65}ms`);
      }
    });
    let observer = null;
    try {
      observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            pendingRevealElements.delete(entry.target);
            currentObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -24px 0px', threshold: 0.08 });
      revealElements.forEach((element) => {
        pendingRevealElements.add(element);
        observer.observe(element);
      });
      revealObserver = observer;
      document.body.classList.add('motion-ready');
    } catch (error) {
      observer?.disconnect();
      pendingRevealElements.clear();
      revealElements.forEach((element) => element.classList.add('is-visible'));
      console.error('Scroll reveal initialization failed:', error);
    }
  } else {
    revealElements.forEach((element) => element.classList.add('is-visible'));
  }

  const categoryTimers = new WeakMap();
  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });
      document.querySelectorAll('[data-project-category]').forEach((category) => {
        const shouldHide = filter !== 'all' && category.dataset.projectCategory !== filter;
        window.clearTimeout(categoryTimers.get(category));
        if (shouldHide) {
          category.classList.add('category-leaving');
          categoryTimers.set(category, window.setTimeout(() => {
            category.hidden = true;
            category.classList.remove('category-leaving');
          }, 220));
        } else {
          category.hidden = false;
          category.classList.remove('category-leaving');
          category.classList.remove('category-refresh');
          void category.offsetWidth;
          category.classList.add('category-refresh');
          category.querySelectorAll('.reveal:not(.is-visible)').forEach((element) => revealObserver?.observe(element));
        }
      });
    });
  });

  function renderCommands(query = '') {
    const normalized = query.trim().toLowerCase();
    paletteCommands = sectionCommands.filter(([label, , keywords]) => `${label} ${keywords}`.toLowerCase().includes(normalized));
    activePaletteItem = Math.min(activePaletteItem, Math.max(paletteCommands.length - 1, 0));
    paletteList.replaceChildren();
    if (paletteCommands.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'palette-empty';
      empty.textContent = 'No matching sections or actions.';
      paletteList.append(empty);
      return;
    }
    paletteCommands.forEach(([label, target], index) => {
      const item = document.createElement('button');
      item.className = 'palette-item';
      item.type = 'button';
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', String(index === activePaletteItem));
      item.dataset.target = target;
      item.innerHTML = `${label}<span aria-hidden="true">↵</span>`;
      item.addEventListener('click', () => runCommand(target));
      item.addEventListener('mouseenter', () => selectPaletteItem(index));
      paletteList.append(item);
    });
  }

  function selectPaletteItem(index) {
    activePaletteItem = index;
    paletteList.querySelectorAll('.palette-item').forEach((item, itemIndex) => {
      item.setAttribute('aria-selected', String(itemIndex === activePaletteItem));
    });
  }

  function closePalette() {
    if (palette.open) palette.close();
  }

  function runCommand(target) {
    closePalette();
    if (target === 'theme') {
      setTheme(root.classList.contains('dark') ? 'light' : 'dark');
    } else if (target === 'copy-email') {
      copyEmail();
    } else {
      window.location.hash = target;
    }
  }

  function openPalette() {
    if (palette.open) return;
    paletteInput.value = '';
    renderCommands();
    palette.showModal();
    paletteInput.focus();
  }

  paletteTrigger.addEventListener('click', openPalette);
  document.querySelector('.palette-close').addEventListener('click', closePalette);
  palette.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closePalette();
    }
  });
  palette.addEventListener('click', (event) => {
    if (event.target === palette) closePalette();
  });
  palette.addEventListener('close', () => paletteTrigger.focus());
  paletteInput.addEventListener('input', () => {
    activePaletteItem = 0;
    renderCommands(paletteInput.value);
  });
  paletteInput.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      selectPaletteItem(Math.min(activePaletteItem + 1, paletteCommands.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      selectPaletteItem(Math.max(activePaletteItem - 1, 0));
    } else if (event.key === 'Enter' && paletteCommands[activePaletteItem]) {
      event.preventDefault();
      runCommand(paletteCommands[activePaletteItem][1]);
    }
  });

  const form = document.querySelector('.contact-form');
  const formStatus = form.querySelector('.form-status');
  const fields = [
    { name: 'name', message: 'Please enter your name (at least 2 characters).' },
    { name: 'email', message: 'Please enter a valid email address.' },
    { name: 'subject', message: 'Please enter a subject (at least 3 characters).' },
    { name: 'message', message: 'Please enter a message (at least 10 characters).' },
  ];
  let formSubmitted = false;

  function validateField(fieldDefinition) {
    const field = form.elements.namedItem(fieldDefinition.name);
    const error = document.getElementById(`${fieldDefinition.name}-error`);
    const value = field.value.trim();
    let valid = value.length >= (fieldDefinition.name === 'name' ? 2 : fieldDefinition.name === 'subject' ? 3 : fieldDefinition.name === 'message' ? 10 : 1);
    let message = valid ? '' : fieldDefinition.message;
    if (fieldDefinition.name === 'email' && valid) {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!valid) message = fieldDefinition.message;
    }
    field.setAttribute('aria-invalid', String(!valid));
    error.textContent = message;
    return valid;
  }

  fields.forEach((fieldDefinition) => {
    form.elements.namedItem(fieldDefinition.name).addEventListener('input', () => {
      if (formSubmitted) validateField(fieldDefinition);
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    formSubmitted = true;
    const valid = fields.map(validateField).every(Boolean);
    if (!valid) {
      formStatus.textContent = 'Please review the highlighted fields.';
      formStatus.dataset.kind = 'error';
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    const endpoint = form.dataset.endpoint.trim();
    if (!endpoint) {
      formStatus.textContent = 'No message was sent. The form delivery service is not connected yet; please use the email link above.';
      formStatus.dataset.kind = 'error';
      return;
    }
    let endpointUrl;
    try {
      endpointUrl = new URL(endpoint);
    } catch {
      formStatus.textContent = 'No message was sent. The configured form endpoint is invalid.';
      formStatus.dataset.kind = 'error';
      return;
    }
    if (endpointUrl.protocol !== 'https:') {
      formStatus.textContent = 'No message was sent. The form endpoint must use HTTPS.';
      formStatus.dataset.kind = 'error';
      return;
    }
    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = 'Sending…';
    formStatus.textContent = 'Sending your message…';
    formStatus.dataset.kind = 'pending';
    try {
      const response = await fetch(endpointUrl.href, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(`Contact service returned ${response.status}.`);
      form.reset();
      formSubmitted = false;
      fields.forEach(({ name }) => {
        form.elements.namedItem(name).removeAttribute('aria-invalid');
        document.getElementById(`${name}-error`).textContent = '';
      });
      formStatus.textContent = 'Thanks for reaching out. Your message has been sent.';
      formStatus.dataset.kind = 'success';
    } catch (error) {
      console.error('Contact form submission failed:', error);
      formStatus.textContent = 'We could not send your message. Please try again or use the email link above.';
      formStatus.dataset.kind = 'error';
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = 'Send message <span aria-hidden="true">↗</span>';
    }
  });

  document.getElementById('current-year').textContent = String(new Date().getFullYear());
  setTheme(root.classList.contains('dark') ? 'dark' : 'light');
})();
