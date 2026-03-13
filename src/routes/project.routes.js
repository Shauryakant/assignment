import { Router } from "express";
import {
  createProject,
  deleteProjectById,
  getProjectById,
  getProjects,
  updateProjectById,
} from "../controllers/project.controller.js";
import { checkToken, requireRoles } from "../middlewares/auth.middleware.js";
import { UserRolesEnum } from "../utils/constants.js";

const router = Router();

router.use(checkToken);

router.get("/", getProjects);
router.post("/", requireRoles([UserRolesEnum.ADMIN]), createProject);
router.get("/:projectId", getProjectById);
router.put("/:projectId", requireRoles([UserRolesEnum.ADMIN]), updateProjectById);
router.delete(
  "/:projectId",
  requireRoles([UserRolesEnum.ADMIN]),
  deleteProjectById,
);

export default router;
