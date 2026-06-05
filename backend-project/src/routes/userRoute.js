import authController from "../controllers/authcontroller.js";
import express from "express";

const router = express.Router();

router.post("/register", authController.register);
router.post("/login", authController.login)

export default router;