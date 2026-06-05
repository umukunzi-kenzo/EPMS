import { useState,useEffect } from "react";
import { getEmployees,createEmployee, deleteEmployee } from "../services/api";
import Topbar from "../components/Topbar"; 

const empty = {employeeNumber:"", firstName:"", lastName:"", telephone:"", position:"", address:"", gender:"", hiredDate: "", departmentCode: ""}

export default function Employee(){
    const [list, setList]       =useState([]);
    const [form, setForm]       =useState(empty);
    const [message,setMessage]  =useState("");

    const load =async () =>{
        const res = await getEmployees();
        setList(res.data.employees);
    };
    useEffect(()=> {load();},[]);

    const handleChange = (e) => setForm({...form, [e.target.name]:e.target.value })

    const handleSubmit = async (e) =>{
        e.preventDefault();
        try {
            await createEmployee(form); setForm(empty); load();
        } catch (error) {
            setMessage(error.response?.data?.message || "Error")
        };
           }

           const handleDelete = async (number) => {
            if(!confirm("Delete?")) return;
            try {
                await deleteEmployee(number); load();
            } catch (error) {
                alert(error.response?.data?.message);
            }
           };

           return(
            <div>
                <Topbar title="Employees"/>
                <div className="p-6 space-y-6">
                    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow space-y-3">
                        <h2 className="font-semibold text-gray-700">Add Employees</h2>
                        {message && <p className="text-red-500 text-sm">{message}</p>}
                        <div className="grid grid-cols-3 gap-4 py-2 text-sm">
                            {Object.keys(empty).map((field) =>
                            field === "gender" ? (
                                <select  key={field}  name={field} value={form.gender} onChange={handleChange}
                                className="border rounded px-3 py-2 text-sm">
                                    <option value="">Gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            ):(
                              <input  key={field} name={field} placeholder={field}
                              type={field ==="hiredDate" ? "date": "text"}
                              value={form[field]}
                              onChange={handleChange} 
                              className="border rounded px-3 py-2 text-sm" />
                            )
                        )}
                        </div>
                        <button type="submit" className="bg-mauve-700 text-white px-4 py-2 rounded text-sm hover:bg-mauve-800">Add</button>
                    </form>

                    <div className=" bg-white rounded shadow overflow-hidden">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-100 text-left">
                                <tr>
                                 {["#", "Name", "Position", "Department", "Phone", "Actions"].map((h) => (
                                    <th key={h} className="px-4 py-2 font-semibold text-gray-600">{h}</th>
                                 ))}   
                                </tr>
                            </thead>
                            <tbody>
                                {list.map((e) => (
                                    <tr key={e.employeeNumber} className="border-t hover:bg-gray-50" >
                                        <td className="px-4  py-2">{e.employeeNumber}</td>
                                        <td className="px-4  py-2">{e.firstName} {e.lastName}</td>
                                        <td className="px-4  py-2">{e.position}</td>
                                        <td className="px-4  py-2">{e.departmentCode}</td>
                                        <td className="px-4  py-2">{e.telephone}</td>
                                        <td className="px-4  py-2">
                                            <button onClick={() => handleDelete(e.employeeNumber)} className="text-red-500 text-xs hover:underline">
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {list.length === 0 && <tr> <td colSpan={6} className="text-center py-4 text-gray-400">No Employees</td></tr>}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
           )
 }