import { body } from "express-validator";
import { createValidatorMiddleware } from "../middlewares/validator.middleware.js";

const userRules = () =>
  body("user").isMongoId().withMessage("Поле 'user' должно быть в формате 'ObjectId'");

const productsArrayRules = () =>
  body("products")
    .isArray({ min: 1 })
    .withMessage("Поле 'products' должно быть массивом, содержащим хотя бы один товар");

const productRules = () =>
  body("products.*.product")
    .isMongoId()
    .withMessage("Поле 'product' должно быть в формате 'ObjectId'");

const quantityRules = () =>
  body("products.*.quantity")
    .isInt({ min: 1 })
    .withMessage("Поле 'quantity' должно быть целым, положительным числом");

export const createOrderValidator = createValidatorMiddleware([
  userRules().exists().withMessage("Поле 'user' является обязательным"),
  productsArrayRules().exists().withMessage("Поле 'products' является обязательным"),
  productRules().exists().withMessage("Поле 'product' является обязательным"),
  quantityRules().exists().withMessage("Поле 'quantity' является обязательным"),
]);

export const updateOrderValidator = createValidatorMiddleware([
  userRules().optional(),
  productsArrayRules().optional(),
  productRules().optional(),
  quantityRules().optional(),
]);
