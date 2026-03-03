import { useState, useEffect } from "react";
import {
    Search,
    Phone,
    CreditCard,
    X,
    Check,
    User,
    Hash,
    MapPin,
    Plus,
    Bell
} from "lucide-react";
import Sidebar from "../../shared/Sidebar";
import { motion } from "framer-motion";

export default function Students() {
    const [students, setStudents] = useState([]);

    const [searchTerm, setSearchTerm] = useState("");
    const [editingStudent, setEditingStudent] = useState(null);
    const [editFormData, setEditFormData] = useState({});

    // Add Student State
    const [showAddModal, setShowAddModal] = useState(false);
    const [newStudent, setNewStudent] = useState({
        name: "",
        class: "",
        div: "",
        roll: "",
        rfid: "",
        phone: "",
        address: "",
        rfidStatus: "active"
    });
    const [formErrors, setFormErrors] = useState({});

    const handleAddChange = (e) => {
        setNewStudent({ ...newStudent, [e.target.name]: e.target.value });
    };

    const validateForm = () => {
        let tempErrors = {};
        if (!newStudent.name) tempErrors.name = "Name is required";
        if (!newStudent.class) tempErrors.class = "Class is required";
        if (!newStudent.roll) tempErrors.roll = "Roll No is required";
        if (!newStudent.phone) tempErrors.phone = "Phone is required";
        else if (!/^\d{10}$/.test(newStudent.phone)) tempErrors.phone = "Invalid phone number";

        setFormErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleAddSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const updated = [...students, { ...newStudent, id: Date.now() }];
        setStudents(updated);
        localStorage.setItem("students", JSON.stringify(updated));

        setShowAddModal(false);
        setNewStudent({
            name: "",
            class: "",
            div: "",
            roll: "",
            rfid: "",
            phone: "",
            address: "",
            rfidStatus: "active"
        });
        setFormErrors({});
    };

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("students") || "[]");
        setStudents(data);
    }, []);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to remove this record?")) {
            const updated = students.filter(s => s.id !== id);
            setStudents(updated);
            localStorage.setItem("students", JSON.stringify(updated));
        }
    };

    const handleEdit = (student) => {
        setEditingStudent(student.id);
        setEditFormData(student);
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        const updated = students.map(s => s.id === editingStudent ? { ...editFormData } : s);
        setStudents(updated);
        localStorage.setItem("students", JSON.stringify(updated));
        setEditingStudent(null);
    };

    const handleEditChange = (e) => {
        setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
    };

    const filteredStudents = students.filter(s => {
        const search = searchTerm.toLowerCase();
        const nameMatch = s.name?.toLowerCase().includes(search);
        const rfidMatch = s.rfid?.toLowerCase().includes(search);
        const rollMatch = s.roll?.toString().includes(search);
        return nameMatch || rfidMatch || rollMatch;
    });

    return (
        <div className="min-h-screen flex bg-[#f4f7fb]">
            <Sidebar activePage="students" />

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
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 bg-slate-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-sky-500 w-64" />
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
                            <h1 className="text-2xl font-bold text-slate-800">Student Management</h1>
                            <p className="text-slate-500 text-sm font-medium mt-1">Manage student records and RFID card assignments</p>
                        </div>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95"
                        >
                            <Plus size={18} />
                            Add Student
                        </button>
                    </div>

                    {/* Search Bar */}
                    <div className="relative mb-4">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search by name, roll no, or RFID..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-sky-500 transition-all outline-none text-slate-700 font-medium text-lg"
                        />
                    </div>

                    {/* Records Table */}
                    <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-slate-100">
                        {filteredStudents.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50/50 border-b border-slate-100">
                                        <tr>
                                            <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest leading-none">Student Name</th>
                                            <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest leading-none">Class & Roll</th>
                                            <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest leading-none">RFID Identification</th>
                                            <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest leading-none">Status</th>
                                            <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest leading-none">Contact Info</th>
                                            <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest leading-none text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {filteredStudents.map((student) => (
                                            <tr key={student.id} className="hover:bg-slate-50/50 transition-colors group">
                                                <td className="px-6 py-5">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center font-bold">
                                                            {student.name.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-slate-800">{student.name}</p>
                                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Active Student</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="space-y-1">
                                                        <p className="text-sm font-bold text-slate-700">{student.class} - {student.div}</p>
                                                        <p className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                                                            <Hash size={12} /> Roll: {student.roll}
                                                        </p>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex flex-col gap-1">
                                                        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 text-slate-500 rounded-xl w-fit group-hover:bg-sky-50 group-hover:text-sky-600 transition-colors">
                                                            <CreditCard size={14} />
                                                            <span className="text-xs font-black uppercase tracking-widest">{student.rfid}</span>
                                                        </div>
                                                        {student.rfid && (
                                                            <span className={`text-[9px] font-black uppercase tracking-widest ml-1 ${student.rfidStatus === 'active' ? 'text-emerald-500' : 'text-rose-500'}`}>
                                                                {student.rfidStatus === 'active' ? '● Active' : '○ Disabled'}
                                                            </span>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest w-fit ${student.rfidStatus === 'active' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                                                        {student.rfidStatus === 'active' ? 'Active' : 'Deactive'}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
                                                        <Phone size={14} className="text-slate-300" />
                                                        {student.phone}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <button
                                                            onClick={() => handleEdit(student)}
                                                            className="px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-700 font-bold text-xs uppercase tracking-wider hover:bg-emerald-200 transition-all"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(student.id)}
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
                                <h3 className="text-lg font-bold text-slate-700">No student records found</h3>
                                <p className="text-slate-500 max-w-xs mx-auto mt-2">
                                    {searchTerm ? `No results matching "${searchTerm}". Try another search term.` : "Add your first student to start managing records."}
                                </p>
                                {!searchTerm && (
                                    <button
                                        onClick={() => setShowAddModal(true)}
                                        className="mt-6 bg-blue-600 text-white font-black py-2.5 px-6 rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all text-xs uppercase tracking-widest"
                                    >
                                        Add Student
                                    </button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Edit Modal */}
                    {editingStudent !== null && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                            <div className="bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                                <div className="bg-gradient-to-r from-sky-600 to-blue-700 p-8 text-white flex justify-between items-center">
                                    <div>
                                        <h3 className="text-xl font-black tracking-tight">Update Student Record</h3>
                                        <p className="text-sky-100 text-xs font-bold uppercase tracking-widest mt-1">Institutional Database Modification</p>
                                    </div>
                                    <button onClick={() => setEditingStudent(null)} className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors">
                                        <X size={24} />
                                    </button>
                                </div>

                                <form onSubmit={handleUpdate} className="p-8 space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Student Full Name</label>
                                            <div className="relative">
                                                <User className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="name"
                                                    value={editFormData.name}
                                                    onChange={handleEditChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:border-sky-500 transition-all outline-none font-bold text-slate-700"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Class</label>
                                            <input
                                                name="class"
                                                value={editFormData.class}
                                                onChange={handleEditChange}
                                                className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:border-sky-500 transition-all outline-none font-bold text-slate-700"
                                                required
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Div</label>
                                            <input
                                                name="div"
                                                value={editFormData.div}
                                                onChange={handleEditChange}
                                                className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:border-sky-500 transition-all outline-none font-bold text-slate-700"
                                                required
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Roll No</label>
                                            <input
                                                name="roll"
                                                value={editFormData.roll}
                                                onChange={handleEditChange}
                                                className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:border-sky-500 transition-all outline-none font-bold text-slate-700"
                                                required
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">RFID Card Number</label>
                                            <div className="relative">
                                                <CreditCard className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="rfid"
                                                    value={editFormData.rfid}
                                                    onChange={handleEditChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:border-sky-500 transition-all outline-none font-bold text-slate-700 font-mono tracking-wider"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Parent Phone</label>
                                            <div className="relative">
                                                <Phone className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="phone"
                                                    value={editFormData.phone}
                                                    onChange={handleEditChange}
                                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:border-sky-500 transition-all outline-none font-bold text-slate-700"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">RFID Card Status</label>
                                            <select
                                                name="rfidStatus"
                                                value={editFormData.rfidStatus}
                                                onChange={handleEditChange}
                                                className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:border-sky-500 transition-all outline-none font-bold text-slate-700"
                                            >
                                                <option value="active">Active</option>
                                                <option value="inactive">Deactive</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="pt-4 flex gap-3">
                                        <button type="button" onClick={() => setEditingStudent(null)} className="flex-1 py-4 px-6 rounded-2xl bg-slate-100 text-slate-600 font-black text-sm uppercase tracking-widest hover:bg-slate-200 transition-all">Cancel</button>
                                        <button type="submit" className="flex-1 py-4 px-6 rounded-2xl bg-sky-600 text-white font-black text-sm uppercase tracking-widest hover:bg-sky-700 shadow-lg shadow-sky-600/20 transition-all flex items-center justify-center gap-2">
                                            <Check size={18} />
                                            Update Profile
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}

                    {/* Add Student Modal */}
                    {showAddModal && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                            <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto">
                                <div className="bg-gradient-to-r from-sky-600 to-blue-700 p-8 text-white flex justify-between items-center sticky top-0 z-10">
                                    <div>
                                        <h3 className="text-xl font-black tracking-tight">Register New Student</h3>
                                        <p className="text-sky-100 text-xs font-bold uppercase tracking-widest mt-1">New Registration Enrollment Card</p>
                                    </div>
                                    <button onClick={() => setShowAddModal(false)} className="p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors">
                                        <X size={24} />
                                    </button>
                                </div>

                                <form onSubmit={handleAddSubmit} className="p-8 space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Student Full Name</label>
                                            <div className="relative">
                                                <User className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="name"
                                                    value={newStudent.name}
                                                    onChange={handleAddChange}
                                                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border-2 rounded-xl outline-none font-bold text-slate-700 ${formErrors.name ? 'border-rose-200 bg-rose-50' : 'border-slate-100 focus:border-sky-500'}`}
                                                    placeholder="e.g. John Doe"
                                                />
                                            </div>
                                            {formErrors.name && <p className="text-rose-500 text-[10px] font-bold ml-1 uppercase">{formErrors.name}</p>}
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Class Enrollment</label>
                                            <select
                                                name="class"
                                                value={newStudent.class}
                                                onChange={handleAddChange}
                                                className={`w-full px-4 py-3 bg-slate-50 border-2 rounded-xl outline-none font-bold text-slate-700 ${formErrors.class ? 'border-rose-200 bg-rose-50' : 'border-slate-100 focus:border-sky-500'}`}
                                            >
                                                <option value="">Select Class</option>
                                                {[...Array(12)].map((_, i) => (
                                                    <option key={i + 1} value={i + 1}>{i + 1}th Standard</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Section / Div</label>
                                            <input
                                                name="div"
                                                value={newStudent.div}
                                                onChange={handleAddChange}
                                                placeholder="e.g. A, B, C"
                                                className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-sky-500 outline-none font-bold text-slate-700 uppercase"
                                            />
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Roll Number</label>
                                            <div className="relative">
                                                <Hash className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="roll"
                                                    value={newStudent.roll}
                                                    onChange={handleAddChange}
                                                    placeholder="00"
                                                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border-2 rounded-xl outline-none font-bold text-slate-700 ${formErrors.roll ? 'border-rose-200 bg-rose-50' : 'border-slate-100 focus:border-sky-500'}`}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">RFID Identification ID</label>
                                            <div className="relative">
                                                <CreditCard className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="rfid"
                                                    value={newStudent.rfid}
                                                    onChange={handleAddChange}
                                                    placeholder="XX-XX-XX-XX"
                                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-sky-500 outline-none font-bold text-slate-700 font-mono"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Parent Phone</label>
                                            <div className="relative">
                                                <Phone className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="phone"
                                                    value={newStudent.phone}
                                                    onChange={handleAddChange}
                                                    placeholder="10-digit number"
                                                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border-2 rounded-xl outline-none font-bold text-slate-700 ${formErrors.phone ? 'border-rose-200 bg-rose-50' : 'border-slate-100 focus:border-sky-500'}`}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1 md:col-span-2">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Residential Address</label>
                                            <div className="relative">
                                                <MapPin className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                                <input
                                                    name="address"
                                                    value={newStudent.address}
                                                    onChange={handleAddChange}
                                                    placeholder="Enter local address"
                                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-sky-500 outline-none font-bold text-slate-700"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 flex gap-3">
                                        <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-4 px-6 rounded-2xl bg-slate-100 text-slate-600 font-black text-sm uppercase tracking-widest hover:bg-slate-200 transition-all">Cancel</button>
                                        <button type="submit" className="flex-1 py-4 px-6 rounded-2xl bg-sky-600 text-white font-black text-sm uppercase tracking-widest hover:bg-sky-700 shadow-lg shadow-sky-600/20 transition-all flex items-center justify-center gap-2">
                                            <Check size={18} />
                                            Register Student
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}
                </motion.div>
            </motion.main>
        </div >
    );
}
