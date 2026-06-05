import express  from  "express";

import dotenv from "dotenv";

import { connectDB } from "./src/config/db.js";

import userRoutes from "./src/routes/userRoute.js";

import employeRoute from "./src/routes/employeeRoute.js"

import departmentRoute from "./src/routes/departmentRoute.js"

import salaryRoutes from "./src/routes/salaryRoute.js"

import cors from "cors";


dotenv.config();

const app = express(); 

connectDB();

app.use(express.json());

app.use(cors({
    origin:"http://localhost:5173",
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use("/api/users", userRoutes);
app.use("/api/employee", employeRoute);
app.use("/api/departments", departmentRoute)
app.use("/api/salary", salaryRoutes);



 app.get("/", (req, res) => {
    res.send("hello world")
 })

const PORT = process.env.PORT || 8080;

app.listen(process.env.PORT, () =>{
    console.log(`Our server be runnin wild on port ${process.env.PORT}`)
})  