import React from "react";
import TeamPerformanceChart from "../components/charts/TeamPerformanceChart";
import { TeamPerformance } from "../types/nba";

interface Props {
  teamPerformance: TeamPerformance[];
}

const TeamsPage: React.FC<Props> = ({ teamPerformance }) => (
  <div className="bg-white rounded-lg shadow-md p-6">
    <TeamPerformanceChart data={teamPerformance.slice(0, 200)} />

    <div className="mt-6 overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left">Team</th>
            <th className="px-4 py-2 text-left">Season</th>
            <th className="px-4 py-2 text-right">Wins</th>
            <th className="px-4 py-2 text-right">Losses</th>
            <th className="px-4 py-2 text-right">Win %</th>
            <th className="px-4 py-2 text-right">Avg Points</th>
          </tr>
        </thead>
        <tbody>
          {teamPerformance.slice(0, 50).map((team, idx) => (
            <tr key={idx} className="border-b hover:bg-gray-50">
              <td className="px-4 py-2 font-semibold">
                {team.team_abbreviation}
              </td>
              <td className="px-4 py-2">{team.season_year}</td>
              <td className="px-4 py-2 text-right">{team.wins}</td>
              <td className="px-4 py-2 text-right">{team.losses}</td>
              <td className="px-4 py-2 text-right">
                {(team.win_percentage * 100).toFixed(1)}%
              </td>
              <td className="px-4 py-2 text-right">
                {team.avg_points?.toFixed(1)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default TeamsPage;
