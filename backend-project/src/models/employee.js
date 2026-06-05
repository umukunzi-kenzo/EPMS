import mongoose from "mongoose";

const EmployeeSchema = new mongoose.Schema(
    {
        employeeNumber: {
            type:String,
            required: true,
            unique: true
        },

        firstName: {
            type: String,
            required: true
        },

        lastName: {
            type: String,
            required: true
        },

        position: {
            type: String,
            required:true
        },

        address: {
            type: String,
            required: true
        },

        telephone: {
            type: String,
            required:true,
            unique: true
        },

        gender:{
            type:String,
            required:true,
            enum: ['male', 'female,', 'other'],
            lowercase: true
        },
 
        hiredDate: {
            type: Date,
            required:true 
        },

        departmentCode: {
            type: String,
            required:true,
            ref:"Department"
        }

        
    },
        {
            timestamps:true
        }
    
);

const Employee = mongoose.model("Employee", EmployeeSchema);

export default Employee;  