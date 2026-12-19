
app.post('/contact', async (req, res) => {

  // 1. Get information sent by the form
  const { website, formLoadedAt } = req.body;

  // 2. Calculate how long the form was open
  const elapsedTime = Date.now() - Number(formLoadedAt);

  // 3. Check for spam
  if (website || elapsedTime < 3000) {
    return res.status(200).json({ ok: true });
  }

  // 4. Validate the actual form information
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      ok: false,
      error: 'Please complete all fields.'
    });
  }

  // 5. Process genuine submissions here
  // Send email or save message to database

  return res.status(200).json({ ok: true });

});
