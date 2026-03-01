import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle, Loader, Activity } from 'lucide-react';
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
                category: category as any || 'course',
                constraints: {
                    user_id: user?.id || 'demo_user',
                    max_budget: settings.maxBudget || 200,
                    max_weekly_hours: settings.maxWeeklyHours || 10,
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
        <div className="min-h-screen bg-zinc-950 p-6 relative overflow-hidden">
            <div className="max-w-4xl mx-auto py-12 relative z-10">
                {/* Back Button */}
                <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 text-zinc-500 hover:text-red-500 mb-8 transition-colors font-medium text-sm"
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
                            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl shadow-black/50">
                                <div className="flex items-center gap-3 mb-6 border-b border-zinc-800 pb-4">
                                    <Activity className="w-6 h-6 text-red-500 animate-pulse" />
                                    <h3 className="text-2xl font-display font-bold text-white">AI Analysis in Progress...</h3>
                                </div>

                                <p className="text-sm font-medium text-zinc-400 mb-8 border-l-2 border-red-500 pl-4">
                                    Our specialized agents are working together to find your perfect learning path.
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
                                                    ? 'bg-red-500/10 border border-red-500/20 shadow-sm shadow-red-500/10'
                                                    : idx < currentAgent
                                                        ? 'bg-zinc-950 border border-zinc-800 opacity-60'
                                                        : 'bg-zinc-900 border border-zinc-800 opacity-40'
                                                }`}
                                        >
                                            <span className="text-3xl">{agent.icon}</span>
                                            <div className="flex-1">
                                                <h4 className="text-white font-bold">{agent.name}</h4>
                                                <p className="text-sm text-zinc-500 font-medium">{agent.description}</p>
                                            </div>
                                            {idx < currentAgent ? (
                                                <CheckCircle className="w-5 h-5 text-green-500" />
                                            ) : idx === currentAgent ? (
                                                <Loader className="w-5 h-5 text-red-500 animate-spin" />
                                            ) : null}
                                        </motion.div>
                                    ))}
                                </div>

                                {/* AMD Hardware Indicator */}
                                <div className="mt-8 p-4 bg-zinc-950 border border-zinc-800 rounded-xl text-xs font-bold uppercase tracking-widest text-zinc-500">
                                    <div className="flex items-center justify-center gap-4">
                                        <span className="text-orange-500">Local Processing</span>
                                        <span className="w-1.5 h-1.5 bg-zinc-700 rounded-full"></span>
                                        <span className="text-blue-500">Cloud Engine</span>
                                        <span className="w-1.5 h-1.5 bg-zinc-700 rounded-full"></span>
                                        <span className="text-red-500">AI Accelerator</span>
                                    </div>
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
                        className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 mb-8 font-medium"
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
