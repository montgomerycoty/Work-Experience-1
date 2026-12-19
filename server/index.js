
const path = require('path');
const express = require('express');
const { sendToSupport } = require('./support');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public'), { extensions: ['html'] }));

app.post('/contact', (req, res) => {

  // Get honeypot and timestamp information
  const website = req.body.website || '';
  const formLoadedAt = Number(req.body.formLoadedAt);

  // CHECK 1: Honeypot
  if (typeof website === 'string' && website.trim() !== '') {
    return res.status(200).json({ ok: true });
  }

  // CHECK 2: Timing check
  const elapsedTime = Date.now() - formLoadedAt;

  if (!formLoadedAt || !Number.isFinite(formLoadedAt) || elapsedTime < 3000) {
    return res.status(200).json({ ok: true });
  }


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
