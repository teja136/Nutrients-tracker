import React from 'react';
import { RDA, RECOMMENDATIONS, NUTRIENTS_DB } from '../data/nutrients';
import { Sparkles, ArrowRight, Info, Brain, Zap, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const Analysis = ({ logs }) => {
    const totals = logs.reduce((acc, log) => {
        acc.protein += (log.protein * log.amount) / 100;
        acc.iron += (log.iron * log.amount) / 100;
        acc.calcium += (log.calcium * log.amount) / 100;
        return acc;
    }, { protein: 0, iron: 0, calcium: 0 });

    const deficits = [];
    if (totals.protein < RDA.protein) deficits.push('protein');
    if (totals.iron < RDA.iron) deficits.push('iron');
    if (totals.calcium < RDA.calcium) deficits.push('calcium');

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-12">
            <header className="max-w-2xl">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <h1 className="text-5xl font-extrabold mb-4 tracking-tight">AI <span className="gradient-text">Coaching</span></h1>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        Personalized insights generated from your current intake patterns to help you reach peak performance.
                    </p>
                </motion.div>
            </header>

            {deficits.length > 0 ? (
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    {deficits.map((nutrient) => (
                        <motion.div
                            key={nutrient}
                            variants={item}
                            whileHover={{
                                y: -8,
                                boxShadow: "0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(16, 185, 129, 0.1)"
                            }}
                            className="glass-card flex flex-col group relative overflow-hidden transition-shadow"
                        >
                            <div className="absolute top-0 right-0 p-10 opacity-[0.02] -mr-10 -mt-10 group-hover:scale-125 transition-transform duration-700">
                                <Target size={150} />
                            </div>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400 border border-emerald-500/10 shadow-inner">
                                    <Sparkles size={24} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black capitalize tracking-tight">{nutrient} Booster</h3>
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-orange-500 uppercase tracking-widest mt-1">
                                        <Zap size={12} /> Priority Gap
                                    </div>
                                </div>
                            </div>

                            <p className="text-slate-400 font-medium mb-8 leading-relaxed">
                                Your records show you're <span className="text-white font-bold">{Math.round(RDA[nutrient] - totals[nutrient])} units</span> away from your daily {nutrient} goal. Try adding these dense sources:
                            </p>

                            <div className="space-y-4 mt-auto">
                                {RECOMMENDATIONS[nutrient].slice(0, 3).map((foodName, idx) => {
                                    const foodData = NUTRIENTS_DB.find(f => f.name === foodName);
                                    return (
                                        <motion.div
                                            key={idx}
                                            whileHover={{ x: 5 }}
                                            className="flex items-center justify-between p-4 bg-slate-800/20 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-all cursor-default group/item"
                                        >
                                            <span className="font-bold text-slate-300 group-hover/item:text-white transition-colors">{foodName}</span>
                                            <div className="flex items-center gap-3">
                                                <span className="text-sm font-black text-emerald-400">+{foodData[nutrient]}{nutrient === 'protein' ? 'g' : 'mg'}</span>
                                                <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-slate-600 group-hover/item:text-emerald-500 transition-colors">
                                                    <ArrowRight size={14} />
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            ) : (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card p-20 text-center border-emerald-500/20 relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-emerald-500/5" />
                    <div className="relative z-10">
                        <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500 mx-auto mb-10 shadow-[0_0_50px_rgba(16,185,129,0.2)] ring-1 ring-emerald-500/30">
                            <Brain size={48} />
                        </div>
                        <h3 className="text-4xl font-extrabold mb-4 tracking-tight">Optimal Nutrition State</h3>
                        <p className="text-slate-400 max-w-lg mx-auto text-lg leading-relaxed">
                            You've successfully hit your RDA targets across all main categories. Your nutritional intelligence is paying off today.
                        </p>
                    </div>
                </motion.div>
            )}

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="glass-card bg-blue-500/5 border-blue-500/10 flex flex-col md:flex-row gap-6 p-8 relative group"
            >
                <div className="absolute top-0 right-0 p-4 opacity-[0.03] scale-150 rotate-12 transition-transform group-hover:rotate-0 duration-700">
                    <Info size={40} />
                </div>
                <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 border border-blue-500/10 shrink-0">
                    <Info size={28} />
                </div>
                <div>
                    <h4 className="text-xl font-bold text-blue-400 mb-2">Sustainable Habit Tip</h4>
                    <p className="text-slate-400 font-medium leading-relaxed max-w-3xl">
                        You tend to have consistent protein intake during lunches but experience a drop-off in the evenings. Integrating high-magnesium snacks like Almonds near 4:00 PM could stabilize your energy levels throughout the night.
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Analysis;
