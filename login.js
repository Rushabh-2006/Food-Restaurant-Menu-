// ===== Final Login Validation (includes entry popup, no repeated alerts) =====
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  if (!form) return;

  const emailField = document.getElementById('loginEmail');
  const passwordField = document.getElementById('loginPassword');
  const goRegister = document.getElementById('goRegister');

  // ---- Controlled Alert ----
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

  // ---- Prefill email if user just registered ----
  try {
    const lastEmail = localStorage.getItem('savoria_lastRegisteredEmail');
    if (lastEmail && emailField) {
      emailField.value = lastEmail;
      localStorage.removeItem('savoria_lastRegisteredEmail');
    }
  } catch (err) {}

  // ---- Redirect to register page ----
  if (goRegister) {
    goRegister.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'register.html';
    });
  }

  // ---- One-time helpful hints ----
  emailField?.addEventListener('focus', () => showAlert('⚠️ Email must include @ sign!'), { once: true });
  passwordField?.addEventListener('focus', () => showAlert('⚠️ Password must be at least 8 characters with upper, lower, number, and special character!'), { once: true });

  // ---- Validation on Submit ----
  function onSubmit(e) {
    e.preventDefault();

    const email = (emailField?.value || '').trim();
    const password = (passwordField?.value || '').trim();

    if (!email || !password)
      return showAlert('⚠️ Please fill this form before submitting!', !email ? emailField : passwordField);

    if (!email.includes('@'))
      return showAlert('⚠️ Email must include @ sign!', emailField);

    const passPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#\$%\^&\*\(\)_\+\-=\{\}\[\]|;:"'<>,\.\?\/]).{8,}$/;
    if (!passPattern.test(password))
      return showAlert('⚠️ Password must contain at least 8 characters including one uppercase, one lowercase, one number, and one special character!', passwordField);

    const users = JSON.parse(localStorage.getItem('savoria_users') || '[]');
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!user)
      return showAlert('⚠️ No account found with this email. Please register first.', emailField);

    if (user.password !== password)
      return showAlert('⚠️ Invalid password. Please try again.', passwordField);

    // ---- Success ----
    form.removeEventListener('submit', onSubmit);
    localStorage.setItem(
      'savoria_loggedInUser',
      JSON.stringify({
        email: user.email,
        name: user.name,
        loggedAt: new Date().toISOString(),
      })
    );

    showAlert('✅ Login successful! Welcome to The Regal Flame!');
    setTimeout(() => (window.location.href = 'index.html'), 60);
  }

  form.addEventListener('submit', onSubmit);
});
