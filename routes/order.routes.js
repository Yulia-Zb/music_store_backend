import { Router } from "express";
import OrderController from "../controllers/order.controller.js";
import { requireAuth, allowRoles } from "../middlewares/auth.middleware.js";
import { createOrderValidator, updateOrderValidator } from "../validators/order.validator.js";
import { Roles } from "../models/User.js";

const router = Router();

router.post("/", requireAuth, createOrderValidator, OrderController.create);
router.get("/", requireAuth, allowRoles(Roles.ADMIN, Roles.MANAGER), OrderController.getAll);
router.get("/my", requireAuth, OrderController.getMyOrders);
router.get("/:id", requireAuth, allowRoles(Roles.ADMIN, Roles.MANAGER), OrderController.getById);
router.patch(
  "/:id",
  requireAuth,
  allowRoles(Roles.ADMIN, Roles.MANAGER),
  updateOrderValidator,
  OrderController.update
);
router.delete("/:id", requireAuth, allowRoles(Roles.ADMIN), OrderController.delete);

export default router;
