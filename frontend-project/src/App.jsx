import { Routes, Route, Navigate} from "react-router-dom" ;
import Navbar from "./components/Navbar.jsx"
import Login from "./pages/Login.jsx";
import Departments from "./pages/Departments.jsx";
import Salaries from "./pages/Salaries.jsx"
import Report from "./pages/Report.jsx";
import Employees from "./pages/Employees.jsx";

const isAuth = ()=> !!localStorage.getItem("token");

 function Layout({ children }) {
    return (
        <div className="min-h-screen bg-gray-50"> 
        <Navbar />
        {children}
        </div>
    );
 }

 function Private ({ children }){
return isAuth() ? <Layout>{children}</Layout> : <Navigate to="/" />;

 };

 export default function App (){
    return(
         <Routes>
            <Route path="/"  element ={<Login />}/>
            <Route path="departments" element={<Private><Departments /></Private>} />
            <Route path="salaries" element ={<Private><Salaries /></Private>}/>
            <Route path="employees" element={<Private><Employees /></Private>}/>
            <Route path="report" element={<Private><Report /></Private>}/>
            <Route path="*" element={<Navigate to="/" />}/>
         </Routes>
    )
 }
