import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { riskMonitoringData, systemActivityLogs, criticalAlertsData, userDetailsData } from '../lib/mockData';

const AdminDataContext = createContext();

export const AdminDataProvider = ({ children }) => {
    // Merge names from userDetailsData into the users state
    const initialUsers = riskMonitoringData.map(user => ({
        ...user,
        name: userDetailsData[user.id]?.name || `User ${user.id.split('-')[2]}`
    }));

    const [users, setUsers] = useState(initialUsers);
    const [logs, setLogs] = useState(systemActivityLogs);
    const [alerts, setAlerts] = useState(criticalAlertsData);

    // Simulation Loop (Moved from AdminDashboard to Context)
    useEffect(() => {
        const interval = setInterval(() => {
            setUsers(currentUsers => {
                const randomIndex = Math.floor(Math.random() * currentUsers.length);
                const user = { ...currentUsers[randomIndex] };

                // Random drift ±2 to ±5
                const drift = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 4) + 2);
                const oldScore = user.riskScore;
                user.riskScore = Math.max(0, Math.min(100, user.riskScore + drift));

                // Update Risk Level
                user.riskLevel = user.riskScore > 85 ? 'High' : user.riskScore > 65 ? 'Medium' : 'Low';

                // Log generation on threshold crossing
                if (oldScore <= 85 && user.riskScore > 85) {
                    const newLog = {
                        id: `SIM-${Date.now()}`,
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        actionType: 'Escalation',
                        userId: user.id,
                        triggerReason: 'Significant risk score elevation detected via behavioral drift.',
                        performedBy: 'AI Monitor',
                        status: 'Alert Sent'
                    };
                    setLogs(prev => [newLog, ...prev]);
                    setAlerts(prev => ({ ...prev, totalHighRisk: prev.totalHighRisk + 1 }));
                } else if (oldScore <= 65 && user.riskScore > 65) {
                    const newLog = {
                        id: `SIM-${Date.now()}`,
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        actionType: 'AI Action',
                        userId: user.id,
                        triggerReason: 'User transitioned to Medium Risk; initiating periodic check-in.',
                        performedBy: 'AI Assistant',
                        status: 'Notification Sent'
                    };
                    setLogs(prev => [newLog, ...prev]);
                }

                const newList = [...currentUsers];
                newList[randomIndex] = user;
                return newList;
            });
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    const updateUserStatus = (userId, newStatus) => {
        setUsers(currentUsers => {
            return currentUsers.map(user => {
                if (user.id === userId) {
                    const updatedUser = { ...user, status: newStatus };

                    // Add manual log entry
                    const newLog = {
                        id: `MANUAL-${Date.now()}`,
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        actionType: 'Status Change',
                        userId: userId,
                        triggerReason: `Administrative status update to: ${newStatus}`,
                        performedBy: 'Admin',
                        status: 'Updated'
                    };
                    setLogs(prev => [newLog, ...prev]);

                    return updatedUser;
                }
                return user;
            });
        });
    };

    const addLogEntry = (entry) => {
        const newLog = {
            id: `LOG-${Date.now()}`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            ...entry
        };
        setLogs(prev => [newLog, ...prev]);
    };

    const getHighRiskUsers = () => users.filter(u => u.riskScore > 85);

    const getDashboardStats = () => {
        const highRiskCount = users.filter(u => u.riskScore > 85).length;
        const avgScore = Math.round(users.reduce((acc, u) => acc + u.riskScore, 0) / users.length);

        return {
            highRiskCount,
            avgScore,
            totalUsers: users.length,
            alerts: alerts
        };
    };

    const value = {
        users,
        logs,
        alerts,
        updateUserStatus,
        addLogEntry,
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
