/**
 * CARMELO PINIZZOTTO - ANTIGRAVITY 2.0
 * Multi-Page Interactive JS Controller
 */

(() => {
  'use strict';

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  const prefersReducedMotion = () => Boolean(reducedMotionQuery && reducedMotionQuery.matches);

  let toastTimer = null;

  const ensureToastElement = () => {
    let toast = document.getElementById('toast');
    if (toast) {
      let msgEl = document.getElementById('toast-message');
      if (!msgEl) {
        msgEl = document.createElement('span');
        msgEl.id = 'toast-message';
        toast.appendChild(msgEl);
      }
      return { toast, toastMessage: msgEl };
    }

    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');

    const icon = document.createElement('i');
    icon.className = 'fa-solid fa-circle-check';
    icon.setAttribute('aria-hidden', 'true');

    const msgEl = document.createElement('span');
    msgEl.id = 'toast-message';

    toast.appendChild(icon);
    toast.appendChild(msgEl);
    document.body.appendChild(toast);
    return { toast, toastMessage: msgEl };
  };

  const showToast = (message) => {
    if (!document.body) return;
    const { toast, toastMessage } = ensureToastElement();
    toastMessage.textContent = String(message || '');
    toast.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  };

  window.AntigravityUI = {
    showToast,
    prefersReducedMotion
  };

  // Progressive enhancement: hide [data-reveal] only when animations are allowed and supported
  const canAnimateReveal = !prefersReducedMotion() && ('IntersectionObserver' in window);
  if (canAnimateReveal) {
    document.documentElement.classList.add('js-anim-ready');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const copyButtons = document.querySelectorAll('.copy-btn[data-copy]');
    const contactForm = document.getElementById('quick-contact-form');
    const mainEl = document.querySelector('main');

    // 1. Navbar Scroll Effect
    const handleScroll = () => {
      if (!navbar) return;
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // 2. Accessible Mobile Menu Toggle
    const setMenuState = (isOpen) => {
      if (!menuToggle || !navMenu) return;
      navMenu.classList.toggle('active', isOpen);
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'
      );

      const icon = menuToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-xmark', isOpen);
        icon.classList.toggle('fa-bars', !isOpen);
      }
    };

    if (menuToggle && navMenu) {
      menuToggle.addEventListener('click', () => {
        const nextOpen = !navMenu.classList.contains('active');
        setMenuState(nextOpen);
      });

      navLinks.forEach((link) => {
        link.addEventListener('click', () => {
          setMenuState(false);
        });
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
          setMenuState(false);
          menuToggle.focus();
        }
      });
    }

    // 3. Numeric Count-Up Helper
    const animateCounter = (el) => {
      if (!el || el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';

      const target = Number.parseInt(el.getAttribute('data-count'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      if (Number.isNaN(target)) return;

      if (prefersReducedMotion()) {
        el.textContent = `${target}${suffix}`;
        return;
      }

      const durationMs = 700;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = `${current}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = `${target}${suffix}`;
        }
      };

      requestAnimationFrame(step);
    };

    // 4. Safe Scroll-Reveal Controller
    const revealElements = Array.from(document.querySelectorAll('[data-reveal]'));
    const statCounters = Array.from(document.querySelectorAll('.stat-number[data-count]'));

    const revealElement = (el) => {
      if (!el || el.classList.contains('is-revealed')) return;
      el.classList.add('is-revealed');
      if (el.matches('.stat-number[data-count]')) {
        animateCounter(el);
      }
      el.querySelectorAll('.stat-number[data-count]').forEach(animateCounter);
    };

    const isInOrAboveViewport = (el) => {
      const rect = el.getBoundingClientRect();
      return rect.top <= window.innerHeight * 0.98;
    };

    const isAtPageBottom = () => {
      return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    };

    if (!canAnimateReveal) {
      revealElements.forEach(revealElement);
      statCounters.forEach(animateCounter);
    } else {
      let revealObserver = null;

      const checkVisibleReveals = () => {
        const atBottom = isAtPageBottom();
        revealElements.forEach((el) => {
          if (el.classList.contains('is-revealed')) return;
          if (atBottom || isInOrAboveViewport(el)) {
            revealElement(el);
            if (revealObserver) revealObserver.unobserve(el);
          }
        });
      };

      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealElement(entry.target);
              revealObserver.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.06,
          rootMargin: '0px 0px -30px 0px'
        }
      );

      // Reveal immediately visible / above-fold elements, observe the rest
      revealElements.forEach((el) => {
        if (isInOrAboveViewport(el)) {
          revealElement(el);
        } else {
          revealObserver.observe(el);
        }
      });

      window.addEventListener('scroll', checkVisibleReveals, { passive: true });
      window.addEventListener('resize', checkVisibleReveals, { passive: true });
    }

    // Respond dynamically if user enables prefers-reduced-motion while page is open
    if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', (e) => {
        if (e.matches) {
          document.documentElement.classList.remove('js-anim-ready');
          revealElements.forEach(revealElement);
          statCounters.forEach(animateCounter);
          if (mainEl) mainEl.classList.remove('is-leaving');
        }
      });
    }

    // 5. Measured Page-Leave Transition (safe for http(s) and file://)
    const normalizePagePath = (pathname) => {
      let clean = pathname || '/';
      if (clean.endsWith('/')) {
        clean += 'index.html';
      }
      return clean;
    };

    const getComparablePageKey = (urlObj) => {
      const normalizedPath = normalizePagePath(urlObj.pathname);
      if (urlObj.protocol === 'file:') {
        return `file:${normalizedPath}`;
      }
      return `${urlObj.protocol}//${urlObj.host}${normalizedPath}`;
    };

    document.addEventListener('click', (event) => {
      if (prefersReducedMotion() || !mainEl) return;
      if (event.defaultPrevented) return;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const link = event.target.closest('a[href]');
      if (!link) return;
      if (link.hasAttribute('download')) return;
      const targetAttr = (link.getAttribute('target') || '').trim().toLowerCase();
      if (targetAttr && targetAttr !== '_self') return;

      const rawHref = (link.getAttribute('href') || '').trim();
      if (
        !rawHref ||
        rawHref.startsWith('#') ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:') ||
        rawHref.startsWith('javascript:')
      ) {
        return;
      }

      let targetUrl;
      let currentUrl;
      try {
        targetUrl = new URL(rawHref, window.location.href);
        currentUrl = new URL(window.location.href);
      } catch (_err) {
        return;
      }

      if (targetUrl.protocol !== currentUrl.protocol) return;
      if (targetUrl.protocol !== 'file:' && targetUrl.host !== currentUrl.host) return;
      if (!targetUrl.pathname.toLowerCase().endsWith('.html') && !targetUrl.pathname.endsWith('/')) {
        return;
      }

      // Skip same-page links (including hash links to the current page)
      if (getComparablePageKey(targetUrl) === getComparablePageKey(currentUrl)) {
        return;
      }

      event.preventDefault();
      mainEl.classList.add('is-leaving');
      setTimeout(() => {
        window.location.href = targetUrl.href;
      }, 150);
    });

    // Ensure bfcache Back/Forward restores visible state
    window.addEventListener('pageshow', () => {
      if (mainEl) mainEl.classList.remove('is-leaving');
    });

    // 6. Copy to Clipboard Utility with Toast
    const fallbackCopyText = (text) => {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch (_err) {
        copied = false;
      }
      document.body.removeChild(textarea);
      return copied;
    };

    copyButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const textToCopy = btn.getAttribute('data-copy');
        if (!textToCopy) return;

        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(textToCopy).catch(() => {
            fallbackCopyText(textToCopy);
          });
        } else {
          fallbackCopyText(textToCopy);
        }

        showToast(`Copiato: ${textToCopy}`);
      });
    });

    // 7. Quick Contact Form: Generates mailto link
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('form-name');
        const subjectInput = document.getElementById('form-subject');
        const messageInput = document.getElementById('form-message');

        const name = nameInput ? nameInput.value.trim() : '';
        const subjectType = subjectInput ? subjectInput.value : '';
        const message = messageInput ? messageInput.value.trim() : '';

        const subject = encodeURIComponent(`[Antigravity 2.0] ${subjectType} - Contatto da ${name}`);
        const body = encodeURIComponent(
          `Gentile Carmelo Pinizzotto,\n\n` +
          `Mi chiamo ${name} e ti contatto tramite il tuo sito personale Antigravity 2.0 in merito a:\n` +
          `"${subjectType}".\n\n` +
          `Messaggio:\n${message}\n\n` +
          `Cordiali saluti,\n${name}`
        );

        const mailtoLink = `mailto:carmelo.pinizzotto@gmail.com?subject=${subject}&body=${body}`;
        showToast('Apertura client email in corso...');

        setTimeout(() => {
          window.location.href = mailtoLink;
        }, 350);
      });
    }

    // 8. Dynamic Ambient Mouse Glow Tracking (fine pointers + motion allowed only)
    const hasFinePointer = window.matchMedia
      ? window.matchMedia('(pointer: fine)').matches
      : false;

    if (!prefersReducedMotion() && hasFinePointer) {
      const glow1 = document.querySelector('.bg-glow-1');
      const glow2 = document.querySelector('.bg-glow-2');

      window.addEventListener(
        'mousemove',
        (e) => {
          if (prefersReducedMotion()) return;
          const mouseX = e.clientX;
          const mouseY = e.clientY;

          if (glow1) {
            glow1.style.transform = `translate(${mouseX * 0.03}px, ${mouseY * 0.03}px)`;
          }
          if (glow2) {
            glow2.style.transform = `translate(${mouseX * -0.02}px, ${mouseY * -0.02}px)`;
          }
        },
        { passive: true }
      );
    }
  });
})();
