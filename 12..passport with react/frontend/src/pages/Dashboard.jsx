import { useEffect, useState } from "react";
import api from "../api";
import Loader from "../components/Loader";
import axios from "axios";

export default function Dashboard() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getUser = async () => {
            try {
                const { data } = await axios.get("/api/v1/user/getUser");
                setUser(data.user);
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        getUser();
    }, []);

    if (loading) return <Loader />;

    return (
        <div className="flex justify-center items-center h-[80vh]">
            {user ? (
                <div className="bg-white shadow-xl rounded-2xl p-10 w-96 text-center">
                    <h1 className="text-2xl font-semibold text-blue-600 mb-2">
                        Welcome, {user.username} 👋
                    </h1>
                    <p className="text-gray-600">You are logged in successfully!</p>
                </div>
            ) : (
                <div className="text-center text-red-500 font-medium">
                    You are not authenticated. Please log in.
                </div>
            )}
        </div>
    );
}
