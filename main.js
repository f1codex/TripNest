const $ = id => document.getElementById(id);
const msg = (el, text, ok = false) => { el.textContent = text; el.className = ok ? 'form-message success' : 'form-message'; };

document.addEventListener('click', e => {
  if (!e.target.classList.contains('show-password')) return;
  const input = $(e.target.dataset.target);
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  e.target.textContent = show ? 'Hide' : 'Show';
});

const loginForm = $('loginForm');
if (loginForm) loginForm.onsubmit = e => {
  e.preventDefault();
  const email = $('loginEmail').value.trim();
  const pass = $('loginPassword').value;
  const box = $('loginMessage');

  if (!email || !pass) return msg(box, 'Please enter your email and password.');
  if (!email.includes('@') || !email.includes('.')) return msg(box, 'Please enter a valid email address.');

  msg(box, 'Login successful! Redirecting...', true);
  setTimeout(() => location.href = 'index.html', 900);
};

const regForm = $('registerForm');
if (regForm) regForm.onsubmit = e => {
  e.preventDefault();
  const name = $('fullName').value.trim();
  const email = $('regEmail').value.trim();
  const phone = $('phone').value.trim();
  const pass = $('regPassword').value;
  const confirm = $('confirmPassword').value;
  const box = $('registerMessage');

  if (!name || !email || !phone || !pass || !confirm) return msg(box, 'Please fill in all the fields.');
  if (!email.includes('@') || !email.includes('.')) return msg(box, 'Please enter a valid email address.');
  if (!/^\d{10}$/.test(phone)) return msg(box, 'Enter a valid 10-digit phone number.');
  if (pass.length < 8) return msg(box, 'Password must contain at least 8 characters.');
  if (pass !== confirm) return msg(box, 'The passwords do not match.');
  if (!$('terms').checked) return msg(box, 'Please accept the terms and conditions.');

  msg(box, 'Registration successful! Taking you to login...', true);
  regForm.reset()}
