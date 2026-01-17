import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Sparkles, CheckCircle, Loader } from 'lucide-react';
import { DecisionCard } from '../components/DecisionCard';
import { apiService, DecisionResponse } from '../services/api';

interface RecommendationPageProps {
    user: any;
    onLogout: () => void;
}

const AGENTS = [
    { name: 'UserContext', icon: '👤', description: 'Loading your preferences' },
    { name: 'ConstraintGuardian', icon: '🛡️', description: 'Validating constraints' },
    { name: 'EnvironmentSensing', icon: '📡', description: 'Checking real-time signals' },
    { name: 'CandidateDiscovery', icon: '🔍', description: 'Finding options' },
    { name: 'Optimization', icon: '⚡', description: 'AMD Instinct GPU ranking' },
    { name: 'Diversity', icon: '🎯', description: 'Selecting best match' },
    { name: 'Explanation', icon: '💡', description: 'Generating explanation' },
    { name: 'PrivacyPolicy', icon: '🔒', description: 'Privacy check' },
];

export function RecommendationPage({ user }: RecommendationPageProps) {
    const { category } = useParams<{ category: string }>();
    const [decision, setDecision] = useState<DecisionResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [currentAgent, setCurrentAgent] = useState(0);

    useEffect(() => {
        getRecommendation();
    }, [category]);

    const getRecommendation = async () => {
        setLoading(true);
        setError(null);
        setCurrentAgent(0);

        // Simulate agent execution progress
        const agentInterval = setInterval(() => {
            setCurrentAgent(prev => {
                if (prev < AGENTS.length - 1) {
                    return prev + 1;
                }
                clearInterval(agentInterval);
                return prev;
            });
        }, 400); // Each agent takes ~400ms

        try {
            const settings = JSON.parse(localStorage.getItem('campus_pal_settings') || '{}');
            const response = await apiService.getRecommendation({
                user_id: user?.id || 'demo_user',
                category: category as any || 'food',
                constraints: {
                    max_budget: settings.maxBudget || 20,
                    max_time_minutes: settings.maxTime || 30,
                    max_distance_km: settings.maxDistance || 5,
                    min_rating: settings.minRating || 4.0,
                },
            });

            // Wait for all agents to show
            await new Promise(resolve => setTimeout(resolve, AGENTS.length * 400));
            clearInterval(agentInterval);

            setDecision(response);
        } catch (err) {
            clearInterval(agentInterval);
            setError(err instanceof Error ? err.message : 'Failed to get recommendation');
        } finally {
            setLoading(false);
        }
    };

    const handleAccept = async () => {
        if (!decision) return;
        try {
            await apiService.submitFeedback({
                decision_id: decision.decision_id,
                user_id: user?.id || 'demo_user',
                rating: 5,
                accepted: true,
            });
        } catch (err) {
            console.error(err);
        }
    };

    const handleReject = async () => {
        if (!decision) return;
        try {
            await apiService.submitFeedback({
                decision_id: decision.decision_id,
                user_id: user?.id || 'demo_user',
                rating: 2,
                accepted: false,
            });
            getRecommendation();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
            <div className="max-w-4xl mx-auto px-6 py-12">
                {/* Back Button */}
                <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 text-dark-300 hover:text-white mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Dashboard
                </Link>

                {/* Agent Execution Progress */}
                <AnimatePresence>
                    {loading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="mb-8"
                        >
                            <div className="bg-dark-800/50 backdrop-blur-xl border border-dark-700/50 rounded-3xl p-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <Sparkles className="w-6 h-6 text-primary-400 animate-pulse" />
                                    <h3 className="text-2xl font-bold text-white">Multi-Agent System Processing...</h3>
                                </div>

                                <p className="text-dark-300 mb-6">
                                    8 specialized AI agents are working together to find your perfect match
                                </p>

                                {/* Agent Progress */}
                                <div className="space-y-3">
                                    {AGENTS.map((agent, idx) => (
                                        <motion.div
                                            key={agent.name}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{
                                                opacity: idx <= currentAgent ? 1 : 0.3,
                                                x: 0
                                            }}
                                            className={`flex items-center gap-4 p-4 rounded-xl transition-all ${idx === currentAgent
                                                    ? 'bg-primary-500/10 border-2 border-primary-500/30'
                                                    : idx < currentAgent
                                                        ? 'bg-dark-700/30 border border-dark-600'
                                                        : 'bg-dark-700/10 border border-dark-700'
                                                }`}
                                        >
                                            <span className="text-3xl">{agent.icon}</span>
                                            <div className="flex-1">
                                                <h4 className="text-white font-semibold">{agent.name}</h4>
                                                <p className="text-sm text-dark-400">{agent.description}</p>
                                            </div>
                                            {idx < currentAgent ? (
                                                <CheckCircle className="w-5 h-5 text-green-400" />
                                            ) : idx === currentAgent ? (
                                                <Loader className="w-5 h-5 text-primary-400 animate-spin" />
                                            ) : null}
                                        </motion.div>
                                    ))}
                                </div>

                                {/* AMD Hardware Indicator */}
                                <div className="mt-6 p-4 bg-gradient-to-r from-red-500/10 to-purple-500/10 border border-primary-500/20 rounded-xl">
                                    <p className="text-sm text-center text-dark-300">
                                        <span className="text-primary-400 font-semibold">Powered by AMD</span> —
                                        Ryzen Edge Processing · EPYC Orchestration · Instinct GPU Acceleration
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Error Display */}
                {error && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 mb-8"
                    >
                        {error}
                    </motion.div>
                )}

                {/* Decision Card */}
                {decision && !loading && (
                    <DecisionCard
                        recommendation={decision.recommendation}
                        explanation={decision.explanation}
                        onAccept={handleAccept}
                        onReject={handleReject}
                    />
                )}
            </div>
        </div>
    );
}
