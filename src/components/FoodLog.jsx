import React, { useState } from 'react';
import { NUTRIENTS_DB } from '../data/nutrients';
import { Plus, Search, Trash2, Clock, CalendarDays, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FoodLog = ({ logs, addLog, removeLog }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [amount, setAmount] = useState(100);
    const [selectedFood, setSelectedFood] = useState(null);

    const filteredFood = NUTRIENTS_DB.filter(f =>
        f.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAdd = () => {
        if (!selectedFood) return;
        addLog({
            ...selectedFood,
            amount: parseInt(amount),
            id: Date.now()
        });
        setSearchTerm('');
        setSelectedFood(null);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-8">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card border-white/10"
                >
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400">
                            <Plus size={24} />
                        </div>
                        <h3 className="text-2xl font-black">Add Intake</h3>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Search Food Item</label>
                            <div className="relative group">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-500 transition-colors" size={20} />
                                <input
                                    type="text"
                                    placeholder="What did you eat?"
                                    className="w-full bg-slate-900/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500/50 outline-none transition-all placeholder:text-slate-600"
                                    value={searchTerm}
                                    onChange={(e) => {
                                        setSearchTerm(e.target.value);
                                        setSelectedFood(null);
                                    }}
                                />
                            </div>

                            <AnimatePresence>
                                {searchTerm && filteredFood.length > 0 && !selectedFood && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="mt-2 glass-card p-0 overflow-hidden border-white/10 max-h-60 overflow-y-auto z-20"
                                    >
                                        {filteredFood.map(food => (
                                            <button
                                                key={food.name}
                                                className="w-full text-left p-4 hover:bg-emerald-500/10 border-b border-white/5 transition-all flex items-center justify-between group"
                                                onClick={() => {
                                                    setSelectedFood(food);
                                                    setSearchTerm(food.name);
                                                }}
                                            >
                                                <span className="font-semibold">{food.name}</span>
                                                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Select</span>
                                                    <ChevronRight size={14} className="text-emerald-500" />
                                                </div>
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Portion ({selectedFood?.unit || 'g/ml'})</label>
                            <input
                                type="number"
                                className="w-full bg-slate-900/50 border border-white/5 rounded-2xl py-4 px-5 focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500/50 outline-none transition-all"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />
                        </div>

                        <button
                            className="primary w-full py-5 rounded-2xl flex items-center justify-center gap-2 mt-4 text-lg font-bold disabled:opacity-30 disabled:grayscale transition-all shadow-[0_4px_20px_rgba(16,185,129,0.2)]"
                            onClick={handleAdd}
                            disabled={!selectedFood}
                        >
                            Add to Timeline
                        </button>
                    </div>
                </motion.div>
            </div>

            <div className="lg:col-span-8 space-y-6">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card border-white/10 h-full"
                >
                    <div className="flex items-center justify-between mb-10">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400">
                                <CalendarDays size={24} />
                            </div>
                            <h3 className="text-2xl font-black">Daily Timeline</h3>
                        </div>
                        <div className="px-4 py-2 bg-slate-800/40 rounded-xl border border-white/5 text-xs font-bold text-slate-400 flex items-center gap-2">
                            <Clock size={14} className="text-emerald-500" />
                            {logs.length} ITEMS TODAY
                        </div>
                    </div>

                    <div className="space-y-5">
                        <AnimatePresence mode="popLayout">
                            {logs.length === 0 ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-60 flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-white/5 rounded-3xl"
                                >
                                    <Plus size={48} className="mb-4 opacity-10" />
                                    <p className="text-lg font-medium">Your timeline is quiet today.</p>
                                    <p className="text-sm">Start by adding your first meal on the left.</p>
                                </motion.div>
                            ) : (
                                logs.map((log, index) => (
                                    <motion.div
                                        key={log.id}
                                        initial={{ opacity: 0, y: 30, scale: 0.9 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, x: -50, scale: 0.95 }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 300,
                                            damping: 30,
                                            delay: index * 0.05
                                        }}
                                        whileHover={{
                                            scale: 1.02,
                                            backgroundColor: "rgba(16, 185, 129, 0.08)",
                                            borderColor: "rgba(16, 185, 129, 0.3)"
                                        }}
                                        className="flex items-center justify-between p-6 bg-slate-800/20 rounded-3xl border border-white/5 transition-all group cursor-default"
                                    >
                                        <div className="flex items-center gap-6">
                                            <div className="w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl flex items-center justify-center text-emerald-500 font-black text-2xl border border-white/5 shadow-inner">
                                                {log.name[0]}
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-bold group-hover:text-emerald-400 transition-colors uppercase tracking-tight">{log.name}</h4>
                                                <div className="flex items-center gap-3 mt-1 text-sm font-medium text-slate-500">
                                                    <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-slate-700" /> {log.amount}{log.unit === '100ml' ? 'ml' : 'g'}</span>
                                                    <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-orange-500/50" /> {Math.round((log.calories * log.amount) / 100)} kcal</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-8">
                                            <div className="hidden sm:flex flex-col items-end gap-1">
                                                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Protein</span>
                                                <div className="flex items-baseline gap-1">
                                                    <span className="text-2xl font-black text-white">{Math.round((log.protein * log.amount) / 100)}</span>
                                                    <span className="text-xs font-bold text-slate-500">g</span>
                                                </div>
                                            </div>
                                            <motion.button
                                                whileHover={{ scale: 1.1, rotate: -5 }}
                                                whileTap={{ scale: 0.9 }}
                                                onClick={() => removeLog(log.id)}
                                                className="w-12 h-12 flex items-center justify-center text-slate-600 hover:text-danger hover:bg-danger/10 rounded-2xl transition-all border border-transparent hover:border-danger/20"
                                            >
                                                <Trash2 size={22} />
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default FoodLog;
