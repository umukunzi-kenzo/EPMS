import axios from "axios";


const API = axios.create({
    baseURL : 'http://localhost:8080/api',
    headers:{
        'Content-Type' : 'application/json',
    },
});

API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if(token){
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
    
)

export const register = (userData) => API.post("/users/register", userData)
export const login = (userData) => API.post("/users/login", userData)

export const getDepartments = () => API.get("/departments")
export const getDepartment =(code) => API.get( `/departments/${code}`);
export const createDepartment = (data) => API.post("/departments", data);
export const updateDepartment = (code, data) => API.put(`/departments/${code}`, data);
export const deleteDepartment = (code) => API.delete(`/departments/${code}`);

export const getEmployees = () => API.get("/employee");
export const getEmployee = (number) => API.get(`/employee/${number}`);
export const createEmployee = (data) => API.post("/employee", data);
export const updateEmployee = (number, data) => API.put(`/employee/${number}`, data);
export const deleteEmployee = (number) => API.delete(`/employee/${number}`)

export const getSalaries = () => API.get("/salary");
export const getSalary =(id) => API.get(`/salary/${id}`);
export const getSalaryByEmployee = (number) => API.get(`/salary/employee/${number}`);
export const createSalary = (data) => API.post("/salary", data);
export const updateSalary = (id, data) => API.put(`/salary/${id}`, data);
export const deleteSalary = (id) => API.delete(`/salary/${id}`);
export const getPayrollReport = (month) => API.get(`/salary/report/${month}`);

export default API;