import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Utensils, Calendar, MapIcon, ShoppingBag, History } from 'lucide-react';
import { HardwareStatusWidget } from '../components/HardwareStatusWidget';

interface DashboardPageProps {
    user: any;
    onLogout: () => void;
}

export function DashboardPage({ user }: DashboardPageProps) {
    const categories = [
        { id: 'food', name: 'Food', icon: Utensils, color: 'from-orange-500 to-red-500' },
        { id: 'event', name: 'Events', icon: Calendar, color: 'from-purple-500 to-pink-500' },
        { id: 'travel', name: 'Travel', icon: MapIcon, color: 'from-blue-500 to-cyan-500' },
        { id: 'shopping', name: 'Shopping', icon: ShoppingBag, color: 'from-green-500 to-emerald-500' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-12">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-12">
                    <h2 className="text-5xl font-bold text-white mb-4">What are you looking for?</h2>
                    <p className="text-xl text-dark-300">
                        Get AI-powered recommendations that respect your constraints and preferences
                    </p>
                </motion.div>

                {/* Category Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                    {categories.map((category) => {
                        const Icon = category.icon;
                        return (
                            <Link
                                key={category.id}
                                to={`/recommend/${category.id}`}
                                className="group"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="p-8 bg-dark-800/50 border-2 border-dark-700/50 hover:border-primary-500 rounded-2xl transition-all cursor-pointer"
                                >
                                    <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center`}>
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-white text-center">{category.name}</h3>
                                </motion.div>
                            </Link>
                        );
                    })}
                </div>

                {/* Hardware Status Widget */}
                <div className="mb-8">
                    <HardwareStatusWidget />
                </div>

                {/* Recent Activity */}
                <div className="bg-dark-800/30 border border-dark-700/30 rounded-3xl p-8">
                    <div className="flex items-center gap-2 mb-6">
                        <History className="w-5 h-5 text-primary-400" />
                        <h3 className="text-2xl font-bold text-white">Recent Decisions</h3>
                    </div>
                    <p className="text-dark-400 text-center py-8">
                        Your recommendation history will appear here
                    </p>
                </div>
            </main>
        </div>
    );
}
