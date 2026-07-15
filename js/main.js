/* ============================================
   PAPER & PACKAGING SOLUTIONS - Main JavaScript
   ============================================ */

// ---------- Global: Toggle Password Visibility ----------
function getPasswordIcon(isVisible) {
  // Hidden password = normal eye. Visible password = slashed eye.
  const eye = '<path d="M2.25 12s3.5-6 9.75-6 9.75 6 9.75 6-3.5 6-9.75 6-9.75-6-9.75-6Z"/><circle cx="12" cy="12" r="3"/>';
  const slash = isVisible ? '<path class="eye-slash" d="M4 20 20 4"/>' : '';
  return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + eye + slash + '</svg>';
}

function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input || !btn) return;
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  btn.innerHTML = getPasswordIcon(show);
  btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  btn.classList.toggle('is-visible', show);
}

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.toggle-password').forEach(function (btn) {
    btn.innerHTML = getPasswordIcon(false);
    btn.setAttribute('aria-label', 'Show password');
  });


  // ---------- Preloader ----------
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', function () {
      setTimeout(function () {
        preloader.classList.add('hidden');
      }, 600);
    });
    // Fallback in case load event already fired
    setTimeout(function () {
      preloader.classList.add('hidden');
    }, 2000);
  }

  // ---------- Sticky Header ----------
  const header = document.getElementById('mainHeader');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // ---------- Mobile Nav Toggle ----------
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    function closeNormalMobileMenu() {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.classList.remove('site-menu-open');
      var savedY = parseInt(document.body.style.top || '0', 10) * -1;
      document.body.style.top = '';
      window.scrollTo(0, savedY);
    }

    hamburger.addEventListener('click', function () {
      var isOpen = navLinks.classList.contains('active');
      if (isOpen) {
        closeNormalMobileMenu();
      } else {
        document.body.style.top = '-' + window.scrollY + 'px';
        hamburger.classList.add('active');
        navLinks.classList.add('active');
        document.body.classList.add('site-menu-open');
      }
    });

    // Close nav on link click
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNormalMobileMenu);
    });

    // Close nav on outside click
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        closeNormalMobileMenu();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768) closeNormalMobileMenu();
    });
  }

  // ---------- Back to Top ----------
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- Scroll Reveal Animations ----------
  function revealElements() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const windowHeight = window.innerHeight;

    reveals.forEach(function (el) {
      const elementTop = el.getBoundingClientRect().top;
      const revealPoint = 120;

      if (elementTop < windowHeight - revealPoint) {
        el.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', revealElements);
  window.addEventListener('load', revealElements);
  // Trigger once on DOMContentLoaded too
  revealElements();

  // ---------- Counter Animation ----------
  function animateCounters() {
    const counters = document.querySelectorAll('.number[data-count]');
    const windowHeight = window.innerHeight;

    counters.forEach(function (counter) {
      const elementTop = counter.getBoundingClientRect().top;

      if (elementTop < windowHeight - 100 && !counter.classList.contains('counted')) {
        counter.classList.add('counted');
        const target = parseInt(counter.getAttribute('data-count'), 10);
        const duration = 2000;
        const step = Math.max(1, Math.ceil(target / (duration / 16)));
        let current = 0;

        function updateCounter() {
          current += step;
          if (current >= target) {
            counter.textContent = target.toLocaleString() + '+';
          } else {
            counter.textContent = current.toLocaleString();
            requestAnimationFrame(updateCounter);
          }
        }

        requestAnimationFrame(updateCounter);
      }
    });
  }

  window.addEventListener('scroll', animateCounters);
  animateCounters();

  // ---------- Gallery Filters ----------
  const filterButtons = document.querySelectorAll('.gallery-filters button');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterButtons.length > 0 && galleryItems.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        // Remove active from all buttons
        filterButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        galleryItems.forEach(function (item) {
          if (filter === 'all' || item.getAttribute('data-category') === filter) {
            item.style.display = '';
            item.style.opacity = '0';
            item.style.transform = 'scale(0.9)';
            setTimeout(function () {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.9)';
            setTimeout(function () {
              item.style.display = 'none';
            }, 400);
          }
        });
      });
    });
  }

  // ---------- Gallery Item Transition Styles ----------
  galleryItems.forEach(function (item) {
    item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  });

  // ---------- Contact Form Handling ----------
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Clear inline errors
      document.querySelectorAll('.field-error').forEach(function (el) { el.textContent = ''; });

      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const nameError = document.getElementById('nameError');
      const emailError = document.getElementById('emailError');

      if (!fullName) {
        nameError.textContent = 'Full name is required.';
        return;
      }

      const nameRegex = /^[A-Za-z\s]+$/;
      if (!nameRegex.test(fullName)) {
        nameError.textContent = 'Full name must contain only alphabets.';
        return;
      }

      if (!email) {
        emailError.textContent = 'Email is required.';
        return;
      }

      const emailRegex = /^[a-z0-9._%+-]+@gmail\.com$/i;
      if (!emailRegex.test(email)) {
        emailError.textContent = 'Email must end with @gmail.com.';
        return;
      }

      if (!message) {
        showNotification('Please fill in all required fields.', 'error');
        return;
      }

      // Redirect to 404 page on success
      window.location.href = '404.html';
    });
  }

  // ---------- Notification System ----------
  function showNotification(message, type) {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = [
      'position: fixed',
      'top: 20px',
      'right: 20px',
      'padding: 16px 24px',
      'border-radius: 12px',
      'color: white',
      'font-weight: 600',
      'font-size: 0.95rem',
      'z-index: 99999',
      'max-width: 420px',
      'box-shadow: 0 10px 40px rgba(0,0,0,0.2)',
      'transform: translateX(120%)',
      'transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      'font-family: Segoe UI, sans-serif',
      'line-height: 1.5'
    ].join(';');

    if (type === 'success') {
      notification.style.background = 'linear-gradient(135deg, #1a7a3a, #22a04a)';
    } else {
      notification.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
    }

    notification.innerHTML = message;
    document.body.appendChild(notification);

    // Animate in
    setTimeout(function () {
      notification.style.transform = 'translateX(0)';
    }, 100);

    // Animate out
    setTimeout(function () {
      notification.style.transform = 'translateX(120%)';
      setTimeout(function () {
        notification.remove();
      }, 400);
    }, 4000);
  }

  // ---------- Login Form ----------
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const emailError = document.getElementById('loginEmailError');
      const passwordError = document.getElementById('loginPasswordError');
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value.trim();

      // Clear inline errors
      emailError.textContent = '';
      passwordError.textContent = '';

      if (!email || !password) {
        if (!email) emailError.textContent = 'Email is required.';
        if (!password) passwordError.textContent = 'Password is required.';
        return;
      }

      const emailRegex = /^[a-z0-9._%+-]+@gmail\.com$/i;
      if (!emailRegex.test(email)) {
        emailError.textContent = 'Email must end with @gmail.com.';
        return;
      }

      if (password.length < 5) {
        passwordError.textContent = 'Password must be at least 5 characters long.';
        return;
      }

      const role = document.getElementById('loginRole').value;
      const submitBtn = loginForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      // Store user data
      const userName = email.split('@')[0].replace(/[^a-zA-Z0-9]/g, ' ');
      const userData = {
        firstName: userName,
        lastName: '',
        email: email,
        role: role,
        initials: userName.charAt(0).toUpperCase()
      };
      localStorage.setItem('pps_user', JSON.stringify(userData));

      setTimeout(function () {
        showNotification('Welcome back! Redirecting...', 'success');
        loginForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        window.location.href = role === 'admin' ? 'admin-dashboard.html' : 'user-dashboard.html';
      }, 1000);
    });
  }

  // ---------- Signup Form ----------
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const fullName = document.getElementById('signupFullName').value.trim();
      const email = document.getElementById('signupEmail').value.trim();
      const password = document.getElementById('signupPassword').value.trim();
      const confirm = document.getElementById('signupConfirm').value.trim();
      const emailError = document.getElementById('signupEmailError');
      const passwordError = document.getElementById('signupPasswordError');
      const confirmError = document.getElementById('signupConfirmError');
      const nameError = document.getElementById('signupFullNameError');

      emailError.textContent = '';
      passwordError.textContent = '';
      confirmError.textContent = '';
      nameError.textContent = '';

      if (!fullName || !email || !password || !confirm) {
        showNotification('Please fill in all fields.', 'error');
        return;
      }

      const nameRegex = /^[A-Za-z\s]+$/;
      if (!nameRegex.test(fullName)) {
        nameError.textContent = 'Name should contain alphabets only.';
        return;
      }

      const emailRegex = /^[^\s@]+@gmail\.com$/;
      if (!emailRegex.test(email)) {
        emailError.textContent = 'Please enter a valid Gmail address ending with @gmail.com.';
        return;
      }

      if (password.length < 8) {
        passwordError.textContent = 'Password must be at least 8 characters long.';
        return;
      }

      if (password !== confirm) {
        confirmError.textContent = 'Passwords do not match.';
        return;
      }

      const role = document.getElementById('signupRole').value;
      const submitBtn = signupForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Creating Account...';
      submitBtn.disabled = true;

      // Store user data
      const initials = fullName.split(' ').map(w => w.charAt(0)).join('').toUpperCase();
      const userData = {
        firstName: fullName.split(' ')[0] || '',
        lastName: fullName.split(' ').slice(1).join(' ') || '',
        email: email,
        role: role,
        initials: initials
      };
      localStorage.setItem('pps_user', JSON.stringify(userData));

      setTimeout(function () {
        showNotification('Account created successfully! Redirecting...', 'success');
        signupForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        window.location.href = '404.html';
      }, 1000);
    });
  }

  // ---------- Settings Forms ----------
  var settingsForm = document.getElementById('settingsForm');
  if (settingsForm) {
    settingsForm.addEventListener('submit', function (e) {
      e.preventDefault();
      window.location.href = '404.html';
    });
  }

  var passwordForm = document.getElementById('passwordForm');
  if (passwordForm) {
    passwordForm.addEventListener('submit', function (e) {
      e.preventDefault();
      window.location.href = '404.html';
    });
  }

  // ---------- Dashboard Sidebar Hamburger Toggle ----------
  const dashHamburger = document.getElementById('dashHamburger');
  const dashSidebar = document.querySelector('.dash-sidebar');
  if (dashHamburger && dashSidebar) {
    function setDashboardMenu(open) {
      dashSidebar.classList.toggle('show', open);
      dashHamburger.classList.toggle('is-open', open);
      dashHamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
      dashHamburger.setAttribute('aria-label', open ? 'Close dashboard menu' : 'Open dashboard menu');
      dashHamburger.innerHTML = open ? '&times;' : '&#9776;';
      document.body.classList.toggle('dash-menu-open', open);
    }

    setDashboardMenu(false);

    dashHamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      setDashboardMenu(!dashSidebar.classList.contains('show'));
    });

    // Close sidebar when a sidebar link is clicked (on mobile/tablet)
    dashSidebar.querySelectorAll('.sidebar-link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 1024) {
          setDashboardMenu(false);
        }
      });
    });

    // Close dashboard sidebar on outside click in mobile/tablet view
    document.addEventListener('click', function (e) {
      if (window.innerWidth <= 1024 && dashSidebar.classList.contains('show') && !dashSidebar.contains(e.target) && !dashHamburger.contains(e.target)) {
        setDashboardMenu(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024) setDashboardMenu(false);
    });
  }



  // ---------- Dashboard Profile Sync On Every Dashboard Page ----------
  function syncDashboardProfile() {
    if (!document.body.classList.contains('dashboard-page')) return;

    var userData = null;
    try {
      userData = JSON.parse(localStorage.getItem('pps_user'));
    } catch (err) {
      userData = null;
    }

    if (!userData) {
      userData = {
        firstName: document.body.classList.contains('admin-page') ? 'Admin' : 'John',
        lastName: document.body.classList.contains('admin-page') ? '' : 'Doe',
        email: document.body.classList.contains('admin-page') ? 'admin@paperpacksolutions.com' : 'john.doe@example.com',
        role: document.querySelector('.admin-avatar') ? 'admin' : 'user',
        initials: document.querySelector('.admin-avatar') ? 'AD' : 'JD'
      };
    }

    var fullName = ((userData.firstName || '') + ' ' + (userData.lastName || '')).trim();
    if (!fullName) fullName = (userData.email || 'User').split('@')[0];
    var initials = (userData.initials || fullName.split(/\s+/).map(function (w) { return w.charAt(0); }).join('')).substring(0, 2).toUpperCase();
    var email = userData.email || '';
    var isAdmin = !!document.querySelector('.admin-avatar') || userData.role === 'admin';

    document.querySelectorAll('.dash-avatar, .sidebar-avatar').forEach(function (el) {
      el.textContent = initials;
    });
    var heroTitle = document.querySelector('.dash-user-info h1');
    if (heroTitle) heroTitle.textContent = 'Welcome back, ' + fullName;
    var heroSub = document.querySelector('.dash-user-info p');
    if (heroSub) heroSub.innerHTML = isAdmin ? (email + ' &bull; Admin Panel') : (email + ' &bull; Member since 2025');
    var sidebarName = document.querySelector('.sidebar-user h4');
    if (sidebarName) sidebarName.textContent = fullName;
    var sidebarEmail = document.querySelector('.sidebar-user p');
    if (sidebarEmail) sidebarEmail.textContent = email;

    var settingsFullName = document.getElementById('settingsFullName');
    if (settingsFullName) settingsFullName.value = fullName;
    var settingsEmail = document.getElementById('settingsEmail');
    if (settingsEmail) settingsEmail.value = email;
    var adminName = document.getElementById('adminName');
    if (adminName) adminName.value = fullName;
    var adminEmail = document.getElementById('adminEmail');
    if (adminEmail) adminEmail.value = email;
  }
  syncDashboardProfile();

  // ---------- Smooth Scroll for Anchor Links ----------
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });

  // ---------- Parallax Effect for Hero Section ----------
  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('scroll', function () {
      const scrollY = window.scrollY;
      if (scrollY < 800) {
        hero.style.backgroundPositionY = scrollY * 0.3 + 'px';
      }
    });
  }

  // ---------- Active Nav Link Highlight on Scroll ----------
  const sections = document.querySelectorAll('section[id]');
  if (sections.length > 0) {
    window.addEventListener('scroll', function () {
      let current = '';
      sections.forEach(function (section) {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute('id');
        }
      });
    });
  }

  // ---------- Service Card Hover Tilt Effect ----------
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-8px)';
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });

});
