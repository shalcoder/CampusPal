import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, Server, Activity, ArrowLeft, Radio, Network, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NetworkLoadPage() {
    const [nodes, setNodes] = useState<{ id: number, lat: number, lng: number, active: boolean, load: number }[]>([]);
    const [globalMetrics, setGlobalMetrics] = useState({
        totalTokens: 1450239,
        activeAgents: 124,
        averageLatency: 42,
        peakCompute: 89
    });

    useEffect(() => {
        // Generate random global nodes
        const initialNodes = Array.from({ length: 15 }).map((_, i) => ({
            id: i,
            lat: Math.random() * 80 - 40,
            lng: Math.random() * 360 - 180,
            active: Math.random() > 0.3,
            load: Math.floor(Math.random() * 100)
        }));
        setNodes(initialNodes);

        // Simulate live data updates
        const interval = setInterval(() => {
            setNodes(current => current.map(node => ({
                ...node,
                active: Math.random() > 0.2,
                load: Math.min(100, Math.max(0, node.load + (Math.random() * 20 - 10)))
            })));

            setGlobalMetrics(current => ({
                totalTokens: current.totalTokens + Math.floor(Math.random() * 1000),
                activeAgents: Math.max(100, Math.min(200, current.activeAgents + Math.floor(Math.random() * 10 - 5))),
                averageLatency: Math.max(20, Math.min(100, current.averageLatency + Math.floor(Math.random() * 10 - 5))),
                peakCompute: Math.max(60, Math.min(99, current.peakCompute + Math.floor(Math.random() * 5 - 2)))
            }));
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-cyber-dark p-6 relative overflow-hidden flex flex-col">
            <div className="fixed inset-0 z-0 opacity-10 pointer-events-none"
                 style={{
                     backgroundImage: 'linear-gradient(rgba(237,28,36,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(237,28,36,0.1) 1px, transparent 1px)',
                     backgroundSize: '40px 40px'
                 }} 
            />

            <header className="relative z-10 w-full max-w-7xl mx-auto flex items-center justify-between mb-8">
                <Link to="/dashboard" className="inline-flex items-center gap-2 text-zinc-500 hover:text-amd-red transition-colors font-mono text-xs uppercase tracking-widest">
                    <ArrowLeft className="w-4 h-4" />
                    [ Back_to_Mainframe ]
                </Link>
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="font-mono text-xs text-amd-red uppercase tracking-widest font-bold">Live // Global_Network</span>
                </div>
            </header>

            <main className="max-w-7xl mx-auto w-full flex-1 relative z-10 flex flex-col gap-6">
                
                {/* Top Metrics Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <MetricCard title="Tokens Processed" value={globalMetrics.totalTokens.toLocaleString()} icon={Activity} color="text-amd-red" />
                    <MetricCard title="Active Agents" value={globalMetrics.activeAgents.toString()} icon={Network} color="text-amd-orange" />
                    <MetricCard title="Avg Latency" value={`${globalMetrics.averageLatency}ms`} icon={Radio} color="text-epyc-blue" />
                    <MetricCard title="Peak Compute Load" value={`${globalMetrics.peakCompute}%`} icon={Zap} color="text-purple-500" />
                </div>

                {/* Map Display & Compute Details */}
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* Simulated Global Map */}
                    <div className="lg:col-span-2 bg-zinc-950/80 backdrop-blur-md border border-zinc-800 clip-angled relative flex items-center justify-center min-h-[400px]">
                        <div className="absolute top-6 left-6 flex items-center gap-2 border border-zinc-800 bg-zinc-900/50 px-3 py-1 text-xs font-mono text-zinc-500 uppercase tracking-widest">
                            <Globe className="w-4 h-4" />
                            Macro_Operations_View
                        </div>
                        
                        {/* Fake Map Grid */}
                        <div className="w-[80%] h-[70%] border border-zinc-800/50 relative overflow-hidden bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPHBhdGggZD0iTTAgMEw4IDhaTTAgOEw4IDBaIiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMC41Ii8+Cjwvc3ZnPg==')]">
                            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-transparent to-zinc-950" />
                            <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-transparent to-zinc-950" />
                            
                            {/* Rendering Nodes */}
                            {nodes.map(node => (
                                <motion.div
                                    key={node.id}
                                    className="absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center group"
                                    style={{
                                        left: `${((node.lng + 180) / 360) * 100}%`,
                                        top: `${((node.lat + 90) / 180) * 100}%`
                                    }}
                                >
                                    <div className={`w-3 h-3 rounded-full ${node.active ? 'bg-amd-red shadow-neon-red' : 'bg-zinc-700'}`} />
                                    {node.active && (
                                        <div className="absolute w-8 h-8 border border-amd-red rounded-full animate-ping opacity-50" />
                                    )}
                                    <div className="absolute w-32 hidden group-hover:block z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 bg-zinc-900 border border-zinc-700 p-2 text-[10px] font-mono shadow-xl">
                                        <div className="text-white mb-1">NODE_{node.id.toString().padStart(3, '0')}</div>
                                        <div className="text-zinc-400">STATUS: {node.active ? 'ONLINE' : 'OFFLINE'}</div>
                                        <div className="text-amd-orange">LOAD: {node.load}%</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Server Load Details */}
                    <div className="bg-zinc-950/80 backdrop-blur-md border border-zinc-800 p-6 clip-angled-br flex flex-col">
                        <div className="flex justify-between items-center border-b border-zinc-800 pb-4 mb-6">
                            <h3 className="text-sm font-mono font-bold text-white uppercase tracking-widest flex items-center gap-2">
                                <Server className="w-4 h-4 text-epyc-blue" />
                                Hardware Orchestration
                            </h3>
                        </div>

                        <div className="space-y-6 flex-1 text-sm font-mono">
                            <HardwareStat label="Instinct MI300X Clusters" value={`${globalMetrics.peakCompute}%`} load={globalMetrics.peakCompute} color="bg-amd-red" />
                            <HardwareStat label="EPYC Control Plane" value="42%" load={42} color="bg-epyc-blue" />
                            <HardwareStat label="Ryzen Edge Inferencing" value="88%" load={88} color="bg-amd-orange" />
                        </div>

                        <div className="mt-8 p-4 bg-zinc-900 border border-zinc-800 font-mono text-xs uppercase tracking-widest">
                            <p className="text-zinc-500 mb-2">SYSTEM_LOG:</p>
                            <p className="text-green-500">{'>'} Constraint solvers balanced successfully.</p>
                            <p className="text-green-500">{'>'} No hardware bottlenecks detected.</p>
                            <p className="text-amd-orange">{'>'} Rerouting 12 tasks to EU-West-1</p>
                            <p className="mt-2 text-zinc-600 animate-pulse">{'>'} _</p>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
}

function MetricCard({ title, value, icon: Icon, color }: { title: string, value: string, icon: any, color: string }) {
    return (
        <div className="bg-zinc-950/80 backdrop-blur-md border border-zinc-800 p-6 clip-angled">
            <div className="flex justify-between items-start mb-4">
                <Icon className={`w-8 h-8 ${color}`} />
            </div>
            <h4 className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase mb-1">{title}</h4>
            <div className="text-2xl font-display font-bold text-white tracking-wider">{value}</div>
        </div>
    );
}

function HardwareStat({ label, value, load, color }: { label: string, value: string, load: number, color: string }) {
    return (
        <div>
            <div className="flex justify-between text-xs text-zinc-400 uppercase tracking-widest mb-2">
                <span>{label}</span>
                <span className="text-white font-bold">{value}</span>
            </div>
            <div className="w-full h-1 bg-zinc-800 overflow-hidden">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${load}%` }}
                    transition={{ duration: 0.5 }}
                    className={`h-full ${color}`}
                />
            </div>
        </div>
    );
}
