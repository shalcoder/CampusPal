import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, User, DollarSign, Clock, MapPin, Star } from 'lucide-react';

interface SettingsPageProps {
    user: any;
    onLogout: () => void;
}

export function SettingsPage({ user, onLogout }: SettingsPageProps) {
    const navigate = useNavigate();
    const [settings, setSettings] = useState({
        maxBudget: 20,
        maxTime: 30,
        maxDistance: 5,
        minRating: 4.0,
        dietary: [] as string[],
    });

    const handleSave = () => {
        // Save settings to backend
        localStorage.setItem('campus_pal_settings', JSON.stringify(settings));
        alert('Settings saved successfully!');
        navigate('/dashboard');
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

                {/* Settings Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-dark-800/50 border border-dark-700/50 rounded-3xl p-8"
                >
                    <h1 className="text-3xl font-bold text-white mb-8">Settings & Preferences</h1>

                    <div className="space-y-6">
                        {/* Max Budget */}
                        <div>
                            <label className="flex items-center gap-2 text-lg font-medium text-white mb-3">
                                <DollarSign className="w-5 h-5 text-primary-400" />
                                Max Budget
                            </label>
                            <input
                                type="number"
                                value={settings.maxBudget}
                                onChange={(e) => setSettings({ ...settings, maxBudget: parseInt(e.target.value) })}
                                className="w-full px-4 py-3 bg-dark-700/50 border border-dark-600 rounded-xl text-white focus:outline-none focus:border-primary-500"
                            />
                            <p className="text-sm text-dark-400 mt-2">Maximum amount you want to spend (${settings.maxBudget})</p>
                        </div>

                        {/* Max Time */}
                        <div>
                            <label className="flex items-center gap-2 text-lg font-medium text-white mb-3">
                                <Clock className="w-5 h-5 text-primary-400" />
                                Max Time
                            </label>
                            <input
                                type="number"
                                value={settings.maxTime}
                                onChange={(e) => setSettings({ ...settings, maxTime: parseInt(e.target.value) })}
                                className="w-full px-4 py-3 bg-dark-700/50 border border-dark-600 rounded-xl text-white focus:outline-none focus:border-primary-500"
                            />
                            <p className="text-sm text-dark-400 mt-2">Maximum waiting time ({settings.maxTime} minutes)</p>
                        </div>

                        {/* Max Distance */}
                        <div>
                            <label className="flex items-center gap-2 text-lg font-medium text-white mb-3">
                                <MapPin className="w-5 h-5 text-primary-400" />
                                Max Distance
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                value={settings.maxDistance}
                                onChange={(e) => setSettings({ ...settings, maxDistance: parseFloat(e.target.value) })}
                                className="w-full px-4 py-3 bg-dark-700/50 border border-dark-600 rounded-xl text-white focus:outline-none focus:border-primary-500"
                            />
                            <p className="text-sm text-dark-400 mt-2">Maximum distance from campus ({settings.maxDistance} km)</p>
                        </div>

                        {/* Min Rating */}
                        <div>
                            <label className="flex items-center gap-2 text-lg font-medium text-white mb-3">
                                <Star className="w-5 h-5 text-primary-400" />
                                Minimum Rating
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                min="0"
                                max="5"
                                value={settings.minRating}
                                onChange={(e) => setSettings({ ...settings, minRating: parseFloat(e.target.value) })}
                                className="w-full px-4 py-3 bg-dark-700/50 border border-dark-600 rounded-xl text-white focus:outline-none focus:border-primary-500"
                            />
                            <p className="text-sm text-dark-400 mt-2">Only show places with rating above {settings.minRating} stars </p>
                        </div>

                        {/* Dietary Preferences */}
                        <div>
                            <label className="flex items-center gap-2 text-lg font-medium text-white mb-3">
                                <User className="w-5 h-5 text-primary-400" />
                                Dietary Preferences
                            </label>
                            <div className="flex flex-wrap gap-3">
                                {['vegetarian', 'vegan', 'gluten-free', 'halal'].map((diet) => (
                                    <button
                                        key={diet}
                                        onClick={() => {
                                            const newDietary = settings.dietary.includes(diet)
                                                ? settings.dietary.filter(d => d !== diet)
                                                : [...settings.dietary, diet];
                                            setSettings({ ...settings, dietary: newDietary });
                                        }}
                                        className={`px-4 py-2 rounded-lg font-medium transition-all ${settings.dietary.includes(diet)
                                                ? 'bg-primary-500 text-white'
                                                : 'bg-dark-700/50 text-dark-300 hover:bg-dark-700'
                                            }`}
                                    >
                                        {diet}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Save Button */}
                        <div className="flex gap-3 pt-6">
                            <button
                                onClick={handleSave}
                                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 rounded-xl text-white font-semibold"
                            >
                                <Save className="w-5 h-5" />
                                Save Settings
                            </button>
                            <Link
                                to="/dashboard"
                                className="px-6 py-4 bg-dark-700/50 hover:bg-dark-700 rounded-xl text-white font-semibold transition-colors"
                            >
                                Cancel
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
