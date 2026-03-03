import { useState } from "react";
import {
    Search,
    Bus,
    MapPin,
    User,
    Shield
} from "lucide-react";
import Sidebar from "../../shared/Sidebar";
import { motion } from "framer-motion";

export default function TransportManage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [activeTab, setActiveTab] = useState("routes"); // routes, vehicles, drivers

    const [routes] = useState([
        { id: "R01", name: "North Campus Express", area: "Sector 15, 16, 17", stops: 8, fee: 1200, status: "Active" },
        { id: "R02", name: "Metro Link", area: "Huda City Center", stops: 4, fee: 800, status: "Active" },
        { id: "R03", name: "Old City Route", area: "Chandni Chowk", stops: 12, fee: 1500, status: "Maintenance" },
    ]);

    return (
        <div className="min-h-screen flex bg-[#f8fafc]">
            {/* SIDEBAR */}
            <Sidebar activePage="transport" />
            <div className="flex-1 p-8 overflow-auto">
                <div className="max-w-7xl mx-auto">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                        <div className="flex items-center gap-5">
                            <div>
                                <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                                    <Bus className="text-blue-600" />
                                    Transport Control
                                </h1>
                                <p className="text-slate-500 font-medium mt-1">Manage institutional logistics and commute routes</p>
                            </div>
                        </div>

                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search routes, vehicles or drivers..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-14 pr-6 py-4 bg-white border border-slate-100 rounded-[1.5rem] shadow-sm focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-slate-700 font-bold"
                            />
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                        <StatCard label="Active Routes" value="12" icon={<MapPin size={24} />} color="bg-blue-600" />
                        <StatCard label="Total Vehicles" value="18" icon={<Bus size={24} />} color="bg-blue-700" />
                        <StatCard label="Drivers" value="22" icon={<User size={24} />} color="bg-blue-800" />
                        <StatCard label="Maintenance" value="2" icon={<Shield size={24} />} color="bg-blue-900" />
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-4 mb-8">
                        <TabButton active={activeTab === "routes"} onClick={() => setActiveTab("routes")} label="Routes" />
                        <TabButton active={activeTab === "vehicles"} onClick={() => setActiveTab("vehicles")} label="Vehicles" />
                        <TabButton active={activeTab === "drivers"} onClick={() => setActiveTab("drivers")} label="Drivers" />
                    </div>

                    {/* Content Table */}
                    <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50/50 border-b border-slate-100">
                                    <tr>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Route ID</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Name / Area</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none text-center">Stops</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Monthly Fee</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Status</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {routes.map((route) => (
                                        <tr key={route.id} className="hover:bg-slate-50/50 transition-colors group">
                                            <td className="px-8 py-6">
                                                <span className="text-sm font-black text-blue-600 font-mono">{route.id}</span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <p className="font-black text-slate-800 tracking-tight">{route.name}</p>
                                                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{route.area}</p>
                                            </td>
                                            <td className="px-8 py-6 text-center">
                                                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-black">{route.stops}</span>
                                            </td>
                                            <td className="px-8 py-6 font-black text-slate-700">₹{route.fee}</td>
                                            <td className="px-8 py-6">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${route.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                                    {route.status}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all">Details</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ label, value, icon, color }) {
    return (
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-5 group hover:shadow-lg transition-all duration-300">
            <div className={`w-14 h-14 rounded-2xl ${color} text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-110`}>
                {icon}
            </div>
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
                <p className="text-2xl font-black text-slate-800">{value}</p>
            </div>
        </div>
    );
}

function TabButton({ active, label, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${active
                ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                : "bg-white text-slate-400 border border-slate-100 hover:bg-slate-50"
                }`}
        >
            {label}
        </button>
    );
}
