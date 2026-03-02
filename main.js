// apply dark mode on page load
if (localStorage.getItem('darkMode') === 'true') {
  document.body.classList.add('dark');
}

// sync dark toggle switch on settings page
window.addEventListener('DOMContentLoaded', () => {
  const darkSwitch = document.getElementById('darkToggle');
  if (darkSwitch) {
    darkSwitch.checked = localStorage.getItem('darkMode') === 'true';
  }

  // load saved name on profile
  const savedName = localStorage.getItem('userName');
  const profileName = document.getElementById('profileName');
  if (profileName && savedName) {
    profileName.textContent = savedName;
  }

  // fill in settings fields
  const nameInput = document.getElementById('newName');
  if (nameInput && savedName) {
    nameInput.value = savedName;
  }

  // restore notification toggle
  const notifToggle = document.getElementById('notifToggle');
  if (notifToggle) {
    notifToggle.checked = localStorage.getItem('notifications') === 'true';
  }
});

// login handler
function handleLogin() {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const errorMsg = document.getElementById('error-msg');
  const btnText = document.getElementById('btnText');
  const spinner = document.getElementById('btnSpinner');
  const btn = document.getElementById('loginBtn');

  // validate email format
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailValid || password.length < 2) {
    errorMsg.classList.remove('hidden');
    return;
  }

  errorMsg.classList.add('hidden');

  // check credentials
  if (email !== 'basil@uni.edu' || password !== '1234') {
    errorMsg.classList.remove('hidden');
    return;
  }

  // show loading
  btnText.classList.add('hidden');
  spinner.classList.remove('hidden');
  btn.disabled = true;

  setTimeout(() => {
    window.location.href = 'profile.html';
  }, 1000);
}

// show/hide password
const togglePwBtn = document.getElementById('togglePw');
if (togglePwBtn) {
  togglePwBtn.addEventListener('click', () => {
    const pwInput = document.getElementById('password');
    if (pwInput.type === 'password') {
      pwInput.type = 'text';
      togglePwBtn.textContent = 'Hide';
    } else {
      pwInput.type = 'password';
      togglePwBtn.textContent = 'Show';
    }
  });
}

// toggle dark mode from navbar button
function toggleDark() {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('darkMode', isDark);

  // sync the switch if we're on settings
  const darkSwitch = document.getElementById('darkToggle');
  if (darkSwitch) darkSwitch.checked = isDark;
}

// toggle dark mode from settings switch
function toggleDarkFromSwitch(el) {
  document.body.classList.toggle('dark', el.checked);
  localStorage.setItem('darkMode', el.checked);
}

// save settings
function saveSettings() {
  const nameInput = document.getElementById('newName');
  const newPassword = document.getElementById('newPassword').value;
  const notifToggle = document.getElementById('notifToggle');
  const saveMsg = document.getElementById('saveMsg');

  if (nameInput.value.trim()) {
    localStorage.setItem('userName', nameInput.value.trim());
  }

  if (newPassword.trim()) {
    // in a real app this would go to the server
    localStorage.setItem('userPassword', newPassword.trim());
  }

  localStorage.setItem('notifications', notifToggle.checked);

  // show success message
  saveMsg.classList.remove('hidden');
  setTimeout(() => {
    saveMsg.classList.add('hidden');
  }, 3000);
}

// logout clears session and goes back to login
function logout() {
  window.location.href = 'index.html';
}

// allow pressing Enter to submit login
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && document.getElementById('loginBtn')) {
    handleLogin();
  }
});