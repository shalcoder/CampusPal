import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Cpu, Clock, DollarSign, Activity, CheckSquare, XSquare, CpuIcon } from 'lucide-react';

interface DecisionCardProps {
    recommendation: any;
    explanation: any;
    onAccept: () => void;
    onReject: () => void;
}

export function DecisionCard({ recommendation, explanation, onAccept, onReject }: DecisionCardProps) {
    const [showExplanation, setShowExplanation] = useState(false);
    const [feedbackGiven, setFeedbackGiven] = useState(false);

    const handleAccept = () => {
        setFeedbackGiven(true);
        onAccept();
    };

    const handleReject = () => {
        setFeedbackGiven(true);
        onReject();
    };

    return (
        <>
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-xl shadow-black/50 relative overflow-hidden"
            >
                {/* Top Border Accent */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-400 to-red-600" />

                <div className="relative z-10 pt-2">
                    {/* Recommended Badge */}
                    <div className="flex items-center gap-3 text-red-500 mb-6 border-b border-zinc-800 pb-3">
                        <CpuIcon className="w-5 h-5" />
                        <span className="font-semibold text-sm uppercase tracking-wider">Recommended Path</span>
                        <span className="ml-auto font-medium text-xs text-zinc-500">ID:{recommendation.id || 'SYS'}</span>
                    </div>

                    {/* Title */}
                    <h2 className="text-3xl font-display font-bold text-white mb-4 leading-tight">
                        {recommendation.name}
                    </h2>
                    <p className="text-sm font-medium text-zinc-400 mb-8 leading-relaxed border-l-2 border-red-500 pl-4 py-1">
                        {recommendation.description}
                    </p>

                    {/* Quick Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        <div className="border border-zinc-800 bg-zinc-950 rounded-xl p-4">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-semibold text-[10px] text-zinc-500 uppercase tracking-widest">RATING</span>
                                <Activity className="w-4 h-4 text-green-500" />
                            </div>
                            <p className="text-xl font-bold text-white">
                                {recommendation.rating}<span className="text-sm text-zinc-500 font-medium">/5</span>
                            </p>
                        </div>
                        
                        <div className="border border-zinc-800 bg-zinc-950 rounded-xl p-4">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-semibold text-[10px] text-zinc-500 uppercase tracking-widest">DIFFICULTY</span>
                                <Cpu className="w-4 h-4 text-blue-500" />
                            </div>
                            <p className="text-xl font-bold text-white">
                                0{recommendation.difficulty_level}
                            </p>
                        </div>
                        
                        <div className="border border-zinc-800 bg-zinc-950 rounded-xl p-4">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-semibold text-[10px] text-zinc-500 uppercase tracking-widest">HOURS Reqd</span>
                                <Clock className="w-4 h-4 text-orange-500" />
                            </div>
                            <p className="text-xl font-bold text-white">
                                {recommendation.time_commitment_hours}<span className="text-sm text-zinc-500 font-medium">h</span>
                            </p>
                        </div>
                        
                        <div className="border border-zinc-800 bg-zinc-950 rounded-xl p-4">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-semibold text-[10px] text-zinc-500 uppercase tracking-widest">EST. COST</span>
                                <DollarSign className="w-4 h-4 text-red-500" />
                            </div>
                            <p className="text-xl font-bold text-white">
                                ${recommendation.cost_usd || 0}
                            </p>
                        </div>
                    </div>

                    {/* Target Skills */}
                    <div className="mb-8 p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
                        <span className="text-xs font-bold text-blue-400 mb-3 block uppercase tracking-widest">Skills Covered</span>
                        <div className="flex flex-wrap gap-2">
                            {recommendation.target_skills && recommendation.target_skills.length > 0 ? (
                                recommendation.target_skills.map((skill: string, idx: number) => (
                                    <span key={idx} className="bg-zinc-900 border border-zinc-700 text-zinc-300 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                                        {skill}
                                    </span>
                                ))
                            ) : (
                                <span className="text-zinc-500 text-sm font-medium">No specific skills listed</span>
                            )}
                        </div>
                    </div>

                    {/* Explanation Button */}
                    <button
                        onClick={() => setShowExplanation(true)}
                        className="w-full mb-6 px-6 py-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 text-blue-400 font-semibold text-sm rounded-xl transition-all flex items-center justify-center gap-3 group"
                    >
                        <Terminal className="w-4 h-4" />
                        See Why We Recommended This
                    </button>

                    {/* Action Buttons */}
                    {!feedbackGiven ? (
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={handleReject}
                                className="px-6 py-4 bg-zinc-900 border-2 border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white font-bold text-sm uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2"
                            >
                                <XSquare className="w-5 h-5" />
                                Maybe Later
                            </button>
                            <button
                                onClick={handleAccept}
                                className="px-6 py-4 bg-red-500 hover:bg-red-600 text-white font-bold text-sm tracking-widest uppercase rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 active:scale-95"
                            >
                                <CheckSquare className="w-5 h-5" />
                                Start Course
                            </button>
                        </div>
                    ) : (
                        <div className="p-4 bg-green-500/10 text-green-400 border border-green-500/20 rounded-xl text-center mt-4 font-semibold">
                            <div className="flex items-center justify-center gap-3">
                                <CheckSquare className="w-5 h-5" />
                                <span>Feedback saved successfully. Enjoy your learning!</span>
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>

            {/* Terminal Explanation Modal */}
            <AnimatePresence>
                {showExplanation && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 selection:bg-blue-200 selection:text-blue-900"
                        onClick={() => setShowExplanation(false)}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 50, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-xl shadow-black/50 relative overflow-hidden"
                        >
                            {/* Terminal Header */}
                            <div className="bg-zinc-950 border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
                                <span className="flex items-center gap-3 font-semibold text-zinc-300"><Activity className="w-4 h-4 text-blue-500"/> Why We Recommended This</span>
                                <div className="flex gap-2">
                                    <button onClick={() => setShowExplanation(false)} className="text-zinc-500 hover:text-white hover:bg-zinc-800 p-1.5 rounded-full transition-colors"><XSquare className="w-5 h-5" /></button>
                                </div>
                            </div>
                            
                            {/* Terminal Body */}
                            <div className="p-8 text-sm text-zinc-300 overflow-y-auto w-full custom-scrollbar leading-relaxed font-medium">
                                <div className="mb-8 p-4 bg-blue-500/10 border-l-4 border-blue-500 rounded-r-xl">
                                    <div className="font-semibold text-blue-400 mb-1">Our Reasoning:</div>
                                    <div className="text-blue-300">{explanation.primary_reason}</div>
                                </div>

                                <div className="mb-8">
                                    <div className="font-bold text-white mb-4 border-b border-zinc-800 pb-2">Constraint Validation</div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {Object.entries(explanation.constraint_satisfaction || {}).map(([key, value]: [string, any]) => (
                                            <div key={key} className="flex items-center justify-between p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                                                <span className="text-zinc-400 capitalize font-semibold">{key.replace('_', ' ')}</span>
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${value ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                                    {value ? 'Satisfied' : 'Failed'}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <div className="font-bold text-white mb-4 border-b border-zinc-800 pb-2">Feature Match Distribution</div>
                                    <div className="space-y-4">
                                        {Object.entries(explanation.feature_contributions || {}).map(([key, value]: [string, any]) => (
                                            <div key={key}>
                                                <div className="flex justify-between text-xs mb-1 font-bold text-zinc-400">
                                                    <span className="capitalize">{key.replace('_', ' ')}</span>
                                                    <span>{(value * 100).toFixed(0)}%</span>
                                                </div>
                                                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                                                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${value * 100}%` }} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {explanation.trade_offs && explanation.trade_offs.length > 0 && (
                                    <div className="mb-2">
                                        <div className="font-bold text-orange-400 mb-3 border-b border-orange-500/20 pb-2">Noteworthy Trade-offs</div>
                                        {explanation.trade_offs.map((tradeoff: string, idx: number) => (
                                            <div key={idx} className="flex gap-3 text-orange-300 bg-orange-500/10 p-3 rounded-xl mb-2 font-medium">
                                                <Activity className="w-5 h-5 flex-shrink-0" />
                                                <span className="leading-snug">{tradeoff}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
            
            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 8px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(156, 163, 175, 0.5);
                    border-radius: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(107, 114, 128, 0.8);
                }
            `}</style>
        </>
    );
}
