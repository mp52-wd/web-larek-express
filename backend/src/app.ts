import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'Web-ларёк API работает!' });
});

app.listen(PORT, () => {
  process.stdout.write(`Сервер запущен на порту ${PORT}\n`);
});
