/* Shared site JS for multi-page site
   - mobile menu toggle
   - active nav highlighting
   - reservation modal (frontend-only) with localStorage saving
   - contact form frontend validation (no backend)
*/


(function () {
  // Mobile menu toggle
  const mobileToggles = document.querySelectorAll('.mobile-menu-toggle');
  const navMenu = document.querySelectorAll('.nav-menu');
  mobileToggles.forEach(btn => {
    btn.addEventListener('click', () => {
      navMenu.forEach(n => n.classList.toggle('active'));
      btn.classList.toggle('active');
    });
  });

  // Set active nav-link based on current file
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === path) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Reservation modal logic (frontend-only)
  const reserveButtons = document.querySelectorAll('[data-reserve]');
  const modal = document.getElementById('reserveModal');
  const modalCloseButtons = document.querySelectorAll('.modal-close, #reserveCloseBtn');
  const reserveForm = document.getElementById('reserveForm');
  const reserveSuccess = document.getElementById('reserveSuccess');

  function openModal() {
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    // show form, hide success
    if (reserveForm) reserveForm.hidden = false;
    if (reserveSuccess) reserveSuccess.hidden = true;
  }
  function closeModal() {
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  reserveButtons.forEach(b => b.addEventListener('click', openModal));
  modalCloseButtons.forEach(b => {
    if (!b) return;
    b.addEventListener('click', closeModal);
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Save reservation to localStorage (frontend-only)
  if (reserveForm) {
    reserveForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const data = {};
      new FormData(reserveForm).forEach((v,k) => data[k] = v);
      // basic validation
      if (!data.name || !data.phone || !data.date || !data.time || !data.people) {
        alert('Please fill required fields');
        return;
      }
      const stored = JSON.parse(localStorage.getItem('savoria_reservations') || '[]');
      stored.push({ ...data, createdAt: new Date().toISOString() });
      localStorage.setItem('savoria_reservations', JSON.stringify(stored));
      // show success view
      reserveForm.hidden = true;
      if (reserveSuccess) reserveSuccess.hidden = false;
      // auto close after a little while
      setTimeout(closeModal, 2500);
    });
  }

  // Contact form (frontend-only) - simple validate + show status
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const status = document.getElementById('contactStatus');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cname').value.trim();
      const email = document.getElementById('cemail').value.trim();
      const phone = document.getElementById('cphone').value.trim();
      const msg = document.getElementById('cmsg').value.trim();
      if (!name || !email || !phone || !msg) {
        status.hidden = false;
        status.textContent = 'Please fill all fields';
        status.style.color = 'crimson';
        return;
      }
      // store in localStorage as demo
      const messages = JSON.parse(localStorage.getItem('The Regal Flame_messages') || '[]');
      messages.push({ name, email, phone, msg, at: new Date().toISOString() });
      localStorage.setItem('savoria_messages', JSON.stringify(messages));
      status.hidden = false;
      status.style.color = 'green';
      status.textContent = 'Message recorded (frontend-only). Thank you!';
      contactForm.reset();
      setTimeout(()=> status.hidden = true, 4000);
    });
  }

  // Header shadow on scroll (shared)
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (!header) return;
    if (window.pageYOffset > 40) {
      header.style.boxShadow = '0 6px 20px rgba(0,0,0,0.08)';
    } else {
      header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
    }
  });

  // Simple lazy load attribute for gallery images: set loading="lazy"
  document.querySelectorAll('img').forEach(img => img.setAttribute('loading', 'lazy'));
})();


// ===== Login Page Logic =====
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    // Validation popup
    if (!email || !password) {
      alert("⚠️ Please fill this form before submitting!");
      return;
    }

    // Demo login success (frontend only)
    if (email === "user@theregalflame.com" && password === "12345") {
      alert("✅ Login successful! Welcome to The Regal Flame!");
      window.location.href = "index.html";
    } else {
      alert("❌ Invalid credentials. Try again!");
    }
  });
}

// ===== Robust Login & Register Page Logic (replace previous block) =====
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const showRegister = document.getElementById('showRegister');
  const showLogin = document.getElementById('showLogin');
  const formTitle = document.getElementById('formTitle');

  // ----- Toggle views (attach only when element exists) -----
  if (showRegister) {
    showRegister.addEventListener('click', (e) => {
      e.preventDefault();
      if (loginForm) loginForm.hidden = true;
      if (registerForm) registerForm.hidden = false;
      if (formTitle) formTitle.textContent = 'Create a New Account';
    });
  }

  if (showLogin) {
    showLogin.addEventListener('click', (e) => {
      e.preventDefault();
      if (registerForm) registerForm.hidden = true;
      if (loginForm) loginForm.hidden = false;
      if (formTitle) formTitle.textContent = 'Login to Your Account';
    });
  }

  // ----- Login submission -----
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = (document.getElementById('loginEmail')?.value || '').trim();
      const password = (document.getElementById('loginPassword')?.value || '').trim();

      if (!email || !password) {
        alert('⚠️ Please fill this form before submitting!');
        return;
      }

      // demo auth (frontend-only)
      if (email === 'user@theregalflame.com' && password === '12345') {
        alert('✅ Login successful! Welcome to The Regal Flame!');
        window.location.href = 'index.html';
      } else {
        alert('❌ Invalid credentials. Try again!');
      }
    });
  }

  // ----- Register submission -----
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('regName')?.value || '').trim();
      const email = (document.getElementById('regEmail')?.value || '').trim();
      const password = (document.getElementById('regPassword')?.value || '').trim();
      const confirm = (document.getElementById('regConfirm')?.value || '').trim();

      if (!name || !email || !password || !confirm) {
        alert('⚠️ Please fill this form before submitting!');
        return;
      }
      if (password !== confirm) {
        alert('❌ Passwords do not match!');
        return;
      }

      // Simple demo: save user to localStorage (frontend-only)
      const users = JSON.parse(localStorage.getItem('savoria_users') || '[]');
      users.push({ name, email, password, createdAt: new Date().toISOString() });
      localStorage.setItem('savoria_users', JSON.stringify(users));

      alert(`✅ Registration successful for ${name}! You can now log in.`);
      registerForm.reset();
      if (registerForm) registerForm.hidden = true;
      if (loginForm) loginForm.hidden = false;
      if (formTitle) formTitle.textContent = 'Login to Your Account';
    });
  }
});

// ===== Registration Page Validation =====
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registerForm');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const password = document.getElementById('regPassword').value.trim();
    const confirm = document.getElementById('regConfirm').value.trim();

    // === Validation Section ===
    if (!name || !email || !phone || !password || !confirm) {
      alert('⚠️ Please fill this form before submitting!');
      return;
    }

    // Email check
    if (!email.includes('@')) {
      alert('⚠️ Email must include @ sign!');
      return;
    }

    // Phone number validation
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
      alert('⚠️ Enter a valid 10-digit number!');
      return;
    }

    // Password pattern: 8 chars, uppercase, lowercase, number, special char
    const passPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-={}[\]|:;"'<>,.?/]).{8,}$/;
    if (!passPattern.test(password)) {
      alert(
        '⚠️ Password must contain at least 8 characters including one uppercase, one lowercase, one number, and one special character!'
      );
      return;
    }

    // Confirm password
    if (password !== confirm) {
      alert('⚠️ Passwords do not match!');
      return;
    }

    // Success message
    alert(`✅ Registration successful for ${name}!`);
    form.reset();
    window.location.href = 'login.html';
  });
});
