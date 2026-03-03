import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Store, User, Phone, Mail, MapPin, CreditCard, Landmark, ChevronRight, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function VendorLogin() {
  const navigate = useNavigate();

  const [vendor, setVendor] = useState({
    vendorName: "",
    ownerName: "",
    phone: "",
    email: "",
    address: "",
    bankAccount: "",
    ifsc: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setVendor({ ...vendor, [e.target.name]: e.target.value });
  };

  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};
    if (!vendor.vendorName) tempErrors.vendorName = "Vendor Name is required";
    if (!vendor.ownerName) tempErrors.ownerName = "Owner Name is required";
    if (!vendor.phone) {
      tempErrors.phone = "Phone is required";
    } else if (!/^\d{10}$/.test(vendor.phone)) {
      tempErrors.phone = "Phone must be 10 digits";
    }
    if (!vendor.email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(vendor.email)) {
      tempErrors.email = "Invalid email format";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    // Save to localStorage
    const existingVendors = JSON.parse(localStorage.getItem("vendors") || "[]");
    const newVendor = { ...vendor, status: true, id: Date.now() };
    localStorage.setItem("vendors", JSON.stringify([...existingVendors, newVendor]));

    setSubmitted(true);

    // Clear form
    setVendor({
      vendorName: "",
      ownerName: "",
      phone: "",
      email: "",
      address: "",
      bankAccount: "",
      ifsc: ""
    });
    setErrors({});

    // Hide message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  const fields = [
    { label: "Vendor/Shop Name", name: "vendorName", icon: <Store size={18} />, placeholder: "e.g. Campus Cafeteria", type: "text" },
    { label: "Authorized Owner", name: "ownerName", icon: <User size={18} />, placeholder: "Full legal name", type: "text" },
    { label: "Contact Number", name: "phone", icon: <Phone size={18} />, placeholder: "+91 XXXXX XXXXX", type: "tel" },
    { label: "Official Email", name: "email", icon: <Mail size={18} />, placeholder: "vendor@school.com", type: "email" },
    { label: "Bank Account No.", name: "bankAccount", icon: <CreditCard size={18} />, placeholder: "Settlement Account", type: "text" },
    { label: "IFSC Code", name: "ifsc", icon: <Landmark size={18} />, placeholder: "Bank Branch Code", type: "text" },
    { label: "Business Address", name: "address", icon: <MapPin size={18} />, placeholder: "Full location details", type: "text" }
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
        className="w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl relative border border-slate-100"
      >

        {/* Success Message */}
        {submitted && (
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
            <div className="bg-emerald-500 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 border-2 border-white">
              <Check size={16} />
              <span className="font-bold">Vendor Registered Successfully!</span>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="bg-emerald-600 px-8 py-10 text-white flex flex-col md:flex-row items-center gap-6">
          <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md shadow-inner border border-white/20 shrink-0">
            <Store size={40} className="text-white" />
          </div>
          <div className="text-center md:text-left space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">Vendor Onboarding</h1>
            <p className="text-emerald-100 font-medium opacity-90">Register institutional service providers & shops</p>
          </div>
        </div>

        {/* Form Container */}
        <div className="p-8 md:p-10">
          <div className="mb-8 border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-slate-800">Add Vendor Infromation</h2>
            <p className="text-slate-500 text-sm font-medium">Please provide accurate verification details.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {fields.map((field, i) => (
                <div key={i} className={field.name === "address" ? "md:col-span-2" : ""}>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">
                    {field.label}
                  </label>
                  <div className="relative group">
                    <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors ${errors[field.name] ? 'text-rose-500' : 'text-slate-400 group-focus-within:text-emerald-600'}`}>
                      {field.icon}
                    </div>
                    <input
                      type={field.type}
                      name={field.name}
                      value={vendor[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className={`block w-full pl-11 pr-4 py-3.5 bg-slate-50 border-2 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all font-bold ${errors[field.name] ? 'border-rose-200 focus:border-rose-500 bg-rose-50' : 'border-slate-50 focus:border-emerald-500 focus:bg-white'}`}
                    />
                  </div>
                  {errors[field.name] && <p className="text-rose-500 text-xs font-bold mt-1 ml-1">{errors[field.name]}</p>}
                </div>
              ))}
            </div>

            <div className="pt-6">
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-4 px-6 rounded-2xl shadow-lg shadow-emerald-100 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-widest active:scale-[0.99]"
              >
                <span>Complete Vendor Registration</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Footer Info */}
          <div className="mt-10 pt-8 border-t border-slate-50 flex items-center justify-between text-slate-400">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[10px] font-black uppercase tracking-widest">Active System</span>
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest">Institutional Node #V1</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
