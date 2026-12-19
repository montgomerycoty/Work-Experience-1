
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

// Record when the form loads
const formLoadedAt = Date.now();

// Honeypot and timing protection
const honeypot = document.getElementById('website');
const MIN_FILL_TIME_MS = 3000;

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  statusEl.textContent = '';
  statusEl.className = 'form-status';

  // Check for spam BEFORE sending the request
  const tooFast = !formLoadedAt || !Number.isFinite(formLoadedAt) || Date.now() - formLoadedAt < MIN_FILL_TIME_MS;

  if (honeypot.value || tooFast) {
    form.reset();
    statusEl.textContent = "Thanks, we'll be in touch within one business day.";
    statusEl.classList.add('form-status--success');
    button.disabled = false;
    return;
  }

  const data = Object.fromEntries(new FormData(form));

  // Timestamp: send the time the form loaded
  data.formLoadedAt = formLoadedAt;

  try {
    const response = await fetch('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();

    if (!result.ok) {
      throw new Error(result.error || 'Something went wrong.');
    }

    form.reset();
    statusEl.textContent = "Thanks, we'll be in touch within one business day.";
    statusEl.classList.add('form-status--success');
  } catch (error) {
    statusEl.textContent = error.message || 'Something went wrong. Please email hello@calicomedia.co instead.';
    statusEl.classList.add('form-status--error');
  } finally {
    button.disabled = false;
  }
});
