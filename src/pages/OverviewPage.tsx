import React from "react";
import StatCard from "../components/StatCard";
import TopScorersChart from "../components/charts/TopScorersChart";
import PlayerCountriesChart from "../components/charts/PlayerCountriesChart";
import AttendanceChart from "../components/charts/AttendanceChart";
import { Trophy, Users, Globe, Award } from "lucide-react";
import {
  TopScorer,
  PlayerCountry,
  HomeAwayStats,
  Attendance,
} from "../types/nba";

interface Props {
  topScorers: TopScorer[];
  playerCountries: PlayerCountry[];
  homeAwayStats: HomeAwayStats | null;
  attendance: Attendance[];
}

const OverviewPage: React.FC<Props> = ({
  topScorers,
  playerCountries,
  homeAwayStats,
  attendance,
}) => (
  <>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
      <StatCard
        icon={Trophy}
        title="Home Win Rate"
        value={
          homeAwayStats
            ? `${(homeAwayStats.home_win_pct * 100).toFixed(1)}%`
            : "N/A"
        }
        subtitle={`${homeAwayStats?.home_wins || 0} wins`}
        color="blue"
      />
      <StatCard
        icon={Users}
        title="Total Games"
        value={homeAwayStats?.total_games || 0}
        subtitle="In database"
        color="green"
      />
      <StatCard
        icon={Globe}
        title="Countries"
        value={playerCountries.length}
        subtitle="Player origins"
        color="purple"
      />
      <StatCard
        icon={Award}
        title="Top Attendance"
        value={attendance[0]?.attendance?.toLocaleString() || "N/A"}
        subtitle="Peak game"
        color="orange"
      />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <TopScorersChart data={topScorers} />
      <PlayerCountriesChart data={playerCountries} />
    </div>

    <AttendanceChart data={attendance} />
  </>
);

export default OverviewPage;
