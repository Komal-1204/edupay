import { useState } from "react";
import {
    Search,
    User,
    Download,
    Filter,
    ArrowUpRight,
    ArrowDownLeft,
    Calendar,
    MoreVertical,
    Wallet
} from "lucide-react";
import Sidebar from "../../shared/Sidebar";
import { motion } from "framer-motion";

export default function Transactions() {
    const [searchTerm, setSearchTerm] = useState("");

    const transactions = [
        { id: "TX1001", user: "Akash Sharma", type: "Credit", amount: 1500, date: "2024-05-10", status: "Success", method: "UPI" },
        { id: "TX1002", user: "Priya Patel", type: "Debit", amount: 450, date: "2024-05-09", status: "Success", method: "RFID Card" },
        { id: "TX1003", user: "Rahul Yadav", type: "Credit", amount: 2000, date: "2024-05-09", status: "Pending", method: "Bank Transfer" },
        { id: "TX1004", user: "Sania Gupta", type: "Debit", amount: 120, date: "2024-05-08", status: "Success", method: "RFID Card" },
        { id: "TX1005", user: "Vikram Singh", type: "Debit", amount: 80, date: "2024-05-08", status: "Failed", method: "RFID Card" },
        { id: "TX1006", user: "Ananya Roy", type: "Credit", amount: 500, date: "2024-05-07", status: "Success", method: "Direct Deposit" },
    ];

    const filteredTransactions = transactions.filter(tx =>
        tx.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Dynamic Calculations
    const totalCredit = filteredTransactions
        .filter(t => t.type === "Credit")
        .reduce((sum, t) => sum + t.amount, 0);

    const totalDebit = filteredTransactions
        .filter(t => t.type === "Debit")
        .reduce((sum, t) => sum + t.amount, 0);

    const handleExportCSV = () => {
        if (filteredTransactions.length === 0) {
            alert("No data available to export.");
            return;
        }

        const headers = ["ID", "User", "Type", "Amount", "Date", "Status", "Method"];
        const rows = filteredTransactions.map(tx => [
            tx.id,
            tx.user,
            tx.type,
            tx.amount,
            tx.date,
            tx.status,
            tx.method
        ]);

        const csvContent = [
            headers.join(","),
            ...rows.map(r => r.join(","))
        ].join("\n");

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `EduPay_Transactions_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="min-h-screen flex bg-[#f4f7fb]">
            {/* SIDEBAR */}
            <Sidebar activePage="transactions" />

            <div className="flex-1 p-6 overflow-auto">
                <div className="max-w-7xl mx-auto">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                        <div className="flex items-center gap-4">
                            <div>
                                <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                                    <Wallet className="text-blue-600" />
                                    Transaction History
                                </h1>
                                <p className="text-slate-500 text-sm font-medium">Financial logs and user wallet activities</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={handleExportCSV}
                                className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all active:scale-95"
                            >
                                <Download size={18} /> Export CSV
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 rounded-xl text-sm font-bold text-white shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all">
                                <Filter size={18} /> Advanced Filter
                            </button>
                        </div>
                    </div>

                    {/* Search & Summary */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
                        <div className="lg:col-span-2 relative">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search transactions by user or ID..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-white border border-slate-100 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-700 font-medium"
                            />
                        </div>
                        <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex items-center gap-4">
                            <div className="p-2 bg-blue-500 text-white rounded-xl">
                                <ArrowUpRight size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase font-black text-blue-600 tracking-wider">Total Credit</p>
                                <p className="text-lg font-bold text-blue-700">₹{totalCredit.toLocaleString()}</p>
                            </div>
                        </div>
                        <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex items-center gap-4">
                            <div className="p-2 bg-blue-600 text-white rounded-xl">
                                <ArrowDownLeft size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase font-black text-blue-700 tracking-wider">Total Debit</p>
                                <p className="text-lg font-bold text-blue-800">₹{totalDebit.toLocaleString()}</p>
                            </div>
                        </div>
                    </div>

                    {/* Transaction Table */}
                    <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xl shadow-slate-200/40">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50/50 border-b border-slate-100">
                                    <tr>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Transaction ID</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">User</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Date</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Amount</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Method</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {filteredTransactions.map((tx) => (
                                        <tr key={tx.id} className="hover:bg-blue-50/30 transition-colors group">
                                            <td className="px-6 py-5">
                                                <span className="text-sm font-mono font-bold text-blue-600 bg-blue-50 px-2.5 py-1.5 rounded-lg border border-blue-100">
                                                    {tx.id}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                                                        <User size={16} />
                                                    </div>
                                                    <span className="text-sm font-bold text-slate-700">{tx.user}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                                    <Calendar size={14} />
                                                    {tx.date}
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className={`text-sm font-black flex items-center gap-1 ${tx.type === 'Credit' ? 'text-blue-600' : 'text-blue-800'}`}>
                                                    {tx.type === 'Credit' ? '+' : '-'} ₹{tx.amount.toLocaleString()}
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">{tx.method}</span>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${tx.status === 'Success' ? 'bg-blue-50 text-blue-600' :
                                                    tx.status === 'Pending' ? 'bg-blue-50 text-blue-400' :
                                                        'bg-blue-100 text-blue-700'
                                                    }`}>
                                                    <div className={`w-1 h-1 rounded-full inline-block mr-1.5 ${tx.status === 'Success' ? 'bg-blue-500' : tx.status === 'Pending' ? 'bg-blue-400' : 'bg-blue-700'}`}></div>
                                                    {tx.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <button className="p-2 text-slate-300 hover:text-blue-600 hover:bg-white rounded-lg transition-all">
                                                    <MoreVertical size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {filteredTransactions.length === 0 && (
                            <div className="p-20 text-center">
                                <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Wallet size={32} className="text-slate-200" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-700">No records found</h3>
                                <p className="text-slate-400 max-w-xs mx-auto text-sm mt-1">No transactions match your current search criteria.</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}
