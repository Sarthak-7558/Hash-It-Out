import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const AdminDataContext = createContext();

export const AdminDataProvider = ({ children }) => {
    const [users, setUsers] = useState([]);
    const [logs, setLogs] = useState([]);
    const [alerts, setAlerts] = useState({
        totalHighRisk: 0,
        escalationsToday: 0,
        criticalUsers: []
    });

    // =========================
    // FETCH USERS + METRICS
    // =========================
    useEffect(() => {
        const fetchUsers = async () => {
            const { data, error } = await supabase
                .from('profiles')
                .select(`
                    id,
                    full_name,
                    age,
                    affiliation_type,
                    affiliation_name,
                    last_checkin,
                    wellbeing_scores (
                        composite_score,
                        risk_level,
                        mood_avg,
                        stress_avg,
                        sleep_avg,
                        sentiment_avg
                    )
                `);

            if (error) {
                console.error("Supabase error:", error);
                return;
            }

            const normalized = data.map(user => {
                const score = user.wellbeing_scores?.[0];

                return {
                    id: user.id,
                    name: user.full_name,
                    age: user.age ?? 'N/A',
                    affiliation:
                        user.affiliation_name ||
                        user.affiliation_type ||
                        'N/A',
                    lastCheckin: user.last_checkin,
                    riskScore: score?.composite_score ?? 0,
                    riskLevel:
                        score?.risk_level === 'high'
                            ? 'High'
                            : score?.risk_level === 'medium'
                                ? 'Medium'
                                : 'Low',

                    // ✅ REAL METRICS (converted 0–10 → percentage)
                    metrics: {
                        mood: score?.mood_avg ? score.mood_avg * 10 : 0,
                        stress: score?.stress_avg ? score.stress_avg * 10 : 0,
                        sleep: score?.sleep_avg ? score.sleep_avg * 10 : 0,
                        sentiment: score?.sentiment_avg ? score.sentiment_avg * 10 : 0
                    },

                    status: 'Monitoring'
                };
            });

            setUsers(normalized);

            // Compute Critical Users
            const critical = normalized
                .filter(u => u.riskScore > 85)
                .map(u => ({
                    id: u.id,
                    name: u.name,
                    issue: "High Risk Detected",
                    riskScore: u.riskScore,
                    time: "Now"
                }));

            setAlerts({
                totalHighRisk: critical.length,
                escalationsToday: 0,
                criticalUsers: critical
            });
        };

        fetchUsers();
    }, []);

    // =========================
    // FETCH INTERVENTIONS
    // =========================
    useEffect(() => {
        const fetchLogs = async () => {
            const { data, error } = await supabase
                .from('interventions')
                .select(`
                    id,
                    user_id,
                    assigned_by,
                    status,
                    notes,
                    created_at
                `)
                .order('created_at', { ascending: false });

            if (error) {
                console.error("Logs fetch error:", error);
                return;
            }

            const formatted = data.map(item => ({
                id: item.id,
                timestamp: new Date(item.created_at).toLocaleString(),
                actionType:
                    item.status === 'monitoring'
                        ? 'Escalation'
                        : item.status === 'under_review'
                            ? 'Status Change'
                            : 'AI Action',
                userId: item.user_id,
                triggerReason: item.notes,
                performedBy: item.assigned_by || 'Admin',
                status: item.status
            }));

            setLogs(formatted);
        };

        fetchLogs();
    }, []);

    // =========================
    // UPDATE STATUS (UI Only)
    // =========================
    const updateUserStatus = (userId, newStatus) => {
        setUsers(currentUsers =>
            currentUsers.map(user =>
                user.id === userId
                    ? { ...user, status: newStatus }
                    : user
            )
        );
    };

    const getHighRiskUsers = () =>
        users.filter(u => u.riskScore > 85);

    const getDashboardStats = () => {
        const totalUsers = users.length;
        const highRiskCount = users.filter(u => u.riskScore > 85).length;

        const avgScore =
            totalUsers > 0
                ? Math.round(
                    users.reduce((acc, u) => acc + u.riskScore, 0) /
                    totalUsers
                )
                : 0;

        return {
            highRiskCount,
            avgScore,
            totalUsers,
            alerts
        };
    };

    const value = {
        users,
        logs,
        alerts,
        updateUserStatus,
        getHighRiskUsers,
        getDashboardStats
    };

    return (
        <AdminDataContext.Provider value={value}>
            {children}
        </AdminDataContext.Provider>
    );
};

export const useAdminData = () => {
    const context = useContext(AdminDataContext);
    if (!context) {
        throw new Error('useAdminData must be used within an AdminDataProvider');
    }
    return context;
};