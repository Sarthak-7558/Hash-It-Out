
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
