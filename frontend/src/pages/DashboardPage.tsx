import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Rocket, Zap, BookMarked, Award, Users } from 'lucide-react';
import { HardwareStatusWidget } from '../components/HardwareStatusWidget';
import { CourseRoadmap } from '../components/CourseRoadmap';

interface DashboardPageProps {
    user: any;
    onLogout: () => void;
}

export function DashboardPage(_props: DashboardPageProps) {
    const categories = [
        { id: 'course', name: 'AI Foundations', icon: BookMarked, accent: 'text-orange-500', borderHover: 'hover:border-orange-200', desc: 'Core concepts & Python' },
        { id: 'project', name: 'Advanced Computing', icon: Zap, accent: 'text-blue-500', borderHover: 'hover:border-blue-200', desc: 'Hardware acceleration basics' },
        { id: 'workshop', name: 'Group Study Session', icon: Users, accent: 'text-purple-500', borderHover: 'hover:border-purple-200', desc: 'Collaborative problem solving' },
        { id: 'certification', name: 'Professional Certification', icon: Award, accent: 'text-green-500', borderHover: 'hover:border-green-200', desc: 'Validate your skills' },
    ];

    return (
        <div className="min-h-screen bg-zinc-950 p-6 relative overflow-hidden">
            {/* Main Content */}
            <main className="max-w-7xl mx-auto py-8 relative z-10">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-12 border-l-4 border-red-500 pl-6 py-2">
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
                        Learning Dashboard
                    </h2>
                    <p className="text-sm text-zinc-400 font-medium flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-red-500" />
                        Empowering your learning journey with personalized AI guidance
                    </p>
                </motion.div>

                {/* Category Grid */}
                <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.15
                            }
                        }
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
                >
                    {categories.map((category) => {
                        const Icon = category.icon;
                        return (
                            <Link
                                key={category.id}
                                to={`/recommend/${category.id}`}
                                className="group block"
                            >
                                <motion.div
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        visible: { opacity: 1, y: 0 }
                                    }}
                                    whileHover={{ scale: 1.02, y: -4 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`relative p-6 bg-zinc-900 border border-zinc-800 shadow-sm shadow-black/50 rounded-2xl ${category.borderHover} transition-all cursor-pointer h-full overflow-hidden`}
                                >
                                    <div className="relative z-10">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className={`p-3 bg-zinc-950 border border-zinc-800 rounded-xl ${category.accent}`}>
                                                <Icon className="w-8 h-8" />
                                            </div>
                                        </div>
                                        <h3 className="text-lg font-display font-bold text-white mb-2 leading-tight">
                                            {category.name}
                                        </h3>
                                        <p className="text-sm text-zinc-400 mb-4 font-medium">
                                            {category.desc}
                                        </p>
                                        <div className="mt-4 flex items-center justify-between text-sm">
                                            <span className="text-zinc-500 group-hover:text-red-500 transition-colors font-medium">Explore Module &rarr;</span>
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        );
                    })}
                </motion.div>

                {/* Main Dashboard Layout */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="grid lg:grid-cols-12 gap-8"
                >
                    {/* Left Column: Learning Roadmap */}
                    <div className="lg:col-span-8">
                        <CourseRoadmap />
                    </div>

                    <div className="lg:col-span-4 space-y-6">
                        {/* Student Profile Peek */}
                        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-sm shadow-black/50">
                            <h3 className="font-display font-bold text-white mb-6 border-b border-zinc-800 pb-2">Your Profile</h3>
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center p-1 border-2 border-red-500/20">
                                    <div className="w-full h-full bg-red-500 rounded-full flex items-center justify-center text-white font-display font-black text-2xl">
                                        V
                                    </div>
                                </div>
                                <div>
                                    <p className="text-white font-bold">VISHAL M</p>
                                    <p className="text-sm text-zinc-400 font-medium">Level: Honors Student</p>
                                </div>
                            </div>
                            <div className="pt-4 border-t border-zinc-800">
                                <h4 className="text-sm text-zinc-400 font-semibold mb-4">Learning Progress</h4>
                                <div className="h-[200px] border-2 border-dashed border-zinc-700 rounded-xl flex items-center justify-center text-sm font-medium text-zinc-500 bg-zinc-950">
                                    Syncing visualizer...
                                </div>
                            </div>
                        </div>

                        {/* Hardware Status Widget - Refined */}
                        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-sm shadow-black/50">
                             <div className="flex items-center gap-3 mb-6 border-b border-zinc-800 pb-2">
                                <Rocket className="w-5 h-5 text-blue-500" />
                                <h3 className="font-semibold text-white">System Readiness</h3>
                            </div>
                            <HardwareStatusWidget />
                        </div>
                    </div>
                </motion.div>
            </main>
        </div>
    );
}
