
import { Users, AlertTriangle, Activity, Brain } from 'lucide-react';

export const dashboardStats = [
    {
        title: 'Total Users',
        value: '2,543',
        trend: '+12.5%',
        icon: Users,
        trendUp: true,
    },
    {
        title: 'High Risk Users',
        value: '45',
        trend: '+2.4%',
        icon: AlertTriangle,
        trendUp: false, // indicating increase in high risk is bad/warning, or just direction. Usually red if bad.
    },
    {
        title: 'AI Interventions',
        value: '128',
        trend: '+18.2%',
        icon: Brain,
        trendUp: true,
    },
    {
        title: 'Avg Mood Score',
        value: '7.2',
        trend: '+0.8%',
        icon: Activity,
        trendUp: true,
    },
];

export const riskMonitoringData = [
    {
        id: 'USR-2024-001',
        age: 21,
        affiliation: 'University of Tech',
        riskScore: 92,
        riskLevel: 'High',
        lastCheckIn: '2 hours ago',
    },
    {
        id: 'USR-2024-002',
        age: 19,
        affiliation: 'City College',
        riskScore: 88,
        riskLevel: 'High',
        lastCheckIn: '5 hours ago',
    },
    {
        id: 'USR-2024-003',
        age: 22,
        affiliation: 'Workplace',
        riskScore: 65,
        riskLevel: 'Medium',
        lastCheckIn: '1 day ago',
    },
    {
        id: 'USR-2024-004',
        age: 20,
        affiliation: 'Community Group',
        riskScore: 45,
        riskLevel: 'Low',
        lastCheckIn: '2 days ago',
    },
    {
        id: 'USR-2024-005',
        age: 23,
        affiliation: 'Individual',
        riskScore: 78,
        riskLevel: 'Medium',
        lastCheckIn: '4 hours ago',
    },
    {
        id: 'USR-2024-006',
        age: 18,
        affiliation: 'City College',
        riskScore: 32,
        riskLevel: 'Low',
        lastCheckIn: '1 week ago',
    },
];

export const riskTrendData = [
    { day: 'Mon', value: 45 },
    { day: 'Tue', value: 52 },
    { day: 'Wed', value: 48 },
    { day: 'Thu', value: 61 },
    { day: 'Fri', value: 55 },
    { day: 'Sat', value: 58 },
    { day: 'Sun', value: 64 },
];

export const riskDistributionData = [
    { name: 'Low Risk', value: 65, color: '#10b981' }, // emerald-500
    { name: 'Medium Risk', value: 25, color: '#f59e0b' }, // amber-500
    { name: 'High Risk', value: 10, color: '#ef4444' }, // red-500
];

export const userDetailsData = {
    'USR-2024-001': {
        id: 'USR-2024-001',
        name: 'Alex Johnson',
        age: 21,
        affiliation: 'University of Tech',
        riskScore: 92,
        riskLevel: 'High',
        status: 'Critical Attention Needed',
        lastCheckIn: '2 hours ago',
        aiAnalysis: 'User exhibits escalating anxiety markers in voice modulation and drastic reduction in sleep duration. High probability of academic burnout.',
        stressContext: 'Academic Pressure',
        metrics: {
            sentiment: 35, // Low sentiment
            sleep: 85, // High irregularity
            screenTime: 78, // High usage
            isolation: 62, // Moderate isolation
        },
        interventionLog: [
            { date: '2024-02-10', type: 'AI Chat', notes: 'Detecting signs of severe anxiety. Suggested breathing exercises.' },
            { date: '2024-02-08', type: 'Alert', notes: 'Sleep pattern disrupted for 3 consecutive days.' },
            { date: '2024-02-05', type: 'Self-Report', notes: 'User logged "Overwhelmed" mood.' },
        ]
    },
    'USR-2024-002': {
        id: 'USR-2024-002',
        name: 'Sarah Smith',
        age: 19,
        affiliation: 'City College',
        riskScore: 88,
        riskLevel: 'High',
        status: 'Monitoring Required',
        lastCheckIn: '5 hours ago',
        aiAnalysis: 'Consistent social withdrawal observed combined with negative sentiment in journal entries.',
        stressContext: 'Social Isolation',
        metrics: {
            sentiment: 42,
            sleep: 70,
            screenTime: 65,
            isolation: 55,
        },
        interventionLog: [
            { date: '2024-02-09', type: 'AI Chat', notes: 'User reported feeling overwhelmed with exams.' },
            { date: '2024-02-07', type: 'System', notes: 'Missed scheduled check-in.' },
        ]
    },
    // Default fallback for others
    'default': {
        id: 'UNKNOWN',
        name: 'Unknown User',
        riskLevel: 'Low',
        status: 'Stable',
        riskScore: 20,
        metrics: { sentiment: 80, sleep: 20, screenTime: 30, isolation: 10 },
        interventionLog: []
    }
};

export const criticalAlertsData = {
    totalHighRisk: 12,
    escalationsToday: 3,
    criticalUsers: [
        { id: 'USR-2024-001', name: 'Alex Johnson', riskScore: 92, issue: 'Severe Anxiety & Isolation', time: '10m ago' },
        { id: 'USR-2024-045', name: 'Mike Chen', riskScore: 89, issue: 'Self-harm Risk (Detected)', time: '45m ago' },
        { id: 'USR-2024-089', name: 'Lisa Ray', riskScore: 85, issue: 'Panic Attack Reporting', time: '2h ago' },
    ]
};
