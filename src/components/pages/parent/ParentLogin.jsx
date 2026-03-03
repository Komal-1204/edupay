import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Lock, ArrowLeft, Heart } from "lucide-react";

export default function ParentLogin() {
    const navigate = useNavigate();
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [showOtp, setShowOtp] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulated Parent Logic
        setTimeout(() => {
            setLoading(false);
            if (!showOtp) {
                setShowOtp(true);
                alert("Simulated OTP sent to your registered mobile number: 1234");
            } else {
                navigate("/dashboard"); // Redirect to a parent dashboard in future
            }
        }, 1000);
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[#fdf2f2] relative overflow-hidden">

            {/* Soft Background Elements */}
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-200/50 blur-[120px] rounded-full animate-pulse"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-100/50 blur-[120px] rounded-full animate-pulse delay-700"></div>

            <div className="w-full max-w-[440px] relative z-10">

                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <button onClick={() => navigate("/dashboard")} className="p-3 bg-white rounded-2xl shadow-sm hover:bg-rose-50 transition-all text-rose-500">
                        <ArrowLeft size={20} />
                    </button>
                    <div className="flex-1 text-center bg-white py-3 rounded-2xl shadow-sm border border-rose-100">
                        <h2 className="text-sm font-black text-rose-600 uppercase tracking-widest">Parent Portal Access</h2>
                    </div>
                </div>

                {/* Branding */}
                <div className="text-center mb-10 group cursor-default">
                    <div className="inline-flex p-4 rounded-3xl bg-rose-50 border border-rose-100 mb-6 group-hover:scale-110 transition-transform duration-500 shadow-sm">
                        <Heart className="text-rose-600" size={40} fill="currentColor" />
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">
                        EduPay <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-orange-600">Parent</span>
                    </h1>
                    <p className="text-slate-500 font-medium italic">Monitor & Manage Your Child's Expenses</p>
                </div>

                {/* Login Card */}
                <div className="bg-white border border-rose-100 rounded-[2.5rem] p-10 shadow-2xl shadow-rose-200/40 relative overflow-hidden group">

                    <form onSubmit={handleLogin} className="space-y-8">

                        {/* PHONE */}
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 ml-2 uppercase tracking-widest">
                                Registered Mobile Number
                            </label>
                            <div className="flex items-center border-2 border-slate-100 bg-slate-50/50 rounded-2xl px-5 py-4 focus-within:border-rose-500 focus-within:bg-white transition-all">
                                <User className="text-slate-400 group-hover:text-rose-500 transition-colors" size={20} />
                                <input
                                    type="tel"
                                    placeholder="+91 XXXXX XXXXX"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="ml-4 w-full bg-transparent outline-none text-slate-900 placeholder:text-slate-300 font-bold"
                                    required
                                    disabled={showOtp}
                                />
                            </div>
                        </div>

                        {/* OTP Section */}
                        {showOtp && (
                            <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                                <label className="text-xs font-black text-slate-400 ml-2 uppercase tracking-widest">
                                    Enter 4-Digit Security Code
                                </label>
                                <div className="flex items-center border-2 border-rose-200 bg-rose-50/30 rounded-2xl px-5 py-4 focus-within:border-rose-500 focus-within:bg-white transition-all">
                                    <Lock className="text-rose-400" size={20} />
                                    <input
                                        type="password"
                                        placeholder="••••"
                                        maxLength={4}
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        className="ml-4 w-full bg-transparent outline-none text-slate-900 placeholder:text-slate-300 font-bold tracking-[1em] text-center"
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        {/* LOGIN BUTTON */}
                        <button
                            disabled={loading}
                            className={`w-full group relative flex items-center justify-center gap-3 py-5 rounded-2xl font-black text-lg text-white transition-all duration-500 overflow-hidden ${loading ? 'bg-rose-600/50 cursor-wait' : 'bg-gradient-to-r from-rose-600 to-orange-600 hover:scale-[1.02] active:scale-95 shadow-2xl shadow-rose-600/30'}`}
                        >
                            {loading ? (
                                <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    <span className="tracking-wide">{showOtp ? "Verify & Enter Dashboard" : "Request Security Code"}</span>
                                </>
                            )}
                        </button>

                    </form>

                    {showOtp && (
                        <div className="mt-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] cursor-pointer hover:text-rose-500 transition-colors">
                            Didn't receive code? Resend via SMS
                        </div>
                    )}
                </div>

                {/* Footer */}
                <p className="mt-10 text-center text-slate-400 text-[10px] font-black uppercase tracking-[0.4em]">
                    EduPay Parent Care • Safeguarding Academic Futures
                </p>

            </div>
        </div>
    );
}
