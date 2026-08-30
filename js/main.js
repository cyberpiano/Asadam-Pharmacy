/**
 * ASADAM PHARMACY - Main JavaScript
 * Handles navigation, mobile menu, scroll reveal, counters, and contact form validation
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initNavbarScroll();
  initScrollReveal();
  initAnimatedCounters();
  initContactForm();
  initSmoothScroll();
});

/* -------------------------------------------------------------
 * 1. Mobile Menu Functionality
 * ------------------------------------------------------------- */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-menu-drawer');
  const backdrop = document.getElementById('mobile-menu-backdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !drawer || !backdrop) return;

  function openMenu() {
    backdrop.classList.remove('hidden', 'opacity-0', 'pointer-events-none');
    backdrop.classList.add('opacity-100');
    drawer.classList.remove('translate-x-full');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    backdrop.classList.remove('opacity-100');
    backdrop.classList.add('opacity-0', 'pointer-events-none');
    drawer.classList.add('translate-x-full');
    document.body.style.overflow = '';
    setTimeout(() => {
      backdrop.classList.add('hidden');
    }, 300);
  }

  menuBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  backdrop.addEventListener('click', closeMenu);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* -------------------------------------------------------------
 * 2. Sticky Navbar & Active Link Highlight on Scroll
 * ------------------------------------------------------------- */
function initNavbarScroll() {
  const navbar = document.getElementById('main-navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Navbar shadow on scroll
    if (navbar) {
      if (scrollY > 40) {
        navbar.classList.add('shadow-md', 'bg-white/95', 'backdrop-blur-md', 'py-3');
        navbar.classList.remove('py-5', 'bg-white');
      } else {
        navbar.classList.remove('shadow-md', 'bg-white/95', 'backdrop-blur-md', 'py-3');
        navbar.classList.add('py-5', 'bg-white');
      }
    }

    // Active link highlighting
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-blue-600', 'font-bold');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('text-blue-600', 'font-bold');
      }
    });
  });
}

/* -------------------------------------------------------------
 * 3. Scroll Reveal Animations (Intersection Observer)
 * ------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

/* -------------------------------------------------------------
 * 4. Animated Statistics Counter
 * ------------------------------------------------------------- */
function initAnimatedCounters() {
  const counterElements = document.querySelectorAll('.counter-val');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counterElements.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target') || '0', 10);
          const suffix = counter.getAttribute('data-suffix') || '';
          let count = 0;
          const duration = 2000;
          const increment = Math.ceil(target / (duration / 30));

          const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
              counter.textContent = target.toLocaleString() + suffix;
              clearInterval(timer);
            } else {
              counter.textContent = count.toLocaleString() + suffix;
            }
          }, 30);
        });
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.getElementById('about');
  if (statsSection) observer.observe(statsSection);
}

/* -------------------------------------------------------------
 * 5. Contact Form Validation & Success Modal
 * ------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('asadam-contact-form');
  const modal = document.getElementById('success-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalUserName = document.getElementById('modal-user-name');

  if (!form) return;

  const fields = {
    name: { el: document.getElementById('contact-name'), err: document.getElementById('err-name') },
    email: { el: document.getElementById('contact-email'), err: document.getElementById('err-email') },
    phone: { el: document.getElementById('contact-phone'), err: document.getElementById('err-phone') },
    subject: { el: document.getElementById('contact-subject'), err: document.getElementById('err-subject') },
    message: { el: document.getElementById('contact-message'), err: document.getElementById('err-message') }
  };

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validatePhone(phone) {
    return /^[\d\s\+\-\(\)]{7,20}$/.test(phone.trim());
  }

  function showError(fieldObj, msg) {
    if (fieldObj.el) {
      fieldObj.el.classList.add('border-red-500', 'bg-red-50');
      fieldObj.el.classList.remove('border-gray-300', 'focus:border-blue-600');
    }
    if (fieldObj.err) {
      fieldObj.err.textContent = msg;
      fieldObj.err.classList.remove('hidden');
    }
  }

  function clearError(fieldObj) {
    if (fieldObj.el) {
      fieldObj.el.classList.remove('border-red-500', 'bg-red-50');
      fieldObj.el.classList.add('border-gray-300');
    }
    if (fieldObj.err) {
      fieldObj.err.classList.add('hidden');
      fieldObj.err.textContent = '';
    }
  }

  // Realtime clearing of errors
  Object.values(fields).forEach(f => {
    if (f.el) {
      f.el.addEventListener('input', () => clearError(f));
    }
  });

  const modalWhatsappLink = document.getElementById('modal-whatsapp-link');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Validate Name
    const nameVal = fields.name.el ? fields.name.el.value.trim() : '';
    if (nameVal.length < 2) {
      showError(fields.name, 'Please enter your full name (minimum 2 characters).');
      isValid = false;
    } else {
      clearError(fields.name);
    }

    // Validate Email
    const emailVal = fields.email.el ? fields.email.el.value.trim() : '';
    if (!validateEmail(emailVal)) {
      showError(fields.email, 'Please enter a valid email address.');
      isValid = false;
    } else {
      clearError(fields.email);
    }

    // Validate Phone
    const phoneVal = fields.phone.el ? fields.phone.el.value.trim() : '';
    if (!validatePhone(phoneVal)) {
      showError(fields.phone, 'Please enter a valid phone number (e.g. +233 556608282).');
      isValid = false;
    } else {
      clearError(fields.phone);
    }

    // Validate Message
    const msgVal = fields.message.el ? fields.message.el.value.trim() : '';
    if (msgVal.length < 10) {
      showError(fields.message, 'Please enter a detailed message (minimum 10 characters).');
      isValid = false;
    } else {
      clearError(fields.message);
    }

    if (isValid) {
      // 1. Construct formatted WhatsApp message
      const subjectVal = fields.subject.el ? fields.subject.el.value.trim() : 'General Inquiry';
      const formattedMessage = 
        `*NEW WEBSITE INQUIRY - ASADAM PHARMACY*\n\n` +
        `👤 *Name:* ${nameVal}\n` +
        `📧 *Email:* ${emailVal}\n` +
        `📞 *Phone:* ${phoneVal}\n` +
        `📌 *Subject:* ${subjectVal}\n\n` +
        `💬 *Message:*\n${msgVal}`;

      const whatsappNumber = '233556608282';
      const encodedText = encodeURIComponent(formattedMessage);
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedText}`;

      // 2. Attach link to modal button
      if (modalWhatsappLink) {
        modalWhatsappLink.href = whatsappUrl;
      }

      // 3. Show Success Modal
      if (modalUserName) modalUserName.textContent = nameVal;
      if (modal) {
        modal.classList.remove('hidden', 'opacity-0', 'pointer-events-none');
        modal.classList.add('flex', 'opacity-100');
      }

      // 4. Trigger popup/redirect
      try {
        const win = window.open(whatsappUrl, '_blank');
        if (!win || win.closed || typeof win.closed === 'undefined') {
          // If popup blocked, redirect window location after a brief delay
          setTimeout(() => {
            window.location.href = whatsappUrl;
          }, 400);
        }
      } catch (err) {
        window.location.href = whatsappUrl;
      }

      // 5. Reset Form
      form.reset();
    }
  });

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', () => {
      modal.classList.add('hidden', 'opacity-0', 'pointer-events-none');
      modal.classList.remove('flex', 'opacity-100');
    });
  }
}

/* -------------------------------------------------------------
 * 6. Smooth Scrolling for buttons
 * ------------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
}
