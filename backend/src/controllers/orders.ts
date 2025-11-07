import { Request, Response, NextFunction } from 'express';
import { faker } from '@faker-js/faker';
import Product from '../models/product';

const createOrder = (req: Request, res: Response, next: NextFunction) => {
  const {
    items, total, payment, email, phone, address,
  } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Поле items обязательно и должно содержать товары' });
  }

  Product.find({ _id: { $in: items } })
    .then((products) => {
      if (products.length !== items.length) {
        return res.status(400).json({ message: 'Некоторые товары не найдены' });
      }

      const invalidProducts = products.filter((product) => product.price === null);
      if (invalidProducts.length > 0) {
        return res.status(400).json({ message: 'Нельзя заказать товары без цены' });
      }

      const calculatedTotal = products.reduce((sum, product) => sum + (product.price || 0), 0);
      if (calculatedTotal !== total) {
        return res.status(400).json({ message: 'Неверная сумма заказа' });
      }

      const orderId = faker.string.uuid();

      return res.status(201).json({
        id: orderId,
        total,
        items,
        payment,
        email,
        phone,
        address,
      });
    })
    .catch(next);

  return undefined;
};

export default createOrder;
