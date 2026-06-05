import Salary from "../models/salary.js";
import Employee from "../models/employee.js";
import Department from "../models/department.js";


class SalaryController{
      async createSalary(req, res) {
        try {
            const {
                salaryId,
                grossSalary,
                totalDeduction,
                netSalary,
                month,
                employeeNumber
            } = req.body;
            
            const exists = await Salary.findOne({ salaryId });
            if (exists) {
                return res.status(400).json({ 
                    success: false, 
                    message: "Salary ID already exists" 
                });
            }
            
            const employee = await Employee.findOne({ employeeNumber });
            if (!employee) {
                return res.status(400).json({ 
                    success: false, 
                    message: "Employee number does not exist" 
                });
            }
            
            const salary = await Salary.create({
                salaryId,
                grossSalary,
                totalDeduction,
                netSalary,
                month,
                employeeNumber
            });
            
            res.status(201).json({ 
                success: true, 
                message: "Salary record created successfully",
                salary 
            });
        } catch (error) {
            res.status(500).json({ success: false, message: "Server error" });
        }
    }


     async getAllSalaries(req, res) {
        try {
            const salaries = await Salary.find().sort({ createdAt: -1 });
            res.json({ success: true, salaries });
        } catch (error) {
            res.status(500).json({ success: false, message: "Server error" });
        }
    }
    
    async getSalaryById(req, res) {
        try {
            const { salaryId } = req.params;
            const salary = await Salary.findOne({ salaryId });
            
            if (!salary) {
                return res.status(404).json({ success: false, message: "Salary record not found" });
            }
            
            res.json({ success: true, salary });
        } catch (error) {
            res.status(500).json({ success: false, message: "Server error" });
        }
    }
        

    async getSalariesByEmployee(req, res) {
        try {
            const { employeeNumber } = req.params;
            const salaries = await Salary.find({ employeeNumber });
            
            res.json({ success: true, salaries });
        } catch (error) {
            res.status(500).json({ success: false, message: "Server error" });
        }
    }

      async updateSalary(req, res) {
        try {
            const { salaryId } = req.params;
            
            const salary = await Salary.findOneAndUpdate(
                { salaryId: salaryId },
                req.body,
                { new: true, runValidators: true }
            );
            
            if (!salary) {
                return res.status(404).json({ success: false, message: "Salary record not found" });
            }
            
            res.json({ 
                success: true, 
                message: "Salary record updated successfully",
                salary 
            });
        } catch (error) {
            res.status(500).json({ success: false, message: "Server error" });
        }
    }

    async deleteSalary(req, res) {
        try {
            const { salaryId } = req.params;
            
            const salary = await Salary.findOneAndDelete({ salaryId: salaryId });
            
            if (!salary) {
                return res.status(404).json({ success: false, message: "Salary record not found" });
            }
            
            res.json({ success: true, message: "Salary record deleted successfully" });
        } catch (error) {
            res.status(500).json({ success: false, message: "Server error" });
        }
    }
    
   
    async getMonthlyPayrollReport(req, res) {
        try {
            const { month } = req.params;
            
            const salaries = await Salary.find({ month });
            
            const report = await Promise.all(
                salaries.map(async (salary) => {
                    const employee = await Employee.findOne({ 
                        employeeNumber: salary.employeeNumber 
                    });
                    const department = await Department.findOne({ 
                        departmentCode: employee?.departmentCode 
                    });
                    
                    return {
                        firstName: employee?.firstName || "N/A",
                        lastName: employee?.lastName || "N/A",
                        position: employee?.position || "N/A",
                        department: department?.departmentName || "N/A",
                        netSalary: salary.netSalary,
                        month: salary.month
                    };
                })
            );
            
            res.json({ 
                success: true, 
                month, 
                totalRecords: report.length,
                payrollReport: report 
            });
        } catch (error) {
            res.status(500).json({ success: false, message: "Server error" });
        }
    }

}

export default new SalaryController();