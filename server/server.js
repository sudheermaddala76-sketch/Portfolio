require('dotenv').config();
const path = require('path');
const fs = require('fs/promises');
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;
const origins = (process.env.CLIENT_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean);
const resendApiKey = process.env.RESEND_API_KEY || '';
const contactEmail = process.env.CONTACT_EMAIL || 'sudheer.maddala76@gmail.com';

app.use(cors({ origin: origins.length ? origins : true }));
app.use(express.json({ limit: '10kb' }));

// very small in-memory rate limit: 5 messages / hour / IP
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 3600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    emailConfigured: Boolean(resendApiKey)
  });
});

app.get('/api/projects', async (_req, res) => {
  try {
    const raw = await fs.readFile(path.join(__dirname, 'data', 'projects.json'), 'utf8');
    res.json(JSON.parse(raw));
  } catch {
    res.status(500).json({ error: 'Could not load projects' });
  }
});

app.post('/api/contact', async (req, res) => {
  const { name = '', email = '', message = '', website = '' } = req.body || {};
  if (website) return res.json({ ok: true }); // honeypot: bots fill this
  if (limited(req.ip)) return res.status(429).json({ error: 'Too many messages. Try again later.' });
  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string')
    return res.status(400).json({ error: 'Name, email and message must be text.' });
  if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email) || !message.trim())
    return res.status(400).json({ error: 'Name, valid email and message are required.' });
  if (name.length > 80 || email.length > 120 || message.length > 2000)
    return res.status(400).json({ error: 'Input too long.' });
  if (!resendApiKey) {
    return res.status(503).json({
      error: 'Email API is not configured.'
    });
  }

  const entry = { name: name.trim(), email: email.trim(), message: message.trim(), at: new Date().toISOString() };
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [contactEmail],
        reply_to: entry.email,
        subject: 'New portfolio contact form message',
        text: `Name: ${entry.name}\nEmail: ${entry.email}\n\nMessage:\n${entry.message}`
      })
    });
    const result = await response.json();
    if (!response.ok) {
      console.error('Resend API error:', result);
      return res.status(502).json({
        error: 'Could not deliver the message. Please try again.'
      });
    }
    console.log('Email sent successfully:', result.id);
  } catch (error) {
    console.error('Could not send portfolio contact email:', error);
    return res.status(502).json({
      error: 'Email service connection failed.'
    });
  }

  try {
    const file = path.join(__dirname, 'data', 'messages.json');
    let list = [];
    try {
      list = JSON.parse(await fs.readFile(file, 'utf8'));
      if (!Array.isArray(list)) throw new Error('Stored messages must be an array.');
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    list.push(entry);
    await fs.writeFile(file, JSON.stringify(list, null, 2));
  } catch (error) {
    console.error('Contact email delivered, but could not archive the message:', error);
  }

  res.json({ ok: true });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Email delivery ${resendApiKey ? 'configured' : 'not configured'}`);
});

