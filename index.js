// Navigate from index.html to rsvp.html
const rsvpBtn = document.getElementById('rsvp-btn');
if (rsvpBtn) {
  rsvpBtn.addEventListener('click', () => {
    window.location.href = 'rsvp.html';
  });
}

// Handle RSVP form submission
const form = document.getElementById('rsvp-form');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const attending = document.getElementById('attending').value;

    const response = document.getElementById('response');
    response.textContent = `Thanks ${name}! Your RSVP: ${attending}`;
    response.style.color = 'green';

    form.reset();
  });
}
