import express from "express";
import SalaryController from "../controllers/salaryController.js";
import AuthMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

const {protect} = AuthMiddleware;

router.post("/", protect, SalaryController.createSalary);                     
router.get("/", protect, SalaryController.getAllSalaries);                       
router.get("/:salaryId", protect, SalaryController.getSalaryById);               
router.get("/employee/:employeeNumber", protect, SalaryController.getSalariesByEmployee); 
router.put("/:salaryId", protect, SalaryController.updateSalary);                
router.delete("/:salaryId", protect, SalaryController.deleteSalary);              
router.get("/report/:month", protect, SalaryController.getMonthlyPayrollReport);  

export default router;