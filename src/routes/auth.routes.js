import { Router } from "express";
import {
  login,
  registerUser,
  logout,
  refreshAccessToken,
  changePassword,
  getCurrentUser,
} from "../controllers/auth.controller.js";
import { checkToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", registerUser);
router.post("/login", login);
router.post("/refresh-token", refreshAccessToken);
router.post("/change-password", checkToken, changePassword);
router.post("/logout", checkToken, logout);
router.get("/current-user", checkToken, getCurrentUser);

export default router;
