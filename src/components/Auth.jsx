import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Mail, ArrowRight, ShieldCheck, Sparkle, Activity, Heart, Zap, User } from 'lucide-react';

const Auth = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [isRegister, setIsRegister] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Mock validation
        setTimeout(() => {
            if (isRegister) {
                // Mock registration success
                onLogin({ email, name: name || 'New User' });
            } else {
                if (email === 'KLU@gmail.com' && password === '12345678') {
                    onLogin({ email: 'KLU@gmail.com', name: 'Health Seeker' });
                } else {
                    setError('Invalid credentials. Use KLU@gmail.com / 12345678');
                    setIsLoading(false);
                }
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-[#020617] overflow-hidden">
            {/* Background Blobs for depth */}
            <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                transition={{ duration: 15, repeat: Infinity }}
                className="fixed top-[-20%] left-[-10%] w-[70%] h-[70%] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none"
            />
            <motion.div
                animate={{ scale: [1.3, 1, 1.3], rotate: [0, -90, 0] }}
                transition={{ duration: 20, repeat: Infinity }}
                className="fixed bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none"
            />

            {/* LEFT SIDE: Big App Logo & Branding */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="hidden md:flex md:w-1/2 flex-col items-center justify-center p-12 relative z-10 bg-slate-900/40 border-r border-white/5"
            >
                <div className="max-w-md text-center">
                    <motion.div
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="w-48 h-48 bg-gradient-to-br from-emerald-400 to-blue-600 rounded-[3rem] flex items-center justify-center text-white mx-auto mb-10 shadow-[0_30px_60px_rgba(16,185,129,0.2)] ring-1 ring-white/20"
                    >
                        <ShieldCheck size={96} />
                    </motion.div>

                    <h1 className="text-6xl font-black text-white tracking-tighter mb-4 brand">
                        Nutri<span className="gradient-text">Track</span>
                    </h1>
                    <p className="text-slate-400 text-xl font-medium leading-relaxed">
                        Precision nutrition tracking for a high-performance lifestyle.
                    </p>

                    <div className="mt-12 grid grid-cols-3 gap-6 opacity-40">
                        <div className="flex flex-col items-center gap-2">
                            <Activity className="text-emerald-500" size={32} />
                            <span className="text-[10px] font-bold uppercase tracking-widest text-white">Metrics</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <Heart className="text-blue-500" size={32} />
                            <span className="text-[10px] font-bold uppercase tracking-widest text-white">Vitals</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <Zap className="text-orange-500" size={32} />
                            <span className="text-[10px] font-bold uppercase tracking-widest text-white">Energy</span>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* RIGHT SIDE: Centered Login Form */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 relative z-10"
            >
                <div className="w-full max-w-md glass-card p-10 md:p-12 relative bg-slate-900/60 shadow-2xl">
                    <div className="absolute top-0 right-0 p-8 text-emerald-500/20 pointer-events-none">
                        <Sparkle size={48} />
                    </div>

                    <div className="text-center mb-10">
                        {/* Logo for mobile view only */}
                        <div className="md:hidden w-16 h-16 bg-gradient-to-br from-emerald-400 to-blue-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-emerald-500/20">
                            <ShieldCheck size={32} />
                        </div>
                        <h2 className="text-3xl font-extrabold text-white tracking-tight">
                            {isRegister ? 'Create Your Account' : 'Access Secure Dashboard'}
                        </h2>
                        <p className="text-slate-400 mt-2 font-medium">
                            {isRegister ? 'Join the high-performance community.' : 'Verify your identity to proceed.'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6 flex flex-col items-center w-full">
                        <AnimatePresence mode="wait">
                            {isRegister && (
                                <motion.div
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="space-y-2.5 w-full flex flex-col items-center"
                                >
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest text-center block mb-2 w-full">Full Name</label>
                                    <div className="relative group w-full max-w-sm">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-500 transition-colors" size={20} />
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            required={isRegister}
                                            className="w-full bg-slate-900/50 border border-white/5 rounded-2xl py-4.5 pl-12 pr-4 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 outline-none transition-all text-white placeholder:text-slate-600 text-center"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="space-y-2.5 w-full flex flex-col items-center">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest text-center block mb-2 w-full">Account ID</label>
                            <div className="relative group w-full max-w-sm">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-500 transition-colors" size={20} />
                                <input
                                    type="email"
                                    placeholder="KLU@gmail.com"
                                    required
                                    className="w-full bg-slate-900/50 border border-white/5 rounded-2xl py-4.5 pl-12 pr-4 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 outline-none transition-all text-white placeholder:text-slate-600 text-center"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2.5 w-full flex flex-col items-center">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest text-center block mb-2 w-full">Access Pass</label>
                            <div className="relative group w-full max-w-sm">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-500 transition-colors" size={20} />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    required
                                    className="w-full bg-slate-900/50 border border-white/5 rounded-2xl py-4.5 pl-12 pr-4 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 outline-none transition-all text-white placeholder:text-slate-600 text-center"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="overflow-hidden w-full flex justify-center"
                                >
                                    <div className="w-full max-w-sm text-danger text-sm font-bold bg-danger/10 p-4 rounded-xl border border-danger/20 flex items-center justify-center gap-2">
                                        <span className="w-1.5 h-1.5 bg-danger rounded-full" /> {error}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <motion.button
                            type="submit"
                            disabled={isLoading}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="primary w-full max-w-sm py-5 rounded-2xl flex items-center justify-center gap-3 text-xl font-black disabled:opacity-50 group relative overflow-hidden transition-all shadow-[0_10px_30px_rgba(16,185,129,0.3)]"
                        >
                            {isLoading ? (
                                <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    {isRegister ? 'Create Account' : 'Entrance System'} <ArrowRight size={22} className="group-hover:translate-x-1.5 transition-transform" />
                                </>
                            )}
                        </motion.button>

                        <div className="text-center w-full">
                            <button
                                type="button"
                                onClick={() => setIsRegister(!isRegister)}
                                className="text-slate-400 hover:text-emerald-500 transition-colors text-sm font-medium"
                            >
                                {isRegister ? (
                                    <>Already have an account? <span className="text-emerald-500 font-bold ml-1">Login here</span></>
                                ) : (
                                    <>Don't have an account? <span className="text-emerald-500 font-bold ml-1">Register now</span></>
                                )}
                            </button>
                        </div>
                    </form>

                    <p className="mt-12 text-center text-xs font-bold text-slate-500 uppercase tracking-widest">
                        Experimental <span className="text-emerald-500/60 ml-2">v2.4.0</span>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Auth;
