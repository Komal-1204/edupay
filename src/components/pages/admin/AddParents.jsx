import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Phone, Mail, MapPin, Heart, ChevronRight, Hash } from "lucide-react";
import { motion } from "framer-motion";

export default function ParentRegistration() {
    const navigate = useNavigate();

    const [parent, setParent] = useState({
        name: "",
        email: "",
        phone: "",
        relation: "",
        studentRoll: "",
        address: ""
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setParent({ ...parent, [e.target.name]: e.target.value });
    };

    const [errors, setErrors] = useState({});

    const validate = () => {
        let tempErrors = {};
        if (!parent.name) tempErrors.name = "Parent Name is required";
        if (!parent.studentRoll) tempErrors.studentRoll = "Student Roll Number is required";
        if (!parent.phone) {
            tempErrors.phone = "Phone is required";
        } else if (!/^\d{10}$/.test(parent.phone)) {
            tempErrors.phone = "Phone must be 10 digits";
        }
        if (!parent.email) {
            tempErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(parent.email)) {
            tempErrors.email = "Invalid email format";
        }

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validate()) return;

        // Save to localStorage
        const existingParents = JSON.parse(localStorage.getItem("parents") || "[]");
        const newParent = { ...parent, id: Date.now() };
        localStorage.setItem("parents", JSON.stringify([...existingParents, newParent]));

        setSubmitted(true);

        // Clear form
        setParent({
            name: "",
            email: "",
            phone: "",
            relation: "",
            studentRoll: "",
            address: ""
        });
        setErrors({});

        // Hide message after 3 seconds
        setTimeout(() => setSubmitted(false), 3000);
    };

    const fields = [
        { label: "Parent Full Name", name: "name", icon: <User size={18} />, placeholder: "e.g. Robert Smith", type: "text" },
        { label: "Primary Phone", name: "phone", icon: <Phone size={18} />, placeholder: "+91 XXXXX XXXXX", type: "tel" },
        { label: "Email Address", name: "email", icon: <Mail size={18} />, placeholder: "parent@example.com", type: "email" },
        { label: "Relationship", name: "relation", icon: <Heart size={18} />, placeholder: "Father / Mother / Guardian", type: "text" },
        { label: "Student Roll No.", name: "studentRoll", icon: <Hash size={18} />, placeholder: "Link to student record", type: "text" },
        { label: "Permanent Address", name: "address", icon: <MapPin size={18} />, placeholder: "Current residential details", type: "text" }
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center p-4 bg-white"
        >
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl relative border border-blue-100"
            >

                {/* Success Message */}
                {submitted && (
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
                        <div className="bg-blue-500 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 border-2 border-white">
                            <ChevronRight size={16} className="rotate-[-90deg]" />
                            <span className="font-bold">Registration Successful!</span>
                        </div>
                    </div>
                )}

                {/* Header */}
                <div className="bg-blue-600 px-8 py-10 text-white flex flex-col md:flex-row items-center gap-6">
                    <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md shadow-inner border border-white/20 shrink-0">
                        <Heart size={40} className="text-white" fill="currentColor" />
                    </div>
                    <div className="text-center md:text-left space-y-1">
                        <h1 className="text-3xl font-bold tracking-tight">Parent Registration</h1>
                        <p className="text-blue-100 font-medium opacity-90">Secure Portal for Monitoring Student Growth</p>
                    </div>
                </div>

                {/* Form Container */}
                <div className="p-8 md:p-10">
                    <div className="mb-8 border-b border-blue-50 pb-4 flex justify-between items-center">
                        <div>
                            <h2 className="text-xl font-bold text-slate-800">Guardian Details</h2>
                            <p className="text-slate-500 text-sm font-medium">Link parent account with institutional records.</p>
                        </div>
                        <button
                            onClick={() => navigate("/dashboard")}
                            className="text-blue-600 text-sm font-bold hover:underline"
                        >
                            Back to Dashboard
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                            {fields.map((field, i) => (
                                <div key={i} className={field.name === "address" ? "md:col-span-2" : ""}>
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">
                                        {field.label}
                                    </label>
                                    <div className="relative group">
                                        <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors ${errors[field.name] ? 'text-blue-500' : 'text-slate-400 group-focus-within:text-blue-600'}`}>
                                            {field.icon}
                                        </div>
                                        <input
                                            type={field.type}
                                            name={field.name}
                                            value={parent[field.name]}
                                            onChange={handleChange}
                                            placeholder={field.placeholder}
                                            className={`block w-full pl-11 pr-4 py-3.5 bg-blue-50/30 border-2 rounded-2xl text-slate-900 placeholder:text-slate-300 focus:outline-none transition-all font-bold ${errors[field.name] ? 'border-blue-200 focus:border-blue-500 bg-blue-50' : 'border-blue-50/50 focus:border-blue-500 focus:bg-white'}`}
                                        />
                                    </div>
                                    {errors[field.name] && <p className="text-blue-500 text-xs font-bold mt-1 ml-1">{errors[field.name]}</p>}
                                </div>
                            ))}
                        </div>

                        <div className="pt-6">
                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 px-6 rounded-2xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-widest active:scale-[0.99]"
                            >
                                <span>Complete Parent Registration</span>
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </form>

                    {/* Footer Info */}
                    <div className="mt-10 pt-8 border-t border-blue-50 flex items-center justify-between text-slate-400">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                            <span className="text-[10px] font-black uppercase tracking-widest">Parent Node #P1</span>
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest italic">Safeguarding Academic Futures</p>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
