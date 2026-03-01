import { CheckCircle, Circle, Map } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export function CourseRoadmap() {
    const navigate = useNavigate();
    const steps = [
        { id: 1, title: 'AI Foundations', status: 'completed', description: 'Neural Network Basics & Python for AI' },
        { id: 2, title: 'Optimization Core', status: 'current', description: 'Quantization & Performance Tuning on AMD Instinct™' },
        { id: 3, title: 'Edge Deployment', status: 'locked', description: 'Running Models on Ryzen™ AI hardware' },
        { id: 4, title: 'Multi-Agent Systems', status: 'locked', description: 'Orchestration with LangGraph & EPYC™' },
    ];

    return (
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-sm shadow-black/50 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Map className="w-24 h-24 text-red-500/20" />
            </div>
            
            <h3 className="font-display font-bold text-white text-xl mb-8 flex items-center gap-3">
                <span className="w-1.5 h-6 bg-red-500 rounded-full" />
                Learning Progression
            </h3>

            <div className="relative">
                {/* Connector Line */}
                <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-zinc-800" />

                <div className="space-y-8 relative">
                    {steps.map((step, idx) => (
                        <motion.div 
                            key={step.id} 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.15 + 0.5 }}
                            viewport={{ once: true }}
                            className="flex gap-6 items-start group/step"
                        >
                            <div className="relative z-10 mt-1">
                                {step.status === 'completed' ? (
                                    <div className="bg-green-500/20 rounded-full p-1 ring-1 ring-green-500/50">
                                        <CheckCircle className="w-5 h-5 text-green-500" />
                                    </div>
                                ) : step.status === 'current' ? (
                                    <div className="bg-red-500/20 rounded-full p-1 ring-1 ring-red-500/50 animate-pulse">
                                        <div className="w-5 h-5 bg-red-500 rounded-full border-2 border-zinc-900" />
                                    </div>
                                ) : (
                                    <div className="bg-zinc-800 border border-zinc-700 rounded-full p-1">
                                        <Circle className="w-5 h-5 text-zinc-600" />
                                    </div>
                                )}
                            </div>
                            
                            <div className={`p-5 transition-all flex-1 rounded-2xl ${
                                step.status === 'current' 
                                ? 'bg-red-500/5 border border-red-500/20 ring-1 ring-red-500/10' 
                                : 'bg-zinc-950/50 border border-zinc-800'
                            }`}>
                                <p className="text-xs font-semibold text-red-500 mb-1">Module {step.id}</p>
                                <h4 className={`font-display font-bold text-lg ${
                                    step.status === 'locked' ? 'text-zinc-600' : 'text-white'
                                }`}>
                                    {step.title}
                                </h4>
                                <p className="text-sm text-zinc-400 mt-1 leading-relaxed">
                                    {step.description}
                                </p>
                                {step.status === 'current' && (
                                    <button 
                                        onClick={() => navigate('/recommend/course')}
                                        className="mt-4 px-5 py-2.5 bg-red-500 hover:bg-red-600 text-white font-semibold text-sm rounded-xl shadow-sm transition-all shadow-red-500/20"
                                    >
                                        Resume Learning
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
