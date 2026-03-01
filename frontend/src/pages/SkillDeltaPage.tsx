import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Cpu, Activity, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function SkillDeltaPage() {
    const [currentConfig, setCurrentConfig] = useState('');
    const [targetConfig, setTargetConfig] = useState('');
    const [isScanning, setIsScanning] = useState(false);
    const [scanComplete, setScanComplete] = useState(false);

    const handleScan = (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentConfig || !targetConfig) return;
        
        setIsScanning(true);
        setScanComplete(false);
        
        // Simulate deep scan
        setTimeout(() => {
            setIsScanning(false);
            setScanComplete(true);
        }, 3000);
    };

    const requirements = [
        { name: 'Advanced Tensor Mathematics', current: 20, target: 80, critical: true },
        { name: 'ROCm Framework Architecture', current: 0, target: 100, critical: true },
        { name: 'Distributed Agent Orchestration', current: 40, target: 70, critical: false },
        { name: 'Hardware-Level Memory Management', current: 10, target: 60, critical: true },
        { name: 'Predictive Load Balancing', current: 30, target: 50, critical: false }
    ];

    return (
        <div className="min-h-screen bg-cyber-dark p-6 relative overflow-hidden">
            <div className="fixed inset-0 z-0 opacity-10 pointer-events-none"
                 style={{
                     backgroundImage: 'linear-gradient(rgba(237,28,36,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(237,28,36,0.1) 1px, transparent 1px)',
                     backgroundSize: '40px 40px'
                 }} 
            />

            <main className="max-w-7xl mx-auto py-12 relative z-10 flex flex-col md:flex-row gap-8">
                {/* Input Panel */}
                <div className="w-full md:w-1/3">
                    <div className="bg-zinc-950/80 backdrop-blur-md border border-zinc-800 p-6 clip-angled h-full flex flex-col">
                        <div className="flex items-center gap-3 mb-8 border-b border-zinc-800 pb-4">
                            <Activity className="w-6 h-6 text-amd-red" />
                            <h2 className="text-xl font-display font-bold text-white uppercase tracking-widest">Delta_Scanner</h2>
                        </div>

                        <form onSubmit={handleScan} className="flex-1 flex flex-col">
                            <div className="mb-6">
                                <label className="block text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest mb-2">Current_Configuration (Role)</label>
                                <input
                                    type="text"
                                    value={currentConfig}
                                    onChange={(e) => setCurrentConfig(e.target.value)}
                                    className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 text-white font-mono text-sm focus:outline-none focus:border-epyc-blue transition-colors clip-angled-br"
                                    placeholder="E.G. REACT DEVELOPER"
                                    disabled={isScanning}
                                    required
                                />
                            </div>

                            <div className="mb-8">
                                <label className="block text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest mb-2">Target_Architecture (Goal)</label>
                                <input
                                    type="text"
                                    value={targetConfig}
                                    onChange={(e) => setTargetConfig(e.target.value)}
                                    className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 text-white font-mono text-sm focus:outline-none focus:border-amd-red transition-colors clip-angled-br"
                                    placeholder="E.G. EDGE AI ENGINEER"
                                    disabled={isScanning}
                                    required
                                />
                            </div>

                            <div className="mt-auto">
                                <button
                                    type="submit"
                                    disabled={isScanning || !currentConfig || !targetConfig}
                                    className="w-full py-4 bg-amd-red hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-mono font-bold uppercase tracking-widest transition-all shadow-neon-red clip-angled"
                                >
                                    {isScanning ? 'Executing_Scan...' : 'Run_Deep_Scan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Output Panel */}
                <div className="w-full md:w-2/3">
                    <div className="bg-zinc-950/80 backdrop-blur-md border border-zinc-800 p-8 clip-angled-br min-h-[600px] flex flex-col relative">
                        {/* Scanning Overlay */}
                        <AnimatePresence>
                            {isScanning && (
                                <motion.div 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 bg-zinc-950/90 z-20 flex flex-col items-center justify-center border border-amd-red"
                                >
                                    <Cpu className="w-16 h-16 text-amd-red animate-pulse mb-6 drop-shadow-[0_0_15px_rgba(237,28,36,0.8)]" />
                                    <h3 className="text-xl font-display text-white uppercase tracking-widest mb-2">Analyzing Vectors</h3>
                                    <p className="font-mono text-amd-orange text-xs tracking-[0.2em] mb-8">COMPARING {currentConfig || 'NULL'} :: {targetConfig || 'NULL'}</p>
                                    
                                    <div className="w-64 h-1 bg-zinc-800 overflow-hidden">
                                        <motion.div 
                                            initial={{ x: '-100%' }}
                                            animate={{ x: '100%' }}
                                            transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                                            className="w-1/2 h-full bg-amd-red"
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Initial State / Results */}
                        {!scanComplete && !isScanning ? (
                            <div className="flex-1 flex flex-col items-center justify-center opacity-30">
                                <Terminal className="w-16 h-16 text-zinc-600 mb-4" />
                                <p className="font-mono text-sm uppercase tracking-widest text-zinc-500">Awaiting inputs for delta analysis</p>
                            </div>
                        ) : scanComplete && !isScanning ? (
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex-1">
                                <div className="flex items-start justify-between mb-8 border-b border-zinc-800 pb-6">
                                    <div>
                                        <h3 className="text-2xl font-display font-bold text-white uppercase tracking-widest mb-1">Delta Identifiers Found</h3>
                                        <p className="font-mono text-[10px] text-zinc-400 tracking-[0.2em] uppercase">Disparity High :: Action Required</p>
                                    </div>
                                    <div className="px-3 py-1 bg-red-500/10 border border-red-500/30 text-red-500 font-mono text-[10px] uppercase flex items-center gap-2">
                                        <AlertTriangle className="w-3 h-3" />
                                        Critical Void Detected
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    {requirements.map((req, idx) => (
                                        <motion.div 
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.1 }}
                                            key={idx} 
                                            className="group"
                                        >
                                            <div className="flex justify-between items-end mb-2">
                                                <div className="flex items-center gap-2">
                                                    {req.critical && <AlertTriangle className="w-3 h-3 text-amd-red" />}
                                                    <span className={`font-mono text-sm uppercase tracking-wider ${req.critical ? 'text-white font-bold' : 'text-zinc-400'}`}>
                                                        {req.name}
                                                    </span>
                                                </div>
                                                <span className="font-mono text-[10px] text-zinc-500 tracking-widest">
                                                    DEFICIT: {req.target - req.current}%
                                                </span>
                                            </div>
                                            
                                            <div className="relative h-2 bg-zinc-900 border border-zinc-800 overflow-hidden">
                                                {/* Target Bar Background */}
                                                <div 
                                                    className="absolute top-0 left-0 h-full bg-zinc-800/50"
                                                    style={{ width: `${req.target}%` }}
                                                />
                                                {/* Current Bar */}
                                                <motion.div 
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${req.current}%` }}
                                                    transition={{ delay: 0.5 + (idx * 0.1), duration: 1, ease: 'easeOut' }}
                                                    className={`absolute top-0 left-0 h-full ${req.critical ? 'bg-amd-red shadow-neon-red' : 'bg-epyc-blue'}`}
                                                />
                                                {/* Required Delta Bar (Animated dash) */}
                                                <div 
                                                    className="absolute top-0 h-full border-b-2 border-dashed border-amd-orange/50"
                                                    style={{ left: `${req.current}%`, width: `${req.target - req.current}%` }}
                                                />
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="mt-12 p-6 bg-amd-orange/5 border border-amd-orange/20 flex items-center justify-between clip-angled">
                                    <div className="flex items-center gap-4">
                                        <CheckCircle className="w-6 h-6 text-amd-orange" />
                                        <div>
                                            <h4 className="font-mono font-bold text-white text-sm uppercase">Generate Bridging Sequence</h4>
                                            <p className="font-mono text-[10px] text-zinc-400 tracking-wider">Pass telemetry to recommendation engine to formulate a learning path.</p>
                                        </div>
                                    </div>
                                    <Link to={`/recommend/course`} className="text-amd-orange hover:text-white transition-colors flex items-center gap-2 font-mono text-xs uppercase font-bold group">
                                        Execute Path
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </motion.div>
                        ) : null}
                    </div>
                </div>
            </main>
        </div>
    );
}
