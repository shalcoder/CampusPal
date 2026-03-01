import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Radio, Zap } from 'lucide-react';

export function HardwareStatusWidget() {
    const [status, setStatus] = useState({
        edge: true,
        backend: true,
        compute: false, // Compute layer not running locally
    });

    useEffect(() => {
        // Poll for status updates
        const checkStatus = async () => {
            try {
                const response = await fetch('/api/health');
                const data = await response.json();
                setStatus({
                    edge: data.details?.edge_service !== 'unreachable',
                    backend: data.status === 'healthy',
                    compute: data.details?.compute_service === 'healthy',
                });
            } catch (err) {
                console.error('Status check failed:', err);
            }
        };

        checkStatus();
        const interval = setInterval(checkStatus, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <Link
            to="/system-status"
            className="block text-zinc-500 hover:text-white transition-colors"
        >
            <div className="flex items-center justify-between mb-4">
                <span className="font-semibold text-xs uppercase tracking-wider text-zinc-500">System Status</span>
                <span className="text-xs font-semibold text-zinc-400 hover:text-blue-400 transition-colors">View Details &rarr;</span>
            </div>

            <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-800 rounded-xl">
                    <div className="flex items-center gap-3">
                        <Radio className={`w-4 h-4 ${status.edge ? 'text-green-500' : 'text-zinc-600'}`} />
                        <span className="text-sm font-semibold text-zinc-300">Local Processing</span>
                    </div>
                    <span className={`text-xs font-bold ${status.edge ? 'text-green-500' : 'text-zinc-500'}`}>
                        {status.edge ? 'Online' : 'Offline'}
                    </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-800 rounded-xl">
                    <div className="flex items-center gap-3">
                        <Cpu className={`w-4 h-4 ${status.backend ? 'text-blue-500' : 'text-zinc-600'}`} />
                        <span className="text-sm font-semibold text-zinc-300">Cloud Engine</span>
                    </div>
                    <span className={`text-xs font-bold ${status.backend ? 'text-blue-500' : 'text-zinc-500'}`}>
                        {status.backend ? 'Stable' : 'Offline'}
                    </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-800 rounded-xl">
                    <div className="flex items-center gap-3">
                        <Zap className={`w-4 h-4 ${status.compute ? 'text-orange-500' : 'text-zinc-600'}`} />
                        <span className="text-sm font-semibold text-zinc-300">AI Accelerator</span>
                    </div>
                    <span className={`text-xs font-bold ${status.compute ? 'text-orange-500' : 'text-zinc-500'}`}>
                        {status.compute ? 'Active' : 'Fallback'}
                    </span>
                </div>
            </div>


        </Link>
    );
}
