// Gives the contact form its EmailJS settings, read from the Vercel
// environment variables. These three values are public by design: EmailJS
// needs them in the browser. Never return anything else from here.
module.exports = (req, res) => {
  const { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY } = process.env;
  res.setHeader('Cache-Control', 'no-store');
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    res.status(503).json({ error: 'The contact form is not configured.' });
    return;
  }
  res.status(200).json({ SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY });
};
