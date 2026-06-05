import Department from "../models/department.js";

class DepartmentController{
     async createDepartment(req, res){
         
        try {
            const { departmentCode, departmentName, grossSalary, totalDeduction } = req.body;
        if (!departmentCode || !departmentName || grossSalary == null || totalDeduction == null){
            return res.status(400).json({ message:"All feilds are required"})
        }
        const exist = await Department.findOne({ departmentCode });
        if(exist){
            return res.status(400).json({ message: "Department code already exist" })
        }
        const department = await Department.create({
             departmentCode,
                departmentName,
                grossSalary,
                totalDeduction
        });

        res.status(201).json({
            message:"department created successfully!",
            departmentName:department.departmentName
        })
        } catch (error) {
         res.status(500).json({ message: error.message})   
        }
     }

     async getAllDepartments(req, res){
        try {
            const departments = await Department.find().sort({ createdAt: -1 });
            res.json({
                success:true,
                departments
            });

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
     }

     async getSingleDepartment(req, res){
        try {
         const { departmentCode } = req.params;
            const department = await Department.findOne({ departmentCode });
            
            if (!department) {
                return res.status(404).json({ 
                    success: false, 
                    message: "Department not found" 
                });
            }
            
            res.json({ 
                success: true, 
                department 
            });
        } catch (error) {
            res.status(500).json({ 
                success: false, 
                message: "Server error" 
            });
        }
    }

    async updateDepartment(req, res) {
        try {
            const { departmentCode } = req.params;
            
            const department = await Department.findOneAndUpdate(
                { departmentCode: departmentCode },
                req.body,
                { new: true, runValidators: true }
            );
            
            if (!department) {
                return res.status(404).json({ success: false, message: "Department not found" });
            }
            
            res.json({ 
                success: true, 
                message: "Department updated successfully",
                department 
            });
        } catch (error) {
            res.status(500).json({ success: false, message: "Server error" });
        }
    }


    async deleteDepartment(req, res) {
        try {
            const { departmentCode } = req.params;
            
             
            const Employee = (await import("../models/employee.js")).default;
            const employeesUsing = await Employee.findOne({ departmentCode });
            
            if (employeesUsing) {
                return res.status(400).json({ 
                    success: false, 
                    message: "Cannot delete department with existing employees" 
                });
            }
            
            const department = await Department.findOneAndDelete({ departmentCode: departmentCode });
            
            if (!department) {
                return res.status(404).json({ success: false, message: "Department not found" });
            }
            
            res.json({ success: true, message: "Department deleted successfully" });
        } catch (error) {
            res.status(500).json({ success: false, message: "Server error" });
        }
    }
}




export default new DepartmentController();