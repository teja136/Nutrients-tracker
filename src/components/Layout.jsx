import React from 'react';
import { Home, PieChart, Utensils, Zap, User, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = ({ children, activeTab, setActiveTab, onLogout }) => {
    const tabs = [
        { id: 'dashboard', icon: PieChart, label: 'Dashboard' },
        { id: 'foodlog', icon: Utensils, label: 'Food Log' },
        { id: 'analysis', icon: Zap, label: 'Analysis' },
    ];

    return (
        <div className="min-h-screen relative selection:bg-emerald-500/30">
            {/* Dynamic Background */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 bg-[#020617]">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 50, 0],
                        y: [0, 30, 0]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-emerald-600/10 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        x: [0, -50, 0],
                        y: [0, -30, 0]
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[120px]"
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
            </div>

            <nav className="sticky top-6 z-50 mx-auto max-w-4xl px-4">
                <div className="glass-card py-3 px-6 flex items-center justify-between rounded-2xl border-white/10 backdrop-blur-2xl">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-3 cursor-pointer"
                        onClick={() => setActiveTab('dashboard')}
                    >
                        <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                            <span className="font-extrabold text-xl">N</span>
                        </div>
                        <span className="brand text-xl font-bold gradient-text hidden sm:block">NutriTrack</span>
                    </motion.div>

                    <div className="flex items-center bg-slate-800/40 p-1.5 rounded-xl border border-white/5">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`nav-link relative flex items-center gap-2 group ${activeTab === tab.id ? 'text-white' : 'text-slate-400'}`}
                            >
                                {activeTab === tab.id && (
                                    <motion.div
                                        layoutId="nav-pill"
                                        className="absolute inset-0 bg-emerald-500/10 border border-emerald-500/20 rounded-lg"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <tab.icon size={18} className={activeTab === tab.id ? 'text-emerald-400' : 'group-hover:text-slate-200'} />
                                <span className="relative z-10 hidden md:inline font-semibold">{tab.label}</span>
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={onLogout}
                            className="p-2.5 text-slate-400 hover:text-danger hover:bg-danger/10 rounded-xl transition-all"
                            title="Logout"
                        >
                            <LogOut size={20} />
                        </button>
                        <div className="w-9 h-9 bg-slate-800 rounded-full border border-white/10 flex items-center justify-center text-slate-400 overflow-hidden ring-2 ring-emerald-500/20">
                            <User size={20} />
                        </div>
                    </div>
                </div>
            </nav>

            <main className="container pt-12">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.98 }}
                        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </main>
        </div>
    );
};

export default Layout;
