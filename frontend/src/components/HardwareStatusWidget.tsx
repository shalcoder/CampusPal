import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Radio, Zap, Activity } from 'lucide-react';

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
            className="block p-4 bg-dark-800/30 border border-dark-700/30 rounded-2xl hover:border-primary-500/50 transition-all group"
        >
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary-400" />
                    <h3 className="text-lg font-semibold text-white">AMD Hardware Status</h3>
                </div>
                <span className="text-xs text-dark-400 group-hover:text-primary-400">View Details →</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
                <div className="flex items-center gap-2 p-2 bg-dark-700/30 rounded-lg">
                    <Radio className={`w-4 h-4 ${status.edge ? 'text-green-400' : 'text-red-400'}`} />
                    <div>
                        <p className="text-xs text-dark-400">Ryzen</p>
                        <p className={`text-xs font-medium ${status.edge ? 'text-green-400' : 'text-red-400'}`}>
                            {status.edge ? 'Active' : 'Off'}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2 p-2 bg-dark-700/30 rounded-lg">
                    <Cpu className={`w-4 h-4 ${status.backend ? 'text-green-400' : 'text-red-400'}`} />
                    <div>
                        <p className="text-xs text-dark-400">EPYC</p>
                        <p className={`text-xs font-medium ${status.backend ? 'text-green-400' : 'text-red-400'}`}>
                            {status.backend ? 'Active' : 'Off'}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2 p-2 bg-dark-700/30 rounded-lg">
                    <Zap className={`w-4 h-4 ${status.compute ? 'text-green-400' : 'text-yellow-400'}`} />
                    <div>
                        <p className="text-xs text-dark-400">Instinct</p>
                        <p className={`text-xs font-medium ${status.compute ? 'text-green-400' : 'text-yellow-400'}`}>
                            {status.compute ? 'Active' : 'Fallback'}
                        </p>
                    </div>
                </div>
            </div>

            <p className="text-xs text-dark-400 mt-2">
                Click to view live system metrics
            </p>
        </Link>
    );
}
