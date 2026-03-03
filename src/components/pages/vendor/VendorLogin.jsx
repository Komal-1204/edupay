import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Store, Eye, EyeOff, Check } from "lucide-react";

export default function VendorLogin() {
    const navigate = useNavigate();

    // Hardcoded for demo purposes
    const VENDOR_ID = "vendor123";
    const VENDOR_PASSWORD = "password123";

    const [vendorId, setVendorId] = useState("");
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false);
    const [loading, setLoading] = useState(false);

    const [idError, setIdError] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();
        let valid = true;

        setIdError("");
        setPasswordError("");

        if (!vendorId) {
            setIdError("Vendor ID is required");
            valid = false;
        } else if (vendorId !== VENDOR_ID) {
            setIdError("Invalid Vendor ID");
            valid = false;
        }

        if (!password) {
            setPasswordError("Password is required");
            valid = false;
        } else if (password !== VENDOR_PASSWORD) {
            setPasswordError("Incorrect credential");
            valid = false;
        }

        if (valid) {
            setLoading(true);
            setTimeout(() => {
                navigate("/vendor-dashboard");
            }, 800);
        }
    };

    return (
        <div className="min-h-screen flex bg-slate-50">

            {/* Left Side - Branding (Split Screen) */}
            <div className="hidden lg:flex w-1/2 bg-[#1a73e8] flex-col justify-start px-12 xl:px-20 pt-20 relative overflow-hidden text-white">
                {/* Background Pattern */}
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute right-[-100px] top-[-100px] w-96 h-96 rounded-full bg-white blur-3xl"></div>
                    <div className="absolute left-[-100px] bottom-[-100px] w-96 h-96 rounded-full bg-white blur-3xl"></div>
                </div>

                <div className="relative z-10 mb-16">
                    <div className="flex items-center gap-3">
                        <Store size={48} className="text-white" />
                        <h1 className="text-4xl font-bold tracking-tight">EduPay Vendor</h1>
                    </div>
                </div>

                <div className="relative z-10 mb-auto">

                    <h2 className="text-4xl xl:text-5xl font-bold mb-6 leading-tight">
                        Vendor Portal Access
                    </h2>

                    <p className="text-blue-100 text-lg mb-10 leading-relaxed opacity-90">
                        Streamline institutional sales, manage daily inventory, and track settlements from one centralized dashboard.
                    </p>

                    <div className="space-y-4">
                        {[
                            "Real-time Sales Tracking",
                            "Inventory & Stock Management",
                            "Secure Payment Settlement"
                        ].map((item, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <Check className="text-white" size={20} strokeWidth={3} />
                                <span className="font-medium text-lg">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative z-10 text-blue-200 text-sm font-medium">
                    © 2024 EduPay Partner Services
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 relative">
                <div className="w-full max-w-[600px] bg-white rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] px-12 py-24 sm:px-16 sm:py-28 border border-slate-100">

                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-slate-800">Vendor Login</h2>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-8">

                        {/* Vendor ID Input */}
                        <div className="space-y-2">
                            <label className="text-base font-medium text-black ml-1">Vendor ID</label>
                            <div className={`flex items-center border rounded-xl px-5 py-4 transition-all ${idError ? 'border-blue-300 bg-blue-50' : 'border-slate-200 bg-white focus-within:border-[#1a73e8] focus-within:ring-4 focus-within:ring-[#1a73e8]/10'}`}>
                                <input
                                    type="text"
                                    value={vendorId}
                                    onChange={(e) => setVendorId(e.target.value)}
                                    placeholder="Vendor ID"
                                    className="w-full bg-transparent outline-none text-slate-800 text-lg font-medium placeholder:text-slate-400"
                                />
                            </div>
                            {idError && <p className="text-blue-500 text-sm font-medium ml-1">{idError}</p>}
                        </div>

                        {/* Password Input */}
                        <div className="space-y-2">
                            <label className="text-base font-medium text-black ml-1">Password</label>
                            <div className={`flex items-center border rounded-xl px-5 py-4 transition-all ${passwordError ? 'border-blue-300 bg-blue-50' : 'border-slate-200 bg-white focus-within:border-[#1a73e8] focus-within:ring-4 focus-within:ring-[#1a73e8]/10'}`}>
                                <input
                                    type={show ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="password"
                                    className="w-full bg-transparent outline-none text-slate-800 text-lg font-medium placeholder:text-slate-400"
                                />
                                <button type="button" onClick={() => setShow(!show)} className="text-slate-400 hover:text-[#1a73e8] transition-colors">
                                    {show ? <EyeOff size={22} /> : <Eye size={22} />}
                                </button>
                            </div>
                            {passwordError && <p className="text-blue-500 text-sm font-medium ml-1">{passwordError}</p>}
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 rounded-xl bg-[#1a73e8] hover:bg-blue-700 text-white font-bold text-xl shadow-lg shadow-blue-500/30 transition-all active:scale-[0.98] flex items-center justify-center"
                        >
                            {loading ? (
                                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                "Access Vendor Portal"
                            )}
                        </button>

                    </form>

                    {/* Other Logins */}
                    <div className="mt-10 pt-8 border-t border-slate-100 flex justify-center gap-4">
                        <button onClick={() => navigate("/")} className="text-sm font-bold text-slate-400 hover:text-[#1a73e8] uppercase tracking-wider transition-colors">
                            Admin Login
                        </button>
                    </div>

                </div>
            </div >

        </div >
    );
}
