
import { Users, AlertTriangle, Activity, Brain } from 'lucide-react';

// Dynamic Risk Score Calculation
// Formula: Voice (40%) + Sleep (25%) + Screen (20%) + Isolation (15%)
export const calculateRiskScore = (voice, sleep, screen, isolation) => {
    return Math.round((voice * 0.4) + (sleep * 0.25) + (screen * 0.2) + (isolation * 0.15));
};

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
        trendUp: false,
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
        metrics: { voice: 90, sleep: 95, screen: 95, isolation: 85 },
        get riskScore() { return calculateRiskScore(this.metrics.voice, this.metrics.sleep, this.metrics.screen, this.metrics.isolation) },
        riskLevel: 'High',
        lastCheckIn: '2 hours ago',
    },
    {
        id: 'USR-2024-002',
        age: 19,
        affiliation: 'City College',
        metrics: { voice: 85, sleep: 90, screen: 90, isolation: 80 },
        get riskScore() { return calculateRiskScore(this.metrics.voice, this.metrics.sleep, this.metrics.screen, this.metrics.isolation) },
        riskLevel: 'High',
        lastCheckIn: '5 hours ago',
    },
    {
        id: 'USR-2024-003',
        age: 22,
        affiliation: 'Workplace',
        metrics: { voice: 60, sleep: 70, screen: 60, isolation: 70 },
        get riskScore() { return calculateRiskScore(this.metrics.voice, this.metrics.sleep, this.metrics.screen, this.metrics.isolation) },
        riskLevel: 'Medium',
        lastCheckIn: '1 day ago',
    },
    {
        id: 'USR-2024-004',
        age: 20,
        affiliation: 'Community Group',
        metrics: { voice: 40, sleep: 50, screen: 40, isolation: 50 },
        get riskScore() { return calculateRiskScore(this.metrics.voice, this.metrics.sleep, this.metrics.screen, this.metrics.isolation) },
        riskLevel: 'Low',
        lastCheckIn: '2 days ago',
    },
    {
        id: 'USR-2024-005',
        age: 23,
        affiliation: 'Individual',
        metrics: { voice: 80, sleep: 80, screen: 70, isolation: 70 },
        get riskScore() { return calculateRiskScore(this.metrics.voice, this.metrics.sleep, this.metrics.screen, this.metrics.isolation) },
        riskLevel: 'Medium',
        lastCheckIn: '4 hours ago',
    },
    {
        id: 'USR-2024-006',
        age: 18,
        affiliation: 'City College',
        metrics: { voice: 30, sleep: 30, screen: 30, isolation: 40 },
        get riskScore() { return calculateRiskScore(this.metrics.voice, this.metrics.sleep, this.metrics.screen, this.metrics.isolation) },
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
    { name: 'Low Risk', value: 65, color: '#10b981' },
    { name: 'Medium Risk', value: 25, color: '#f59e0b' },
    { name: 'High Risk', value: 10, color: '#ef4444' },
];

