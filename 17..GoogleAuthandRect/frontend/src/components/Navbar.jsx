import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <h1 className="font-bold text-xl text-blue-600">MyApp</h1>
      <div className="space-x-4">
        <Link to="/" className="hover:text-blue-500">
          Home
        </Link>
        <Link to="/login" className="hover:text-blue-500">
          Login
        </Link>
        <Link to="/dashboard" className="hover:text-blue-500">
          Dashboard
        </Link>
      </div>
    </nav>
  );
}
