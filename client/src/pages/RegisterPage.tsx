import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function RegisterPage() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await api.post("/auth/register", {
                name,
                email,
                password,
            });

            alert(response.data.message);

            // Optional: Auto-login after registration
            login({
                name,
                email,
            });

            navigate("/login");
        } catch (error: any) {
            alert(error.response?.data?.message || "Registration Failed");
        }
    };

    return (
        <div className="min-h-screen bg-[#020817]">
            <Navbar />

            <div className="flex items-center justify-center py-20">
                <form
                    onSubmit={handleRegister}
                    className="w-full max-w-md rounded-3xl bg-slate-900 p-10 shadow-xl"
                >
                    <h1 className="mb-8 text-center text-4xl font-bold text-white">
                        Create Account
                    </h1>

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mb-5 w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-white outline-none focus:border-emerald-500"
                        required
                    />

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
                        Register
                    </button>

                    <p className="mt-8 text-center text-slate-400">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-semibold text-emerald-400"
                        >
                            Login
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}