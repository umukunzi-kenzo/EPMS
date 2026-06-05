import express from "express";
import EmployeeController from "../controllers/employeeController.js";
import AuthMiddleware  from "../middleware/authMiddleware.js";

const router = express.Router(); 

const {protect} = AuthMiddleware;

router.post("/", protect, EmployeeController.createEmployee);              
router.get("/", protect, EmployeeController.getAllEmployees);              
router.get("/:employeeNumber", protect, EmployeeController.getEmployeeByNumber);
router.put("/:employeeNumber", protect, EmployeeController.updateEmployee);     
router.delete("/:employeeNumber", protect, EmployeeController.deleteEmployee);  

export default router;