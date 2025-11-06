import React from "react";
import { TopScorer, PlayerCountry } from "../types/nba";

interface Props {
  topScorers: TopScorer[];
  playerCountries: PlayerCountry[];
}

const PlayersPage: React.FC<Props> = ({ topScorers, playerCountries }) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        Player Distribution by Country
      </h2>
      <div className="space-y-3">
        {playerCountries.map((country, idx) => (
          <div key={idx} className="flex items-center justify-between">
            <span className="font-medium">{country.country}</span>
            <div className="flex items-center gap-3">
              <div className="w-48 bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-600 h-3 rounded-full"
                  style={{
                    width: `${
                      (country.player_count /
                        (playerCountries[0]?.player_count || 1)) *
                      100
                    }%`,
                  }}
                ></div>
              </div>
              <span className="text-sm text-gray-600 w-12 text-right">
                {country.player_count}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        Top Scoring Teams (Latest Season)
      </h2>
      <div className="space-y-4">
        {topScorers.map((team, idx) => (
          <div
            key={idx}
            className="border-l-4 border-blue-600 pl-4 py-2 bg-gray-50 rounded"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="font-bold text-lg">
                  {team.team_city} {team.team_name}
                </p>
                <p className="text-sm text-gray-600">{team.season_year}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-blue-600">
                  {team.avg_points?.toFixed(1)}
                </p>
                <p className="text-sm text-gray-600">PPG</p>
              </div>
            </div>
            <div className="mt-2 text-sm text-gray-600">
              Record: {team.wins}W - {team.losses}L
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default PlayersPage;
