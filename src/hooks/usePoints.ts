import { useAuth } from '../context/AuthContext';
import { Rank } from '../types';

export const usePoints = () => {
    const { user, updateUser } = useAuth();

    const addPoints = (amount: number) => {
        const newPoints = user.points + amount;
        let newRank: Rank = user.rank;
        const nextRankPoints = user.nextRankPoints;

        // Simple rank up logic
        if (newRank === 'Bronze' && newPoints >= 50) newRank = 'Silver';
        else if (newRank === 'Silver' && newPoints >= 200) newRank = 'Gold';
        else if (newRank === 'Gold' && newPoints >= 1000) newRank = 'Platinum';

        // Update next rank threshold if ranked up
        let newNextPoints = nextRankPoints;
        if (newRank !== user.rank) {
            if (newRank === 'Silver') newNextPoints = 200;
            if (newRank === 'Gold') newNextPoints = 1000;
            if (newRank === 'Platinum') newNextPoints = 5000;
        }

        updateUser({
            points: newPoints,
            rank: newRank,
            nextRankPoints: newNextPoints
        });

        return {
            leveledUp: newRank !== user.rank,
            newRank
        };
    };

    return { addPoints };
};
