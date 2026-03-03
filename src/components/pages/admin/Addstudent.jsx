import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Hash, CreditCard, Phone, MapPin, ChevronRight, GraduationCap, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function StudentLogin() {
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    class: "",
    div: "",
    roll: "",
    academicYear: "",
    rfid: "",
    phone: "",
    address: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};
    if (!student.name) tempErrors.name = "Student Name is required";
    if (!student.class) tempErrors.class = "Class is required";
    if (!student.roll) tempErrors.roll = "Roll Number is required";
    if (!student.phone) {
      tempErrors.phone = "Phone is required";
    } else if (!/^\d{10}$/.test(student.phone)) {
      tempErrors.phone = "Phone must be 10 digits";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!validate()) return;

    // Save to localStorage
    const existingStudents = JSON.parse(localStorage.getItem("students") || "[]");
    const newStudent = { ...student, id: Date.now() };
    localStorage.setItem("students", JSON.stringify([...existingStudents, newStudent]));

    setSubmitted(true);

    // Clear form
    setStudent({
      name: "",
      class: "",
      div: "",
      roll: "",
      academicYear: "",
      rfid: "",
      phone: "",
      address: ""
    });
    setErrors({});

    // Hide message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  const fields = [
    { label: "Student Full Name", name: "name", icon: <User size={18} />, placeholder: "e.g. John Doe", type: "text" },
    { label: "Class", name: "class", icon: <GraduationCap size={18} />, placeholder: "e.g. 10th Standard", type: "text" },
    { label: "Division", name: "div", icon: <Hash size={18} />, placeholder: "e.g. Sec-B", type: "text" },
    { label: "Roll Number", name: "roll", icon: <Hash size={18} />, placeholder: "e.g. 101", type: "number" },
    { label: "Academic Year", name: "academicYear", icon: <Calendar size={18} />, placeholder: "e.g. 2024-2025", type: "text" },
    { label: "RFID Serial No.", name: "rfid", icon: <CreditCard size={18} />, placeholder: "Unique RFID", type: "text" },
    { label: "Parent's Phone", name: "phone", icon: <Phone size={18} />, placeholder: "Emergency Contact", type: "tel" },
    { label: "Permanent Address", name: "address", icon: <MapPin size={18} />, placeholder: "Street, City, State", type: "text" }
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
        className="w-full max-w-2xl school-card rounded-2xl overflow-hidden shadow-2xl relative"
      >

        {/* Success Message Overlay */}
        {submitted && (
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
            <div className="bg-emerald-500 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 border-2 border-white">
              <div className="bg-white text-emerald-500 rounded-full p-1">
                <ChevronRight size={16} className="rotate-[-90deg]" />
              </div>
              <span className="font-bold">Registration Successful!</span>
            </div>
          </div>
        )}

        {/* Branding Header */}
        <div className="bg-sky-600 px-8 py-10 text-white flex flex-col md:flex-row items-center gap-6">
          <div className="bg-white p-4 rounded-xl shadow-lg shrink-0">
            <img
              src="/edupay_logo.png"
              alt="EduPay"
              className="h-20 w-auto object-contain"
              onError={(e) => e.target.style.display = 'none'}
            />
          </div>
          <div className="text-center md:text-left space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">EduPay Student Portal</h1>
            <p className="text-sky-100 font-medium opacity-90">Manage Student Information & Academic Records</p>
          </div>
        </div>

        {/* Form Container */}
        <div className="p-8 md:p-10">
          <div className="mb-8 border-b border-slate-100 pb-4 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-800">Add students Infromation</h2>
              <p className="text-slate-500 text-sm">Please fill in the official student data accurately.</p>
            </div>
            <button
              onClick={() => navigate("/dashboard")}
              className="text-sky-600 text-sm font-bold hover:underline"
            >
              Back to Dashboard
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {fields.map((field, i) => (
                <div key={i} className={field.name === "address" ? "md:col-span-2" : ""}>
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">
                    {field.label}
                  </label>
                  <div className="relative">
                    <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none ${errors[field.name] ? 'text-rose-500' : 'text-slate-400'}`}>
                      {field.icon}
                    </div>
                    <input
                      type={field.type}
                      name={field.name}
                      value={student[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className={`block w-full pl-11 pr-4 py-3.5 bg-slate-50 border-2 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all font-medium ${errors[field.name] ? 'border-rose-200 focus:border-rose-500 bg-rose-50' : 'border-slate-100 focus:border-sky-500 focus:bg-white'}`}
                    />
                  </div>
                  {errors[field.name] && <p className="text-rose-500 text-xs font-bold mt-1 ml-1">{errors[field.name]}</p>}
                </div>
              ))}
            </div>

            <div className="pt-6">
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2 text-lg active:scale-[0.99]"
              >
                <span>Complete Student Registration</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Footer Information */}
          <div className="mt-10 pt-8 border-t border-slate-50 flex items-center justify-between text-slate-400">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              <span className="text-xs font-bold uppercase tracking-wider">Authorized Access</span>
            </div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em]">EduPay v2.0</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
