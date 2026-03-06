import { ArrowRight } from 'lucide-react';

export const RecentProject = () => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                    <span className="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center">🕒</span>
                    Recently Accessed Project
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-2">Polio Relief Camp</h3>
                <p className="text-slate-500 text-sm max-w-[60%] mb-6">
                    Helping distribute vaccines in remote areas. Update logistics data for Team A.
                </p>

                <button className="flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all">
                    Continue working <ArrowRight className="w-4 h-4" />
                </button>
            </div>

            <div className="absolute right-6 top-1/2 -translate-y-1/2 w-32 h-32">
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="64"
                        cy="64"
                        r="56" // radius
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        className="text-slate-100"
                    />
                    <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        strokeDasharray={351.86} // 2 * pi * r
                        strokeDashoffset={351.86 * 0.25} // 75% complete
                        className="text-emerald-500 drop-shadow-lg"
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-emerald-600">75%</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider">Completed</span>
                </div>
            </div>
        </div>
    );
};
