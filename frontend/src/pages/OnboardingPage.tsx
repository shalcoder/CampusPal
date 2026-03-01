import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, DollarSign, Clock, Star, User, Cpu } from 'lucide-react';

interface OnboardingProps {
    onComplete: (preferences: any) => void;
}

export function OnboardingPage({ onComplete }: OnboardingProps) {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [preferences, setPreferences] = useState({
        maxBudget: 200,
        maxWeeklyHours: 10,
        minRating: 4.0,
        learningStyle: [] as string[],
    });

    const steps = [
        {
            title: 'Welcome to Bodhi',
            subtitle: 'Personalizing your AI tutor experience',
            component: (
                <div className="text-center py-6">
                    <div className="w-20 h-20 mx-auto mb-6 bg-red-500/10 flex items-center justify-center rounded-2xl shadow-sm border border-red-500/20 ring-1 ring-red-500/10">
                        <Cpu className="w-10 h-10 text-red-500" />
                    </div>
                    <h2 className="text-3xl font-display font-bold text-white mb-2">Let's get to know you</h2>
                    <p className="text-sm text-zinc-400 mb-8">
                        We need a few details to tailor the learning experience just for you.
                    </p>
                    <div className="mt-8 space-y-4 text-left mx-auto border border-zinc-800 bg-zinc-950 p-6 rounded-xl">
                        <div className="flex items-start gap-4">
                            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                            <div>
                                <p className="text-white font-semibold text-sm">Adaptive Pacing</p>
                                <p className="text-xs text-zinc-500 mt-1">Bodhi learns your speed and adjusts automatically.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                            <div>
                                <p className="text-white font-semibold text-sm">Emotion-Aware Guidance</p>
                                <p className="text-xs text-zinc-500 mt-1">Identifies frustration and provides timely hints.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                            <div>
                                <p className="text-white font-semibold text-sm">Private & Local</p>
                                <p className="text-xs text-zinc-500 mt-1">Your data never leaves your device.</p>
                            </div>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: 'Learning Budget',
            subtitle: 'Maximum budget for recommended courses and materials',
            component: (
                <div className="space-y-8 py-6">
                    <div>
                        <label className="flex items-center gap-3 font-semibold text-sm text-zinc-300 mb-6 border-b border-zinc-800 pb-2">
                            <DollarSign className="w-4 h-4 text-green-500" />
                            Monthly Learning Budget (USD)
                        </label>
                        <div className="space-y-8">
                            <div className="flex items-center justify-center p-6 border border-zinc-700 bg-zinc-950 rounded-xl">
                                <span className="text-5xl font-bold text-white">${preferences.maxBudget}</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="1000"
                                step="50"
                                value={preferences.maxBudget}
                                onChange={(e) => setPreferences({ ...preferences, maxBudget: parseInt(e.target.value) })}
                                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-red-500"
                            />
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: 'Study Time',
            subtitle: 'How much time can you dedicate to learning each week?',
            component: (
                <div className="space-y-8 py-6">
                    <div>
                        <label className="flex items-center gap-3 font-semibold text-sm text-zinc-300 mb-6 border-b border-zinc-800 pb-2">
                            <Clock className="w-4 h-4 text-blue-500" />
                            Weekly Time Commitment
                        </label>
                        <div className="space-y-8">
                            <div className="flex items-center justify-center p-6 border border-zinc-700 bg-zinc-950 rounded-xl">
                                <span className="text-5xl font-bold text-white">{preferences.maxWeeklyHours}<span className="text-xl ml-2 text-zinc-500 font-medium">hrs</span></span>
                            </div>
                            <input
                                type="range"
                                min="2"
                                max="40"
                                step="2"
                                value={preferences.maxWeeklyHours}
                                onChange={(e) => setPreferences({ ...preferences, maxWeeklyHours: parseInt(e.target.value) })}
                                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-red-500"
                            />
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: 'Content Quality',
            subtitle: 'Minimum rating for recommended learning materials',
            component: (
                <div className="space-y-8 py-6">
                    <div>
                        <label className="flex items-center gap-3 font-semibold text-sm text-zinc-300 mb-6 border-b border-zinc-800 pb-2">
                            <Star className="w-4 h-4 text-yellow-500" />
                            Minimum Peer Rating
                        </label>
                        <div className="space-y-8">
                            <div className="flex items-center justify-center p-6 border border-zinc-700 bg-zinc-950 rounded-xl">
                                <span className="text-5xl font-bold text-white">{preferences.minRating}</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="5"
                                step="0.5"
                                value={preferences.minRating}
                                onChange={(e) => setPreferences({ ...preferences, minRating: parseFloat(e.target.value) })}
                                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-red-500"
                            />
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: 'Learning Styles',
            subtitle: 'How do you prefer to absorb new concepts?',
            component: (
                <div className="space-y-6 py-6">
                    <label className="flex items-center gap-3 font-semibold text-sm text-zinc-300 mb-6 border-b border-zinc-800 pb-2">
                        <User className="w-4 h-4 text-purple-500" />
                        Select your preferred styles
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                        {['Visual', 'Auditory', 'Kinesthetic', 'Reading'].map((style) => (
                            <button
                                key={style}
                                onClick={() => {
                                    const newStyle = preferences.learningStyle.includes(style)
                                        ? preferences.learningStyle.filter(s => s !== style)
                                        : [...preferences.learningStyle, style];
                                    setPreferences({ ...preferences, learningStyle: newStyle });
                                }}
                                className={`px-4 py-4 text-sm font-semibold rounded-xl transition-all border ${preferences.learningStyle.includes(style)
                                        ? 'bg-red-500/10 text-red-500 ring-1 ring-red-500/50 shadow-sm border-transparent'
                                        : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-red-500/50 hover:bg-zinc-800'
                                    }`}
                            >
                                {style}
                            </button>
                        ))}
                    </div>
                </div>
            ),
        },
    ];

    const currentStep = steps[step];

    const handleNext = () => {
        if (step < steps.length - 1) {
            setStep(step + 1);
        } else {
            handleComplete();
        }
    };

    const handleSkip = () => {
        handleComplete();
    };

    const handleComplete = () => {
        localStorage.setItem('campus_pal_settings', JSON.stringify(preferences));
        localStorage.setItem('campus_pal_onboarded', 'true');
        onComplete(preferences);
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6 relative overflow-hidden">
            <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full max-w-2xl relative z-10"
            >
                <div className="bg-zinc-900 border border-zinc-800 p-10 rounded-3xl shadow-xl shadow-black/50 relative overflow-hidden">
                    {/* Top gradient accent */}
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-400 to-red-600" />
                    
                    {/* Progress Bar */}
                    <div className="mb-10 mt-2">
                        <div className="flex items-center justify-between text-sm font-medium text-zinc-400 mb-3">
                            <span>Step {step + 1} of {steps.length}</span>
                            <button onClick={handleSkip} className="hover:text-white hover:underline transition-colors underline-offset-4">
                                Skip
                            </button>
                        </div>
                        <div className="h-2 bg-zinc-800 w-full rounded-full overflow-hidden">
                            <div
                                className="h-full bg-red-500 transition-all duration-500 ease-out"
                                style={{ width: `${((step + 1) / steps.length) * 100}%` }}
                            />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="mb-12 min-h-[300px]">
                        <h2 className="text-2xl font-display font-bold text-white mb-2">{currentStep.title}</h2>
                        <p className="text-sm text-zinc-400 mb-8">{currentStep.subtitle}</p>
                        {currentStep.component}
                    </div>

                    {/* Next Button */}
                    <div className="flex justify-end pt-6 border-t border-zinc-800">
                        <button
                            onClick={handleNext}
                            className="group flex items-center gap-3 px-8 py-3.5 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition-all shadow-sm active:scale-95"
                        >
                            {step < steps.length - 1 ? 'Next Step' : 'Get Started'}
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
