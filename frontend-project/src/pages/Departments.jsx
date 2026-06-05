import { useState,useEffect } from "react";
import { getDepartments,createDepartment,deleteDepartment } from "../services/api";
import Topbar from "../components/Topbar";

const empty = {departmentCode: "",  departmentName: "", grossSalary: "", totalDeduction: ""};


export default function Departments (){
    const [list,setList]          = useState([]);
    const [form,setForm]          = useState(empty);
    const [message, setMessage]   = useState("")

    const load = async () => {
    try {
        const res = await getDepartments();
        console.log("API Response:", res.data);  // ← Add this
        setList(res.data.departments);
    } catch (error) {
        console.error("Error loading departments:", error);
        setMessage(error.response?.data?.message || "Error loading departments");
    }
};

    useEffect(() =>  {load(); }, []);

    const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value });
    const handleSubmit = async (e) => {
         e.preventDefault();
        try {
            await  createDepartment (form); setForm(empty); load();
        } catch (error) {
                setMessage(error.response?.data?.message || "Error")
        };
    }
         const handleDelete = async (code) => {
            if(!confirm("Delete?")) return;
            try {
                    await deleteDepartment(code);load();
            } catch (error) {
                alert(error.response?.data?.message);
            }
         };

         return(
            <div>
                <Topbar title="Departments"/>
                <div className="py-6 space-y-6">

                    <form onSubmit={handleSubmit} 
                          className="bg-white p-4 rounded shadow space-y-3">
                            <h2 className="font-semibold text-gray-700">
                               Add Departments 
                            </h2>
                            {message && <p className="text-red-500 text-sm">
                                {message}</p>}
                                <div className="grid grid-cols-2 gap-3">
                                    {Object.keys(empty).map((field) => (
                                        <input key={field} name ={field} placeholder={field}
                                        value={form[field]} onChange={handleChange}
                                        className="border rounded px-3 py-2 text-sm"/>
                                    ))}
                                </div>
                        <button type="submit" className="bg-mauve-700 text-white px-4 py-2 rounded text-sm hover:bg-mauve-800">
                            Add</button>
                    </form>
                             
                            <div className="bg-white rounded shadow overflow-hidden">
                                <table className="w-full text-sm"> 
                                    <thead className="bg-gray-100 text-left">
                                        <tr> {["Code", "Name", "Gross", "Deduction", "Actions"].map((h) => (                                   
                                            <th key={h} className="px-4 py-2 font-semibold text-gray-600">{h}</th>
                                              ))}</tr>
                                    </thead>
                                    <tbody>
                                        {list.map((d) => (
                                            <tr key={d.departmentCode} className="border-t hover:bg-gray50">
                                                <td className="px-4 py-2">{d.departmentCode}</td>
                                                <td className="px-4 py-2">{d.departmentName}</td>
                                                <td className="px-4 py-2">{d.grossSalary}</td>
                                                <td className="px-4 py-2">{d.totalDeduction}</td>
                                                <td className="px-4 py-2">
                                                    <button  onClick={() => handleDelete(d.departmentCode)}
                                                    className="text-red-500 text-xs hover:underline">Delete</button>
                                                </td>

                                            </tr>
                                        ))}
                                        {list.length === 0 && <tr><td colSpan={5} className="text-center py-4 text-gray-400">
                                            No Departments</td></tr> }
                                    </tbody>
                                </table>
                            </div>

                </div>
           
              </div>
              
            )
          
}