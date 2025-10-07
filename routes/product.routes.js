import { Router } from "express";
import ProductController from "../controllers/product.controller.js";
import { requireAuth, allowRoles } from "../middlewares/auth.middleware.js";
import { createProductValidator } from "../validators/product.validator.js";
import { Roles } from "../models/User.js";

const router = Router();

router.post(
  "/",
  requireAuth,
  allowRoles(Roles.ADMIN, Roles.MANAGER),
  createProductValidator,
  ProductController.create
);
router.get("/", ProductController.getAll);
router.get("/:id", ProductController.getById);
router.patch("/:id", requireAuth, allowRoles(Roles.ADMIN, Roles.MANAGER), ProductController.update);
router.delete(
  "/:id",
  requireAuth,
  allowRoles(Roles.ADMIN, Roles.MANAGER),
  ProductController.delete
);

export default router;
