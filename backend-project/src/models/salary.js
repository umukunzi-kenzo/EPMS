import mongoose, { Types } from "mongoose";

 const salarySchema = new mongoose.Schema(
    {
        salaryId: {
            type: String,
            required:true,
            unique:true
        },

        grossSalary:{
            type: Number,
            required:true
        },

        totalDeduction:{
            type: Number,
            required:true
        },
        netSalary: {
           type:Number,
            required:true
        },
        month:{
            type: String,
            required:true
        },
       employeeNumber:{
         type:String,
         required: true,
         ref: "Employee"
       },
       
        },

       {
        timestamps:true
       }
 );

 const Salary = mongoose.model("Salary", salarySchema);

 export default Salary;