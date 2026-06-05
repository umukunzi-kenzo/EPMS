import express from "express";
import DepartmentController from "../controllers/departmentController.js";
import AuthMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

const {protect} = AuthMiddleware;

router.post("/", protect, DepartmentController.createDepartment);         
router.get("/", protect, DepartmentController.getAllDepartments);           
router.get("/:departmentCode", protect, DepartmentController.getSingleDepartment);
router.put("/:departmentCode", protect, DepartmentController.updateDepartment);   
router.delete("/:departmentCode", protect, DepartmentController.deleteDepartment);

export default router;