require('dotenv').config();
const path = require('path');
const fs = require('fs/promises');
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 5000;
const origins = (process.env.CLIENT_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean);
const smtpPort = Number(process.env.SMTP_PORT || 587);
const smtpUser = process.env.SMTP_USER || '';
const smtpPass = process.env.SMTP_PASS || '';
const contactEmail = process.env.CONTACT_EMAIL || 'sudheer.maddala76@gmail.com';
const mailer = smtpUser && smtpPass && smtpPass !== 'replace-with-google-app-password' &&
  Number.isInteger(smtpPort) && smtpPort > 0 && smtpPort <= 65535
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: smtpPort,
      secure: process.env.SMTP_SECURE === 'true',
      auth: { user: smtpUser, pass: smtpPass }
    })
  : null;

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

app.get('/api/health', (_req, res) => res.json({ ok: true, emailConfigured: Boolean(mailer) }));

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
  if (!mailer) return res.status(503).json({ error: 'Email delivery is not configured on the server yet.' });

  const entry = { name: name.trim(), email: email.trim(), message: message.trim(), at: new Date().toISOString() };
  try {
    await mailer.sendMail({
      from: smtpUser,
      to: contactEmail,
      replyTo: entry.email,
      subject: 'New portfolio contact form message',
      text: `Name: ${entry.name}\nEmail: ${entry.email}\n\nMessage:\n${entry.message}`
    });
  } catch (error) {
    console.error('Could not send portfolio contact email:', error);
    return res.status(502).json({ error: 'Could not deliver the message. Please try again or email me directly.' });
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
  console.log(`Email delivery ${mailer ? 'configured' : 'not configured'}`);
});


const cors = require("cors");

