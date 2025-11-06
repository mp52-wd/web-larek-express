import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();
const PORT = 3000;
const DB_ADDRESS = 'mongodb://127.0.0.1:27017/weblarek';

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'Web-ларёк API работает!' });
});

mongoose.connect(DB_ADDRESS)
  .then(() => {
    process.stdout.write('Подключение к MongoDB успешно\n');
  })
  .catch((error) => {
    process.stdout.write(`Ошибка подключения к MongoDB: ${error.message}\n`);
    process.exit(1);
  });

app.listen(PORT, () => {
  process.stdout.write(`Сервер запущен на порту ${PORT}\n`);
});
