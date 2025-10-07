import { Router } from "express";
import CategoryController from "../controllers/category.controller.js";
import { requireAuth, allowRoles } from "../middlewares/auth.middleware.js";
import {
  createCategoryValidator,
  updateCategoryValidator,
} from "../validators/category.validator.js";
import { Roles } from "../models/User.js";

const router = Router();

router.post(
  "/",
  requireAuth,
  allowRoles(Roles.ADMIN, Roles.MANAGER),
  createCategoryValidator,
  CategoryController.create
);
router.get("/", CategoryController.getAll);
router.get("/:id", CategoryController.getById);
router.patch(
  "/:id",
  requireAuth,
  allowRoles(Roles.ADMIN, Roles.MANAGER),
  updateCategoryValidator,
  CategoryController.update
);
router.delete(
  "/:id",
  requireAuth,
  allowRoles(Roles.ADMIN, Roles.MANAGER),
  CategoryController.delete
);

export default router;
