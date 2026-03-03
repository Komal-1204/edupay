import { useState, useEffect } from "react";
import {
    Store,
    User,
    Phone,
    Mail,
    X,
    Check,
    Plus,
    Bell,
    MapPin,
    CreditCard,
    Landmark,
    Search as SearchIcon
} from "lucide-react";
import Sidebar from "../../shared/Sidebar";
import { motion } from "framer-motion";

export default function Vendors() {
    const [vendors, setVendors] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [editingVendor, setEditingVendor] = useState(null);

    const [editFormData, setEditFormData] = useState({});

    // Add Vendor State
    const [showAddModal, setShowAddModal] = useState(false);
    const [newVendor, setNewVendor] = useState({
        vendorName: "",
        ownerName: "",
        phone: "",
        email: "",
        address: "",
        bankAccount: "",
        ifsc: ""
    });
    const [formErrors, setFormErrors] = useState({});

    const handleAddChange = (e) => {
        setNewVendor({ ...newVendor, [e.target.name]: e.target.value });
    };

    const validateForm = () => {
        let tempErrors = {};
        if (!newVendor.vendorName) tempErrors.vendorName = "Vendor Name is required";
        if (!newVendor.ownerName) tempErrors.ownerName = "Owner Name is required";
        if (!newVendor.phone) tempErrors.phone = "Phone is required";
        else if (!/^\d{10}$/.test(newVendor.phone)) tempErrors.phone = "Phone must be 10 digits";

        // Optional email validation
        if (newVendor.email && !/\S+@\S+\.\S+/.test(newVendor.email)) {
            tempErrors.email = "Invalid email format";
        }

        setFormErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleAddSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const updated = [...vendors, { ...newVendor, status: true, id: Date.now() }];
        setVendors(updated);
        localStorage.setItem("vendors", JSON.stringify(updated));

        setShowAddModal(false);
        setNewVendor({
            vendorName: "",
            ownerName: "",
            phone: "",
            email: "",
            address: "",
            bankAccount: "",
            ifsc: ""
        });
        setFormErrors({});
    };

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("vendors") || "[]");
        setVendors(data);
    }, []);

    const handleDelete = (index) => {
        if (window.confirm("Are you sure you want to remove this vendor?")) {
            const updated = vendors.filter((_, i) => i !== index);
            setVendors(updated);
            localStorage.setItem("vendors", JSON.stringify(updated));
        }
    };

    const handleEdit = (vendor, index) => {
        setEditingVendor(index);
        setEditFormData(vendor);
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        const updated = vendors.map((v, i) => i === editingVendor ? { ...editFormData } : v);
        setVendors(updated);
        localStorage.setItem("vendors", JSON.stringify(updated));
        setEditingVendor(null);
    };

    const handleEditChange = (e) => {
        setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
    };

    const toggleStatus = (index) => {
        const updatedVendors = vendors.map((v, i) =>
            i === index ? { ...v, status: !v.status } : v
        );
        setVendors(updatedVendors);
        localStorage.setItem("vendors", JSON.stringify(updatedVendors));
    };

    const filteredVendors = vendors.filter(v => {
        const search = searchTerm.toLowerCase();
        return (
            v.vendorName?.toLowerCase().includes(search) ||
            v.ownerName?.toLowerCase().includes(search) ||
            v.phone?.toLowerCase().includes(search) ||
            v.email?.toLowerCase().includes(search)
        );
    });

    return (
        <div className="min-h-screen flex bg-[#f4f7fb]">
            <Sidebar activePage="vendors" />

            {/* MAIN CONTENT */}
            <motion.main
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex-1 p-3 bg-white overflow-auto"
            >
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    className="max-w-7xl mx-auto"
                >

                    {/* Top Bar */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-1 bg-white p-4 rounded-2xl shadow-sm">
                        <div>
                            <h2 className="text-lg font-bold text-slate-800">Welcome back, Admin</h2>
                            <p className="text-slate-500 text-xs font-medium mt-1">Here's what's happening with your payments today</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="relative hidden md:block">
                                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 bg-slate-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 w-64" />
                            </div>
                            <button className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200">
                                <Bell size={18} />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-white"></span>
                            </button>
                        </div>
                    </div>

                    {/* Page Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-1">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-800">Vendor Management</h1>
                            <p className="text-slate-500 text-sm font-medium mt-1">Manage institutional service providers and shops</p>
                        </div>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95"
                        >
                            <Plus size={18} />
                            Add Vendor
                        </button>
                    </div>

                    {/* Search Bar */}
                    <div className="relative mb-1">
                        <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search vendors by name, owner, or contact..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none text-slate-700 font-medium text-lg"
                        />
                    </div>

                    {/* Records Table */}
                    <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-slate-100">
                        {filteredVendors.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50/50 border-b border-slate-100">
                                        <tr>
                                            <th className="px-6 py-4 text-xs font-black text-slate-600 uppercase tracking-widest leading-none">Vendor/Shop</th>
                                            <th className="px-6 py-4 text-xs font-black text-slate-600 uppercase tracking-widest leading-none">Contact Person</th>
                                            <th className="px-6 py-4 text-xs font-black text-slate-600 uppercase tracking-widest leading-none">Contact Details</th>
                                            <th className="px-6 py-4 text-xs font-black text-slate-600 uppercase tracking-widest leading-none">Status</th>
                                            <th className="px-6 py-4 text-xs font-black text-slate-600 uppercase tracking-widest leading-none text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {filteredVendors.map((v, index) => (
                                            <tr key={index} className="hover:bg-slate-50/50 transition-colors group">
                                                <td className="px-6 py-5">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                                                            {v.vendorName.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-slate-800">{v.vendorName}</p>
                                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Verified Partner</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
                                                        <User size={14} className="text-slate-300" />
                                                        {v.ownerName}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="space-y-1">
                                                        <p className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
                                                            <Phone size={14} className="text-indigo-400" />
                                                            {v.phone}
                                                        </p>
                                                        {v.email && (
                                                            <p className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5 ml-5">
                                                                <Mail size={12} />
                                                                {v.email}
                                                            </p>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <button
                                                        onClick={() => toggleStatus(index)}
                                                        className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${v.status
                                                            ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                                                            : "bg-rose-50 text-rose-600 border border-rose-100"
                                                            }`}
                                                    >
                                                        {v.status ? "Active" : "Disabled"}
                                                    </button>
                                                </td>
                                                <td className="px-6 py-5 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <button
                                                            onClick={() => handleEdit(v, index)}
                                                            className="px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-700 font-bold text-xs uppercase tracking-wider hover:bg-emerald-200 transition-all"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(index)}
                                                            className="px-3 py-1.5 rounded-lg bg-rose-100 text-rose-700 font-bold text-xs uppercase tracking-wider hover:bg-rose-200 transition-all"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="p-20 text-center">
                                <h3 className="text-lg font-bold text-slate-700">No vendor records found</h3>
                                <p className="text-slate-500 max-w-xs mx-auto mt-2">
                                    {searchTerm ? `No results for "${searchTerm}".` : "Onboard service providers to start managing kiosks."}
                                </p>
                                {!searchTerm && (
                                    <button
                                        onClick={() => setShowAddModal(true)}
                                        className="mt-6 bg-blue-600 text-white font-black py-2.5 px-6 rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all text-xs uppercase tracking-widest"
                                    >
                                        Add Vendor
                                    </button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Edit Modal */}
                    {editingVendor !== null && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                            <div className="bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                                <div className="bg-blue-600 p-8 text-white flex justify-between items-center">
                                    <div>
                                        <h3 className="text-xl font-black tracking-tight uppercase">Update Vendor Details</h3>
                                        <p className="text-blue-100 text-[10px] font-black uppercase tracking-widest mt-1">Institutional Database Modification</p>
                                    </div>
                                    <button onClick={() => setEditingVendor(null)} className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors">
                                        <X size={24} />
                                    </button>
                                </div>

                                <form onSubmit={handleUpdate} className="p-8 space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Vendor/Shop Name</label>
                                            <div className="relative">
                                                <Store className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="vendorName"
                                                    value={editFormData.vendorName}
                                                    onChange={handleEditChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-blue-50/30 border-2 border-blue-50 rounded-xl focus:border-blue-500 outline-none font-bold text-slate-700"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Owner Name</label>
                                            <div className="relative">
                                                <User className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="ownerName"
                                                    value={editFormData.ownerName}
                                                    onChange={handleEditChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-blue-50/30 border-2 border-blue-50 rounded-xl focus:border-blue-500 outline-none font-bold text-slate-700"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                                            <div className="relative">
                                                <Phone className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="phone"
                                                    value={editFormData.phone}
                                                    onChange={handleEditChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-blue-50/30 border-2 border-blue-50 rounded-xl focus:border-blue-500 outline-none font-bold text-slate-700"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">IFSC Code</label>
                                            <div className="relative">
                                                <Landmark className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="ifsc"
                                                    value={editFormData.ifsc}
                                                    onChange={handleEditChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-blue-50/30 border-2 border-blue-50 rounded-xl focus:border-blue-500 outline-none font-bold text-slate-700"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email</label>
                                            <div className="relative">
                                                <Mail className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="email"
                                                    value={editFormData.email || ""}
                                                    onChange={handleEditChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-blue-50/30 border-2 border-blue-50 rounded-xl focus:border-blue-500 outline-none font-bold text-slate-700"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Bank Account</label>
                                            <div className="relative">
                                                <CreditCard className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="bankAccount"
                                                    value={editFormData.bankAccount}
                                                    onChange={handleEditChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-blue-50/30 border-2 border-blue-50 rounded-xl focus:border-blue-500 outline-none font-bold text-slate-700"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1 md:col-span-2">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Address</label>
                                            <div className="relative">
                                                <MapPin className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="address"
                                                    value={editFormData.address}
                                                    onChange={handleEditChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-blue-50/30 border-2 border-blue-50 rounded-xl focus:border-blue-500 outline-none font-bold text-slate-700"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 flex gap-3">
                                        <button type="button" onClick={() => setEditingVendor(null)} className="flex-1 py-4 px-6 rounded-2xl bg-blue-50 text-blue-600 font-black text-xs uppercase tracking-widest hover:bg-blue-100 transition-all">Cancel</button>
                                        <button type="submit" className="flex-1 py-4 px-6 rounded-2xl bg-blue-600 text-white font-black text-xs uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2">
                                            <Check size={18} />
                                            Update Details
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}

                    {/* Add Vendor Modal */}
                    {showAddModal && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                            <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto">
                                <div className="bg-gradient-to-r from-sky-600 to-blue-700 p-8 text-white flex justify-between items-center sticky top-0 z-10">
                                    <div>
                                        <h3 className="text-xl font-black tracking-tight">Onboard New Vendor</h3>
                                        <p className="text-sky-100 text-xs font-bold uppercase tracking-widest mt-1">Marketplace Partner Registration</p>
                                    </div>
                                    <button onClick={() => setShowAddModal(false)} className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors">
                                        <X size={24} />
                                    </button>
                                </div>

                                <form onSubmit={handleAddSubmit} className="p-8 space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Vendor / Shop Name</label>
                                            <div className="relative">
                                                <Store className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="vendorName"
                                                    value={newVendor.vendorName}
                                                    onChange={handleAddChange}
                                                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border-2 rounded-xl outline-none font-bold text-slate-700 ${formErrors.vendorName ? 'border-rose-200 bg-rose-50' : 'border-slate-100 focus:border-blue-500'}`}
                                                    placeholder="e.g. Canteen East"
                                                />
                                            </div>
                                            {formErrors.vendorName && <p className="text-rose-500 text-[10px] font-bold ml-1 uppercase">{formErrors.vendorName}</p>}
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Owner Full Name</label>
                                            <div className="relative">
                                                <User className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="ownerName"
                                                    value={newVendor.ownerName}
                                                    onChange={handleAddChange}
                                                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border-2 rounded-xl outline-none font-bold text-slate-700 ${formErrors.ownerName ? 'border-rose-200 bg-rose-50' : 'border-slate-100 focus:border-blue-500'}`}
                                                    placeholder="Contract Holder"
                                                />
                                            </div>
                                            {formErrors.ownerName && <p className="text-rose-500 text-[10px] font-bold ml-1 uppercase">{formErrors.ownerName}</p>}
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Business Contact</label>
                                            <div className="relative">
                                                <Phone className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="phone"
                                                    value={newVendor.phone}
                                                    onChange={handleAddChange}
                                                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border-2 rounded-xl outline-none font-bold text-slate-700 ${formErrors.phone ? 'border-rose-200 bg-rose-50' : 'border-slate-100 focus:border-blue-500'}`}
                                                    placeholder="10-digit number"
                                                />
                                            </div>
                                            {formErrors.phone && <p className="text-rose-500 text-[10px] font-bold ml-1 uppercase">{formErrors.phone}</p>}
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Business Email</label>
                                            <div className="relative">
                                                <Mail className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="email"
                                                    value={newVendor.email}
                                                    onChange={handleAddChange}
                                                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border-2 rounded-xl outline-none font-bold text-slate-700 ${formErrors.email ? 'border-rose-200 bg-rose-50' : 'border-slate-100 focus:border-blue-500'}`}
                                                    placeholder="vendor@edu.com"
                                                />
                                            </div>
                                            {formErrors.email && <p className="text-rose-500 text-[10px] font-bold ml-1 uppercase">{formErrors.email}</p>}
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">IFSC Code</label>
                                            <div className="relative">
                                                <Landmark className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="ifsc"
                                                    value={newVendor.ifsc}
                                                    onChange={handleAddChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-blue-500 outline-none font-bold text-slate-700"
                                                    placeholder="BANK0001234"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Bank Account</label>
                                            <div className="relative">
                                                <CreditCard className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="bankAccount"
                                                    value={newVendor.bankAccount}
                                                    onChange={handleAddChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-blue-500 outline-none font-bold text-slate-700"
                                                    placeholder="A/C Number"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1 md:col-span-2">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Shop Address / Location</label>
                                            <div className="relative">
                                                <MapPin className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="address"
                                                    value={newVendor.address}
                                                    onChange={handleAddChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-blue-500 outline-none font-bold text-slate-700"
                                                    placeholder="Building / Floor / Zone"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 flex gap-3">
                                        <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-4 px-6 rounded-2xl bg-slate-100 text-slate-600 font-black text-sm uppercase tracking-widest hover:bg-slate-200 transition-all">Cancel</button>
                                        <button type="submit" className="flex-1 py-4 px-6 rounded-2xl bg-blue-600 text-white font-black text-sm uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2">
                                            <Check size={18} />
                                            Complete Onboarding
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}
                </motion.div>
            </motion.main>
        </div>
    );
}
