import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Brain, Shield, Zap, ArrowRight, CheckCircle } from 'lucide-react';

export function LandingPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
            </div>

            {/* Navigation */}
            <nav className="relative z-10 border-b border-dark-700/50 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold text-white">Campus Pal</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link to="/login" className="px-4 py-2 text-dark-300 hover:text-white transition-colors">
                                Sign In
                            </Link>
                            <Link to="/signup" className="px-6 py-2 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg text-white font-semibold">
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                    <h1 className="text-6xl font-bold text-white mb-6">
                        Your Smart Campus
                        <br />
                        <span className="bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">
                            Decision Assistant
                        </span>
                    </h1>
                    <p className="text-xl text-dark-300 mb-12 max-w-2xl mx-auto">
                        AI-powered recommendations for food, events, travel, and shopping
                    </p>
                    <Link to="/signup" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl text-white font-semibold shadow-lg">
                        Start Free Trial <ArrowRight className="w-5 h-5" />
                    </Link>
                </motion.div>
            </section>

            {/* Features */}
            <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
                <div className="grid md:grid-cols-4 gap-6">
                    {[
                        { icon: Brain, title: 'AI-Powered', desc: 'Multi-agent AI system' },
                        { icon: Shield, title: 'Privacy First', desc: 'Your data stays yours' },
                        { icon: Zap, title: 'Real-Time', desc: 'Live campus data' },
                        { icon: CheckCircle, title: 'Explainable', desc: 'Know why we recommend' }
                    ].map((f, i) => (
                        <div key={i} className="p-6 bg-dark-800/50 border border-dark-700/50 rounded-2xl">
                            <f.icon className="w-8 h-8 text-primary-400 mb-4" />
                            <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                            <p className="text-dark-400">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
