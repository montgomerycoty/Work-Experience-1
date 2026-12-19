
const path = require('path');
const express = require('express');
const { sendToSupport } = require('./support');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public'), { extensions: ['html'] }));

app.post('/contact', (req, res) => {

  console.log('CONTACT ROUTE REACHED');
  console.log('Honeypot value:', req.body.website);

  // Get honeypot and timestamp information
  const website = req.body.website || '';
  const formLoadedAt = Number(req.body.formLoadedAt);

  // CHECK 1: Honeypot
  console.log('Website:', JSON.stringify(website));
console.log('Type:', typeof website);
console.log('Length:', website.length);
  if (typeof website === 'string' && website.trim() !== '') {
    console.log('honeypot')
    return res.status(200).json({ ok: true });
  }

  // CHECK 2: Timing check
  const elapsedTime = Date.now() - formLoadedAt;

  console.log('Form submission time:', elapsedTime, 'milliseconds');

  if (!Number.isFinite(formLoadedAt) || elapsedTime < 3000) {
    console.log('TIMING CHECK FAILED: Submitted too quickly!');
    return res.status(200).json({ ok: true });
  }
  console.log('TIMING CHECK PASSED: Submission took long enough.');

  // Original form validation
  const name = (req.body.name || '').trim();
  const email = (req.body.email || '').trim();
  const message = (req.body.message || '').trim();

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Please fill in your name, email and message.' });
  }

  // Original support submission
  sendToSupport({ name, email, message });
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Calico Media site running at http://localhost:${PORT}`);
});
