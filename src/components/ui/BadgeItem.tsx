import { Badge as BadgeType } from '../../types';
import { Lock, Medal, Zap, Users, Map } from 'lucide-react';
import clsx from 'clsx';

const Icons: Record<string, any> = { Medal, Zap, Users, Map };

export const BadgeItem = ({ badge }: { badge: BadgeType }) => {
    const Icon = Icons[badge.icon] || Medal;

    return (
        <div className={clsx(
            "flex flex-col items-center justify-center p-4 rounded-xl transition-all",
            badge.unlocked ? "bg-white border border-slate-100 shadow-sm" : "bg-slate-50 border border-slate-100 opacity-60"
        )}>
            <div className={clsx(
                "w-12 h-12 rounded-full flex items-center justify-center mb-2",
                badge.unlocked ? "bg-blue-100 text-blue-600" : "bg-slate-200 text-slate-400"
            )}>
                {badge.unlocked ? <Icon className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
            </div>
            <span className="text-xs font-bold text-center text-slate-700">{badge.name}</span>
            <span className="text-[10px] text-center text-slate-400 mt-1">{badge.unlocked ? 'Unlocked' : 'Locked'}</span>
        </div>
    );
};
