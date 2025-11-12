// ===== Final Registration Form Validation (with startup popup + no repeated alerts) =====
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registerForm');
  if (!form) return;

  const nameField = document.getElementById('regName');
  const emailField = document.getElementById('regEmail');
  const phoneField = document.getElementById('regPhone');
  const passwordField = document.getElementById('regPassword');
  const confirmField = document.getElementById('regConfirm');
  const goLogin = document.getElementById('goLogin');

  // ---- Controlled alert (prevents duplicates) ----
  let showingAlert = false;
  function showAlert(message, focusEl) {
    if (showingAlert) return;
    showingAlert = true;
    try {
      alert(message);
    } finally {
      showingAlert = false;
      if (focusEl) setTimeout(() => focusEl.focus(), 10);
    }
  }

  // ---- Popup when page loads ----
  showAlert('⚠️ Enter all the details — it’s required!');

  // ---- Helpful hints (run once only) ----
  nameField?.addEventListener(
    'focus',
    () => showAlert('⚠️ Please enter your full name (first and last name)!'),
    { once: true }
  );

  emailField?.addEventListener(
    'focus',
    () => showAlert('⚠️ Email must include @ sign!'),
    { once: true }
  );

  phoneField?.addEventListener(
    'focus',
    () => showAlert('⚠️ Enter a 10-digit mobile number!'),
    { once: true }
  );

  passwordField?.addEventListener(
    'focus',
    () =>
      showAlert(
        '⚠️ Password must be at least 8 characters with one uppercase, one lowercase, one number, and one special character!'
      ),
    { once: true }
  );

  // ---- Redirect link ----
  goLogin?.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = 'login.html';
  });

  // ---- Validation on submit ----
  function onSubmit(e) {
    e.preventDefault();

    const name = (nameField?.value || '').trim();
    const email = (emailField?.value || '').trim();
    const phone = (phoneField?.value || '').trim();
    const password = (passwordField?.value || '').trim();
    const confirm = (confirmField?.value || '').trim();

    // Empty check
    if (!name || !email || !phone || !password || !confirm)
      return showAlert(
        '⚠️ Please fill this form before submitting!',
        !name
          ? nameField
          : !email
          ? emailField
          : !phone
          ? phoneField
          : !password
          ? passwordField
          : confirmField
      );

    // Email validation
    if (!email.includes('@'))
      return showAlert('⚠️ Email must include @ sign!', emailField);

    // Phone validation
    if (!/^[0-9]{10}$/.test(phone))
      return showAlert('⚠️ Enter a valid 10-digit number!', phoneField);

    // Password pattern
    const passPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#\$%\^&\*\(\)_\+\-=\{\}\[\]|;:"'<>,\.\?\/]).{8,}$/;
    if (!passPattern.test(password))
      return showAlert(
        '⚠️ Password must contain at least 8 characters ',
        passwordField
      );

    // Confirm password
    if (password !== confirm)
      return showAlert('⚠️ Passwords do not match!', confirmField);
    
    else(password ==confirm)
    return showAlert(
        '⚠️ Password must contain at least 8 characters including one uppercase, one lowercase, one number, and one special character!',
        confirmField);

    // ---- Store user (demo only) ----
    const users = JSON.parse(localStorage.getItem('savoria_users') || '[]');
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase()))
      return showAlert(
        '⚠️ An account with this email already exists. Try logging in.',
        emailField
      );

    const newUser = {
      name,
      email,
      phone,
      password,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    localStorage.setItem('savoria_users', JSON.stringify(users));
    localStorage.setItem('savoria_lastRegisteredEmail', email);

    // ---- Success ----
    form.removeEventListener('submit', onSubmit);
    showAlert('✅ Registration successful! You can now log in.');
    form.reset();
    setTimeout(() => (window.location.href = 'login.html'), 60);
  }

  form.addEventListener('submit', onSubmit);
});
