/**
 * CARMELO PINIZZOTTO - ANTIGRAVITY 2.0
 * Interactive JS Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Elements Selection
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const copyButtons = document.querySelectorAll('.copy-btn');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  const contactForm = document.getElementById('quick-contact-form');

  // 2. Navbar Scroll Effect
  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 3. Mobile Menu Toggle
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('active')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-xmark');
        } else {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      }
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  // 4. Active Link Highlight on Scroll (Intersection Observer)
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  // 5. Copy to Clipboard Utility with Toast
  let toastTimer = null;
  const showToast = (message) => {
    if (!toast) return;
    toastMessage.textContent = message;
    toast.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  };

  copyButtons.forEach(btn => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast(`Copiato: ${textToCopy}`);
      } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(`Copiato: ${textToCopy}`);
      }
    });
  });

  // 6. Quick Contact Form: Generates mailto link
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value.trim();
      const subjectType = document.getElementById('form-subject').value;
      const message = document.getElementById('form-message').value.trim();

      const subject = encodeURIComponent(`[Antigravity 2.0] ${subjectType} - Contatto da ${name}`);
      const body = encodeURIComponent(
        `Gentile Carmelo Pinizzotto,\n\n` +
        `Mi chiamo ${name} e ti contatto tramite il tuo sito personale Antigravity 2.0 in merito a:\n` +
        `"${subjectType}".\n\n` +
        `Messaggio:\n${message}\n\n` +
        `Cordiali saluti,\n${name}`
      );

      const mailtoLink = `mailto:carmelo.pinizzotto@gmail.com?subject=${subject}&body=${body}`;
      
      // Feedback to user
      showToast('Apertura client email in corso...');
      
      setTimeout(() => {
        window.location.href = mailtoLink;
      }, 400);
    });
  }

  // 7. Dynamic Ambient Mouse Glow Tracking
  const glow1 = document.querySelector('.bg-glow-1');
  const glow2 = document.querySelector('.bg-glow-2');

  window.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    if (glow1) {
      glow1.style.transform = `translate(${mouseX * 0.03}px, ${mouseY * 0.03}px)`;
    }
    if (glow2) {
      glow2.style.transform = `translate(${mouseX * -0.02}px, ${mouseY * -0.02}px)`;
    }
  }, { passive: true });
});
