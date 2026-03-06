import { Trophy, Star, TrendingUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

export const MilestoneBanner = () => {
    const { user } = useAuth();
    const progressPercent = (user.points / user.nextRankPoints) * 100;

    // Goal Gradient: Message changes based on proximity
    const isClose = progressPercent > 80;

    return (
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 opacity-10 transform translate-x-12 -translate-y-12">
                <Trophy className="w-64 h-64" />
            </div>

            <div className="relative z-10 flex items-center justify-between">
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                            <Trophy className="w-6 h-6 text-yellow-300" />
                        </div>
                        <h2 className="text-2xl font-bold">
                            {isClose ? "Almost there!" : "Keep it up, " + user.name.split(' ')[0] + "!"}
                        </h2>
                    </div>
                    <p className="text-indigo-100 max-w-lg">
                        {isClose
                            ? `You are only ${user.nextRankPoints - user.points} points away from ${getNextRank(user.rank)} rank! The extra push will unlock new leadership roles.`
                            : `Earn ${user.nextRankPoints - user.points} more points to reach ${getNextRank(user.rank)}. Consistency is key!`}
                    </p>
                </div>

                <div className="flex items-center gap-8">
                    <div className="text-right">
                        <div className="text-3xl font-bold">{user.points}</div>
                        <div className="text-xs uppercase tracking-wider opacity-70">Karma Points</div>
                    </div>

                    <div className="hidden md:block w-px h-12 bg-white/20"></div>

                    <div className="w-48">
                        <div className="flex justify-between text-xs mb-1 font-medium">
                            <span>{user.rank}</span>
                            <span>{getNextRank(user.rank)}</span>
                        </div>
                        <div className="h-3 bg-black/20 rounded-full overflow-hidden backdrop-blur-sm">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progressPercent}%` }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="h-full bg-gradient-to-r from-yellow-300 to-yellow-500 rounded-full shadow-[0_0_10px_rgba(253,224,71,0.5)]"
                            />
                        </div>
                        {isClose && (
                            <div className="flex items-center gap-1 mt-1 text-xs text-yellow-300 font-bold animate-pulse">
                                <TrendingUp className="w-3 h-3" />
                                Goal Gradient Effect Active!
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const getNextRank = (current: string) => {
    if (current === 'Bronze') return 'Silver';
    if (current === 'Silver') return 'Gold';
    if (current === 'Gold') return 'Platinum';
    return 'Max';
};
