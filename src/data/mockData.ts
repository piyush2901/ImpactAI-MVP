import { User, Project, Badge, Notification } from '../types';

// Badges Library
const BADGES: Badge[] = [
    { id: 'b1', name: 'First Step', description: 'Complete your first task', icon: 'Medal', unlocked: true, dateUnlocked: '2023-01-15' },
    { id: 'b2', name: 'Rapid Response', description: 'Respond to an urgent alert', icon: 'Zap', unlocked: false },
    { id: 'b3', name: 'Mentor', description: 'Guide a new volunteer', icon: 'Users', unlocked: false },
    { id: 'b4', name: 'Map Master', description: 'Complete 50 mapping tasks', icon: 'Map', unlocked: false },
];

export const USERS: Record<string, User> = {
    aster: {
        id: 'u1',
        name: 'Aster Seawalker',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces',
        role: 'Beginner',
        rank: 'Bronze',
        points: 30,
        nextRankPoints: 50,
        badges: [BADGES[0]],
        skills: ['Translation', 'Writing'],
        completedTasks: 2,
        ongoingProjects: 1,
        streakDays: 3,
        appreciations: [
            {
                id: 'ma1',
                from: 'Kishore (Program Director)',
                message: 'Great initiative on the translation project!',
                date: '2026-06-01',
                type: 'Kudos'
            }
        ]
    },
    sarah: {
        id: 'u2',
        name: 'Sarah Chen',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces',
        role: 'Intermediate',
        rank: 'Silver',
        points: 140,
        nextRankPoints: 200,
        badges: [BADGES[0], BADGES[3]],
        skills: ['Mapping', 'Data Entry', 'Translation'],
        completedTasks: 45,
        ongoingProjects: 2,
        streakDays: 12,
        appreciations: []
    },
    paul: {
        id: 'u3',
        name: 'Paul Okonjo',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces',
        role: 'Expert',
        rank: 'Gold',
        points: 850,
        nextRankPoints: 1000,
        badges: [BADGES[0], BADGES[1], BADGES[2], BADGES[3]],
        skills: ['Mapping', 'Leadership', 'Crisis Management', 'GIS'],
        completedTasks: 120,
        ongoingProjects: 3,
        streakDays: 45,
        appreciations: []
    }
};

export const PROJECTS: Project[] = [
    {
        id: 'p1',
        title: 'Food Distribution Ghana',
        description: 'Help coordinate logistics for food delivery in rural areas.',
        category: 'Community',
        difficulty: 'Beginner',
        urgency: 'Medium',
        skillsRequired: ['Organization'],
        careerSkills: ['Logistics Management', 'Team Coordination'],
        impactWeight: 7,
        complexityWeight: 3,
        progress: 45,
        image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=500&q=80',
    },
    {
        id: 'p2',
        title: 'Hurricane Relief Cuba',
        description: 'Urgent mapping of flooded areas to guide rescue teams.',
        category: 'Crisis Response',
        difficulty: 'Advanced',
        urgency: 'Critical',
        skillsRequired: ['Mapping', 'GIS'],
        progress: 10,
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&q=80',
        careerSkills: ['Crisis Management', 'Geospatial Analysis'],
        impactWeight: 9,
        complexityWeight: 8
    },
    {
        id: 'p3',
        title: 'Translation: Medical Records',
        description: 'Translate anonymized records from Spanish to English.',
        category: 'Translation',
        difficulty: 'Intermediate',
        urgency: 'High',
        skillsRequired: ['Translation', 'Spanish'],
        progress: 60,
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&q=80',
        careerSkills: ['Medical Terminology', 'Bilingual Communication'],
        impactWeight: 6,
        complexityWeight: 5
    },
    {
        id: 'p4',
        title: 'Mentorship Program 2024',
        description: 'Guide new volunteers in their first week.',
        category: 'Mentorship',
        difficulty: 'Advanced',
        urgency: 'Low',
        skillsRequired: ['Leadership', 'Mentoring'],
        progress: 0,
        image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=500&q=80',
        careerSkills: ['Leadership', 'Coaching'],
        impactWeight: 8,
        complexityWeight: 4
    }
];

export const MOCK_NOTIFICATIONS: Record<string, Notification[]> = {
    aster: [
        { id: 'n1', type: 'achievement', title: 'Badge Unlocked!', message: 'You earned the "First Step" badge.', timestamp: '2m ago', read: false },
        { id: 'n2', type: 'info', title: 'Welcome', message: 'Take a look at recommended beginner projects.', timestamp: '1h ago', read: true },
    ],
    sarah: [
        { id: 'n3', type: 'urgent', title: 'Urgent: Initial Mapping', message: 'Hurricane relief needs mappers now.', timestamp: '10m ago', read: false, actionUrl: '/project/p2' },
    ],
    paul: [
        { id: 'n4', type: 'opportunity', title: 'Leadership Opportunity', message: 'Lead the Disaster Relief Team for Cuba.', timestamp: 'Just now', read: false, actionUrl: '/project/p2' },
    ]
};

export const CSR_GOALS: import('../types').CSRGoal[] = [
    {
        id: 'g1',
        name: 'Net Zero 2030',
        description: 'Reduce corporate carbon footprint by 50% through community greening.',
        priority: 'High',
        targetMetric: 'Plant 100,000 Trees',
        alignmentScore: 98
    },
    {
        id: 'g2',
        name: 'STEM for All',
        description: 'Bridge the digital divide in underserved communities.',
        priority: 'High',
        targetMetric: '5,000 Student Mentorship Hours',
        alignmentScore: 95
    },
    {
        id: 'g3',
        name: 'Ocean Cleanup',
        description: 'Remove plastic waste from coastal regions.',
        priority: 'Medium',
        targetMetric: '50 Tons of Waste Removed',
        alignmentScore: 85
    }
];

export const PAST_OPPORTUNITIES: import('../types').PastOpportunity[] = [
    {
        id: 'po1',
        title: '2025 Beach Blitz',
        date: '2025-06-15',
        feedbackScore: 8.5,
        participationRate: 92,
        issues: ['Heat exhaustion reports', 'Lack of water stations'],
        outcomes: ['2 Tons collected']
    },
    {
        id: 'po2',
        title: 'Code Camp v1',
        date: '2025-03-10',
        feedbackScore: 9.2,
        participationRate: 100,
        issues: ['Internet connectivity dropped', 'Software license expiry'],
        outcomes: ['50 students certified']
    }
];
