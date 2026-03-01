import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { HardwareReadinessPage } from './pages/HardwareReadinessPage';
import { DashboardPage } from './pages/DashboardPage';
import { SettingsPage } from './pages/SettingsPage';
import { RecommendationPage } from './pages/RecommendationPage';
import { SystemStatusPage } from './pages/SystemStatusPage';
import { NetworkLoadPage } from './pages/NetworkLoadPage';
import { SkillDeltaPage } from './pages/SkillDeltaPage';
import './index.css';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isOnboarded, setIsOnboarded] = useState(false);
    const [hardwareChecked, setHardwareChecked] = useState(false);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        // Check localStorage for saved state
        const savedUser = localStorage.getItem('campus_pal_user');
        const onboarded = localStorage.getItem('campus_pal_onboarded');
        const hwChecked = localStorage.getItem('campus_pal_hardware_checked');

        if (savedUser) {
            setUser(JSON.parse(savedUser));
            setIsAuthenticated(true);
        }

        if (onboarded === 'true') {
            setIsOnboarded(true);
        }

        if (hwChecked === 'true') {
            setHardwareChecked(true);
        }
    }, []);

    const handleLogin = (userData: any) => {
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('campus_pal_user', JSON.stringify(userData));
    };

    const handleLogout = () => {
        setUser(null);
        setIsAuthenticated(false);
        setIsOnboarded(false);
        setHardwareChecked(false);
        localStorage.removeItem('campus_pal_user');
        localStorage.removeItem('campus_pal_onboarded');
        localStorage.removeItem('campus_pal_hardware_checked');
    };

    const handleOnboardingComplete = () => {
        setIsOnboarded(true);
    };

    const handleHardwareCheckComplete = () => {
        setHardwareChecked(true);
    };

    // Protected route wrapper
    const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
        if (!isAuthenticated) {
            return <Navigate to="/login" replace />;
        }
        if (!isOnboarded) {
            return <Navigate to="/onboarding" replace />;
        }
        if (!hardwareChecked) {
            return <Navigate to="/hardware-ready" replace />;
        }
        return <>{children}</>;
    };

    return (
        <Router>
            <div className="min-h-screen bg-white">
                {/* Global Navbar */}
                <Navbar user={user} onLogout={handleLogout} />

                {/* Main Content */}
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LandingPage />} />
                    <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
                    <Route path="/signup" element={<SignupPage onSignup={handleLogin} />} />

                    {/* System Status (Public for Demo) */}
                    <Route path="/system-status" element={<SystemStatusPage />} />

                    {/* Onboarding Route */}
                    <Route
                        path="/onboarding"
                        element={
                            isAuthenticated ? (
                                <OnboardingPage onComplete={handleOnboardingComplete} />
                            ) : (
                                <Navigate to="/login" replace />
                            )
                        }
                    />

                    {/* Hardware Readiness */}
                    <Route
                        path="/hardware-ready"
                        element={
                            isAuthenticated && isOnboarded ? (
                                <HardwareReadinessPage onComplete={handleHardwareCheckComplete} />
                            ) : (
                                <Navigate to="/login" replace />
                            )
                        }
                    />

                    {/* Protected Routes */}
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <DashboardPage user={user} onLogout={handleLogout} />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/settings"
                        element={
                            <ProtectedRoute>
                                <SettingsPage user={user} onLogout={handleLogout} />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/recommend/:category"
                        element={
                            <ProtectedRoute>
                                <RecommendationPage user={user} onLogout={handleLogout} />
                            </ProtectedRoute>
                        }
                    />

                    {/* New Core Features */}
                    <Route
                        path="/network"
                        element={
                            <ProtectedRoute>
                                <NetworkLoadPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/skill-gap"
                        element={
                            <ProtectedRoute>
                                <SkillDeltaPage />
                            </ProtectedRoute>
                        }
                    />

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
