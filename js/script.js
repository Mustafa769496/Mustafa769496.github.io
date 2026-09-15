/**
 * MUSTAFA RAGAB - PROFESSIONAL PORTFOLIO
 * Vanilla JavaScript functionality
 */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. THEME TOGGLE (DARK / LIGHT MODE)
  // ------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('mr_portfolio_theme');
  
  // Set default to dark if not set, or restore stored preference
  if (storedTheme) {
    document.body.setAttribute('data-theme', storedTheme);
  } else {
    document.body.setAttribute('data-theme', 'dark');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.body.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.body.setAttribute('data-theme', newTheme);
      localStorage.setItem('mr_portfolio_theme', newTheme);
    });
  }

  // ------------------------------------------------------------------------
  // 2. MOBILE NAVIGATION MENU
  // ------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  const navItems = document.querySelectorAll('.nav-link');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile menu when any nav item is clicked
    navItems.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target) && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ------------------------------------------------------------------------
  // 3. SCROLLSPY (ACTIVE NAVIGATION LINK ON SCROLL)
  // ------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  
  const scrollSpyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    rootMargin: '-20% 0px -70% 0px'
  });

  sections.forEach(section => scrollSpyObserver.observe(section));

  // ------------------------------------------------------------------------
  // 4. SCROLL REVEAL ANIMATIONS
  // ------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver not supported
    revealElements.forEach(el => el.classList.add('active'));
  }

  // ------------------------------------------------------------------------
  // 5. BACK TO TOP BUTTON
  // ------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ------------------------------------------------------------------------
  // 6. CONTACT FORM SUBMISSION HANDLER (WELL-FORMATTED EMAIL DELIVERY)
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const formStatusMsg = document.getElementById('form-status-msg');

  if (contactForm && formStatusMsg) {
    let statusTimeout = null;

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Clear any active timeout
      if (statusTimeout) {
        clearTimeout(statusTimeout);
      }

      // Check anti-spam honeypot
      const honeyField = contactForm.querySelector('input[name="_honey"]');
      if (honeyField && honeyField.value.trim() !== '') {
        // Silently ignore bots
        return;
      }

      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const subjectInput = document.getElementById('subject');
      const messageInput = document.getElementById('message');
      const submitBtn = document.getElementById('contact-submit-btn') || contactForm.querySelector('button[type="submit"]');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const subject = subjectInput ? subjectInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      // Basic client-side validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!name || !email || !subject || !message) {
        showFormStatus('error', 'Incomplete Form', 'Please fill in all required fields before submitting.');
        return;
      }

      if (!emailRegex.test(email)) {
        showFormStatus('error', 'Invalid Email', 'Please enter a valid email address (e.g. name@example.com).');
        return;
      }

      // UI Loading state
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="btn-spinner"></span><span>Sending formatted email...</span>`;
      hideFormStatus();

      // Timestamp for the email layout
      const now = new Date();
      const formattedTimestamp = now.toLocaleString('en-US', {
        dateStyle: 'full',
        timeStyle: 'short'
      });

      // Prepare payload formatted for FormSubmit.co HTML table template
      const emailPayload = {
        "Sender Name": name,
        "Sender Email": email,
        "Inquiry Subject": subject,
        "Detailed Message": message,
        "Submission Timestamp": formattedTimestamp,
        "Source": "Mustafa Ragab Data Analytics Portfolio",
        "_subject": `[Portfolio Contact] ${subject} – from ${name}`,
        "_replyto": email,
        "_template": "table",
        "_captcha": "false"
      };

      try {
        const response = await fetch('https://formsubmit.co/ajax/Mukhlof4@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(emailPayload)
        });

        const data = await response.json();

        if (response.ok && (data.success === "true" || data.success === true || response.status === 200)) {
          // Success Feedback
          showFormStatus(
            'success',
            'Message Sent Successfully!',
            'Thank you! Your message has been formatted and delivered to Mustafa\'s email (Mukhlof4@gmail.com).'
          );
          contactForm.reset();
        } else {
          // Fallback if FormSubmit returns an unhandled response
          const mailtoHref = `mailto:Mukhlof4@gmail.com?subject=${encodeURIComponent('[Portfolio Contact] ' + subject)}&body=${encodeURIComponent('Hi Mustafa,\n\nName: ' + name + '\nEmail: ' + email + '\n\n' + message)}`;
          showFormStatus(
            'error',
            'Submission Notice',
            `Your message couldn't be sent automatically. You can <a href="${mailtoHref}">click here to open in your email client</a> instead.`
          );
        }
      } catch (err) {
        console.error('Contact form submission error:', err);
        const mailtoHref = `mailto:Mukhlof4@gmail.com?subject=${encodeURIComponent('[Portfolio Contact] ' + subject)}&body=${encodeURIComponent('Hi Mustafa,\n\nName: ' + name + '\nEmail: ' + email + '\n\n' + message)}`;
        showFormStatus(
          'error',
          'Network Error',
          `Could not connect to the mail service. You can <a href="${mailtoHref}">click here to send via your email app</a>.`
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    });

    function showFormStatus(type, title, desc) {
      formStatusMsg.className = `form-status-msg ${type}`;
      
      const iconSvg = type === 'success' 
        ? `<svg class="form-status-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`
        : `<svg class="form-status-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;

      formStatusMsg.innerHTML = `
        ${iconSvg}
        <div class="form-status-content">
          <div class="form-status-title">${title}</div>
          <div class="form-status-desc">${desc}</div>
        </div>
      `;

      // Auto dismiss success notification after 8 seconds
      if (type === 'success') {
        statusTimeout = setTimeout(() => {
          hideFormStatus();
        }, 8000);
      }
    }

    function hideFormStatus() {
      formStatusMsg.className = 'form-status-msg';
      formStatusMsg.innerHTML = '';
    }
  }

  // ------------------------------------------------------------------------
  // 7. LIGHTBOX MODAL CONTROLLER (WWI, SUPERSTORE & AUC CERTIFICATE)
  // ------------------------------------------------------------------------
  function setupModal(triggerId, modalId, closeBtnId) {
    const trigger = document.getElementById(triggerId);
    const modal = document.getElementById(modalId);
    const closeBtn = document.getElementById(closeBtnId);
    const backdrop = modal ? modal.querySelector('.image-modal-backdrop') : null;

    if (!modal) return;

    function openModal() {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (trigger) trigger.focus();
    }

    if (trigger) {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal();
      });
    }

    if (backdrop) {
      backdrop.addEventListener('click', () => {
        closeModal();
      });
    }

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });
  }

  // ------------------------------------------------------------------------
  // 8. INTERACTIVE REPORT GALLERIES TAB SWITCHER (SUPERSTORE & OLIST)
  // ------------------------------------------------------------------------
  function initReportGalleries() {
    const gallerySections = document.querySelectorAll('.report-gallery-section');
    if (!gallerySections.length) return;

    gallerySections.forEach((gallery) => {
      const tabBtns = gallery.querySelectorAll('.report-tab-btn');
      const activeImg = gallery.querySelector('.modal-dashboard-img');
      const activeCaption = gallery.querySelector('.report-caption-text');

      const fallbackBox = gallery.querySelector('.dashboard-img-fallback');
      const targetCode = gallery.querySelector('.dashboard-fallback-code') || gallery.querySelector('#olist-target-code');

      if (!tabBtns.length || !activeImg) return;

      tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          // Update active tab states within this gallery
          tabBtns.forEach((b) => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
          });
          btn.classList.add('active');
          btn.setAttribute('aria-selected', 'true');

          // Read data attributes
          const targetSrc = btn.getAttribute('data-target-img');
          const fallbackSrc = btn.getAttribute('data-fallback-img');
          const reportTitle = btn.getAttribute('data-report-title') || 'Report Preview';
          const caption = btn.getAttribute('data-caption') || '';

          // Smooth image transition
          activeImg.style.opacity = '0.4';
          activeImg.style.transform = 'scale(0.99)';

          setTimeout(() => {
            activeImg.style.display = 'block';
            if (fallbackBox) fallbackBox.style.display = 'none';
            if (targetCode) targetCode.textContent = targetSrc;

            activeImg.src = targetSrc;
            activeImg.alt = reportTitle;
            activeImg.onerror = function () {
              this.onerror = null;
              if (fallbackSrc) {
                this.src = fallbackSrc;
                this.onerror = function () {
                  this.style.display = 'none';
                  if (fallbackBox) fallbackBox.style.display = 'flex';
                };
              } else {
                this.style.display = 'none';
                if (fallbackBox) fallbackBox.style.display = 'flex';
              }
            };
            if (activeCaption) {
              activeCaption.textContent = caption;
            }
            activeImg.style.opacity = '1';
            activeImg.style.transform = 'scale(1)';
          }, 120);
        });
      });
    });
  }

  setupModal('open-wwi-modal', 'wwi-modal', 'close-wwi-modal');
  setupModal('open-superstore-modal', 'superstore-modal', 'close-superstore-modal');
  setupModal('open-olist-modal', 'olist-modal', 'close-olist-modal');
  setupModal('open-supply-chain-modal', 'supply-chain-modal', 'close-supply-chain-modal');
  setupModal('open-auc-modal', 'auc-modal', 'close-auc-modal');
  initReportGalleries();
});
