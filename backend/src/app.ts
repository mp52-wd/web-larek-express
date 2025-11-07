import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import path from 'path';
import { errors } from 'celebrate';
import productRoutes from './routes/products';
import orderRoutes from './routes/orders';
import { requestLogger, errorLogger } from './middlewares/logger';
import errorHandler from './middlewares/errorHandler';

const app = express();
const PORT = 3000;
const DB_ADDRESS = 'mongodb://127.0.0.1:27017/weblarek';

app.use(requestLogger);
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(productRoutes);
app.use(orderRoutes);

app.get('/', (_req, res) => {
  res.json({ message: 'Web-ларёк API работает!' });
});

app.use('*', (_req, res) => {
  res.status(404).json({ message: 'Страница не найдена' });
});

app.use(errorLogger);
app.use(errors());
app.use(errorHandler);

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
