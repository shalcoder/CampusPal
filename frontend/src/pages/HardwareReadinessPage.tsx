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
        <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-2xl bg-dark-800/50 border border-dark-700/50 rounded-3xl p-8 backdrop-blur-xl"
            >
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-white mb-3">Powered by AMD</h2>
                    <p className="text-lg text-dark-300">
                        Campus Pal uses AMD hardware acceleration for faster, more private recommendations
                    </p>
                </div>

                {/* Hardware Status */}
                <div className="space-y-4 mb-8">
                    {/* Edge */}
                    <div className="p-4 bg-dark-700/30 border border-dark-600 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
                                <Radio className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="text-white font-semibold">AMD Ryzen Edge Processing</h3>
                                <p className="text-sm text-dark-400">Real-time signal detection</p>
                            </div>
                        </div>
                        {checking && !hardware.edge ? (
                            <Loader className="w-5 h-5 text-primary-400 animate-spin" />
                        ) : (
                            <CheckCircle className="w-6 h-6 text-green-400" />
                        )}
                    </div>

                    {/* Backend */}
                    <div className="p-4 bg-dark-700/30 border border-dark-600 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                                <Cpu className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="text-white font-semibold">AMD EPYC Backend</h3>
                                <p className="text-sm text-dark-400">Multi-agent orchestration</p>
                            </div>
                        </div>
                        {checking && !hardware.backend ? (
                            <Loader className="w-5 h-5 text-primary-400 animate-spin" />
                        ) : (
                            <CheckCircle className="w-6 h-6 text-green-400" />
                        )}
                    </div>

                    {/* Compute */}
                    <div className="p-4 bg-dark-700/30 border border-dark-600 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="text-white font-semibold">AMD Instinct GPU Acceleration</h3>
                                <p className="text-sm text-dark-400">ROCm-powered optimization</p>
                            </div>
                        </div>
                        {checking && !hardware.compute ? (
                            <Loader className="w-5 h-5 text-primary-400 animate-spin" />
                        ) : (
                            <CheckCircle className="w-6 h-6 text-green-400" />
                        )}
                    </div>
                </div>

                {/* Continue Button */}
                {!checking && (
                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={handleContinue}
                        className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 rounded-xl text-white font-semibold transition-all"
                    >
                        Continue to Dashboard
                        <ArrowRight className="w-5 h-5" />
                    </motion.button>
                )}

                {/* Info */}
                <p className="text-center text-sm text-dark-400 mt-6">
                    Your recommendations are processed using local AMD hardware for maximum speed and privacy
                </p>
            </motion.div>
        </div>
    );
}
