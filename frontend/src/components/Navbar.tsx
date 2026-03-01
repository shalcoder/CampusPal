import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Settings, Brain, LogOut, Network, Microscope, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavbarProps {
    user?: any;
    onLogout?: () => void;
    showAuth?: boolean;
}

export function Navbar({ user, onLogout, showAuth = true }: NavbarProps) {
    const location = useLocation();
    const navigate = useNavigate();

    const isActive = (path: string) => location.pathname === path;

    const handleLogout = () => {
        if (onLogout) {
            onLogout();
            navigate('/');
        }
    };

    // Don't show navbar on landing and auth pages
    if (['/login', '/signup', '/onboarding', '/hardware-ready'].includes(location.pathname)) {
        return null;
    }

    return (
        <nav className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 shadow-sm">
            <motion.div 
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="max-w-7xl mx-auto px-6"
            >
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-3 group">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-red-500 flex items-center justify-center rounded-xl shadow-md group-hover:bg-red-600 transition-colors">
                                <span className="text-white font-display font-bold text-xl">B</span>
                            </div>
                            <div className="flex flex-col">
                                <h1 className="text-xl font-display font-extrabold text-white leading-none tracking-tight">BODHI</h1>
                                <span className="text-[9px] font-semibold text-zinc-400 uppercase tracking-widest mt-0.5">AI Tutor</span>
                            </div>
                        </div>
                    </Link>

                    {/* Navigation Links */}
                    {user && (
                        <div className="flex items-center gap-1">
                            <Link
                                to="/dashboard"
                                className={`flex items-center gap-2 px-4 py-2 font-medium text-sm rounded-lg transition-all ${isActive('/dashboard')
                                        ? 'bg-red-500/10 text-red-500'
                                        : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                                    }`}
                            >
                                <LayoutDashboard className="w-4 h-4" />
                                <span>Dashboard</span>
                            </Link>

                            <Link
                                to="/settings"
                                className={`flex items-center gap-2 px-4 py-2 font-medium text-sm rounded-lg transition-all ${isActive('/settings')
                                        ? 'bg-red-500/10 text-red-500'
                                        : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                                    }`}
                            >
                                <Settings className="w-4 h-4" />
                                <span>Settings</span>
                            </Link>

                            <Link
                                to="/system-status"
                                className={`flex items-center gap-2 px-4 py-2 font-medium text-sm rounded-lg transition-all ${isActive('/system-status')
                                        ? 'bg-blue-500/10 text-blue-500'
                                        : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                                    }`}
                            >
                                <Brain className="w-4 h-4" />
                                <span>Knowledge Graph</span>
                            </Link>

                            <Link
                                to="/network"
                                className={`flex items-center gap-2 px-4 py-2 font-medium text-sm rounded-lg transition-all ${isActive('/network')
                                        ? 'bg-red-500/10 text-red-500'
                                        : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                                    }`}
                            >
                                <Network className="w-4 h-4" />
                                <span>Skill Network</span>
                            </Link>
                            
                            <Link
                                to="/skill-gap"
                                className={`flex items-center gap-2 px-4 py-2 font-medium text-sm rounded-lg transition-all ${isActive('/skill-gap')
                                        ? 'bg-orange-500/10 text-orange-500'
                                        : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                                    }`}
                            >
                                <Microscope className="w-4 h-4" />
                                <span>Neural Analyzer</span>
                            </Link>
                        </div>
                    )}

                    {/* User Menu */}
                    {showAuth && (
                        <div className="flex items-center gap-4">
                            {user ? (
                                <>
                                    <div className="flex items-center gap-2 px-4 py-2 bg-zinc-900 rounded-full border border-zinc-800">
                                        <div className="w-6 h-6 rounded-full bg-red-500/10 ring-1 ring-red-500/20 text-red-500 flex items-center justify-center font-bold text-xs">
                                            {(user.name || user.email || 'U')[0].toUpperCase()}
                                        </div>
                                        <span className="font-medium text-sm text-white">{user.name || user.email || 'Student'}</span>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center gap-2 px-4 py-2 text-zinc-400 hover:text-red-500 transition-colors font-medium text-sm rounded-lg hover:bg-red-500/10"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        <span>Sign Out</span>
                                    </button>
                                </>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <Link
                                        to="/login"
                                        className="px-5 py-2 font-medium text-sm text-zinc-400 hover:text-white transition-colors"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        to="/signup"
                                        className="px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white font-semibold text-sm rounded-xl transition-all shadow-sm shadow-red-500/20"
                                    >
                                        Start Learning
                                    </Link>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </motion.div>

            {/* Hardware Telemetry Bar */}
            {user && location.pathname !== '/system-status' && (
                <div className="bg-zinc-950 border-b border-zinc-800 w-full overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between font-medium text-[11px] text-zinc-400">
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                <span>Platform Active</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="h-4 border-l border-zinc-800" />
                                <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 rounded-md px-2 py-1 shadow-sm">
                                    <Globe className="w-3 h-3 text-zinc-500" />
                                    <select className="bg-transparent text-[11px] font-medium text-zinc-300 outline-none cursor-pointer">
                                        <option>English</option>
                                        <option>Hindi (बोधि)</option>
                                        <option>Tamil (ஞானம்)</option>
                                        <option>Telugu (జ్ఞానం)</option>
                                        <option>Bengali (বোধি)</option>
                                        <option>Marathi (बोधि)</option>
                                        <option>Kannada (బోధి)</option>
                                    </select>
                                </div>
                                <div className="px-3 py-1 bg-red-500/10 text-red-500 ring-1 ring-red-500/20 rounded-full font-semibold flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                                    AMD Ryzen™ AI Ready
                                </div>
                            </div>
                        </div>
                        <span className="text-zinc-500 font-mono">v3.0.0</span>
                    </div>
                </div>
            )}
        </nav>
    );
}
