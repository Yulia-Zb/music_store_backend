import { body } from "express-validator";
import { createValidatorMiddleware } from "../middlewares/validator.middleware.js";

const titleRules = () =>
  body("title")
    .isString()
    .withMessage("Поле 'title' должно быть строкой")
    .isLength({ min: 3 })
    .withMessage("Поле 'title' должно содержать минимум 3 символа");

const priceRules = () =>
  body("price")
    .isNumeric()
    .withMessage("Поле 'price' должно  содержать только цифры")
    .isFloat({ min: 0 })
    .withMessage("Поле 'price' должно быть положительным числом");

const brandRules = () =>
  body("brand")
    .isString()
    .withMessage("Поле 'brand' должно быть строкой")
    .isLength({ min: 3 })
    .withMessage("Поле 'brand' должно содержать минимум 3 символа");

const descriptionRules = () =>
  body("description")
    .isString()
    .withMessage("Поле 'description' должно быть строкой")
    .isLength({ min: 50 })
    .withMessage("Поле 'description' должно содержать минимум 50 символов");

const categoryRules = () =>
  body("category").isMongoId().withMessage("Поле 'category' должно быть в формате 'ObjectId'");

const fileRules = () =>
  body("file").isMongoId().withMessage("Поле 'file' должно быть в формате 'ObjectId'");

export const createProductValidator = createValidatorMiddleware([
  titleRules().exists().withMessage("Поле 'title' является обязательным"),
  priceRules().exists().withMessage("Поле 'price' является обязательным"),
  brandRules().exists().withMessage("Поле 'brand' является обязательным"),
  descriptionRules().exists().withMessage("Поле 'description' является обязательным"),
  categoryRules().exists().withMessage("Поле 'category' является обязательным"),
  fileRules().exists().withMessage("Поле 'file' является обязательным"),
]);

export const updateProductValidator = createValidatorMiddleware([
  titleRules().optional(),
  priceRules().optional(),
  brandRules().optional(),
  descriptionRules().optional(),
  categoryRules().optional(),
  fileRules().optional(),
]);
