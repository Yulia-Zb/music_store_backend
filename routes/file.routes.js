import { Router } from "express";
import FileController from "../controllers/file.controller.js";
import { requireAuth, allowRoles } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";
import { Roles } from "../models/User.js";
import { createFileValidator, updateFileValidator } from "../validators/file.validator.js";

const router = Router();

router.post(
  "/",
  requireAuth,
  allowRoles(Roles.ADMIN, Roles.MANAGER),
  upload.single("image"),
  createFileValidator,
  FileController.create
);
router.get("/", requireAuth, allowRoles(Roles.ADMIN, Roles.MANAGER), FileController.getAll);
router.get("/:id", FileController.getById);
router.patch(
  "/:id",
  requireAuth,
  allowRoles(Roles.ADMIN, Roles.MANAGER),
  upload.single("image"),
  updateFileValidator,
  FileController.update
);
router.delete("/:id", requireAuth, allowRoles(Roles.ADMIN, Roles.MANAGER), FileController.delete);

export default router;
