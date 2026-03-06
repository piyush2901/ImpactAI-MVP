import { Project, User } from '../types';

export const useRecommendations = () => {
    const getRecommendedProjects = (user: User, allProjects: Project[]): Project[] => {
        return allProjects.map(project => {
            let score = 0;
            let matchReasons: string[] = [];

            // 1. Skill Match
            const matchingSkills = project.skillsRequired.filter(skill => user.skills.includes(skill));
            if (matchingSkills.length > 0) {
                score += matchingSkills.length * 2;
                matchReasons.push(`Matches skills: ${matchingSkills.join(', ')}`);
            }

            // 2. Difficulty Match
            if (user.role === 'Beginner' && project.difficulty === 'Beginner') {
                score += 3;
                matchReasons.push('Beginner Friendly');
            } else if (user.role === 'Expert' && project.difficulty === 'Advanced') {
                score += 3;
                matchReasons.push('Aligned with your Expertise');
            }

            // 3. Urgency Boost (Experts get pulled to urgent tasks)
            if (project.urgency === 'Critical' || project.urgency === 'High') {
                if (user.role === 'Expert') {
                    score += 5; // Experts needed for crises
                    matchReasons.push('Critical Need for Experts');
                } else {
                    score += 1; // Everyone should see urgent tasks, but less priority for beginners
                }
            }

            return {
                ...project,
                score,
                matchReason: matchReasons[0] || 'General match'
            };
        }).sort((a, b) => (b as any).score - (a as any).score);
    };

    return { getRecommendedProjects };
};
