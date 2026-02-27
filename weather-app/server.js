import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';

const app = express();
app.use(cors()); // разрешаем запросы с React
app.use(express.json());

const TOKEN = 'rVpXHZ0W2PP-FO59Ps39n2bCNfrYJCBrvlT9_h_TzIMPRoagyR9t4-9xdvbZCXCA'; // вставь свой токен

app.get('/search', async (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: 'Query missing' });

  try {
    const response = await fetch(`https://api.genius.com/search?q=${encodeURIComponent(q)}`, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    });

    const text = await response.text(); // сначала получаем как текст
    try {
      const data = JSON.parse(text); // пробуем распарсить
      res.json(data.response.hits.map(hit => ({
        id: hit.result.id,
        title: hit.result.title,
        artist: hit.result.primary_artist.name,
        url: hit.result.url
      })));
    } catch (err) {
      console.error('Ответ от Genius не JSON:', text);
      res.status(500).json({ error: 'Invalid JSON from Genius API', text });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));