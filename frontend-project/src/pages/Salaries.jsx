import { useState, useEffect } from "react";
import { getSalaries, createSalary } from "../services/api";
import Topbar from "../components/Topbar";

const empty = { salaryId: "", employeeNumber: "", grossSalary: "", totalDeduction: "", netSalary: "", month: "" };

export default function Salaries() {
  const [list, setList]       = useState([]);
  const [form, setForm]       = useState(empty);
  const [message, setMessage] = useState("");

  const load = async () => {
    const res = await getSalaries();
    setList(res.data.salaries);
  };

  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { await createSalary(form); setForm(empty); load(); }
    catch (err) { setMessage(err.response?.data?.message || "Error"); }
  };

  return (
    <div>
      <Topbar title="Salaries" />
      <div className="p-6 space-y-6">

        <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow space-y-3">
          <h2 className="font-semibold text-gray-700">Add Salary</h2>
          {message && <p className="text-red-500 text-sm">{message}</p>}
          <div className="grid grid-cols-3 gap-3">
            {Object.keys(empty).map((field) => (
              <input key={field} name={field} placeholder={field}
                value={form[field]} onChange={handleChange}
                className="border rounded px-3 py-2 text-sm" />
            ))}
          </div>
          <button className="bg-mauve-700 text-white px-4 py-2 rounded text-sm hover:bg-mauve-800">Add</button>
        </form>

        <div className="bg-white rounded shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>{["ID", "Employee", "Gross", "Deduction", "Net", "Month"].map((h) => (
                <th key={h} className="px-4 py-2 font-semibold text-gray-600">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {list.map((s) => (
                <tr key={s.salaryId} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{s.salaryId}</td>
                  <td className="px-4 py-2">{s.employeeNumber}</td>
                  <td className="px-4 py-2">{s.grossSalary}</td>
                  <td className="px-4 py-2">{s.totalDeduction}</td>
                  <td className="px-4 py-2 font-semibold text-green-600">{s.netSalary}</td>
                  <td className="px-4 py-2">{s.month}</td>
                </tr>
              ))}
              {list.length === 0 && <tr><td colSpan={6} className="text-center py-4 text-gray-400">No salaries</td></tr>}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}