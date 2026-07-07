export default async function handler(req, res) {
  // CORS для ssvnauka.com
  res.setHeader('Access-Control-Allow-Origin', 'https://ssvnauka.com');
  res.setHeader('Access-Control-Allow-Methods', 'POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'method not allowed' });
  }

  const { event, detail } = req.body || {};
  if (!event) {
    return res.status(400).json({ error: 'bad payload' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  
  if (!token || !chatId) {
    return res.status(500).json({ error: 'server not configured' });
  }

  const text = `🩺 *Прескрининг ssvnauka.com*\n` +
    `Событие: \`${event}\`\n` +
    `${detail ? `Детали: ${detail}\n` : ''}` +
    `Время: ${new Date().toISOString()}`;

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      chat_id: chatId,
      text,
      parse_mode: 'Markdown'
    })
  }).catch(() => {});

  res.status(200).json({ ok: true });
}
