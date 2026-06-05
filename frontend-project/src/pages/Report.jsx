import { useState } from "react";
import { getPayrollReport } from "../services/api";
import Topbar from "../components/Topbar";

export default function Report() {
  const [month, setMonth]     = useState("");
  const [report, setReport]   = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await getPayrollReport(month);
      setReport(res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error");
    }
  };

  return (
    <div>
      <Topbar title="Payroll Report" />
      <div className="p-6 space-y-6">

        <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow flex gap-3 items-end">
          <div>
            <label className="text-sm text-gray-600 block mb-1">Month (e.g. 2024-01)</label>
            <input value={month} onChange={(e) => setMonth(e.target.value)}
              placeholder="2024-01" className="border rounded px-3 py-2 text-sm" />
          </div>
          <button className="bg-mauve-700 text-white px-4 py-2 rounded text-sm hover:bg-mauve-800">Generate</button>
        </form>

        {message && <p className="text-red-500 text-sm">{message}</p>}

        {report && (
          <div className="bg-white rounded shadow overflow-hidden">
            <p className="px-4 py-2 border-b text-sm text-gray-500">
              {report.totalRecords} records for {report.month}
            </p>
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>{["Name", "Position", "Department", "Net Salary"].map((h) => (
                  <th key={h} className="px-4 py-2 font-semibold text-gray-600">{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {report.payrollReport.map((r, i) => (
                  <tr key={i} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2">{r.firstName} {r.lastName}</td>
                    <td className="px-4 py-2">{r.position}</td>
                    <td className="px-4 py-2">{r.department}</td>
                    <td className="px-4 py-2 font-semibold text-green-600">{r.netSalary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}