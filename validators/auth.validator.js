import { body } from "express-validator";
import { createValidatorMiddleware } from "../middlewares/validator.middleware.js";

const firstNameRules = () =>
  body("firstName")
    .isString()
    .withMessage("Поле 'firstName' должно быть строкой")
    .isLength({ min: 2 })
    .withMessage("Поле 'firstName' должно содержать минимум 2 символа");

const lastNameRules = () =>
  body("lastName")
    .isString()
    .withMessage("Поле 'lastName' должно быть строкой")
    .isLength({ min: 2 })
    .withMessage("Поле 'lastName' должно содержать минимум 2 символа");

const emailRules = () =>
  body("email").isEmail().withMessage("Поле 'email' должно содержать символ '@'");

const passwordRules = () =>
  body("password")
    .isStrongPassword()
    .withMessage(
      "Поле 'password' должно быть строкой, которая содержит минимум 1 заглавную букву,1 строчную букву, 1 число и 1 специальный символ"
    );

export const registerValidator = createValidatorMiddleware([
  firstNameRules().exists().withMessage("Поле 'firstName' является обязательным"),
  lastNameRules().exists().withMessage("Поле 'lastName' является обязательным"),
  emailRules().exists().withMessage("Поле 'email' является обязательным"),
  passwordRules().exists().withMessage("Поле 'password' является обязательным"),
]);

export const updateUserValidator = createValidatorMiddleware([
  firstNameRules().optional(),
  lastNameRules().optional(),
  emailRules().optional(),
  passwordRules().optional(),
]);

export const loginValidator = createValidatorMiddleware([
  emailRules().exists().withMessage("Поле 'email' является обязательным"),
  passwordRules().exists().withMessage("Поле 'password' является обязательным"),
]);
