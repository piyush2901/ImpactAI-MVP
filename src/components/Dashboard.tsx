import { useAuth } from '../context/AuthContext';
import { useRecommendations } from '../hooks/useRecommendations';
import { PROJECTS } from '../data/mockData';
import { MilestoneBanner } from './widgets/MilestoneBanner';
import { RecentProject } from './widgets/RecentProject';
import { Leaderboard } from './widgets/Leaderboard';
import { ProjectCard } from './ui/ProjectCard';
import { BadgeItem } from './ui/BadgeItem';
import { NotificationCenter } from './NotificationCenter';
import { CheckSquare, Briefcase } from 'lucide-react';

import { AdminSimulator } from './widgets/AdminSimulator';

export const Dashboard = () => {
    const { user } = useAuth();
    const { getRecommendedProjects } = useRecommendations();

    const recommendations = getRecommendedProjects(user, PROJECTS);
    const activeProjects = PROJECTS.filter(p => user.ongoingProjects > 0 && p.progress > 0 && p.progress < 100).slice(0, 2);

    return (
        <div className="space-y-6 pb-20">
            <NotificationCenter />

            {/* 1. Milestone Banner */}
            <MilestoneBanner />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: My Projects (2/3 width) */}
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-bold text-slate-800">My Projects</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <RecentProject />
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-4">
                            <h3 className="font-bold text-slate-800">Active Tasks</h3>
                            {activeProjects.concat(PROJECTS[0]).slice(0, 2).map(p => (
                                <div key={p.id} className="space-y-2">
                                    <div className="flex justify-between text-xs font-semibold">
                                        <span>{p.title}</span>
                                        <span>{p.progress}/100</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-500 rounded-full" style={{ width: `${p.progress}%` }} />
                                    </div>
                                </div>
                            ))}
                            <button className="text-blue-600 text-sm font-medium mt-auto text-left">View All &gt;</button>
                        </div>
                    </div>

                    <h2 className="text-xl font-bold text-slate-800 mt-8">Recommended For You</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {recommendations.slice(0, 2).map(project => (
                            <ProjectCard key={project.id} project={project} detailed />
                        ))}
                    </div>
                </div>

                {/* Right Column: Widgets (1/3 width) */}
                <div className="space-y-6">
                    {/* Leaderboard */}
                    <Leaderboard />

                    {/* Badges */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg text-slate-800">Badges</h3>
                            <button className="text-blue-600 text-xs">See all</button>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            {user.badges.concat(user.badges).slice(0, 6).map((badge, idx) => (
                                <BadgeItem key={idx} badge={badge} />
                            ))}
                        </div>
                    </div>

                    {/* Career Growth & Appreciation (Expert Feedback) */}
                    <div className="bg-gradient-to-br from-indigo-900 to-purple-900 p-6 rounded-2xl shadow-sm text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-10 -mt-10" />
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 relative z-10">
                            <Briefcase className="w-5 h-5 text-purple-300" />
                            Career Growth
                        </h3>

                        <div className="space-y-4 relative z-10">
                            {user.appreciations && user.appreciations.length > 0 ? (
                                user.appreciations.map(app => (
                                    <div key={app.id} className="bg-white/10 p-3 rounded-lg border border-white/10 backdrop-blur-sm">
                                        <div className="flex justify-between items-start mb-1">
                                            <span className="text-xs font-bold text-yellow-300">Manager Appreciation</span>
                                            <span className="text-[10px] text-indigo-200">{app.date}</span>
                                        </div>
                                        <p className="text-sm italic mb-2">"{app.message}"</p>
                                        <div className="text-xs text-indigo-300">- {app.from}</div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-indigo-200">Complete high-impact projects to earn manager recognition.</p>
                            )}

                            <div className="pt-2 border-t border-white/10">
                                <h4 className="text-xs font-semibold text-indigo-300 mb-2">My Top Career Skills</h4>
                                <div className="flex flex-wrap gap-2">
                                    {['Leadership', 'Crisis Mgmt', 'GIS'].map(skill => (
                                        <span key={skill} className="px-2 py-1 bg-white/10 rounded text-xs">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Upcoming Tasks */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
                            <CheckSquare className="w-5 h-5 text-blue-600" />
                            Upcoming Tasks
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="w-5 h-5 rounded border-2 border-slate-300 mt-0.5" />
                                <div>
                                    <p className="text-sm font-semibold text-slate-700">Set up meeting</p>
                                    <p className="text-xs text-slate-400">Tuesday, 29 June 2026</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-5 h-5 rounded border-2 border-slate-300 mt-0.5" />
                                <div>
                                    <p className="text-sm font-semibold text-slate-700">Social media pickup</p>
                                    <p className="text-xs text-slate-400">Monday, 28 June 2026</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Admin / Demo Tools */}
            <AdminSimulator />
        </div>
    );
};
