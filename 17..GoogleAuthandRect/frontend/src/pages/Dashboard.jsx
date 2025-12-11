import { useEffect, useState } from "react";
import axios from "axios";

axios.defaults.withCredentials = true;

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios.get("/auth/me").then(res => setUser(res.data.user));
  }, []);

  const handleLogout = () => {
    axios.get("/auth/logout").then(() => {
      window.location.href = "/login";
    });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-4">
      <h2 className="text-3xl font-bold text-blue-600">Dashboard</h2>
      {user && (
        <div className="flex flex-col items-center bg-white p-6 rounded-lg shadow-md">
          <img
            src={user.avatar}
            alt="avatar"
            className="w-24 h-24 rounded-full mb-4"
          />
          <p className="text-xl font-semibold">{user.displayName}</p>
          <p className="text-gray-600">{user.email}</p>
        </div>
      )}
      <button
        onClick={handleLogout}
        className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-lg mt-4 transition"
      >
        Logout
      </button>
    </div>
  );
}
