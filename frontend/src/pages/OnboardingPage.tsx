import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, DollarSign, Clock, MapPin, Star, User } from 'lucide-react';

interface OnboardingProps {
    onComplete: (preferences: any) => void;
}

export function OnboardingPage({ onComplete }: OnboardingProps) {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [preferences, setPreferences] = useState({
        maxBudget: 20,
        maxTime: 30,
        maxDistance: 5,
        minRating: 4.0,
        dietary: [] as string[],
    });

    const steps = [
        {
            title: 'Welcome to Campus Pal 👋',
            subtitle: 'Let\'s personalize your experience in under 2 minutes',
            component: (
                <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-400 to-primary-600 rounded-3xl flex items-center justify-center">
                        <Sparkles className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-4xl font-bold text-white mb-4">Campus Pal</h2>
                    <p className="text-xl text-dark-300 max-w-md mx-auto">
                        Make better decisions faster — within your budget, time, and preferences
                    </p>
                    <div className="mt-8 space-y-3 text-left max-w-md mx-auto">
                        <div className="flex items-start gap-3">
                            <span className="text-2xl">✓</span>
                            <div>
                                <p className="text-white font-medium">Budget-Respecting</p>
                                <p className="text-sm text-dark-400">Never suggests what you can't afford</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-2xl">✓</span>
                            <div>
                                <p className="text-white font-medium">Fully Explainable</p>
                                <p className="text-sm text-dark-400">Know exactly why we recommend what we do</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-2xl">✓</span>
                            <div>
                                <p className="text-white font-medium">Privacy-First</p>
                                <p className="text-sm text-dark-400">Your data stays yours. No dark patterns.</p>
                            </div>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: 'Budget Preferences',
            subtitle: 'What\'s your typical spending comfort zone?',
            component: (
                <div className="space-y-6">
                    <div>
                        <label className="flex items-center gap-2 text-lg font-medium text-white mb-4">
                            <DollarSign className="w-5 h-5 text-primary-400" />
                            Maximum Budget per Meal/Activity
                        </label>
                        <div className="space-y-3">
                            <input
                                type="range"
                                min="5"
                                max="50"
                                step="5"
                                value={preferences.maxBudget}
                                onChange={(e) => setPreferences({ ...preferences, maxBudget: parseInt(e.target.value) })}
                                className="w-full h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer"
                            />
                            <div className="text-center">
                                <span className="text-4xl font-bold text-white">${preferences.maxBudget}</span>
                            </div>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: 'Time & Distance',
            subtitle: 'How much time and walking are you comfortable with?',
            component: (
                <div className="space-y-6">
                    <div>
                        <label className="flex items-center gap-2 text-lg font-medium text-white mb-4">
                            <Clock className="w-5 h-5 text-primary-400" />
                            Maximum Wait Time
                        </label>
                        <div className="space-y-3">
                            <input
                                type="range"
                                min="5"
                                max="60"
                                step="5"
                                value={preferences.maxTime}
                                onChange={(e) => setPreferences({ ...preferences, maxTime: parseInt(e.target.value) })}
                                className="w-full h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer"
                            />
                            <div className="text-center">
                                <span className="text-4xl font-bold text-white">{preferences.maxTime} min</span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <label className="flex items-center gap-2 text-lg font-medium text-white mb-4">
                            <MapPin className="w-5 h-5 text-primary-400" />
                            Maximum Walking Distance
                        </label>
                        <div className="space-y-3">
                            <input
                                type="range"
                                min="0.5"
                                max="10"
                                step="0.5"
                                value={preferences.maxDistance}
                                onChange={(e) => setPreferences({ ...preferences, maxDistance: parseFloat(e.target.value) })}
                                className="w-full h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer"
                            />
                            <div className="text-center">
                                <span className="text-4xl font-bold text-white">{preferences.maxDistance} km</span>
                            </div>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: 'Quality Standards',
            subtitle: 'What\'s your minimum acceptable rating?',
            component: (
                <div className="space-y-6">
                    <div>
                        <label className="flex items-center gap-2 text-lg font-medium text-white mb-4">
                            <Star className="w-5 h-5 text-primary-400" />
                            Minimum Rating
                        </label>
                        <div className="space-y-3">
                            <input
                                type="range"
                                min="0"
                                max="5"
                                step="0.5"
                                value={preferences.minRating}
                                onChange={(e) => setPreferences({ ...preferences, minRating: parseFloat(e.target.value) })}
                                className="w-full h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer"
                            />
                            <div className="text-center">
                                <span className="text-4xl font-bold text-white">{preferences.minRating} ⭐</span>
                            </div>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: 'Dietary Preferences',
            subtitle: 'Any dietary restrictions or preferences?',
            component: (
                <div className="space-y-6">
                    <label className="flex items-center gap-2 text-lg font-medium text-white mb-4">
                        <User className="w-5 h-5 text-primary-400" />
                        Dietary Preferences
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                        {['vegetarian', 'vegan', 'gluten-free', 'halal'].map((diet) => (
                            <button
                                key={diet}
                                onClick={() => {
                                    const newDietary = preferences.dietary.includes(diet)
                                        ? preferences.dietary.filter(d => d !== diet)
                                        : [...preferences.dietary, diet];
                                    setPreferences({ ...preferences, dietary: newDietary });
                                }}
                                className={`px-6 py-4 rounded-xl font-medium transition-all ${preferences.dietary.includes(diet)
                                        ? 'bg-primary-500 text-white'
                                        : 'bg-dark-700/50 text-dark-300 hover:bg-dark-700'
                                    }`}
                            >
                                {diet}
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
        <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 flex items-center justify-center p-6">
            <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full max-w-2xl"
            >
                <div className="bg-dark-800/50 border border-dark-700/50 rounded-3xl p-8 backdrop-blur-xl">
                    {/* Progress */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between text-sm text-dark-400 mb-2">
                            <span>Step {step + 1} of {steps.length}</span>
                            <button onClick={handleSkip} className="text-dark-400 hover:text-white transition-colors">
                                Skip
                            </button>
                        </div>
                        <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-primary-500 to-purple-500 transition-all duration-300"
                                style={{ width: `${((step + 1) / steps.length) * 100}%` }}
                            />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-white mb-2">{currentStep.title}</h2>
                        <p className="text-lg text-dark-300 mb-8">{currentStep.subtitle}</p>
                        {currentStep.component}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4">
                        <button
                            onClick={handleNext}
                            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 rounded-xl text-white font-semibold transition-all"
                        >
                            {step < steps.length - 1 ? 'Continue' : 'Get Started'}
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
