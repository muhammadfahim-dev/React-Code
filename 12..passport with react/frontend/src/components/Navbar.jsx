import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Navbar() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await api.get("/user/logout");
            navigate("/");
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <nav className="bg-white shadow-md px-6 py-3 flex justify-between items-center">
            <Link to="/" className="text-xl font-bold text-blue-600">PassportAuth</Link>
            <div className="flex items-center space-x-6">
                <Link to="/" className="hover:text-blue-600 font-medium">Login</Link>
                <Link to="/register" className="hover:text-blue-600 font-medium">Register</Link>
                <Link to="/dashboard" className="hover:text-blue-600 font-medium">Dashboard</Link>
                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}
