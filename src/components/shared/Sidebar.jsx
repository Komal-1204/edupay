import React from "react";
import { useNavigate } from "react-router-dom";
import {
    Home,
    CreditCard,
    Store,
    Users,
    BarChart2,
    Bus,
    Settings,
    LogOut
} from "lucide-react";

const Sidebar = ({ activePage }) => {
    const navigate = useNavigate();

    const menuItems = [
        { id: "dashboard", label: "Dashboard", icon: <Home size={18} />, path: "/dashboard" },
        { id: "students", label: "Student Details", icon: <CreditCard size={18} />, path: "/students" },
        { id: "vendors", label: "Vendor Details", icon: <Store size={18} />, path: "/vendors" },
        { id: "parents", label: "Parents Details", icon: <Users size={18} />, path: "/parents" },
        { id: "rfid", label: "RFID Card", icon: <BarChart2 size={18} />, path: "/rfid" },
        { id: "transport", label: "Transport Control", icon: <Bus size={18} />, path: "/transport" },
        { id: "transactions", label: "Transaction History", icon: <Settings size={18} />, path: "/transactions" },
    ];

    return (
        <aside className="w-64 bg-gradient-to-b from-indigo-900 to-blue-900 text-white p-5 flex flex-col h-screen sticky top-0 shadow-xl">
            <h1 className="text-2xl font-bold mb-8 flex items-center gap-2">🎓 EduPay</h1>

            <nav className="flex-1 space-y-2 text-sm">
                {menuItems.map((item) => {
                    const isActive = activePage === item.id;
                    return (
                        <div
                            key={item.id}
                            onClick={() => navigate(item.path)}
                            className={`cursor-pointer flex items-center gap-3 px-3 py-2 rounded-lg transition ${isActive
                                ? "bg-blue-600"
                                : "hover:bg-white/10"
                                }`}
                        >
                            {item.icon}
                            {item.label}
                        </div>
                    );
                })}
            </nav>

            <div className="mt-auto pt-4 border-t border-white/10">
                <button
                    onClick={() => navigate("/")}
                    className="flex items-center gap-2 text-xs opacity-70 hover:opacity-100 transition-opacity w-full"
                >
                    <LogOut size={14} /> Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
