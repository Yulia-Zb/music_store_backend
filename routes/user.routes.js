import { Router } from "express";
import UserController from "../controllers/user.controller.js";
import { requireAuth, allowRoles } from "../middlewares/auth.middleware.js";
import { updateUserValidator } from "../validators/auth.validator.js";
import { Roles } from "../models/User.js";

const router = Router();

router.patch("/make/manager/:id", requireAuth, allowRoles(Roles.ADMIN), UserController.makeManager);
router.get("/", requireAuth, allowRoles(Roles.ADMIN), UserController.getAll);
router.get("/me", requireAuth, UserController.getMe);
router.get("/:id", requireAuth, allowRoles(Roles.ADMIN, Roles.MANAGER), UserController.getById);
router.patch(
  "/:id",
  requireAuth,
  allowRoles(Roles.ADMIN),
  updateUserValidator,
  UserController.update
);
router.delete("/:id", requireAuth, allowRoles(Roles.ADMIN), UserController.delete);

export default router;
