import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  BarChart3,
  CreditCard,
  Settings,
  Bell,
  Headphones,
  Wallet,
  Watch,
  AlertTriangle,
  XCircle,
  CheckCircle,
  Nfc, // 🔐 Scan & Pay icon
  Store,
  User,
  Phone,
  Plus,
  Trash2,
  QrCode,
  Download,
  LogOut,
  Landmark,
  Check,
  FileText,
  Mail
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell
} from "recharts";

/* ================= Mock Data ================= */
const mockPayments = [
  { id: "123456", student: "Rahul Verma", amount: 200, time: "11:30 AM", date: "2026-02-23", status: "Success" },
  { id: "123457", student: "Priya Singh", amount: 150, time: "10:00 AM", date: "2026-02-23", status: "Success" },
  { id: "123458", student: "Amit Sharma", amount: 80, time: "Yesterday", date: "2026-02-22", status: "Success" },
  { id: "123459", student: "Sneha Gupta", amount: 300, time: "2 days ago", date: "2026-02-21", status: "Success" },
];

const mockProducts = [
  { id: 1, name: "Veg Sandwich", price: 45, category: "Snacks", image: "🥪" },
  { id: 2, name: "Cold Coffee", price: 60, category: "Beverages", image: "🥤" },
  { id: 3, name: "Chicken Roll", price: 80, category: "Snacks", image: "🌯" },
];

const salesData = [
  { day: "Mon", ordersA: 1200, ordersB: 900, revenue: 1700, orders: 15 },
  { day: "Tue", ordersA: 2600, ordersB: 1500, revenue: 3000, orders: 25 },
  { day: "Wed", ordersA: 2200, ordersB: 1600, revenue: 1900, orders: 20 },
  { day: "Thu", ordersA: 1900, ordersB: 1700, revenue: 2400, orders: 28 },
  { day: "Fri", ordersA: 2300, ordersB: 1800, revenue: 2000, orders: 35 },
  { day: "Sat", ordersA: 2800, ordersB: 1700, revenue: 3400, orders: 18 },
  { day: "Sun", ordersA: 2400, ordersB: 1600, revenue: 2600, orders: 10 },
];

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"];
const pieData = [
  { name: "Wallet", value: 400 },
  { name: "UPI", value: 300 },
  { name: "Cash", value: 300 },
];


