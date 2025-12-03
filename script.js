// script.js — small interactive behaviors
document.addEventListener('DOMContentLoaded', function () {
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Theme toggle (simple)
  const themeBtn = document.getElementById('themeToggle');
  themeBtn.addEventListener('click', function () {
    const body = document.body;
    if (body.style.filter === 'invert(0)') {
      body.style.filter = '';
      themeBtn.textContent = '🌙';
    } else {
      body.style.filter = 'invert(0)'; // no heavy theme change, placeholder
      themeBtn.textContent = '☀️';
    }
  });

  // Copy email
  const copyEmail = document.getElementById('copyEmail');
  copyEmail.addEventListener('click', function () {
    navigator.clipboard?.writeText('sadhanamaru88@gmail.com')
      .then(() => {
        copyEmail.textContent = 'Copied!';
        setTimeout(()=> copyEmail.textContent = 'Copy Email', 1500);
      })
      .catch(()=> {
        alert('Please copy email manually: sadhanamaru88@gmail.com');
      });
  });
});

// Contact handler: open mail client with prefilled subject/body
function handleContact(e) {
  e.preventDefault();
  const name = encodeURIComponent(document.getElementById('name').value.trim());
  const message = encodeURIComponent(document.getElementById('message').value.trim());
  const to = 'sadhanamaru88@gmail.com';
  const subject = encodeURIComponent('Contact from Resume Website — ' + (name || 'Visitor'));
  const body = encodeURIComponent(message + '\n\n— Sent via resume site');
  // open mail client
  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  return false;
}
