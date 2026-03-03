import { useState, useEffect } from "react";
import Sidebar from "../../shared/Sidebar";
import {
  CreditCard,
  Users,
  FileText,
  Bell,
  Search,
  AlertCircle
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Sector
} from "recharts";

/* ================= DATA ================= */

const pieData = [
  { name: "Paid", value: 60 },
  { name: "Pending", value: 20 },
  { name: "Overdue", value: 15 },
  { name: "Refunds", value: 5 }
];

const COLORS = ["#2563eb", "#f59e0b", "#ef4444", "#38bdf8"];

const revenueData = [
  { month: "May", received: 3200, refund: 200 },
  { month: "Jun", received: 2900, refund: 150 },
  { month: "Jul", received: 3100, refund: 180 },
  { month: "Aug", received: 4200, refund: 250 },
  { month: "Sep", received: 3600, refund: 220 },
  { month: "Oct", received: 3300, refund: 200 },
  { month: "Nov", received: 3800, refund: 230 },
  { month: "Dec", received: 3500, refund: 190 },
  { month: "Jan", received: 3700, refund: 210 },
  { month: "Feb", received: 3900, refund: 240 },
  { month: "Mar", received: 4500, refund: 300 },
  { month: "Apr", received: 4100, refund: 260 }
];



/* ================= MAIN DASHBOARD ================= */

export default function Dashboard() {

  const [studentCount, setStudentCount] = useState(0);


  useEffect(() => {
    const students = JSON.parse(localStorage.getItem("students") || "[]");
    setStudentCount(students.length);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#f4f7fb]">

      {/* SIDEBAR */}
      <Sidebar activePage="dashboard" />

      {/* MAIN */}
      <main className="flex-1 p-6">

        {/* TOP BAR */}
        <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow mb-6">
          <h2 className="text-lg font-semibold text-slate-800">Welcome Admin</h2>
          <div className="flex items-center gap-4">
            <Search size={18} className="text-slate-400" />
            <Bell size={18} className="text-slate-400" />
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          <StatCard title="Total Students" value={studentCount.toLocaleString()} gradient="from-sky-400 to-blue-500" icon={<Users size={26} />} iconBg="bg-blue-100 text-blue-600" />
          <StatCard title="Payments Received" value="₹12,45,300" gradient="from-emerald-400 to-green-500" icon={<CreditCard size={26} />} iconBg="bg-emerald-100 text-emerald-600" />
          <StatCard title="Pending Payments" value="₹3,20,800" gradient="from-amber-400 to-orange-500" icon={<FileText size={26} />} iconBg="bg-amber-100 text-amber-600" />
          <StatCard title="Overdue Payments" value="₹87,500" gradient="from-rose-400 to-red-500" icon={<AlertCircle size={26} />} iconBg="bg-rose-100 text-rose-600" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
          <PaymentOverview />
          <Card title="Recent Transactions">
            <RecentTable />
          </Card>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <Card title="Pending Payments">
            <PendingTable />
          </Card>
          <RevenueStatistics />
        </div>

      </main>
    </div>
  );
}

/* ================= COMPONENTS ================= */



function StatCard({ title, value, gradient, icon, iconBg }) {
  return (
    <div className={`bg-gradient-to-br ${gradient} p-5 rounded-2xl text-white relative`}>
      <div className={`absolute right-4 top-4 p-3 rounded-xl ${iconBg}`}>{icon}</div>
      <p className="text-sm opacity-90">{title}</p>
      <h3 className="text-2xl font-bold">{value}</h3>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <h3 className="font-semibold mb-4">{title}</h3>
      {children}
    </div>
  );
}

/* ================= PIE ================= */

function PaymentOverview() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <h3 className="font-semibold mb-4">Payments Overview</h3>

      <div className="h-64 relative">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={pieData}
              innerRadius={65}
              outerRadius={95}
              dataKey="value"
              activeIndex={activeIndex}
              activeShape={(props) => (
                <Sector {...props} outerRadius={props.outerRadius + 8} />
              )}
              onMouseEnter={(_, i) => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-sm text-gray-500">Total Collected</p>
          <p className="text-xl font-bold">₹12,45,300</p>
        </div>
      </div>
    </div>
  );
}

/* ================= TABLES ================= */

function RecentTable() {
  const data = [
    { name: "Akash Sharma", date: "23 Apr 2024", amount: "₹8,500", status: "Paid" },
    { name: "Priya Patel", date: "23 Apr 2024", amount: "₹7,200", status: "Pending" },
    { name: "Rahul Yadav", date: "23 Apr 2024", amount: "₹6,800", status: "Pending" },
    { name: "Sania Gupta", date: "23 Apr 2024", amount: "₹4,500", status: "Overdue" }
  ];

  return (
    <table className="w-full text-sm">
      <thead className="text-left text-slate-400 border-b">
        <tr>
          <th className="py-2">Student</th>
          <th>Date</th>
          <th>Amount</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {data.map((d, i) => (
          <tr key={i} className="border-b">
            <td className="font-medium">{d.name}</td>
            <td>{d.date}</td>
            <td className="font-semibold">{d.amount}</td>
            <td>{d.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function PendingTable() {
  const data = [
    { name: "Anjali Verma", amount: "₹7,200", due: "24 Apr 2024" },
    { name: "Nitin Desai", amount: "₹6,800", due: "23 Apr 2024" },
    { name: "Riya Kapoor", amount: "₹6,500", due: "22 Apr 2024" }
  ];

  return (
    <table className="w-full text-sm">
      <tbody>
        {data.map((d, i) => (
          <tr key={i} className="border-b">
            <td>{d.name}</td>
            <td className="text-amber-600 font-semibold">{d.amount}</td>
            <td>{d.due}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ================= REVENUE ================= */

function RevenueStatistics() {
  return (
    <div className="bg-white p-5 rounded-2xl shadow">
      <h3 className="font-semibold mb-4">Revenue Statistics</h3>
      <div className="h-64">
        <ResponsiveContainer>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line dataKey="received" stroke="#0ea5e9" strokeWidth={3} />
            <Line dataKey="refund" stroke="#fb7185" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
