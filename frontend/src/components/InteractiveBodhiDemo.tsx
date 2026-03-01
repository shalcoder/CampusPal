import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Brain, Volume2, Globe, CheckCircle2 } from 'lucide-react';

export function InteractiveBodhiDemo() {
    const [step, setStep] = useState<0 | 1 | 2>(0);

    const handleSimulate = () => {
        setStep(1);
        setTimeout(() => setStep(2), 2500); // Trigger Bodhi intervention after NPU reading
    };

    const resetDemo = () => setStep(0);

    return (
        <div className="w-full max-w-5xl mx-auto border border-zinc-800 bg-zinc-900 rounded-3xl shadow-xl overflow-hidden">
            {/* Demo Header */}
            <div className="flex items-center justify-between p-5 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                    <span className="font-semibold text-sm text-zinc-300 uppercase tracking-wide">Live Session: Python Basics</span>
                </div>
                <div className="flex gap-3">
                    <span className="px-3 py-1 bg-zinc-900 border border-zinc-700 rounded-full text-xs font-medium text-zinc-300 shadow-sm">Student: Active</span>
                    <span className="px-3 py-1 bg-zinc-900 border border-zinc-700 rounded-full text-xs font-medium text-zinc-300 shadow-sm">Language: English</span>
                </div>
            </div>

            <div className="grid md:grid-cols-2">
                {/* Left Panel: Student Screen */}
                <div className="p-8 border-r border-zinc-800 relative min-h-[420px] bg-zinc-900">
                    <h3 className="text-white font-display font-bold text-lg mb-4">Task: Reverse an Array</h3>
                    
                    {/* Mock Code Editor */}
                    <div className="bg-gray-900 border border-gray-800 p-5 font-mono text-[13px] text-gray-300 rounded-xl mb-6 shadow-inner overflow-hidden">
                        <div className="flex gap-2 mb-4">
                            <div className="w-3 h-3 rounded-full bg-red-500/80" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                            <div className="w-3 h-3 rounded-full bg-green-500/80" />
                        </div>
                        <p className="text-gray-500 mb-2"># Write a function to reverse arr</p>
                        <p><span className="text-blue-400">def</span> <span className="text-yellow-200">reverse_array</span>(arr):</p>
                        <p className="ml-4">reversed = []</p>
                        <p className="ml-4"><span className="text-blue-400">for</span> i <span className="text-blue-400">in</span> range(len(arr)):</p>
                        <div className="ml-8 relative">
                            {step === 0 && <span className="animate-pulse text-white">|</span>}
                            {step > 0 && <span>reversed.append(arr[i]) <span className="text-red-400 opacity-80 italic"># Wait, this isn't right...</span></span>}
                        </div>
                    </div>

                    {step === 0 && (
                        <button 
                            onClick={handleSimulate}
                            className="w-full py-4 bg-red-500/10 border border-red-500/20 text-red-500 font-semibold text-sm rounded-xl hover:bg-red-500 hover:text-white hover:border-red-500 transition-all group shadow-sm"
                        >
                            Simulate Confusion (Student Pauses)
                            <div className="text-xs text-red-400 group-hover:text-red-100 mt-1 font-normal">Triggers AMD NPU analysis via webcam</div>
                        </button>
                    )}

                    {/* NPU Overlay during Step 1 & 2 */}
                    <AnimatePresence>
                        {step >= 1 && (
                            <motion.div 
                                initial={{ opacity: 0 }} 
                                animate={{ opacity: 1 }}
                                className="absolute inset-0 bg-red-500/5 flex flex-col items-center justify-center p-6 backdrop-blur-[1px] rounded-l-3xl"
                            >
                                <div className="p-6 bg-zinc-900 border border-red-500/20 rounded-2xl shadow-xl shadow-black/50 text-center max-w-[280px]">
                                    <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Activity className="w-8 h-8 text-red-500 animate-ping" />
                                    </div>
                                    <p className="font-bold text-red-500 uppercase tracking-wide mb-4 text-sm">AMD RYZEN AI:<br/>Frustration Detected</p>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between border-b border-zinc-800 pb-2"><span className="text-zinc-500">Student Status</span><span className="font-semibold text-white">Confused</span></div>
                                        <div className="flex justify-between border-b border-zinc-800 pb-2"><span className="text-zinc-500">Expression</span><span className="font-semibold text-white">Frowning</span></div>
                                        <div className="flex justify-between pb-1"><span className="text-zinc-500">Idle Time</span><span className="font-semibold text-white">12s</span></div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Right Panel: Bodhi AI Intervention */}
                <div className="p-8 bg-zinc-950 relative">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center">
                            <Brain className="w-5 h-5" />
                        </div>
                        <h3 className="text-white font-display font-bold text-lg">Bodhi AI Tutor</h3>
                    </div>

                    {step === 0 && (
                        <div className="h-full flex flex-col items-center justify-center text-zinc-500 pb-12">
                            <CheckCircle2 className="w-16 h-16 text-green-500/50 mb-4" />
                            <p className="text-sm text-center font-medium">Student flow optimal.<br/>Bodhi is watching quietly.</p>
                        </div>
                    )}

                    <AnimatePresence>
                        {step === 1 && (
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }} 
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-3"
                            >
                                <div className="p-4 bg-zinc-900 rounded-xl border border-zinc-800 shadow-sm text-sm text-zinc-300 flex items-center gap-3">
                                    <Activity className="w-4 h-4 text-blue-500 animate-spin-slow" />
                                    Analyzing student's profile...
                                </div>
                                <div className="p-4 bg-zinc-900 rounded-xl border border-zinc-800 shadow-sm text-sm text-zinc-300 flex items-center gap-3">
                                    <Globe className="w-4 h-4 text-blue-500" />
                                    Mother tongue identified: <span className="font-semibold text-white">Tamil</span>
                                </div>
                                <div className="p-4 bg-zinc-900 rounded-xl border border-zinc-800 shadow-sm text-sm text-zinc-300 flex items-center gap-3">
                                    <Brain className="w-4 h-4 text-blue-500 animate-pulse" />
                                    Preparing a helpful hint...
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }} 
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-6"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-blue-500/10 border-2 border-zinc-950 shadow-sm flex items-center justify-center shrink-0 z-10">
                                        <Globe className="w-5 h-5 text-blue-500" />
                                    </div>
                                    <div className="bg-zinc-900 rounded-2xl rounded-tl-none border border-zinc-800 p-6 shadow-xl shadow-black/20 relative -ml-2">
                                        <div className="absolute top-4 right-4 bg-blue-500/10 text-blue-400 font-semibold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider">Tamil (தமிழ்)</div>
                                        <p className="text-white font-display text-[17px] mb-4 pr-16 leading-relaxed">
                                            "நீங்க அறையை (array) சரியா பாக்குறீங்க, ஆனா index-அ முதலில இருந்து தொடங்குறீங்க. கடைசி element-ல இருந்து தொடங்குனா என்ன ஆகும்?"
                                        </p>
                                        <div className="bg-zinc-950 rounded-xl p-4 mt-2">
                                            <p className="text-zinc-400 text-sm italic">
                                                (Translation: You are looking at the array correctly, but starting from the first index. What happens if you start from the last element?)
                                            </p>
                                            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-zinc-800">
                                                <Volume2 className="w-4 h-4 text-blue-500" />
                                                <span className="text-xs text-blue-400 font-medium">Audio feedback generated</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <button 
                                    onClick={resetDemo}
                                    className="block mx-auto text-sm text-zinc-500 hover:text-white font-medium transition-colors underline decoration-zinc-800 underline-offset-4"
                                >
                                    Reset Simulation
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
