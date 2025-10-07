import { body } from "express-validator";
import { createValidatorMiddleware } from "../middlewares/validator.middleware.js";

const nameRules = () =>
  body("name")
    .isString()
    .withMessage("Поле 'name' должно быть строкой")
    .isLength({ min: 3 })
    .withMessage("Поле 'name' должно содержать минимум 3 символа");

const descriptionRules = () =>
  body("description")
    .isString()
    .withMessage("Поле 'description' должно быть строкой")
    .isLength({ min: 50 })
    .withMessage("Поле 'description' должно содержать минимум 50 символов");

export const createCategoryValidator = createValidatorMiddleware([
  nameRules().exists().withMessage("Поле 'name' является обязательным"),
  descriptionRules().exists().withMessage("Поле 'description' является обязательным"),
]);

export const updateCategoryValidator = createValidatorMiddleware([
  nameRules().optional(),
  descriptionRules().optional(),
]);
