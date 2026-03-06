import { useAuth } from '../../context/AuthContext';
import { USERS } from '../../data/mockData';

export const Leaderboard = () => {
    const { user } = useAuth();

    // Get top 3 + current user
    const sortedUsers = Object.values(USERS).sort((a, b) => b.points - a.points).slice(0, 3);
    // Ensure current user is in list if not in top 3? For simple demo, just show top 3 + user if separate.
    // Actually, let's just show a static comparison for the demo to match the design image.

    const data = [
        { label: 'Avg', points: 100, color: 'bg-slate-300' },
        { label: 'You', points: user.points, color: 'bg-yellow-400', active: true },
        { label: 'Top', points: 850, color: 'bg-indigo-400' },
    ];

    const maxPoints = 1000;

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg text-slate-800">Leaderboards</h3>
                <button className="text-blue-600 text-sm font-medium hover:underline">View All &gt;</button>
            </div>

            <div className="flex items-end justify-around h-40 gap-4">
                {data.map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2 w-full group">
                        {item.active && (
                            <div className="bg-slate-800 text-white text-xs py-1 px-2 rounded mb-1 animate-bounce">
                                {item.points}
                            </div>
                        )}
                        <div
                            className={`w-full max-w-[40px] rounded-t-lg transition-all duration-1000 ease-out ${item.color}`}
                            style={{ height: `${(item.points / maxPoints) * 100}%`, minHeight: '20%' }}
                        />
                        <span className="text-xs font-medium text-slate-500">{item.label}</span>
                        {!item.active && (
                            <div className="opacity-0 group-hover:opacity-100 absolute -mt-8 text-xs bg-slate-800 text-white px-1 rounded transition-opacity">
                                {item.points}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-50 text-center">
                <p className="text-xs text-slate-400">You are in the top <span className="text-slate-800 font-bold">15%</span> this week!</p>
            </div>
        </div>
    );
};
