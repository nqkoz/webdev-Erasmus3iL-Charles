const loginForm = document.querySelector('#login-form');
const submitButton = loginForm.querySelector('button[type="submit"]');
const loginStatus = document.querySelector('#login-status');

loginForm.addEventListener('submit', () => {
  loginForm.setAttribute('aria-busy', 'true');
  submitButton.disabled = true;
  submitButton.textContent = 'Signing in…';
  loginStatus.textContent = 'Signing in…';
});

window.addEventListener('pageshow', () => {
  loginForm.removeAttribute('aria-busy');
  submitButton.disabled = false;
  submitButton.textContent = 'Sign in';
  loginStatus.textContent = '';
});
