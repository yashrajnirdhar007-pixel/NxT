import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await api.post("/auth/login", {
                email,
                password,
            });

            const { token, user, message } = response.data;

            // Save token
            localStorage.setItem("token", token);

            // Save user
            login(user);

            alert(message || "Login Successful");

            navigate("/");
        } catch (error: any) {
            console.error("Login Error:", error);

            if (error.response) {
                alert(error.response.data.message);
            } else if (error.request) {
                alert("Cannot connect to the server. Is your backend running?");
            } else {
                alert(error.message);
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#020817]">
            <Navbar />

            <div className="flex items-center justify-center py-20">
                <form
                    onSubmit={handleLogin}
                    className="w-full max-w-md rounded-3xl bg-slate-900 p-10 shadow-xl"
                >
                    <h1 className="mb-8 text-center text-4xl font-bold text-white">
                        Welcome Back
                    </h1>

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mb-5 w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="mb-8 w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full rounded-xl bg-emerald-500 py-4 font-bold text-white transition hover:bg-emerald-600"
                    >
                        Login
                    </button>

                    <p className="mt-8 text-center text-slate-400">
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="font-semibold text-emerald-400"
                        >
                            Register
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}