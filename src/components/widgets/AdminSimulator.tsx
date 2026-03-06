import { useState } from 'react';
import { useRecommendations } from '../../hooks/useRecommendations';
import { Project, User, CSRGoal, PastOpportunity, DraftEvent } from '../../types';
import { USERS, PROJECTS as INITIAL_PROJECTS, CSR_GOALS, PAST_OPPORTUNITIES } from '../../data/mockData';
import { Brain, RefreshCw, Search, Check, FileText, Target, BarChart3, Users, AlertCircle, Award, Briefcase, ThumbsUp, ThumbsDown, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AdminSimulator = () => {
    const [activeTab, setActiveTab] = useState<'strategy' | 'drafting' | 'review' | 'rewards' | 'people'>('strategy');
    const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
    const [drafts, setDrafts] = useState<DraftEvent[]>([]);
    const [selectedGoal, setSelectedGoal] = useState<CSRGoal | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    // Mock "AI Generation" logic
    const generateDrafts = () => {
        if (!selectedGoal) return;
        setIsGenerating(true);
        setTimeout(() => {
            const newDrafts: DraftEvent[] = [
                {
                    id: `draft-${Date.now()}-1`,
                    title: `Initiative: ${selectedGoal.name} - Phase 1`,
                    description: `Generated based on goal "${selectedGoal.name}". Focus on ${selectedGoal.targetMetric}.`,
                    category: 'Community',
                    difficulty: 'Beginner',
                    urgency: 'Medium',
                    skillsRequired: ['Organization', 'Outreach'],
                    progress: 0,
                    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&q=80',
                    generatedFromGoalId: selectedGoal.id,
                    reviewStatus: 'Pending',
                    aiConfidenceScore: 92,
                    estimatedImpact: 'High Social Return',
                    matchReason: 'AI Generated Match'
                },
                {
                    id: `draft-${Date.now()}-2`,
                    title: `Advanced ${selectedGoal.name} Workshop`,
                    description: `Technical implementation of ${selectedGoal.name} requiring expert skills.`,
                    category: 'Mentorship',
                    difficulty: 'Advanced',
                    urgency: 'Low',
                    skillsRequired: ['Leadership', 'Technical'],
                    progress: 0,
                    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=500&q=80',
                    generatedFromGoalId: selectedGoal.id,
                    reviewStatus: 'Pending',
                    aiConfidenceScore: 85,
                    estimatedImpact: 'Medium Social Return',
                    matchReason: 'AI Generated Match'
                }
            ];
            setDrafts([...drafts, ...newDrafts]);
            setIsGenerating(false);
            setActiveTab('review'); // Auto-switch to review
        }, 2500);
    };

    const handleApprove = (draft: DraftEvent) => {
        const approvedProject: Project = {
            ...draft,
            id: `p-${Date.now()}` // Real ID for system
        };
        setProjects([approvedProject, ...projects]);
        setDrafts(drafts.filter(d => d.id !== draft.id));
    };

    const handleReject = (draftId: string) => {
        setDrafts(drafts.filter(d => d.id !== draftId));
    };

    return (
        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-2xl border border-slate-700 mt-8 mb-20 w-full max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-8 border-b border-slate-700 pb-4">
                <div className="flex items-center gap-3">
                    <div className="bg-purple-900/50 p-2 rounded-lg">
                        <Brain className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                            Enterprise CSR Director
                        </h2>
                        <p className="text-slate-400 text-xs">AI-Powered Workflow Simulator v2.4.0</p>
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className="flex gap-2">
                    {[
                        { id: 'strategy', label: '1. Strategy', icon: Target },
                        { id: 'drafting', label: '2. Drafting', icon: FileText },
                        { id: 'review', label: '3. Review', icon: Users },
                        { id: 'rewards', label: '4. Rewards', icon: Award },
                        { id: 'people', label: '5. People', icon: UserIcon },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id
                                ? 'bg-purple-600 text-white'
                                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content Area */}
            <div className="min-h-[400px]">

                {/* 1. Strategy Views */}
                {activeTab === 'strategy' && (
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold text-slate-200">Corporate Strategic Goals (FY2026)</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {CSR_GOALS.map(goal => (
                                <div
                                    key={goal.id}
                                    onClick={() => setSelectedGoal(goal)}
                                    className={`p-4 rounded-xl border cursor-pointer hover:bg-slate-800 transition-all ${selectedGoal?.id === goal.id
                                        ? 'border-purple-500 bg-purple-900/20 ring-1 ring-purple-500'
                                        : 'border-slate-700 bg-slate-800/50'
                                        }`}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <span className={`text-xs px-2 py-1 rounded bg-slate-700 ${goal.priority === 'High' ? 'text-red-400' : 'text-yellow-400'
                                            }`}>{goal.priority} Priority</span>
                                        <span className="text-xs text-green-400 font-mono">{goal.alignmentScore}% Match</span>
                                    </div>
                                    <h4 className="font-bold text-lg mb-1">{goal.name}</h4>
                                    <p className="text-sm text-slate-400 mb-3">{goal.description}</p>
                                    <div className="text-xs text-slate-500 pt-3 border-t border-slate-700/50">
                                        Target: {goal.targetMetric}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <h3 className="text-lg font-semibold text-slate-200 mt-8">Past Opportunities Analysis</h3>
                        <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4">
                            <table className="w-full text-left text-sm">
                                <thead className="text-slate-400 border-b border-slate-700">
                                    <tr>
                                        <th className="p-2">Initiative</th>
                                        <th className="p-2">Date</th>
                                        <th className="p-2">Feedback</th>
                                        <th className="p-2">Issues Identified</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {PAST_OPPORTUNITIES.map(po => (
                                        <tr key={po.id} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                                            <td className="p-2 font-medium">{po.title}</td>
                                            <td className="p-2 text-slate-400">{po.date}</td>
                                            <td className="p-2">
                                                <div className="flex items-center gap-1 text-green-400">
                                                    <span className="font-bold">{po.feedbackScore}</span>/10
                                                </div>
                                            </td>
                                            <td className="p-2 text-slate-400 text-xs italic">
                                                {po.issues.join(', ')}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* 2. Drafting View */}
                {activeTab === 'drafting' && (
                    <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                        {!selectedGoal ? (
                            <div className="text-slate-500">
                                <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                <h3 className="text-xl font-bold">No Strategy Selected</h3>
                                <p>Please go to the Strategy tab and select a Goal first.</p>
                                <button
                                    onClick={() => setActiveTab('strategy')}
                                    className="mt-4 text-purple-400 hover:text-purple-300 underline"
                                >
                                    Go to Strategy
                                </button>
                            </div>
                        ) : (
                            <div className="max-w-md w-full">
                                <h3 className="text-2xl font-bold mb-2">AI Event Drafter</h3>
                                <p className="text-slate-400 mb-8">
                                    Generating opportunities based on <span className="text-white font-semibold">"{selectedGoal.name}"</span>
                                </p>

                                <button
                                    onClick={generateDrafts}
                                    disabled={isGenerating}
                                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isGenerating ? <RefreshCw className="animate-spin" /> : <Brain />}
                                    {isGenerating ? 'Processing Corporate Data...' : 'Generate Stream'}
                                </button>

                                <AnimatePresence>
                                    {isGenerating && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            className="mt-6 bg-black/50 rounded-lg p-4 font-mono text-left text-xs text-green-400 space-y-1 overflow-hidden"
                                        >
                                            <div>&gt; CONNECTING to Enterprise Knowledge Graph...</div>
                                            <div>&gt; READING 'Global_CSR_Policy_2025.pdf'...</div>
                                            <div>&gt; ANALYZING past feedback from "{PAST_OPPORTUNITIES[0].title}"...</div>
                                            <div>&gt; OPTIMIZING parameters: [Impact: High, Risk: Low]...</div>
                                            <div>&gt; GENERATING draft candidates...</div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )}
                    </div>
                )}

                {/* 3. Review View */}
                {activeTab === 'review' && (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-semibold">Review Committee Queue <span className="bg-purple-600 text-xs px-2 py-1 rounded-full ml-2">{drafts.length} Pending</span></h3>
                        </div>

                        {drafts.length === 0 ? (
                            <div className="text-center py-12 text-slate-500">
                                <Check className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                <p>No drafts pending review.</p>
                            </div>
                        ) : (
                            <div className="grid gap-4">
                                {drafts.map(draft => (
                                    <div key={draft.id} className="bg-slate-800 rounded-xl border border-slate-700 p-4 flex gap-6">
                                        <img src={draft.image} alt={draft.title} className="w-32 h-24 object-cover rounded-lg bg-slate-700" />
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start mb-1">
                                                <h4 className="text-lg font-bold">{draft.title}</h4>
                                                <div className="flex gap-2">
                                                    <span className="text-xs bg-slate-700 px-2 py-1 rounded">Confidence: {draft.aiConfidenceScore}%</span>
                                                    <span className="text-xs bg-emerald-900 text-emerald-300 px-2 py-1 rounded">{draft.estimatedImpact}</span>
                                                </div>
                                            </div>
                                            <p className="text-sm text-slate-300 mb-2">{draft.description}</p>
                                            <div className="flex gap-2 mb-4">
                                                {draft.skillsRequired.map(skill => (
                                                    <span key={skill} className="text-xs border border-slate-600 px-2 py-0.5 rounded text-slate-400">{skill}</span>
                                                ))}
                                            </div>
                                            <div className="flex gap-3">
                                                <button
                                                    onClick={() => handleApprove(draft)}
                                                    className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-700 rounded text-sm font-medium transition-colors"
                                                >
                                                    <ThumbsUp className="w-3 h-3" /> Approve
                                                </button>
                                                <button
                                                    onClick={() => handleReject(draft.id)}
                                                    className="flex items-center gap-1.5 px-3 py-1.5 bg-red-900/50 hover:bg-red-900 text-red-200 rounded text-sm font-medium transition-colors"
                                                >
                                                    <ThumbsDown className="w-3 h-3" /> Reject
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* 4. Rewards View */}
                {activeTab === 'rewards' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Award className="text-yellow-400" /> Reward Engine Status
                            </h3>
                            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 space-y-6">
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-slate-400">Total Karma Pool Available</span>
                                        <span className="font-mono text-xl  text-white">50,000 pts</span>
                                    </div>
                                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 w-[65%]" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-slate-900 p-4 rounded-lg">
                                        <div className="text-2xl font-bold text-white mb-1">12</div>
                                        <div className="text-xs text-slate-400">Active Badges</div>
                                    </div>
                                    <div className="bg-slate-900 p-4 rounded-lg">
                                        <div className="text-2xl font-bold text-emerald-400">+850</div>
                                        <div className="text-xs text-slate-400">Points Distributed Today</div>
                                    </div>
                                </div>

                                <div className="border-t border-slate-700 pt-4">
                                    <h4 className="text-sm font-semibold mb-3">Live Integration Links</h4>
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between text-xs p-2 bg-slate-900 rounded">
                                            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500" /> Employee Portal</span>
                                            <span className="text-green-500">Connected</span>
                                        </div>
                                        <div className="flex items-center justify-between text-xs p-2 bg-slate-900 rounded">
                                            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500" /> LinkedIn Certification API</span>
                                            <span className="text-green-500">Connected</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold mb-4">Projected Distribution</h3>
                            {projects.slice(0, 4).map((p, i) => (
                                <div key={p.id} className="flex items-center gap-4 p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                                    <div className="w-10 h-10 rounded-full bg-indigo-900 flex items-center justify-center font-bold text-indigo-300">
                                        {i + 1}
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-sm font-medium">{p.title}</div>
                                        <div className="text-xs text-slate-400">{p.category} • {p.difficulty}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-bold text-yellow-400">450 pts</div>
                                        <div className="text-xs text-slate-500">2 Badges</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {/* 5. People View (Expert Feedback: Manager Appreciation) */}
                {activeTab === 'people' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Users className="text-blue-400" /> Team Overview
                            </h3>
                            <div className="space-y-4">
                                {Object.values(USERS).map(user => (
                                    <div key={user.id} className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-center gap-4">
                                        <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
                                        <div className="flex-1">
                                            <h4 className="font-bold">{user.name}</h4>
                                            <p className="text-xs text-slate-400">{user.role} • {user.rank}</p>
                                        </div>
                                        <button
                                            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded text-xs font-bold transition-colors"
                                            onClick={() => alert(`Sent Appreciation to ${user.name}!`)}
                                        >
                                            Send Kudos
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <BarChart3 className="text-emerald-400" /> Impact ROI Analysis
                            </h3>
                            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 font-mono text-sm space-y-4">
                                <div className="flex justify-between border-b border-slate-700 pb-2">
                                    <span className="text-slate-400">Total Vol. Hours</span>
                                    <span className="text-white">1,240 hrs</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-700 pb-2">
                                    <span className="text-slate-400">Community Impact Score</span>
                                    <span className="text-emerald-400 font-bold">9.2 / 10</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-700 pb-2">
                                    <span className="text-slate-400">Op. Complexity Score</span>
                                    <span className="text-yellow-400 font-bold">4.5 / 10</span>
                                </div>

                                <div className="mt-4 pt-4">
                                    <p className="text-xs text-slate-500 mb-2">Efficiency Rating</p>
                                    <div className="flex items-end gap-2 text-emerald-400">
                                        <span className="text-3xl font-bold">High</span>
                                        <span className="text-sm mb-1">(Top 10%)</span>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-2">
                                        Based on weighted analysis of {projects.length} completed projects.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
