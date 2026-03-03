import { useState, useEffect } from "react"; // Fixed imports
import {
    Phone,
    Mail,
    Heart,
    X,
    Check,
    Hash,
    Plus,
    Bell,
    User,
    MapPin,
    Search as SearchIcon
} from "lucide-react";
import Sidebar from "../../shared/Sidebar";
import { motion } from "framer-motion";

export default function Parents() {
    const [parents, setParents] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [editingParent, setEditingParent] = useState(null);
    const [editFormData, setEditFormData] = useState({});

    // Add Parent State
    const [showAddModal, setShowAddModal] = useState(false);
    const [newParent, setNewParent] = useState({
        name: "",
        email: "",
        phone: "",
        relation: "",
        studentRoll: "",
        address: ""
    });
    const [formErrors, setFormErrors] = useState({});

    const handleAddChange = (e) => {
        setNewParent({ ...newParent, [e.target.name]: e.target.value });
    };

    const validateForm = () => {
        let tempErrors = {};
        if (!newParent.name) tempErrors.name = "Parent Name is required";
        if (!newParent.studentRoll) tempErrors.studentRoll = "Student Roll Number is required";
        if (!newParent.phone) tempErrors.phone = "Phone is required";
        else if (!/^\d{10}$/.test(newParent.phone)) tempErrors.phone = "Phone must be 10 digits";

        if (newParent.email && !/\S+@\S+\.\S+/.test(newParent.email)) {
            tempErrors.email = "Invalid email format";
        }

        setFormErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleAddSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const updated = [...parents, { ...newParent, id: Date.now() }];
        setParents(updated);
        localStorage.setItem("parents", JSON.stringify(updated));

        setShowAddModal(false);
        setNewParent({
            name: "",
            email: "",
            phone: "",
            relation: "",
            studentRoll: "",
            address: ""
        });
        setFormErrors({});
    };

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("parents") || "[]");
        setParents(data);
    }, []);

    const handleDelete = (index) => {
        if (window.confirm("Are you sure you want to remove this parent record?")) {
            const updated = parents.filter((_, i) => i !== index);
            setParents(updated);
            localStorage.setItem("parents", JSON.stringify(updated));
        }
    };

    const handleEdit = (parent, index) => {
        setEditingParent(index);
        setEditFormData(parent);
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        const updated = parents.map((p, i) => i === editingParent ? { ...editFormData } : p);
        setParents(updated);
        localStorage.setItem("parents", JSON.stringify(updated));
        setEditingParent(null);
    };

    const handleEditChange = (e) => {
        setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
    };

    const filteredParents = parents.filter(p => {
        const search = searchTerm.toLowerCase();
        return (
            p.name?.toLowerCase().includes(search) ||
            p.phone?.toLowerCase().includes(search) ||
            p.studentRoll?.toLowerCase().includes(search) ||
            p.email?.toLowerCase().includes(search)
        );
    });

    return (
        <div className="min-h-screen flex bg-[#f4f7fb]">
            <Sidebar activePage="parents" />

            {/* MAIN CONTENT */}
            <motion.main
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex-1 p-3 bg-white overflow-auto text-slate-700 font-sans"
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
                                <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 bg-slate-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-rose-500 w-64" />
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
                            <h1 className="text-2xl font-bold text-slate-800">Parent Management</h1>
                            <p className="text-slate-500 text-sm font-medium mt-1">Manage parent guardians and student links</p>
                        </div>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95"
                        >
                            <Plus size={18} />
                            Add Parent
                        </button>
                    </div>

                    {/* Search Bar */}
                    <div className="relative mb-4">
                        <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search by parent, phone, or roll no..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-rose-500 transition-all outline-none text-slate-700 font-medium text-lg"
                        />
                    </div>

                    {/* Records Table */}
                    <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-blue-100">
                        {filteredParents.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-blue-50/30 border-b border-blue-100">
                                        <tr>
                                            <th className="px-6 py-4 text-xs font-black text-slate-600 uppercase tracking-widest leading-none">Guardian</th>
                                            <th className="px-6 py-4 text-xs font-black text-slate-600 uppercase tracking-widest leading-none">Linked Student</th>
                                            <th className="px-6 py-4 text-xs font-black text-slate-600 uppercase tracking-widest leading-none">Contact Info</th>
                                            <th className="px-6 py-4 text-xs font-black text-slate-600 uppercase tracking-widest leading-none">Relationship</th>
                                            <th className="px-6 py-4 text-xs font-black text-slate-600 uppercase tracking-widest leading-none text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-rose-50">
                                        {filteredParents.map((p, index) => (
                                            <tr key={index} className="hover:bg-blue-50/20 transition-colors group">
                                                <td className="px-6 py-5">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                                                            {p.name.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-slate-800">{p.name}</p>
                                                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-0.5">Verified Parent</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex items-center gap-1.5 text-sm font-bold text-slate-600">
                                                        <Hash size={14} className="text-slate-400" />
                                                        <span>Roll: {p.studentRoll}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="space-y-1">
                                                        <p className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
                                                            <Phone size={14} className="text-blue-400" />
                                                            {p.phone}
                                                        </p>
                                                        {p.email && (
                                                            <p className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5 ml-5">
                                                                <Mail size={12} />
                                                                {p.email}
                                                            </p>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-[10px] font-black uppercase tracking-widest">
                                                        {p.relation || "Guardian"}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-5 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <button
                                                            onClick={() => handleEdit(p, index)}
                                                            className="px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-700 font-bold text-xs uppercase tracking-wider hover:bg-emerald-200 transition-all"
                                                            title="Update Profile"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(index)}
                                                            className="px-3 py-1.5 rounded-lg bg-rose-100 text-rose-700 font-bold text-xs uppercase tracking-wider hover:bg-rose-200 transition-all"
                                                            title="Remove Linked Parent"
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
                                <h3 className="text-lg font-bold text-slate-700">No parent records found</h3>
                                <p className="text-slate-500 max-w-xs mx-auto mt-2">
                                    {searchTerm ? `No results for "${searchTerm}".` : "Link parent guardians to student accounts."}
                                </p>
                                {!searchTerm && (
                                    <button
                                        onClick={() => setShowAddModal(true)}
                                        className="mt-6 bg-blue-600 text-white font-black py-2.5 px-6 rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all text-xs uppercase tracking-widest"
                                    >
                                        Add Parent
                                    </button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Edit Modal */}
                    {editingParent !== null && (
                        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                            <div className="bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                                <div className="bg-blue-600 p-8 text-white flex justify-between items-center">
                                    <div>
                                        <h3 className="text-xl font-black tracking-tight uppercase">Update Parents Details</h3>
                                        <p className="text-blue-100 text-[10px] font-black uppercase tracking-widest mt-1">Modify Guardian Link</p>
                                    </div>
                                    <button onClick={() => setEditingParent(null)} className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors">
                                        <X size={24} />
                                    </button>
                                </div>

                                <form onSubmit={handleUpdate} className="p-8 space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Parent Full Name</label>
                                            <div className="relative">
                                                <User className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="name"
                                                    value={editFormData.name}
                                                    onChange={handleEditChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-blue-50/30 border-2 border-blue-50 rounded-xl focus:border-blue-500 outline-none font-bold text-slate-700"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Student Roll No.</label>
                                            <div className="relative">
                                                <Hash className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="studentRoll"
                                                    value={editFormData.studentRoll}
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
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Relationship</label>
                                            <div className="relative">
                                                <Heart className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="relation"
                                                    value={editFormData.relation}
                                                    onChange={handleEditChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-blue-50/30 border-2 border-blue-50 rounded-xl focus:border-blue-500 outline-none font-bold text-slate-700"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1 md:col-span-2">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Address</label>
                                            <div className="relative">
                                                <MapPin className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="address"
                                                    value={editFormData.address || ""}
                                                    onChange={handleEditChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-blue-50/30 border-2 border-blue-50 rounded-xl focus:border-blue-500 outline-none font-bold text-slate-700"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 flex gap-3">
                                        <button type="button" onClick={() => setEditingParent(null)} className="flex-1 py-4 px-6 rounded-2xl bg-blue-50 text-blue-600 font-black text-xs uppercase tracking-widest hover:bg-blue-100 transition-all">Cancel</button>
                                        <button type="submit" className="flex-1 py-4 px-6 rounded-2xl bg-blue-600 text-white font-black text-xs uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2">
                                            <Check size={18} />
                                            Save Changes
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}
                </motion.div>

                {/* Add Parent Modal */}
                {showAddModal && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                        <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto">
                            <div className="bg-gradient-to-r from-sky-600 to-blue-700 p-8 text-white flex justify-between items-center sticky top-0 z-10">
                                <div>
                                    <h3 className="text-xl font-black tracking-tight">Add Parent Information</h3>
                                    <p className="text-sky-100 text-xs font-bold uppercase tracking-widest mt-1">New Guardian Registration</p>
                                </div>
                                <button onClick={() => setShowAddModal(false)} className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors">
                                    <X size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleAddSubmit} className="p-8 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Parent Full Name</label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                            <input
                                                name="name"
                                                value={newParent.name}
                                                onChange={handleAddChange}
                                                className={`w-full pl-10 pr-4 py-3 bg-slate-50 border-2 rounded-xl outline-none font-bold text-slate-700 ${formErrors.name ? 'border-rose-200 bg-rose-50' : 'border-slate-100 focus:border-rose-500'}`}
                                                placeholder="e.g. Robert Smith"
                                            />
                                        </div>
                                        {formErrors.name && <p className="text-rose-500 text-xs font-bold ml-1">{formErrors.name}</p>}
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Student Roll No.</label>
                                        <div className="relative">
                                            <Hash className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                            <input
                                                name="studentRoll"
                                                value={newParent.studentRoll}
                                                onChange={handleAddChange}
                                                className={`w-full pl-10 pr-4 py-3 bg-slate-50 border-2 rounded-xl outline-none font-bold text-slate-700 ${formErrors.studentRoll ? 'border-rose-200 bg-rose-50' : 'border-slate-100 focus:border-rose-500'}`}
                                                placeholder="Link to student"
                                            />
                                        </div>
                                        {formErrors.studentRoll && <p className="text-rose-500 text-xs font-bold ml-1">{formErrors.studentRoll}</p>}
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                            <input
                                                name="phone"
                                                value={newParent.phone}
                                                onChange={handleAddChange}
                                                className={`w-full pl-10 pr-4 py-3 bg-slate-50 border-2 rounded-xl outline-none font-bold text-slate-700 ${formErrors.phone ? 'border-rose-200 bg-rose-50' : 'border-slate-100 focus:border-rose-500'}`}
                                                placeholder="10-digit number"
                                            />
                                        </div>
                                        {formErrors.phone && <p className="text-rose-500 text-xs font-bold ml-1">{formErrors.phone}</p>}
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email</label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                            <input
                                                name="email"
                                                value={newParent.email}
                                                onChange={handleAddChange}
                                                className={`w-full pl-10 pr-4 py-3 bg-slate-50 border-2 rounded-xl outline-none font-bold text-slate-700 ${formErrors.email ? 'border-rose-200 bg-rose-50' : 'border-slate-100 focus:border-rose-500'}`}
                                                placeholder="parent@example.com"
                                            />
                                        </div>
                                        {formErrors.email && <p className="text-rose-500 text-xs font-bold ml-1">{formErrors.email}</p>}
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Relationship</label>
                                        <div className="relative">
                                            <Heart className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                            <input
                                                name="relation"
                                                value={newParent.relation}
                                                onChange={handleAddChange}
                                                className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-rose-500 outline-none font-bold text-slate-700"
                                                placeholder="Father / Mother"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1 md:col-span-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Address</label>
                                        <div className="relative">
                                            <MapPin className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                            <input
                                                name="address"
                                                value={newParent.address}
                                                onChange={handleAddChange}
                                                className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-rose-500 outline-none font-bold text-slate-700"
                                                placeholder="Residential Address"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 flex gap-3">
                                    <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-4 px-6 rounded-2xl bg-slate-100 text-slate-600 font-black text-sm uppercase tracking-widest hover:bg-slate-200 transition-all">Cancel</button>
                                    <button type="submit" className="flex-1 py-4 px-6 rounded-2xl bg-sky-600 text-white font-black text-sm uppercase tracking-widest hover:bg-sky-700 shadow-lg shadow-sky-600/20 transition-all flex items-center justify-center gap-2">
                                        <Check size={18} />
                                        Register Parent
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </motion.main>
        </div>
    );
}


