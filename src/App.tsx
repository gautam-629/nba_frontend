import React, { useEffect, useState } from "react";
import OverviewPage from "./pages/OverviewPage";
import TeamsPage from "./pages/TeamsPage";
import PlayersPage from "./pages/PlayersPage";
import DraftPage from "./pages/DraftPage";
import { fetchAPI } from "./utils/api";
import {
  TopScorer,
  TeamPerformance,
  PlayerCountry,
  DraftRound,
  HomeAwayStats,
  Attendance,
} from "./types/nba";
import Header from "./layout/Header";
import Tabs from "./layout/Tabs";

const App: React.FC = () => {
  const [topScorers, setTopScorers] = useState<TopScorer[]>([]);
  const [teamPerformance, setTeamPerformance] = useState<TeamPerformance[]>([]);
  const [playerCountries, setPlayerCountries] = useState<PlayerCountry[]>([]);
  const [draftDistribution, setDraftDistribution] = useState<DraftRound[]>([]);
  const [homeAwayStats, setHomeAwayStats] = useState<HomeAwayStats | null>(
    null
  );
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const [
          scorersRes,
          performanceRes,
          countriesRes,
          draftRes,
          homeAwayRes,
          attendRes,
        ] = await Promise.all([
          fetchAPI<any>("/api/analytics/top-scorers?limit=10"),
          fetchAPI<any>("/api/analytics/team-performance"),
          fetchAPI<any>("/api/analytics/player-countries"),
          fetchAPI<any>("/api/analytics/draft-picks-by-round"),
          fetchAPI<any>("/api/analytics/home-vs-away"),
          fetchAPI<any>("/api/analytics/attendance?limit=10"),
        ]);

        setTopScorers(scorersRes?.data ?? []);
        setTeamPerformance(performanceRes?.data ?? []);
        setPlayerCountries((countriesRes?.data ?? []).slice(0, 10));

        // Normalize draft distribution: group by round_number
        const draftByRound: DraftRound[] = (draftRes?.data ?? []).reduce(
          (acc: DraftRound[], item: any) => {
            const rnum = Number(item.round_number);
            const pickCount = Number(item.pick_count || 0);
            const existing = acc.find((x) => x.round_number === rnum);
            if (existing) existing.pick_count += pickCount;
            else acc.push({ round_number: rnum, pick_count: pickCount });
            return acc;
          },
          []
        );

        // Ensure sorted by round
        draftByRound.sort((a, b) => a.round_number - b.round_number);
        setDraftDistribution(draftByRound);

        setHomeAwayStats(homeAwayRes ?? null);
        setAttendance(attendRes?.data ?? []);
      } catch (err: any) {
        console.error("Error fetching data:", err);
        setError(err?.message ?? "Unknown error");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading)
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-700 text-lg font-semibold">
            Loading NBA Analytics...
          </p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-md text-center">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto p-6">
        <Header />
        <Tabs activeTab={activeTab} onChange={setActiveTab} />

        {activeTab === "overview" && (
          <OverviewPage
            topScorers={topScorers}
            playerCountries={playerCountries}
            homeAwayStats={homeAwayStats}
            attendance={attendance}
          />
        )}

        {activeTab === "teams" && (
          <TeamsPage teamPerformance={teamPerformance} />
        )}

        {activeTab === "players" && (
          <PlayersPage
            topScorers={topScorers}
            playerCountries={playerCountries}
          />
        )}

        {activeTab === "draft" && (
          <DraftPage draftDistribution={draftDistribution} />
        )}
      </div>
    </div>
  );
};

export default App;
