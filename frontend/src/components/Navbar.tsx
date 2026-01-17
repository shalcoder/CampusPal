import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, LayoutDashboard, Settings, Activity, LogOut, User } from 'lucide-react';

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
        <nav className="sticky top-0 z-50 bg-dark-900/95 backdrop-blur-xl border-b border-dark-700/50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-white">Campus Pal</h1>
                            <p className="text-xs text-dark-400">Powered by AMD</p>
                        </div>
                    </Link>

                    {/* Navigation Links */}
                    {user && (
                        <div className="flex items-center gap-1">
                            <Link
                                to="/dashboard"
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${isActive('/dashboard')
                                        ? 'bg-primary-500/10 text-primary-400'
                                        : 'text-dark-300 hover:bg-dark-800 hover:text-white'
                                    }`}
                            >
                                <LayoutDashboard className="w-4 h-4" />
                                <span className="font-medium">Dashboard</span>
                            </Link>

                            <Link
                                to="/settings"
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${isActive('/settings')
                                        ? 'bg-primary-500/10 text-primary-400'
                                        : 'text-dark-300 hover:bg-dark-800 hover:text-white'
                                    }`}
                            >
                                <Settings className="w-4 h-4" />
                                <span className="font-medium">Settings</span>
                            </Link>

                            <Link
                                to="/system-status"
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${isActive('/system-status')
                                        ? 'bg-primary-500/10 text-primary-400'
                                        : 'text-dark-300 hover:bg-dark-800 hover:text-white'
                                    }`}
                            >
                                <Activity className="w-4 h-4" />
                                <span className="font-medium">System</span>
                            </Link>
                        </div>
                    )}

                    {/* User Menu */}
                    {showAuth && (
                        <div className="flex items-center gap-3">
                            {user ? (
                                <>
                                    <div className="flex items-center gap-2 px-3 py-2 bg-dark-800/50 rounded-xl">
                                        <User className="w-4 h-4 text-dark-400" />
                                        <span className="text-sm text-white">{user.name || user.email || 'User'}</span>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center gap-2 px-4 py-2 bg-dark-800 hover:bg-dark-700 rounded-xl transition-all text-dark-300 hover:text-white"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        <span className="font-medium">Logout</span>
                                    </button>
                                </>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <Link
                                        to="/login"
                                        className="px-4 py-2 text-dark-300 hover:text-white transition-colors"
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        to="/signup"
                                        className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 rounded-xl text-white font-medium transition-all"
                                    >
                                        Sign Up
                                    </Link>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* AMD Hardware Status Indicator (Optional) */}
            {user && location.pathname !== '/system-status' && (
                <div className="border-t border-dark-800/50">
                    <div className="max-w-7xl mx-auto px-6 py-2">
                        <div className="flex items-center justify-center gap-6 text-xs">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                <span className="text-dark-400">AMD EPYC Backend</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                                <span className="text-dark-400">PyTorch (CPU Mode)</span>
                            </div>
                            <Link to="/system-status" className="text-primary-400 hover:text-primary-300 transition-colors">
                                View Details →
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
