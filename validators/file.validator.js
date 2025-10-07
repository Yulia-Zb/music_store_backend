import { body } from "express-validator";
import { createValidatorMiddleware } from "../middlewares/validator.middleware.js";

const filenameRules = () =>
  body("filename").isString().withMessage("Поле 'filename' должно быть строкой");

export const createFileValidator = createValidatorMiddleware([
  filenameRules().exists().withMessage("Поле 'filename' обязательно"),
]);

export const updateFileValidator = createValidatorMiddleware([filenameRules().optional()]);
