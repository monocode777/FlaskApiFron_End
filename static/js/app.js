const result = document.getElementById('result');

// Tabs
const tabs = document.querySelectorAll('.tab');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

tabs.forEach(t => t.addEventListener('click', (e) => {
  tabs.forEach(x => x.classList.remove('active'));
  e.target.classList.add('active');
  const target = e.target.getAttribute('data-target');
  if (target === 'login') {
    loginForm.classList.add('active');
    loginForm.classList.remove('hidden');
    registerForm.classList.remove('active');
    registerForm.classList.add('hidden');
  } else {
    registerForm.classList.add('active');
    registerForm.classList.remove('hidden');
    loginForm.classList.remove('active');
    loginForm.classList.add('hidden');
  }
}));

// LOGIN
const loginBtn = document.getElementById('login-btn');
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  result.innerHTML = '';
  loginBtn.disabled = true;
  loginBtn.textContent = 'Enviando...';

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  try {
    const res = await fetch(API_BASE + '/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok && data.token) {
      result.innerHTML = `<div class="token">Token: ${data.token}</div>`;
    } else {
      const memeUrl = 'https://i.imgflip.com/30b1gx.jpg';
      result.innerHTML = `<div style="text-align:center"><img class='error-img' src='${memeUrl}' alt='error meme'><div style="margin-top:8px;color:var(--muted)">${data.message ? escapeHtml(data.message) : 'Credenciales inválidas'}</div></div>`;
    }
  } catch (err) {
    const memeUrl = 'https://i.imgflip.com/30b1gx.jpg';
    result.innerHTML = `<div style="text-align:center"><img class='error-img' src='${memeUrl}' alt='error meme'><div style="margin-top:8px;color:var(--muted)">${escapeHtml(err.message)}</div></div>`;
  } finally {
    loginBtn.disabled = false;
    loginBtn.textContent = 'Entrar';
  }
});

// REGISTER
const registerBtn = document.getElementById('register-btn');
registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  result.innerHTML = '';
  registerBtn.disabled = true;
  registerBtn.textContent = 'Enviando...';

  const name = document.getElementById('rname').value;
  const email = document.getElementById('remail').value;
  const password = document.getElementById('rpassword').value;

  try {
    // El endpoint remoto espera '/users/register' y campos 'username' y 'password'
    const res = await fetch(API_BASE + '/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: email, name, password }),
    });

    const data = await res.json();

    if (res.ok) {
      // Asumimos que el endpoint devuelve un mensaje o token
      if (data.token) {
        result.innerHTML = `<div class="token">Registrado. Token: ${data.token}</div>`;
      } else if (data.message) {
        result.innerHTML = `<div style="color:var(--success);">${escapeHtml(data.message)}</div>`;
      } else {
        result.innerHTML = `<div style="color:var(--success);">Registro completado</div>`;
      }
    } else {
      const memeUrl = 'https://i.imgflip.com/30b1gx.jpg';
      result.innerHTML = `<div style="text-align:center"><img class='error-img' src='${memeUrl}' alt='error meme'><div style="margin-top:8px;color:var(--muted)">${data.message ? escapeHtml(data.message) : 'Error en el registro'}</div></div>`;
    }
  } catch (err) {
    const memeUrl = 'https://i.imgflip.com/30b1gx.jpg';
    result.innerHTML = `<div style="text-align:center"><img class='error-img' src='${memeUrl}' alt='error meme'><div style="margin-top:8px;color:var(--muted)">${escapeHtml(err.message)}</div></div>`;
  } finally {
    registerBtn.disabled = false;
    registerBtn.textContent = 'Registrar';
  }
});

function escapeHtml(s) {
  return String(s).replace(/[&<>\"]/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
}
