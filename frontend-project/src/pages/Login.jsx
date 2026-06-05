    import { useState } from "react";
    import { useNavigate } from "react-router-dom";
    import { login, register } from "../services/api";


    export default function Login() {
        const [islogin, setIsLogin]   = useState(true);
        const [loading, setLoading]   = useState(false);
        const [message, setMessage]   = useState("");
        const [formData, setFormData] = useState({ username: "", password: ""});
        const navigate = useNavigate();

        const handleChange = (e) =>{
            setFormData({...formData, [e.target.name]: e.target.value });
            setMessage("");
        };

        const handleSubmit = async (e) => {
            e.preventDefault();
            setLoading(true);
            try {
                if(islogin){
                    const res = await login(formData);
                    localStorage.setItem("token",res.data.token);
                    localStorage.setItem("username",res.data.username);
                    navigate("/employees");

                }else{
                    await register(formData);
                    setMessage("Registered!you can now login.");
                    setIsLogin(true);
                }
            } catch (err) {
                setMessage(err.response?.data?.message || "Something went wrong");
            }finally{
                setLoading(false);
            }
        };

        return(
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow w-80 space-y-4">
                    <h2 className="text-2xl font-bold text-center ">{islogin ? "Login" : "Register"}</h2>
                    {message && <p  className="text-sm text-center text-red-500">{message}</p>}

                    <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username} onChange={handleChange}
                    required
                    className="w-full border rounded px-3 py-2 text-sm" />

                    <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password} onChange={handleChange}
                    required
                    className="w-full border rounded px-3 py-2 text-sm" />

                    <button disabled= {loading}
                            className="w-full bg-mauve-700 text-white py-2 rounded hover:bg-mauve-800 disabled:opacity-50">
                            {loading ?  "Please wait..." : islogin ? "Login": "Register"}   
                            </button>

                            <p className="text-sm text-center">
                                {islogin ? "No account?"  : "Already Have an account?"}{" "}
                                <button type="button" onClick={() => setIsLogin(!islogin)}
                                className="  hover:underline">
                                    {islogin? "Register ":"Login"}
                                </button>
                            </p>
                </form>
            </div>
        )
    } 
