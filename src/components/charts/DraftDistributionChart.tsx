import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { DraftRound } from "../../types/nba";

interface Props {
  data: DraftRound[];
}

const DraftDistributionChart: React.FC<Props> = ({ data }) => (
  <div className="bg-white rounded-lg shadow-md p-6">
    <h2 className="text-xl font-bold text-gray-800 mb-4">
      Draft Picks Distribution by Round
    </h2>
    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        data={[...data].sort((a, b) => a.round_number - b.round_number)}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="round_number"
          label={{ value: "Round", position: "insideBottom", offset: -5 }}
        />
        <YAxis
          label={{
            value: "Number of Picks",
            angle: -90,
            position: "insideLeft",
          }}
        />
        <Tooltip />
        <Bar dataKey="pick_count" fill="#F59E0B" name="Total Picks" />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export default DraftDistributionChart;
