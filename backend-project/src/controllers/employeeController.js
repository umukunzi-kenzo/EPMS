import Employee from "../models/employee.js";
import Department from "../models/department.js";

class EmployeeController {
    async createEmployee(req, res) {
        try {
            const {
                employeeNumber,
                firstName,
                lastName,
                position,
                address,
                telephone,
                gender,
                hiredDate,
                departmentCode
            } = req.body;

            
            if (!employeeNumber ||
                !firstName ||
                !lastName ||
                !position ||
                !address ||
                !telephone ||
                !gender ||
                !hiredDate ||
                !departmentCode) {
                return res.status(400).json({ message: "All fields are required" }); // Changed to 400
            }

            const exist = await Employee.findOne({ employeeNumber });
            if (exist) {
                return res.status(400).json({ message: "Employee with this Number exist already" });
            }

            const telephoneExist = await Employee.findOne({ telephone });
            if (telephoneExist) {
                return res.status(400).json({ message: "Employee with this telephone exist already" });
            }

            const department = await Department.findOne({ departmentCode });
            if (!department) {
                return res.status(400).json({ message: "Department code does not exist" });
            }

            const employee = await Employee.create({
                employeeNumber,
                firstName,
                lastName,
                position,
                address,
                telephone,
                gender,
                hiredDate,
                departmentCode
            });

            res.status(201).json({
                message: "Employee created successfully",
                employee
            });

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

     async getAllEmployees(req, res) {
        try {
            const employees = await Employee.find().sort({ createdAt: -1 });
            res.json({ success: true, employees });
        } catch (error) {
            res.status(500).json({ success: false, message: "Server error" });
        }
    }


    async getEmployeeByNumber(req, res) {
        try {
            const { employeeNumber } = req.params;
            const employee = await Employee.findOne({ employeeNumber });
            
            if (!employee) {
                return res.status(404).json({ success: false, message: "Employee not found" });
            }
            
            res.json({ success: true, employee });
        } catch (error) {
            res.status(500).json({ success: false, message: "Server error" });
        }
    }

    async updateEmployee(req, res) {
        try {
            const { employeeNumber } = req.params;
            
             
            if (req.body.departmentCode) {
                const department = await Department.findOne({ departmentCode: req.body.departmentCode });
                if (!department) {
                    return res.status(400).json({ 
                        success: false, 
                        message: "Department code does not exist" 
                    });
                }
            }
            
            const employee = await Employee.findOneAndUpdate(
                { employeeNumber: employeeNumber },
                req.body,
                { new: true, runValidators: true }
            );
            
            if (!employee) {
                return res.status(404).json({ success: false, message: "Employee not found" });
            }
            
            res.json({ 
                success: true, 
                message: "Employee updated successfully",
                employee 
            });
        } catch (error) {
            res.status(500).json({ success: false, message: "Server error" });
        }
    }

    async deleteEmployee(req, res) {
        try {
            const { employeeNumber } = req.params;
            
             
            const Salary = (await import("../models/salary.js")).default;
            const salaryRecords = await Salary.findOne({ employeeNumber });
            
            if (salaryRecords) {
                return res.status(400).json({ 
                    success: false, 
                    message: "Cannot delete employee with existing salary records" 
                });
            }
            
            const employee = await Employee.findOneAndDelete({ employeeNumber: employeeNumber });
            
            if (!employee) {
                return res.status(404).json({ success: false, message: "Employee not found" });
            }
            
            res.json({ success: true, message: "Employee deleted successfully" });
        } catch (error) {
            res.status(500).json({ success: false, message: "Server error" });
        }
    }

}

export default new EmployeeController();