export type Rank = 'Bronze' | 'Silver' | 'Gold' | 'Platinum';

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: string; // Lucide icon name or image path
    unlocked: boolean;
    dateUnlocked?: string;
}

export interface User {
    id: string;
    name: string;
    avatar: string;
    role: 'Beginner' | 'Intermediate' | 'Expert';
    rank: Rank;
    points: number;
    nextRankPoints: number;
    badges: Badge[];
    skills: string[];
    completedTasks: number;
    ongoingProjects: number;
    streakDays: number;
    appreciations: ManagerAppreciation[];
}

export interface Project {
    id: string;
    title: string;
    description: string;
    category: 'Translation' | 'Mapping' | 'Crisis Response' | 'Mentorship' | 'Community';
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    urgency: 'Low' | 'Medium' | 'High' | 'Critical';
    skillsRequired: string[];
    progress: number; // 0-100
    image: string;
    isRecommended?: boolean; // logic-derived
    matchReason?: string; // e.g., "Matches your Mapping skill + High Urgency"
    impactWeight?: number;
    complexityWeight?: number;
    careerSkills?: string[];
}

export interface Notification {
    id: string;
    type: 'achievement' | 'urgent' | 'opportunity' | 'info';
    title: string;
    message: string;
    timestamp: string;
    read: boolean;
    actionUrl?: string;
}

export interface ManagerAppreciation {
    id: string;
    from: string; // e.g. "Kishore (Program Director)"
    message: string;
    date: string;
    type: 'Performance' | 'Kudos' | 'Milestone';
}

export interface CSRGoal {
    id: string;
    name: string;
    description: string;
    priority: 'High' | 'Medium' | 'Low';
    targetMetric: string; // e.g., "5000 volunteer hours"
    alignmentScore: number; // 0-100 match with current strategy
}

export interface PastOpportunity {
    id: string;
    title: string;
    date: string;
    feedbackScore: number; // 1-10
    participationRate: number; // %
    issues: string[]; // e.g., "Transportation difficult"
    outcomes: string[]; // e.g., "Planted 500 trees"
}

export type ReviewStatus = 'Pending' | 'Approved' | 'Rejected' | 'Needs Revision';

export interface DraftEvent extends Project {
    generatedFromGoalId: string;
    reviewStatus: ReviewStatus;
    committeeFeedback?: string;
    aiConfidenceScore: number;
    estimatedImpact: string;
    impactWeight?: number; // 1-10 (Expert Feedback: Quant measure)
    complexityWeight?: number; // 1-10 (Expert Feedback: Ops measure)
    careerSkills?: string[]; // e.g. "Project Management" (Expert Feedback: Career Align)
}
