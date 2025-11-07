import { Request, Response, NextFunction } from 'express';

interface CustomError extends Error {
  statusCode?: number;
  code?: number;
}

const errorHandler = (err: CustomError, _req: Request, res: Response, _next: NextFunction) => {
  let { statusCode = 500, message } = err;

  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Ошибка валидации данных';
  }

  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Неверный формат данных';
  }

  if (err.code === 11000) {
    statusCode = 409;
    message = 'Товар с таким названием уже существует';
  }

  res.status(statusCode).json({
    message: statusCode === 500 ? 'На сервере произошла ошибка' : message,
  });
};

export default errorHandler;
