import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
} from "react";
import { supabase } from "../lib/supabase";

const HRDataContext = createContext();

export const HRDataProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);

  // 🔥 HARDCODE YOUR ORGANIZATION ID HERE
  const ORGANIZATION_ID = "7c1e7bec-6c84-4f29-af1d-ca2347eaf4eb";

  const [rawProfiles, setRawProfiles] = useState([]);
  const [rawTeams, setRawTeams] = useState([]);
  const [rawHistory, setRawHistory] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch employees
        const { data: profiles } = await supabase
          .from("profiles")
          .select(
            `
            id,
            full_name,
            age,
            team_id,
            wellbeing_scores (
              composite_score,
              risk_level,
              mood_avg,
              stress_avg,
              sleep_avg,
              sentiment_avg
            )
          `,
          )
          .eq("organization_id", ORGANIZATION_ID)
          .eq("role", "USER");

        // Fetch teams
        const { data: teams } = await supabase
          .from("teams")
          .select("*")
          .eq("organization_id", ORGANIZATION_ID);

        // Fetch user history for trend
        const userIds = (profiles || []).map((p) => p.id);
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        let history = [];
        if (userIds.length > 0) {
          const { data: historyData } = await supabase
            .from("user_risk_history")
            .select("*")
            .in("user_id", userIds)
            .gte("recorded_at", sevenDaysAgo.toISOString());
          history = historyData || [];
        }

        setRawProfiles(profiles || []);
        setRawTeams(teams || []);
        setRawHistory(history);
      } catch (err) {
        console.error("HR fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = useMemo(() => {
    if (!rawProfiles.length) {
      return {
        organizationBurnoutIndex: 0,
        totalTeams: rawTeams.length,
        totalEmployees: 0,
        highRiskTeamsCount: 0,
        teams: rawTeams.map((t) => ({ ...t, burnoutIndex: 0 })),
        riskDistribution: { Stable: 0, Moderate: 0, High: 0 },
        trendData: [],
      };
    }

    const getScore = (profile) =>
      profile.wellbeing_scores?.[0]?.composite_score ?? 0;

    const scores = rawProfiles.map(getScore);
    const orgBurnoutIndex =
      scores.reduce((a, b) => a + b, 0) / rawProfiles.length;

    const riskDistribution = rawProfiles.reduce(
      (acc, p) => {
        const score = getScore(p);
        if (score > 70) acc.High++;
        else if (score >= 40) acc.Moderate++;
        else acc.Stable++;
        return acc;
      },
      { Stable: 0, Moderate: 0, High: 0 },
    );

    // Team Calculations
    const teamMetrics = rawTeams.map((team) => {
      const members = rawProfiles.filter((p) => p.team_id === team.id);
      const teamScores = members.map(getScore);
      const avgScore =
        teamScores.length > 0
          ? teamScores.reduce((a, b) => a + b, 0) / teamScores.length
          : 0;

      return {
        ...team,
        burnoutIndex: Math.round(avgScore),
      };
    });

    const highRiskTeamsCount = teamMetrics.filter(
      (t) => t.burnoutIndex > 70,
    ).length;

    // 7-Day Trend
    const trendMap = {};
    rawHistory.forEach((record) => {
      const date = record.recorded_at.split("T")[0];
      if (!trendMap[date]) trendMap[date] = { sum: 0, count: 0 };
      trendMap[date].sum += record.risk_score;
      trendMap[date].count += 1;
    });

    const trendData = Object.keys(trendMap)
      .sort()
      .map((date) => ({
        date,
        avgRisk: Math.round(trendMap[date].sum / trendMap[date].count),
      }));

    return {
      organizationBurnoutIndex: Math.round(orgBurnoutIndex),
      totalTeams: rawTeams.length,
      totalEmployees: rawProfiles.length,
      highRiskTeamsCount,
      teams: teamMetrics,
      riskDistribution,
      trendData,
    };
  }, [rawProfiles, rawTeams, rawHistory]);

  return (
    <HRDataContext.Provider value={{ loading, rawProfiles, ...stats }}>
      {children}
    </HRDataContext.Provider>
  );
};

export const useHRData = () => useContext(HRDataContext);
