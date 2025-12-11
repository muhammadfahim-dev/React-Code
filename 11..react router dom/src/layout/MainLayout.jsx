import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

function MainLayout() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-100 text-gray-800">
            <Header />
            <main className="grow container mx-auto p-6">
                <Outlet /> {/* renders page content here */}
            </main>
            <Footer />
        </div>
    );
}

export default MainLayout;
