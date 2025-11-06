import React from "react";
import DraftDistributionChart from "../components/charts/DraftDistributionChart";
import { DraftRound } from "../types/nba";

interface Props {
  draftDistribution: DraftRound[];
}

const DraftPage: React.FC<Props> = ({ draftDistribution }) => (
  <div className="bg-white rounded-lg shadow-md p-6">
    <DraftDistributionChart data={draftDistribution} />

    <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
      {draftDistribution.map((round, idx) => (
        <div
          key={idx}
          className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-lg border border-yellow-200"
        >
          <p className="text-sm text-gray-600">Round {round.round_number}</p>
          <p className="text-2xl font-bold text-orange-600">
            {round.pick_count}
          </p>
          <p className="text-xs text-gray-500">total picks</p>
        </div>
      ))}
    </div>
  </div>
);

export default DraftPage;
