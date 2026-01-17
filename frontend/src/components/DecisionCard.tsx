import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MapPin, Clock, DollarSign, Sparkles, ThumbsUp, ThumbsDown, X, CheckCircle } from 'lucide-react';

interface DecisionCardProps {
    recommendation: any;
    explanation: any;
    onAccept: () => void;
    onReject: () => void;
}

export function DecisionCard({ recommendation, explanation, onAccept, onReject }: DecisionCardProps) {
    const [showExplanation, setShowExplanation] = useState(false);
    const [feedbackGiven, setFeedbackGiven] = useState(false);

    const handleAccept = () => {
        setFeedbackGiven(true);
        onAccept();
    };

    const handleReject = () => {
        setFeedbackGiven(true);
        onReject();
    };

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-dark-800/50 backdrop-blur-xl border border-dark-700/50 rounded-3xl p-8 shadow-2xl"
            >
                {/* Recommended Badge */}
                <div className="flex items-center gap-2 text-primary-400 mb-4">
                    <Sparkles className="w-5 h-5" />
                    <span className="text-sm font-semibold uppercase tracking-wide">Recommended for you</span>
                </div>

                {/* Title */}
                <h2 className="text-4xl font-bold text-white mb-3">{recommendation.name}</h2>
                <p className="text-lg text-dark-300 mb-6">{recommendation.description}</p>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="flex items-center gap-2">
                        <Star className="w-5 h-5 text-yellow-400" />
                        <div>
                            <p className="text-xs text-dark-400">Rating</p>
                            <p className="text-lg font-semibold text-white">{recommendation.rating}/5</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-blue-400" />
                        <div>
                            <p className="text-xs text-dark-400">Distance</p>
                            <p className="text-lg font-semibold text-white">{recommendation.distance_km} km</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-green-400" />
                        <div>
                            <p className="text-xs text-dark-400">Time</p>
                            <p className="text-lg font-semibold text-white">{recommendation.estimated_time_minutes} min</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-purple-400" />
                        <div>
                            <p className="text-xs text-dark-400">Price</p>
                            <p className="text-lg font-semibold text-white">{'$'.repeat(recommendation.price_level || 1)}</p>
                        </div>
                    </div>
                </div>

                {/* Features */}
                {recommendation.features && recommendation.features.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                        {recommendation.features.map((feature: string, idx: number) => (
                            <span
                                key={idx}
                                className="px-3 py-1 bg-dark-700/50 border border-dark-600 rounded-lg text-sm text-dark-300"
                            >
                                {feature}
                            </span>
                        ))}
                    </div>
                )}

                {/* Explanation Button */}
                <button
                    onClick={() => setShowExplanation(true)}
                    className="w-full mb-4 px-6 py-3 bg-dark-700/50 hover:bg-dark-700 border border-dark-600 rounded-xl text-white font-medium transition-all flex items-center justify-center gap-2"
                >
                    <Sparkles className="w-4 h-4" />
                    Why this?
                </button>

                {/* Action Buttons */}
                {!feedbackGiven ? (
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            onClick={handleReject}
                            className="px-6 py-4 bg-dark-700/50 hover:bg-dark-700 border border-dark-600 rounded-xl text-white font-semibold transition-all flex items-center justify-center gap-2"
                        >
                            <ThumbsDown className="w-5 h-5" />
                            Show me another
                        </button>
                        <button
                            onClick={handleAccept}
                            className="px-6 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 rounded-xl text-white font-semibold transition-all shadow-lg shadow-primary-500/25 flex items-center justify-center gap-2"
                        >
                            <ThumbsUp className="w-5 h-5" />
                            Let's go! 🎯
                        </button>
                    </div>
                ) : (
                    <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-center">
                        <div className="flex items-center justify-center gap-2 text-green-400">
                            <CheckCircle className="w-5 h-5" />
                            <span className="font-medium">Thanks for your feedback!</span>
                        </div>
                    </div>
                )}
            </motion.div>

            {/* Explanation Modal */}
            <AnimatePresence>
                {showExplanation && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50"
                        onClick={() => setShowExplanation(false)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-dark-800 border border-dark-700 rounded-3xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-purple-500 rounded-xl flex items-center justify-center">
                                        <Sparkles className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">Why this recommendation?</h3>
                                </div>
                                <button
                                    onClick={() => setShowExplanation(false)}
                                    className="p-2 hover:bg-dark-700 rounded-xl transition-colors"
                                >
                                    <X className="w-6 h-6 text-dark-400" />
                                </button>
                            </div>

                            {/* Primary Reason */}
                            <div className="mb-6">
                                <h4 className="text-lg font-semibold text-white mb-2">Main Reason</h4>
                                <p className="text-dark-300 leading-relaxed">{explanation.primary_reason}</p>
                            </div>

                            {/* Constraint Satisfaction */}
                            <div className="mb-6">
                                <h4 className="text-lg font-semibold text-white mb-3">Your Constraints</h4>
                                <div className="space-y-2">
                                    {Object.entries(explanation.constraint_satisfaction || {}).map(([key, value]: [string, any]) => (
                                        <div key={key} className="flex items-center justify-between p-3 bg-dark-700/30 rounded-xl">
                                            <span className="text-dark-300 capitalize">{key}</span>
                                            <span className={`font-semibold ${value ? 'text-green-400' : 'text-red-400'}`}>
                                                {value ? '✓ Satisfied' : '✗ Not met'}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Feature Contributions */}
                            <div className="mb-6">
                                <h4 className="text-lg font-semibold text-white mb-3">What Matters Most</h4>
                                <div className="space-y-2">
                                    {Object.entries(explanation.feature_contributions || {}).map(([key, value]: [string, any]) => (
                                        <div key={key} className="space-y-1">
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-dark-300 capitalize">{key}</span>
                                                <span className="text-white font-medium">{(value * 100).toFixed(0)}%</span>
                                            </div>
                                            <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-gradient-to-r from-primary-500 to-purple-500 rounded-full"
                                                    style={{ width: `${value * 100}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Trade-offs */}
                            {explanation.trade_offs && explanation.trade_offs.length > 0 && (
                                <div className="mb-6">
                                    <h4 className="text-lg font-semibold text-white mb-3">Trade-offs</h4>
                                    <div className="space-y-2">
                                        {explanation.trade_offs.map((tradeoff: string, idx: number) => (
                                            <div key={idx} className="flex items-start gap-2 text-dark-300">
                                                <span className="text-yellow-400 mt-1">⚠</span>
                                                <span>{tradeoff}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Close Button */}
                            <button
                                onClick={() => setShowExplanation(false)}
                                className="w-full px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 rounded-xl text-white font-semibold transition-all"
                            >
                                Got it!
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
