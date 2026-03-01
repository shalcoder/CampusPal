import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, Radio, Zap, CheckCircle, Loader, ArrowRight } from 'lucide-react';

interface HardwareReadinessProps {
    onComplete: () => void;
}

export function HardwareReadinessPage({ onComplete }: HardwareReadinessProps) {
    const navigate = useNavigate();
    const [checking, setChecking] = useState(true);
    const [hardware, setHardware] = useState({
        edge: false,
        backend: false,
        compute: false,
    });

    useEffect(() => {
        checkHardware();
    }, []);

    const checkHardware = async () => {
        // Simulate hardware checks
        await new Promise(resolve => setTimeout(resolve, 1000));
        setHardware(prev => ({ ...prev, edge: true }));

        await new Promise(resolve => setTimeout(resolve, 500));
        setHardware(prev => ({ ...prev, backend: true }));

        await new Promise(resolve => setTimeout(resolve, 500));
        setHardware(prev => ({ ...prev, compute: true }));

        setChecking(false);
    };

    const handleContinue = () => {
        localStorage.setItem('campus_pal_hardware_checked', 'true');
        onComplete();
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-cyber-dark flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Grid */}
            <div className="fixed inset-0 z-0 opacity-10 pointer-events-none"
                 style={{
                     backgroundImage: 'linear-gradient(rgba(237,28,36,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(237,28,36,0.1) 1px, transparent 1px)',
                     backgroundSize: '40px 40px'
                 }} 
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-2xl bg-zinc-950/80 border border-zinc-800 p-10 backdrop-blur-xl clip-angled relative z-10"
            >
                <div className="text-center mb-12">
                    <div className="inline-block px-4 py-1.5 mb-6 border border-amd-red bg-amd-red/10 animate-pulse">
                        <span className="font-mono text-xs text-amd-red font-bold uppercase tracking-[0.3em]">System_Optimization_Active</span>
                    </div>
                    <h2 className="text-4xl font-display font-black text-white mb-4 uppercase tracking-tighter">Powered_by_AMD</h2>
                    <div className="h-1 w-24 bg-amd-red mx-auto mb-6 shadow-neon-red" />
                    <p className="text-lg text-zinc-400 font-mono italic">
                        "Skill-Sync utilizes Instinct™ & EPYC™ architecture to process neural learning vectors with maximum data sovereignty."
                    </p>
                </div>

                {/* Hardware Status */}
                <div className="space-y-4 mb-10">
                    {/* Edge */}
                    <div className="p-5 bg-zinc-900/50 border border-zinc-800 hover:border-amd-orange/50 transition-colors flex items-center justify-between group">
                        <div className="flex items-center gap-5">
                            <div className="w-14 h-14 border border-amd-orange/30 bg-amd-orange/10 flex items-center justify-center group-hover:shadow-[0_0_15px_rgba(247,147,30,0.3)] transition-all">
                                <Radio className="w-7 h-7 text-amd-orange" />
                            </div>
                            <div>
                                <h3 className="text-white font-display font-bold uppercase tracking-wider">Ryzen™ Edge_Cognition</h3>
                                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mt-1">Real-time local signal telemetry</p>
                            </div>
                        </div>
                        {checking && !hardware.edge ? (
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-[10px] text-zinc-600 uppercase tracking-widest pulse">Scanning</span>
                                <Loader className="w-5 h-5 text-amd-orange animate-spin" />
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/30">
                                <span className="font-mono text-[10px] text-green-500 uppercase">Primed</span>
                                <CheckCircle className="w-4 h-4 text-green-500" />
                            </div>
                        )}
                    </div>

                    {/* Backend */}
                    <div className="p-5 bg-zinc-900/50 border border-zinc-800 hover:border-epyc-blue/50 transition-colors flex items-center justify-between group">
                        <div className="flex items-center gap-5">
                            <div className="w-14 h-14 border border-epyc-blue/30 bg-epyc-blue/10 flex items-center justify-center group-hover:shadow-[0_0_15px_rgba(0,113,197,0.3)] transition-all">
                                <Cpu className="w-7 h-7 text-epyc-blue" />
                            </div>
                            <div>
                                <h3 className="text-white font-display font-bold uppercase tracking-wider">EPYC™ Orchestration_Core</h3>
                                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mt-1">Multi-agent knowledge synthesis</p>
                            </div>
                        </div>
                        {checking && !hardware.backend ? (
                            <Loader className="w-5 h-5 text-epyc-blue animate-spin" />
                        ) : (
                            <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/30">
                                <span className="font-mono text-[10px] text-green-500 uppercase">Operational</span>
                                <CheckCircle className="w-4 h-4 text-green-500" />
                            </div>
                        )}
                    </div>

                    {/* Compute */}
                    <div className="p-5 bg-zinc-900/50 border border-zinc-800 hover:border-amd-red/50 transition-colors flex items-center justify-between group">
                        <div className="flex items-center gap-5">
                            <div className="w-14 h-14 border border-amd-red/30 bg-amd-red/10 flex items-center justify-center group-hover:shadow-[0_0_15px_rgba(237,28,36,0.3)] transition-all">
                                <Zap className="w-7 h-7 text-amd-red" />
                            </div>
                            <div>
                                <h3 className="text-white font-display font-bold uppercase tracking-wider">Instinct™ GPU_Acceleration</h3>
                                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mt-1">ROCm-powered learning tensor flow</p>
                            </div>
                        </div>
                        {checking && !hardware.compute ? (
                            <Loader className="w-5 h-5 text-amd-red animate-spin" />
                        ) : (
                            <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/30">
                                <span className="font-mono text-[10px] text-green-500 uppercase">Accelerated</span>
                                <CheckCircle className="w-4 h-4 text-green-500" />
                            </div>
                        )}
                    </div>
                </div>

                {/* Continue Button */}
                {!checking && (
                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={handleContinue}
                        className="w-full flex items-center justify-center gap-4 px-8 py-5 bg-amd-red hover:bg-red-700 text-white font-mono font-bold uppercase tracking-[0.3em] transition-all shadow-neon-red clip-angled group"
                    >
                        Initialize_Knowledge_Protocol
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </motion.button>
                )}

                {/* Info */}
                <p className="text-center font-mono text-[10px] text-zinc-600 mt-8 uppercase tracking-widest leading-relaxed">
                    [ INFO ]: All neural processing executes within the LOCAL_AMD_CLUSTER for minimum latency & maximum data integrity.
                </p>
            </motion.div>
        </div>
    );
}
