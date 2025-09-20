const BACKEND_URL = 'http://localhost:3000';

function loginUser(email, password, role) {
  fetch(`${BACKEND_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password, role })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
  })
  .catch(err => console.error('Login error:', err));
}
