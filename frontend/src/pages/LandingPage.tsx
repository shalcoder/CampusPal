import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Activity, ArrowRight, Zap, Terminal, Cpu, ShieldAlert } from 'lucide-react';
import { InteractiveBodhiDemo } from '../components/InteractiveBodhiDemo';

export function LandingPage() {
    return (
        <div className="min-h-screen bg-zinc-950 text-white overflow-hidden relative font-sans">



            {/* Main Hero Section */}
            <section className="relative z-10 max-w-5xl mx-auto px-6 py-32 flex flex-col items-center justify-center min-h-[70vh] text-center">
                
                <motion.div 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-red-500/10 text-red-500 rounded-full font-medium text-sm ring-1 ring-red-500/20">
                        <Activity className="w-4 h-4" />
                        <span>Powered by AMD Ryzen™ AI</span>
                    </div>
                    
                    <h1 className="text-5xl md:text-7xl font-display font-extrabold text-white mb-6 tracking-tight leading-[1.1]">
                        BODHI <br/>
                        <span className="text-red-500">Confusion-Aware</span> AI Tutor.
                    </h1>
                    
                    <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                        An emotionally intelligent learning companion that detects frustration and guides you to answers—in your mother tongue.
                    </p>
                    
                    <Link to="/signup" className="group relative inline-flex items-center gap-3 px-8 py-4 bg-red-500 text-white text-lg font-semibold rounded-2xl shadow-lg shadow-red-500/30 hover:bg-red-600 transition-all hover:-translate-y-1">
                        Start Learning
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>
            </section>

            {/* Telemetry Readouts (Features) */}
            <section className="relative z-10 py-24 bg-zinc-900/30 border-y border-zinc-800/50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-display font-bold text-white tracking-tight mb-4">Why BODHI is Different</h2>
                        <p className="text-zinc-400 max-w-2xl mx-auto">Traditional learning platforms wait for you to fail an quiz. Bodhi anticipates where you might struggle and steps in.</p>
                    </div>
                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            { icon: Terminal, title: 'Always-On Tutor', desc: 'A dedicated AI companion that works alongside you, step-by-step.', skills: ['NPU-Powered', 'Real-time', 'Personalized'] },
                            { icon: Cpu, title: 'Instant Help', desc: 'Powered by AMD Instinct, getting you the right hint exactly when you need it.', skills: ['Adaptive', 'Contextual', 'Efficient'] },
                            { icon: Zap, title: 'Real-Time Focus', desc: 'Instantly identifies exactly which concepts you are struggling to understand.', skills: ['Emotion AI', 'Cognitive Load', 'Intervention'] },
                            { icon: ShieldAlert, title: '100% Private', desc: 'Your camera feed is analyzed locally on your AMD NPU. Video never goes to the cloud.', skills: ['Local Processing', 'Privacy-First', 'Secure'] }
                        ].map((path, i) => (
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                key={i}
                                className="p-8 bg-zinc-900 rounded-3xl border border-zinc-800 hover:border-zinc-700 transition-all group hover:shadow-xl hover:shadow-black/20"
                            >
                                <div className="w-14 h-14 bg-red-500/10 text-red-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ring-1 ring-red-500/20">
                                    <path.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-display font-bold text-white mb-3">{path.title}</h3>
                                <p className="text-zinc-400 leading-relaxed text-sm">{path.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Interactive Demo Section - The "Show, Don't Tell" block */}
            <section className="relative z-10 bg-zinc-950 py-32 border-t border-zinc-800/50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 tracking-tight">Experience <span className="text-blue-500">Bodhi</span></h2>
                        <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                            Stop clicking multiple choice questions. See how Bodhi detects frustration locally on your device and intervenes before a student gives up.
                        </p>
                    </div>

                    <InteractiveBodhiDemo />
                </div>
            </section>

            {/* The Human Story Section */}
            <section className="relative z-10 bg-zinc-900/30 py-32 overflow-hidden border-t border-zinc-800/50">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="p-10 bg-red-500/5 border border-red-500/10 rounded-[2rem] relative"
                    >
                        <div className="inline-flex px-3 py-1 bg-red-500/10 text-red-500 ring-1 ring-red-500/20 rounded-full text-xs font-semibold mb-6 shadow-sm">
                            Case Study: Priti V, 19
                        </div>
                        <h3 className="text-3xl font-display font-bold text-white mb-6 leading-tight">Breaking the Shame Barrier</h3>
                        <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                            "She reads in English, but thinks in Tamil. When she gets confused, she stops asking questions. She falls behind silently. Bodhi detects this the moment it happens."
                        </p>
                        <div className="space-y-4">
                            <div className="p-5 bg-zinc-900 rounded-2xl border border-zinc-800 flex gap-4 items-center">
                                <div className="w-2 h-10 bg-red-400 rounded-full" />
                                <div>
                                    <p className="text-sm font-semibold text-white">NPU Detection</p>
                                    <p className="text-sm text-zinc-500">Pause + facial tension detected.</p>
                                </div>
                            </div>
                            <div className="p-5 bg-zinc-900 rounded-2xl border border-zinc-800 flex gap-4 items-center">
                                <div className="w-2 h-10 bg-blue-400 rounded-full" />
                                <div>
                                    <p className="text-sm font-semibold text-white">Bodhi Response</p>
                                    <p className="text-sm text-zinc-500">Switches to Tamil. Delivers Socratic hint.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        <h2 className="text-4xl font-display font-bold text-white mb-10 tracking-tight leading-tight">
                            Real-Time <br/><span className="text-red-500">Cognitive Partnership.</span>
                        </h2>
                        <div className="space-y-10">
                            {[
                                { step: '1', title: 'Local Emotion AI', text: 'Your laptop securely senses when you are frustrated or confused, without recording video.' },
                                { step: '2', title: 'Language Switch', text: 'If you struggle in English, BODHI smoothly switches to explain concepts in your mother tongue.' },
                                { step: '3', title: 'Guided Hints', text: 'Instead of giving answers, BODHI gently guides you to figure out the solution yourself.' }
                            ].map((s, i) => (
                                <motion.div 
                                    key={i} 
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                    viewport={{ once: true }}
                                    className="flex gap-6 items-start"
                                >
                                    <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-500 ring-1 ring-red-500/20 flex items-center justify-center font-bold text-xl shrink-0">
                                        {s.step}
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-xl mb-2">{s.title}</h4>
                                        <p className="text-zinc-400 leading-relaxed">{s.text}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
