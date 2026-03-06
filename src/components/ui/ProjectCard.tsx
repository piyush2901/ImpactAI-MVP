import { Clock, MapPin, Users, ArrowRight } from 'lucide-react';
import { Project } from '../../types';
import clsx from 'clsx';

interface ProjectCardProps {
    project: Project;
    detailed?: boolean;
}

export const ProjectCard = ({ project, detailed = false }: ProjectCardProps) => {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow overflow-hidden flex flex-col h-full group">
            <div className="relative h-32 overflow-hidden">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                    {project.urgency === 'Critical' && (
                        <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm animate-pulse">
                            CRITICAL
                        </span>
                    )}
                    {project.matchReason && (
                        <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm">
                            AI MATCH
                        </span>
                    )}
                </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-slate-800 line-clamp-1">{project.title}</h3>
                </div>

                {detailed && (
                    <p className="text-sm text-slate-500 mb-4 line-clamp-2 flex-1">{project.description}</p>
                )}

                <div className="mt-auto space-y-3">
                    {/* Expert Feedback: Weighted Scores */}
                    {(project.impactWeight || project.complexityWeight) && (
                        <div className="flex gap-2">
                            {project.impactWeight && project.impactWeight >= 7 && (
                                <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">
                                    HIGH IMPACT ({project.impactWeight}/10)
                                </span>
                            )}
                            {project.careerSkills && (
                                <span className="text-[10px] font-bold bg-purple-100 text-purple-700 px-2 py-0.5 rounded border border-purple-200">
                                    {project.careerSkills[0]}
                                </span>
                            )}
                        </div>
                    )}

                    <div className="flex items-center gap-4 text-xs text-slate-500">
                        <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{project.urgency} Urgency</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            <span>{project.difficulty}</span>
                        </div>
                    </div>

                    {project.matchReason && detailed && (
                        <div className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded border border-blue-100 italic">
                            ✨ {project.matchReason}
                        </div>
                    )}

                    <button className="w-full mt-3 bg-slate-900 text-white text-sm font-medium py-2 rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                        View Details
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};