export const userDetailsData = {
    'USR-2024-001': {
        id: 'USR-2024-001',
        name: 'Alex Johnson',
        age: 21,
        affiliation: 'University of Tech',
        riskLevel: 'High',
        status: 'Critical Attention Needed',
        lastCheckIn: '2 hours ago',
        aiAnalysis: 'User exhibits escalating anxiety markers in voice modulation and drastic reduction in sleep duration. High probability of academic burnout.',
        stressContext: 'Academic Pressure',
        metrics: {
            sentiment: 90, // Mapped to 'Voice' risk
            sleep: 85,
            screenTime: 78,
            isolation: 62,
            get voice() { return this.sentiment }, // Alias for calculation
            get screen() { return this.screenTime } // Alias for calculation
        },
        get riskScore() { return calculateRiskScore(this.metrics.sentiment, this.metrics.sleep, this.metrics.screenTime, this.metrics.isolation) },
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
        riskLevel: 'High',
        status: 'Monitoring Required',
        lastCheckIn: '5 hours ago',
        aiAnalysis: 'Consistent social withdrawal observed combined with negative sentiment in journal entries.',
        stressContext: 'Social Isolation',
        metrics: {
            sentiment: 85, // Adjusted to match high risk
            sleep: 90,
            screenTime: 90,
            isolation: 80,
        },
        get riskScore() { return calculateRiskScore(this.metrics.sentiment, this.metrics.sleep, this.metrics.screenTime, this.metrics.isolation) },
        interventionLog: [
            { date: '2024-02-09', type: 'AI Chat', notes: 'User reported feeling overwhelmed with exams.' },
            { date: '2024-02-07', type: 'System', notes: 'Missed scheduled check-in.' },
        ]
    },
    'default': {
        id: 'UNKNOWN',
        name: 'Unknown User',
        riskLevel: 'Low',
        status: 'Stable',
        metrics: { sentiment: 20, sleep: 20, screenTime: 30, isolation: 10 },
        get riskScore() { return calculateRiskScore(this.metrics.sentiment, this.metrics.sleep, this.metrics.screenTime, this.metrics.isolation) },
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

// Analytics Specific Data
export const analyticsGlobalRiskTrend = [
    { month: 'Sep', value: 42 },
    { month: 'Oct', value: 48 },
    { month: 'Nov', value: 55 },
    { month: 'Dec', value: 62 },
    { month: 'Jan', value: 58 },
    { month: 'Feb', value: 65 },
];

export const affiliationRiskData = [
    { name: 'University', score: 78, color: '#6366f1' },
    { name: 'Workplace', score: 62, color: '#8b5cf6' },
    { name: 'Individual', score: 45, color: '#ec4899' },
    { name: 'Community', score: 52, color: '#f43f5e' },
];

export const signalContributionData = [
    { name: 'Voice', value: 40, color: '#2dd4bf' },
    { name: 'Sleep', value: 25, color: '#3b82f6' },
    { name: 'Screen', value: 20, color: '#f59e0b' },
    { name: 'Isolation', value: 15, color: '#ef4444' },
];

export const systemActivityLogs = [
    {
        id: 'LOG-001',
        timestamp: '2024-02-12 14:30:22',
        actionType: 'Escalation',
        userId: 'USR-2024-001',
        triggerReason: 'Sudden drop in sleep duration (3h) and high voice anxiety markers.',
        performedBy: 'AI System',
        status: 'Triggered'
    },
    {
        id: 'LOG-002',
        timestamp: '2024-02-12 15:15:45',
        actionType: 'AI Action',
        userId: 'USR-2024-005',
        triggerReason: 'Evening check-in sentiment analysis score < 30%.',
        performedBy: 'AI System',
        status: 'AI Intervention Triggered'
    },
    {
        id: 'LOG-003',
        timestamp: '2024-02-12 16:00:10',
        actionType: 'Status Change',
        userId: 'USR-2024-001',
        triggerReason: 'Case reviewed by mental health professional.',
        performedBy: 'Admin (Dr. Aris)',
        status: 'Professional Assigned'
    },
    {
        id: 'LOG-004',
        timestamp: '2024-02-12 10:20:00',
        actionType: 'Resolved',
        userId: 'USR-2024-012',
        triggerReason: 'Post-intervention check-in showed stable metrics for 48h.',
        performedBy: 'Admin (Sarah C.)',
        status: 'Case Resolved'
    },
    {
        id: 'LOG-005',
        timestamp: '2024-02-12 09:45:30',
        actionType: 'Escalation',
        userId: 'USR-2024-045',
        triggerReason: 'Keywords related to self-harm detected in voice note.',
        performedBy: 'AI System',
        status: 'Critical Alert'
    },
    {
        id: 'LOG-006',
        timestamp: '2024-02-11 22:10:15',
        actionType: 'AI Action',
        userId: 'USR-2024-003',
        triggerReason: 'Social isolation metric exceeded 72h threshold.',
        performedBy: 'AI System',
        status: 'Resource Shared'
    },
    {
        id: 'LOG-007',
        timestamp: '2024-02-11 18:30:00',
        actionType: 'Status Change',
        userId: 'USR-2024-089',
        triggerReason: 'Risk level downgraded following therapist sessions.',
        performedBy: 'Admin (Dr. Aris)',
        status: 'Status Updated'
    }
];

export const timeRangeData = {
    'Last 7 Days': {
        trend: riskTrendData,
        stats: dashboardStats,
        distribution: riskDistributionData
    },
    'Last 30 Days': {
        trend: [
            { day: 'Week 1', value: 48 },
            { day: 'Week 2', value: 55 },
            { day: 'Week 3', value: 52 },
            { day: 'Week 4', value: 68 },
        ],
        stats: [
            { title: 'Total Users', value: '2,610', trend: '+8.2%', icon: Users, trendUp: true },
            { title: 'High Risk Users', value: '52', trend: '+1.5%', icon: AlertTriangle, trendUp: false },
            { title: 'AI Interventions', icon: Brain, value: '142', trend: '+12.4%', trendUp: true },
            { title: 'Avg Mood Score', icon: Activity, value: '7.1', trend: '-0.2%', trendUp: false },
        ],
        distribution: [
            { name: 'Low Risk', value: 62, color: '#10b981' },
            { name: 'Medium Risk', value: 28, color: '#f59e0b' },
            { name: 'High Risk', value: 10, color: '#ef4444' },
        ]
    },
    'Last 3 Months': {
        trend: [
            { day: 'Nov', value: 42 },
            { day: 'Dec', value: 58 },
            { day: 'Jan', value: 64 },
        ],
        stats: [
            { title: 'Total Users', value: '2,850', trend: '+15.4%', icon: Users, trendUp: true },
            { title: 'High Risk Users', value: '48', trend: '-4.2%', icon: AlertTriangle, trendUp: true },
            { title: 'AI Interventions', icon: Brain, value: '380', trend: '+22.1%', trendUp: true },
            { title: 'Avg Mood Score', icon: Activity, value: '7.4', trend: '+1.5%', trendUp: true },
        ],
        distribution: [
            { name: 'Low Risk', value: 70, color: '#10b981' },
            { name: 'Medium Risk', value: 22, color: '#f59e0b' },
            { name: 'High Risk', value: 8, color: '#ef4444' },
        ]
    }
};