export default function VendorDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const navigate = useNavigate();

  // --- Functional States ---
  const [payments, setPayments] = useState(mockPayments);
  const [products, setProducts] = useState(mockProducts);
  const [walletBalance, setWalletBalance] = useState(15320);
  const [withdrawHistory, setWithdrawHistory] = useState([]);
  const [profile, setProfile] = useState({
    shopName: "Campus Cafeteria",
    owner: "John Doe",
    phone: "+91 98765 43210",
    email: "vendor@college.edu",
    bankAccount: "****567890",
    ifsc: "SBIN0001234",
    totalEarnings: 85450,
    lastSettlement: "2026-02-20"
  });

  const renderContent = () => {
    switch (activeTab) {
      case "scan": return <RFIDPaymentsSection payments={payments} />;
      case "products": return <ManageItemsSection products={products} setProducts={setProducts} />;
      case "analytics": return <AnalyticsSection />;
      case "bills": return <GenerateBillsSection />;
      case "settings": return <AccountInfoSection profile={profile} setProfile={setProfile} balance={walletBalance} history={withdrawHistory} setHistory={setWithdrawHistory} setBalance={setWalletBalance} />;
      default: return <DashboardHome setTab={setActiveTab} payments={payments} products={products} balance={walletBalance} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex font-sans">
      {/* ================= Sidebar (Original Gradient Style) ================= */}
      <aside className="w-64 bg-gradient-to-b from-blue-700 to-indigo-700 px-6 py-8 text-white flex flex-col fixed h-full z-20">
        <h1 className="text-xl font-bold mb-10 flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg">
            <LayoutDashboard size={20} />
          </div>
          Vendor Dashboard
        </h1>

        <nav className="space-y-2 font-medium flex-1">
          <Nav icon={<LayoutDashboard size={18} />} label="Dashboard" id="dashboard" active={activeTab} set={setActiveTab} />
          <Nav icon={<Package size={18} />} label="Manage Items" id="products" active={activeTab} set={setActiveTab} />
          <Nav icon={<BarChart3 size={18} />} label="Analytics" id="analytics" active={activeTab} set={setActiveTab} />

          {/* 🔐 Scan & Pay (RFID) */}
          <Nav icon={<Nfc size={18} />} label="RFID Payments" id="scan" active={activeTab} set={setActiveTab} />

          <Nav icon={<FileText size={18} />} label="Generate Bills" id="bills" active={activeTab} set={setActiveTab} />
          <Nav icon={<Landmark size={18} />} label="Account Info" id="settings" active={activeTab} set={setActiveTab} />
        </nav>

        <div className="mt-auto pt-6 border-t border-white/10 space-y-4">
          {/* Logout Button */}
          <button
            onClick={() => { if (window.confirm('Are you sure you want to logout?')) navigate('/') }}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-white/10 hover:bg-blue-600 hover:text-white text-white font-semibold transition-all shadow-lg"
          >
            <LogOut size={20} />
            Logout
          </button>

        </div>
      </aside>

      {/* ================= Main ================= */}
      <main className="flex-1 ml-64 min-w-0 transition-all">
        {/* ---------- TOP BAR (Original Style) ---------- */}
        <header className="h-20 bg-white flex items-center justify-between px-8 shadow-sm border-b sticky top-0 z-10">
          <h2 className="text-lg font-semibold text-slate-800 capitalize">
            {activeTab === 'dashboard' ? 'Welcome Dashboard' : activeTab.replace('-', ' ')}
          </h2>

          <div className="flex items-center gap-4 text-slate-600">
            <Bell className="cursor-pointer hover:text-blue-600 transition-colors" />
            <div className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold shadow-md shadow-blue-200">
              {profile.shopName.charAt(0)}
            </div>
          </div>
        </header>

        {/* ---------- Content ---------- */}
        <div className="p-8 space-y-8 animate-slide-up">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

/* ================= Reusable Components (Original Style) ================= */

function Nav({ icon, label, active, id, set }) {
  const isActive = active === id;
  return (
    <div
      onClick={() => set(id)}
      className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition-all ${isActive
        ? "bg-white text-blue-700 font-semibold shadow-lg"
        : "text-white/80 hover:bg-white/10"
        }`}
    >
      {icon}
      {label}
    </div>
  );
}

function Stat({ color, title, subtitle }) {
  const colors = {
    blue: "from-blue-500 to-blue-600",
    green: "from-emerald-500 to-emerald-600",
    orange: "from-orange-500 to-orange-600",
    purple: "from-purple-500 to-purple-600",
  };

  return (
    <div className={`bg-gradient-to-r ${colors[color]} text-white p-6 rounded-xl shadow-lg transform hover:-translate-y-1 transition-transform duration-300`}>
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="opacity-90 font-medium text-sm">{subtitle}</p>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 space-y-4 hover:shadow-md transition-shadow">
      <h4 className="font-bold text-slate-700 text-lg border-b border-slate-50 pb-2">{title}</h4>
      {children}
    </div>
  );
}

function Row({ left, right }) {
  return (
    <div className="flex justify-between text-sm text-slate-600 py-1">
      <span className="font-medium">{left}</span>
      <span className="font-bold text-slate-800">{right}</span>
    </div>
  );
}

function RowIcon({ icon, left, right }) {
  return (
    <div className="flex justify-between items-center text-sm text-slate-600 py-2 border-b border-slate-50 last:border-0">
      <div className="flex items-center gap-3 font-medium">
        <div className="text-slate-400">{icon}</div>
        {left}
      </div>
      {right && <span className="font-bold text-slate-700 bg-slate-50 px-2 py-1 rounded text-xs">{right}</span>}
    </div>
  );
}

function StatusBox({ icon, text, value, color }) {
  const styles = {
    orange: "from-orange-500 to-orange-600",
    red: "from-rose-500 to-red-600",
    purple: "from-purple-500 to-purple-600",
    green: "from-emerald-500 to-emerald-600",
  };

  return (
    <div className={`bg-gradient-to-r ${styles[color]} text-white rounded-xl p-4 shadow flex items-center gap-3`}>
      <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">{icon}</div>
      <div>
        <p className="font-bold text-sm">{text}</p>
        <p className="text-xs opacity-90 font-medium">{value}</p>
      </div>
    </div>
  );
}

/* ================= SECTION CONTENT ================= */

function DashboardHome({ setTab, payments, products, balance }) {
  return (
    <>
      {/* ===== Stats ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Stat color="blue" title={`₹${balance}`} subtitle="Current Balance" />
        <Stat color="green" title={payments.length} subtitle="Total Orders" />
        <Stat color="orange" title={products.length} subtitle="Active Items" />
        <Stat color="purple" title="₹7,890" subtitle="Pending Payouts" />
      </div>

      {/* ===== Chart ===== */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <h3 className="font-bold text-lg mb-6 text-slate-700">Sales Overview</h3>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesData} barGap={6}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
              <YAxis tickFormatter={(v) => `₹${v / 1000}k`} axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
              <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
              <Legend />
              <Bar dataKey="ordersA" name="Online Orders" fill="#2563eb" radius={[4, 4, 0, 0]} />
              <Bar dataKey="ordersB" name="Direct Sales" fill="#93c5fd" radius={[4, 4, 0, 0]} />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#f97316"
                strokeWidth={3}
                dot={{ r: 4, fill: '#f97316', strokeWidth: 2, stroke: '#fff' }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ===== Bottom Section ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Recent RFID Payments">
          {payments.slice(0, 3).map((p, i) => (
            <Row key={i} left={`${p.id} ${p.student}`} right={`₹${p.amount}`} />
          ))}
          <div className="pt-2">
            <button onClick={() => setTab("payments")} className="text-blue-600 text-sm font-bold hover:underline">
              View All Recent →
            </button>
          </div>
        </Card>

        <Card title="Top Products">
          <RowIcon icon={<Headphones size={16} />} left="Veg Sandwich" right="120 Sold" />
          <RowIcon icon={<Wallet size={16} />} left="Cold Coffee" right="85 Sold" />
          <RowIcon icon={<Watch size={16} />} left="Chicken Roll" right="60 Sold" />
          <div className="pt-2">
            <button onClick={() => setTab("products")} className="text-blue-600 text-sm font-bold hover:underline">
              Manage Listings →
            </button>
          </div>
        </Card>

        <div className="space-y-6">
          <Card title="Stock Status">
            <div className="grid grid-cols-1 gap-4">
              <StatusBox icon={<AlertTriangle size={18} />} text="Low Stock" value="5 Items - Reorder" color="orange" />
              <StatusBox icon={<XCircle size={18} />} text="Out of Stock" value="2 Items - Urgent" color="red" />
              <StatusBox icon={<CheckCircle size={18} />} text="Back in Stock" value="12 Items" color="purple" />
            </div>
          </Card>

          <Card title="Messages">
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-100">
                <div className="bg-blue-100 text-blue-600 p-2 rounded-lg"><Mail size={16} /></div>
                <div>
                  <p className="font-bold text-sm text-slate-800">New inquiry about shipping?</p>
                  <p className="text-xs text-slate-500">2 minutes ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-100">
                <div className="bg-blue-100 text-blue-600 p-2 rounded-lg"><Mail size={16} /></div>
                <div>
                  <p className="font-bold text-sm text-slate-800">Re: Product details update</p>
                  <p className="text-xs text-slate-500">1 hour ago</p>
                </div>
              </div>
              <button className="text-blue-600 text-sm font-bold hover:underline w-full text-left px-3">
                View Inbox →
              </button>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}

/* ================= FUNCTIONAL MODULES ================= */

function ManageItemsSection({ products, setProducts }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({ name: "", price: "", category: "Snacks" });

  const resetForm = () => {
    setFormData({ name: "", price: "", category: "Snacks" });
    setEditingProduct(null);
    setIsFormOpen(false);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({ name: product.name, price: product.price, category: product.category });
    setIsFormOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? { ...p, ...formData } : p));
    } else {
      setProducts([...products, { ...formData, id: Date.now(), image: "📦" }]);
    }
    resetForm();
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this product?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-100">
        <h3 className="font-bold text-lg text-slate-700">Inventory Management</h3>
        <button onClick={() => setIsFormOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all">
          <Plus size={18} /> Add New Item
        </button>
      </div>

      {isFormOpen && (
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-blue-100 animate-slide-up">
          <div className="flex justify-between mb-6">
            <h4 className="font-bold text-slate-800 text-lg">{editingProduct ? "Edit Product" : "Add New Item"}</h4>
            <button onClick={resetForm}><XCircle className="text-slate-400 hover:text-blue-500 transition-colors" /></button>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-400">Item Name</label>
              <input className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:bg-white transition-all font-bold text-slate-700" placeholder="e.g. Cold Drink" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-400">Price (₹)</label>
              <input className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:bg-white transition-all font-bold text-slate-700" type="number" placeholder="0.00" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} required />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-400">Category (Optional)</label>
              <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:bg-white transition-all font-bold text-slate-700" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                <option>Snacks</option>
                <option>Beverages</option>
                <option>Meals</option>
                <option>Desserts</option>
              </select>
            </div>
            <div className="flex items-end">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-bold shadow-lg transition-all">{editingProduct ? "Update Item" : "Save Item"}</button>
            </div>
          </form>
        </div>
      )}

      {/* Item List Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Item Name</th>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Price</th>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 font-medium">
            {products.map(p => (
              <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{p.image}</span>
                    <span className="font-bold text-slate-700">{p.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-blue-600 font-bold bg-blue-50 px-2.5 py-1 rounded-lg">₹{p.price}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => handleEdit(p)} className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                      <FileText size={18} />
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && (
          <div className="p-12 text-center text-slate-400 font-medium">No items found.</div>
        )}
      </div>
    </div>
  );
}

function RFIDPaymentsSection({ payments }) {
  const [filter, setFilter] = useState("Today");

  const filteredPayments = payments.filter(p => {
    if (filter === "Today") return p.date === "2026-02-23";
    if (filter === "Weekly") return true; // Simplified for demo
    if (filter === "Monthly") return true; // Simplified for demo
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
        <h3 className="font-bold text-lg text-slate-700">Payment Records</h3>
        <div className="flex gap-2">
          {["Today", "Weekly", "Monthly"].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === f ? "bg-blue-600 text-white shadow-md" : "text-slate-500 hover:bg-slate-50"}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Student ID</th>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Student Name</th>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Amount</th>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Date & Time</th>
              <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 font-medium">
            {filteredPayments.map(p => (
              <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-mono text-blue-600 font-bold">{p.id}</td>
                <td className="px-6 py-4 text-slate-700">{p.student}</td>
                <td className="px-6 py-4 font-bold text-slate-800">₹{p.amount}</td>
                <td className="px-6 py-4 text-slate-500 text-sm">{p.date} | {p.time}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-wider">
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AccountInfoSection({ profile, balance, history, setHistory, setBalance }) {
  const handleWithdraw = () => {
    if (balance > 0) {
      setHistory([{ id: Date.now(), amount: balance, status: "Processing", date: new Date().toLocaleDateString() }, ...history]);
      setBalance(0);
      alert("Withdrawal request sent successfully!");
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 rounded-3xl text-white shadow-xl">
          <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-1">Current Balance</p>
          <h3 className="text-3xl font-black">₹{balance.toLocaleString()}</h3>
          <button onClick={handleWithdraw} disabled={balance === 0} className="mt-4 w-full py-2 bg-white/20 hover:bg-white/30 disabled:opacity-50 rounded-xl text-sm font-bold transition-all backdrop-blur-sm">
            Withdraw Request
          </button>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Total Earnings</p>
          <h3 className="text-3xl font-black text-slate-800">₹{profile.totalEarnings.toLocaleString()}</h3>
          <p className="text-emerald-500 text-xs font-bold mt-2">↑ 12% from last month</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Pending Amount</p>
          <h3 className="text-3xl font-black text-slate-400">₹7,890</h3>
          <p className="text-slate-400 text-xs mt-2 italic">Settlement in progress</p>
        </div>
      </div>

      {/* Account Details */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Landmark className="text-blue-600" /> Bank Account Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-slate-50 pb-4">
              <span className="text-slate-500 font-medium">Account Number</span>
              <span className="font-bold text-slate-800">{profile.bankAccount}</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-50 pb-4">
              <span className="text-slate-500 font-medium">IFSC Code</span>
              <span className="font-bold text-slate-800 uppercase">{profile.ifsc}</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-slate-50 pb-4">
              <span className="text-slate-500 font-medium">Last Settlement</span>
              <span className="font-bold text-slate-800">{profile.lastSettlement}</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-50 pb-4">
              <span className="text-slate-500 font-medium">Shop Owner</span>
              <span className="font-bold text-slate-800">{profile.owner}</span>
            </div>
          </div>
        </div>
      </div>

      {/* History */}
      <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
        <div className="px-8 py-5 border-b border-slate-50 bg-slate-50/50">
          <h4 className="font-bold text-slate-700">Withdrawal History</h4>
        </div>
        {history.length > 0 ? (
          <table className="w-full text-left">
            <tbody className="divide-y divide-slate-50">
              {history.map(tx => (
                <tr key={tx.id}>
                  <td className="px-8 py-4 font-bold text-slate-700">₹{tx.amount}</td>
                  <td className="px-8 py-4 text-slate-500">{tx.date}</td>
                  <td className="px-8 py-4 text-right">
                    <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-[10px] font-black uppercase">
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-10 text-center text-slate-400 italic">No recent withdrawals.</div>
        )}
      </div>
    </div>
  );
}

function AnalyticsSection() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-700 mb-6 font-sans">Revenue Trends</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: 'transparent' }} />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="orders" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-700 mb-6 font-sans">Payment Methods</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function GenerateBillsSection() {
  const [billData, setBillData] = useState({ studentId: "", studentName: "", amount: "", items: "" });
  const [generated, setGenerated] = useState(false);

  // Mock auto-fill logic
  const handleIdChange = (id) => {
    setBillData({ ...billData, studentId: id });
    const students = { "123456": "Rahul Verma", "123457": "Priya Singh", "123458": "Amit Sharma" };
    if (students[id]) setBillData(prev => ({ ...prev, studentId: id, studentName: students[id] }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-2xl mx-auto">
      {!generated ? (
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-blue-100 space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-block p-4 bg-blue-50 text-blue-600 rounded-2xl">
              <QrCode size={32} />
            </div>
            <h3 className="text-2xl font-black text-slate-800">Generate New Receipt</h3>
            <p className="text-slate-500 font-medium">Scan RFID or enter Student ID manually</p>
          </div>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setGenerated(true); }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-slate-400 ml-1">Student ID / RFID</label>
                <input className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-bold" placeholder="Enter ID..." value={billData.studentId} onChange={e => handleIdChange(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-slate-400 ml-1">Student Name</label>
                <input className="w-full px-4 py-3 bg-slate-200 border border-slate-200 rounded-xl outline-none font-bold text-slate-600" value={billData.studentName} readOnly placeholder="Auto-fills..." />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-400 ml-1">Item List / Description</label>
              <textarea className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-bold" rows="2" placeholder="e.g. 1x Burger, 1x Tea" value={billData.items} onChange={e => setBillData({ ...billData, items: e.target.value })} required />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-400 ml-1">Total Amount (₹)</label>
              <input type="number" className="w-full px-4 py-4 bg-blue-50 border border-blue-200 rounded-xl outline-none focus:border-blue-500 font-black text-2xl text-blue-700" placeholder="0" value={billData.amount} onChange={e => setBillData({ ...billData, amount: e.target.value })} required />
            </div>

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-blue-200 transition-all transform active:scale-95">
              Generate Receipt
            </button>
          </form>
        </div>
      ) : (
        <div className="space-y-6 animate-slide-up">
          <div className="bg-white p-10 rounded-3xl shadow-2xl border-2 border-dashed border-blue-200 relative overflow-hidden" id="receipt-content">
            {/* Receipt Watermark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] -rotate-12 pointer-events-none">
              <Store size={300} />
            </div>

            <div className="text-center border-b-2 border-slate-100 pb-6 mb-6">
              <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">Campus Cafeteria</h2>
              <p className="text-slate-500 font-bold text-sm">Official Digital Receipt</p>
              <p className="text-xs text-slate-400 mt-1">Receipt #: RCP-{Date.now().toString().slice(-6)}</p>
            </div>

            <div className="space-y-4 font-medium text-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-400">Student:</span>
                <span className="font-bold">{billData.studentName} ({billData.studentId})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Date:</span>
                <span>{new Date().toLocaleDateString()} | {new Date().toLocaleTimeString()}</span>
              </div>
              <div className="flex justify-between items-start border-t border-slate-50 pt-4">
                <span className="text-slate-400">Items:</span>
                <span className="text-right max-w-[200px]">{billData.items}</span>
              </div>
              <div className="flex justify-between items-center bg-blue-50 p-4 rounded-2xl border border-blue-100 mt-6">
                <span className="text-blue-600 font-black text-lg">TOTAL PAID</span>
                <span className="text-blue-700 font-black text-3xl">₹{billData.amount}</span>
              </div>
            </div>

            <div className="mt-10 text-center space-y-4">
              <p className="text-xs font-bold text-emerald-500 flex items-center justify-center gap-1">
                <Check size={14} /> Payment Verified via Student Wallet
              </p>
              <div className="flex gap-3 no-print">
                <button onClick={handlePrint} className="flex-1 bg-slate-800 hover:bg-slate-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all">
                  <Download size={18} /> Download PDF / Print
                </button>
                <button onClick={() => setGenerated(false)} className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-bold transition-all">
                  New Bill
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
