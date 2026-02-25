import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { RDA } from '../data/nutrients';
import { Activity, AlertTriangle, CheckCircle2, Flame, Award, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = ({ logs }) => {
    const totals = logs.reduce((acc, log) => {
        acc.protein += (log.protein * log.amount) / 100;
        acc.iron += (log.iron * log.amount) / 100;
        acc.calcium += (log.calcium * log.amount) / 100;
        acc.calories += (log.calories * log.amount) / 100;
        return acc;
    }, { protein: 0, iron: 0, calcium: 0, calories: 0 });

    const chartData = [
        { name: 'Protein', consumed: Math.round(totals.protein), rda: RDA.protein, unit: 'g' },
        { name: 'Iron', consumed: Math.round(totals.iron), rda: RDA.iron, unit: 'mg' },
        { name: 'Calcium', consumed: Math.round(totals.calcium), rda: RDA.calcium, unit: 'mg' },
    ];

    const deficits = chartData.filter(d => d.consumed < d.rda);

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" }
        })
    };

    return (
        <div className="space-y-10">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <h1 className="text-5xl font-extrabold mb-3 tracking-tight">Today's <span className="gradient-text">Stats</span></h1>
                    <p className="text-slate-400 text-lg">Detailed breakdown of your nutritional progress.</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-4 bg-slate-800/20 px-6 py-4 rounded-3xl border border-white/5 backdrop-blur-md"
                >
                    <div className="text-right">
                        <span className="text-xs text-slate-500 font-bold uppercase tracking-widest block mb-1">Daily Goal</span>
                        <div className="flex items-center gap-2">
                            <span className="text-2xl font-black text-white">{Math.round((totals.protein / RDA.protein) * 100)}%</span>
                            <div className="w-12 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                                    style={{ width: `${Math.min(100, (totals.protein / RDA.protein) * 100)}%` }}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                        <Award size={24} />
                    </div>
                </motion.div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <motion.div
                    custom={0} variants={cardVariants} initial="hidden" animate="visible"
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    className="glass-card flex flex-col items-center justify-center relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full -mr-8 -mt-8" />
                    <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <Flame className="text-orange-500 mb-4 group-hover:scale-110 transition-transform" size={40} />
                    </motion.div>
                    <span className="text-5xl font-black mb-1">{Math.round(totals.calories)}</span>
                    <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Calories Tracked</span>
                    <div className="mt-4 text-[10px] text-slate-400 border border-white/5 px-3 py-1 rounded-full group-hover:border-orange-500/30 transition-colors">Target: {RDA.calories} kcal</div>
                </motion.div>

                <motion.div
                    custom={1} variants={cardVariants} initial="hidden" animate="visible"
                    whileHover={{ boxShadow: "0 0 30px rgba(16, 185, 129, 0.1)" }}
                    className="md:col-span-3 glass-card"
                >
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2 text-xl font-bold">
                            <Activity className="text-emerald-500" />
                            Nutrient Intake Analysis
                        </div>
                        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-slate-500">
                            <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Sufficient</span>
                            <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-orange-500" /> Deficit</span>
                        </div>
                    </div>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 30 }}>
                                <CartesianGrid strokeDasharray="6 6" stroke="#1e293b" horizontal={false} />
                                <XAxis type="number" domain={[0, 'dataMax + 20']} hide />
                                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={14} fontWeight={600} width={100} tick={{ fill: '#94a3b8' }} />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                                    contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.4)', padding: '12px 16px' }}
                                />
                                <Bar dataKey="consumed" radius={[0, 8, 8, 0]} barSize={34} animationDuration={1500} animationBegin={500}>
                                    {chartData.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={entry.consumed >= entry.rda ? '#10b981' : '#f59e0b'}
                                            className={entry.consumed < entry.rda ? 'animate-pulse' : ''}
                                        />
                                    ))}
                                </Bar>
                                <ReferenceLine x={RDA.protein} stroke="#f43f5e" strokeDasharray="5 5" label={{ position: 'top', value: 'RDA Goal', fill: '#f43f5e', fontSize: 10, fontWeight: 700 }} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <motion.div
                    custom={2} variants={cardVariants} initial="hidden" animate="visible"
                    className="lg:col-span-2 space-y-6"
                >
                    {deficits.length > 0 ? (
                        <motion.div
                            animate={{
                                boxShadow: ["0 0 10px rgba(245, 158, 11, 0)", "0 0 20px rgba(245, 158, 11, 0.15)", "0 0 10px rgba(245, 158, 11, 0)"]
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="glass-card border-orange-500/20 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-[0.03] scale-[4] rotate-12 pointer-events-none">
                                <AlertTriangle size={100} />
                            </div>
                            <div className="flex items-center gap-3 text-orange-500 mb-8 font-bold text-2xl">
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 1, repeat: Infinity }}
                                    className="p-2 bg-orange-500/10 rounded-xl"
                                >
                                    <AlertTriangle />
                                </motion.div>
                                Critical Gaps
                            </div>
                            <div className="grid gap-4">
                                {deficits.map(d => (
                                    <motion.div
                                        key={d.name}
                                        whileHover={{ scale: 1.01, backgroundColor: "rgba(255,255,255,0.08)" }}
                                        className="group flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 hover:border-orange-500/30 transition-all"
                                    >
                                        <div>
                                            <span className="text-white font-bold text-lg">{d.name}</span>
                                            <p className="text-sm text-slate-500 font-medium">Daily Target: {d.rda}{d.unit}</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-lg font-black text-orange-400">-{Math.round(d.rda - d.consumed)}{d.unit}</div>
                                            <div className="w-40 h-2.5 bg-slate-800 rounded-full mt-2 overflow-hidden flex ring-1 ring-white/5">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${(d.consumed / d.rda) * 100}%` }}
                                                    transition={{ duration: 1, delay: 0.5 }}
                                                    className="h-full bg-gradient-to-r from-orange-600 to-orange-400"
                                                />
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            animate={{
                                boxShadow: ["0 0 10px rgba(16, 185, 129, 0)", "0 0 25px rgba(16, 185, 129, 0.2)", "0 0 10px rgba(16, 185, 129, 0)"]
                            }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="glass-card border-emerald-500/20 flex flex-col items-center justify-center text-center p-16 relative overflow-hidden"
                        >
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.1 }}
                                className="absolute inset-0 bg-emerald-500"
                            />
                            <div className="relative z-10">
                                <motion.div
                                    initial={{ rotate: -180, scale: 0 }}
                                    animate={{ rotate: 0, scale: 1 }}
                                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                    className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500 mx-auto mb-6 shadow-2xl shadow-emerald-500/20"
                                >
                                    <CheckCircle2 size={40} />
                                </motion.div>
                                <motion.h3
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-3xl font-black mb-3"
                                >
                                    Master of Balance
                                </motion.h3>
                                <motion.p
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                    className="text-slate-400 max-w-sm text-lg leading-relaxed"
                                >
                                    Your current intake meets or exceeds all tracked nutrient goals. You're setting the gold standard today!
                                </motion.p>
                            </div>
                        </motion.div>
                    )}
                </motion.div>

                <motion.div
                    custom={3} variants={cardVariants} initial="hidden" animate="visible"
                    whileHover={{ y: -5 }}
                    className="glass-card"
                >
                    <div className="flex items-center gap-2 mb-8 text-xl font-bold">
                        <TrendingUp className="text-blue-500" />
                        Quick Insights
                    </div>
                    <div className="space-y-6">
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Efficiency Rating</span>
                            <div className="flex items-end gap-2">
                                <span className="text-3xl font-black text-blue-400">A+</span>
                                <span className="text-xs text-slate-500 font-medium pb-1.5">Top 5% of users</span>
                            </div>
                        </div>
                        <ul className="space-y-5">
                            <li className="flex gap-4">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                                <span className="text-slate-300 font-medium text-sm leading-relaxed">Tracked <b className="text-white">{logs.length}</b> meals today. You're more consistent than average.</span>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                                <span className="text-slate-300 font-medium text-sm leading-relaxed">Your protein density is optimal for muscle recovery.</span>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0 shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
                                <span className="text-slate-300 font-medium text-sm leading-relaxed">Consider increasing iron-rich foods in your next log.</span>
                            </li>
                        </ul>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
