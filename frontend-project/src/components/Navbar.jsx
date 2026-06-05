import { NavLink, useNavigate } from "react-router-dom";

const links = [
    { to: "/departments", label: "Departments" },
    { to: "/salaries",    label: "Salaries" },
    { to: "/employees",   label: "Employees" },
    { to: "/report",      label: "Report"}
];

export default function Navbar(){
    const navigate  = useNavigate();
    const logout = () =>{ localStorage.clear(); navigate("/")};
     return(
        <nav className="bg-gray-900 text-white flex items-center justify-between  px-6 py-3">
            <span className="font-bold text-lg">EmpManager</span>
            <div className="flex gap-4">
                {links.map((l) =>(
                 <NavLink key={l.to} to={l.to}
                 className={({ isActive })=> 
                    `text-sm px-3 py-1 rounded ${isActive ? "bg-mauve-700": "hover:bg-gray-800"}`} 
                 > {l.label}
                 
                 </NavLink>
                ))}
            </div>
            <button onClick={logout} className="text-sm bg-red-700 px-3 py-1 rounded">Logout</button>
        </nav>
     )
}