import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, User, DollarSign, Clock, Star, Terminal } from 'lucide-react';

interface SettingsPageProps {
    user: any;
    onLogout: () => void;
}

export function SettingsPage(_props: SettingsPageProps) {
    const navigate = useNavigate();
    const [settings, setSettings] = useState({
        maxBudget: 200,
        maxWeeklyHours: 10,
        minRating: 4.0,
        learningStyle: [] as string[],
    });

    const handleSave = () => {
        // Save settings to backend
        localStorage.setItem('campus_pal_settings', JSON.stringify(settings));
        alert('Settings saved successfully!');
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-cyber-dark p-6 lg:p-12 relative overflow-hidden">
             <div className="fixed inset-0 z-0 opacity-10 pointer-events-none"
                 style={{
                     backgroundImage: 'linear-gradient(rgba(247,147,30,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(247,147,30,0.5) 1px, transparent 1px)',
                     backgroundSize: '40px 40px'
                 }} 
            />

            <div className="max-w-4xl mx-auto relative z-10">
                {/* Back Button */}
                <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-3 text-zinc-500 hover:text-white hover:bg-zinc-900 border border-transparent hover:border-zinc-800 px-4 py-2 font-mono text-sm tracking-widest uppercase transition-all mb-8"
                >
                    <ArrowLeft className="w-4 h-4" />
                    [ Return_To_Dash ]
                </Link>

                {/* Settings Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-zinc-950/90 backdrop-blur-xl border border-zinc-800 p-8 lg:p-10 clip-angled-br relative before:absolute before:top-0 before:left-0 before:w-full before:h-1 before:bg-amd-orange"
                >
                    <div className="flex items-center gap-3 mb-10 border-b border-zinc-800 pb-6">
                        <Terminal className="w-6 h-6 text-amd-orange" />
                        <div>
                            <h1 className="text-3xl font-display font-bold text-white tracking-widest uppercase">System Config</h1>
                            <p className="font-mono text-xs text-zinc-500 tracking-widest uppercase mt-1">Modify global constraints</p>
                        </div>
                    </div>

                    <div className="space-y-10">
                        {/* Max Budget */}
                        <div className="grid md:grid-cols-2 gap-4 items-center">
                            <div>
                                <label className="flex items-center gap-3 font-mono text-sm text-gray-300 uppercase tracking-widest mb-2">
                                    <DollarSign className="w-4 h-4 text-amd-orange" />
                                    Financial Cap
                                </label>
                                <p className="text-xs font-mono text-zinc-500">Maximum USD allocation per resource.</p>
                            </div>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-mono text-sm">$</span>
                                <input
                                    type="number"
                                    value={settings.maxBudget}
                                    onChange={(e) => setSettings({ ...settings, maxBudget: parseInt(e.target.value) })}
                                    className="w-full pl-8 pr-4 py-3 bg-zinc-900 border border-zinc-700 text-amd-orange font-mono text-xl focus:outline-none focus:border-amd-orange focus:ring-1 focus:ring-amd-orange transition-all placeholder-zinc-600"
                                />
                            </div>
                        </div>

                        {/* Max Time */}
                        <div className="grid md:grid-cols-2 gap-4 items-center">
                            <div>
                                <label className="flex items-center gap-3 font-mono text-sm text-gray-300 uppercase tracking-widest mb-2">
                                    <Clock className="w-4 h-4 text-amd-orange" />
                                    Compute Time
                                </label>
                                <p className="text-xs font-mono text-zinc-500">Max weekly hours allocated to processing.</p>
                            </div>
                            <div className="relative">
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 font-mono text-xs uppercase">HRS/WK</span>
                                <input
                                    type="number"
                                    value={settings.maxWeeklyHours}
                                    onChange={(e) => setSettings({ ...settings, maxWeeklyHours: parseInt(e.target.value) })}
                                    className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 text-amd-orange font-mono text-xl focus:outline-none focus:border-amd-orange focus:ring-1 focus:ring-amd-orange transition-all placeholder-zinc-600"
                                />
                            </div>
                        </div>

                        {/* Min Rating */}
                        <div className="grid md:grid-cols-2 gap-4 items-center">
                            <div>
                                <label className="flex items-center gap-3 font-mono text-sm text-gray-300 uppercase tracking-widest mb-2">
                                    <Star className="w-4 h-4 text-amd-orange" />
                                    Quality Threshold
                                </label>
                                <p className="text-xs font-mono text-zinc-500">Minimum acceptable peer review rating.</p>
                            </div>
                            <div className="relative">
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 font-mono text-xs uppercase">STAR</span>
                                <input
                                    type="number"
                                    step="0.1"
                                    min="0"
                                    max="5"
                                    value={settings.minRating}
                                    onChange={(e) => setSettings({ ...settings, minRating: parseFloat(e.target.value) })}
                                    className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 text-amd-orange font-mono text-xl focus:outline-none focus:border-amd-orange focus:ring-1 focus:ring-amd-orange transition-all placeholder-zinc-600"
                                />
                            </div>
                        </div>

                        {/* Learning Style Preferences */}
                        <div className="pt-6 border-t border-zinc-900">
                            <label className="flex items-center gap-3 font-mono text-sm text-gray-300 uppercase tracking-widest mb-6">
                                <User className="w-4 h-4 text-amd-orange" />
                                I/O Configuration Parameters
                            </label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {['visual', 'auditory', 'kinesthetic', 'reading'].map((style) => (
                                    <button
                                        key={style}
                                        onClick={() => {
                                            const newStyle = settings.learningStyle.includes(style)
                                                ? settings.learningStyle.filter(s => s !== style)
                                                : [...settings.learningStyle, style];
                                            setSettings({ ...settings, learningStyle: newStyle });
                                        }}
                                        className={`px-4 py-4 uppercase font-mono text-xs tracking-widest transition-all border clip-angled ${settings.learningStyle.includes(style)
                                                ? 'bg-amd-orange/20 border-amd-orange text-amd-orange shadow-[0_0_15px_rgba(247,147,30,0.3)]'
                                                : 'bg-zinc-900 border-zinc-800 text-zinc-600 hover:border-zinc-500 hover:text-white'
                                            }`}
                                    >
                                        [{style}]
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Save Button */}
                        <div className="flex gap-4 pt-10 border-t border-zinc-900 justify-end">
                            <Link
                                to="/dashboard"
                                className="px-8 py-3 bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-zinc-400 hover:text-white font-mono text-sm tracking-widest uppercase transition-all clip-angled"
                            >
                                Cancel
                            </Link>
                            <button
                                onClick={handleSave}
                                className="flex items-center justify-center gap-3 px-10 py-3 bg-amd-orange hover:bg-[#ffaa33] text-zinc-950 font-mono font-bold tracking-widest uppercase transition-all shadow-neon-orange clip-angled"
                            >
                                <Save className="w-4 h-4" />
                                Commit
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
