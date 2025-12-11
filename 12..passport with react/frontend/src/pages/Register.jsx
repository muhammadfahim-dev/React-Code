import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
    const [form, setForm] = useState({ username: "", password: "" });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("/api/v1/user/register", form);
            setSuccess("User registered successfully!");
            setTimeout(() => navigate("/"), 1000);
        } catch {
            setError("User already exists");
        }
    };

    return (
        <div className="flex justify-center items-center h-[80vh]">
            <div className="bg-white shadow-lg p-8 rounded-2xl w-96">
                <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Register</h2>

                {error && <p className="text-red-500 text-center mb-3">{error}</p>}
                {success && <p className="text-green-500 text-center mb-3">{success}</p>}

                <form onSubmit={handleSubmit} className="flex flex-col space-y-3">
                    <input
                        type="text"
                        placeholder="Username"
                        className="border p-2 rounded focus:outline-blue-400"
                        value={form.username}
                        onChange={(e) => setForm({ ...form, username: e.target.value })}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="border p-2 rounded focus:outline-blue-400"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />
                    <button className="bg-blue-600 text-white rounded p-2 hover:bg-blue-700">
                        Register
                    </button>
                </form>

                <p className="mt-4 text-sm text-center">
                    Already have an account?{" "}
                    <span
                        onClick={() => navigate("/")}
                        className="text-blue-600 cursor-pointer hover:underline"
                    >
                        Login
                    </span>
                </p>
            </div>
        </div>
    );
}
