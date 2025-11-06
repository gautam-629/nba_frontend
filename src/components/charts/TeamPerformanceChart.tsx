import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TeamPerformance } from "../../types/nba";

interface Props {
  data: TeamPerformance[];
}

const TeamPerformanceChart: React.FC<Props> = ({ data }) => (
  <div className="bg-white rounded-lg shadow-md p-6">
    <h2 className="text-xl font-bold text-gray-800 mb-4">
      Team Performance Trends
    </h2>
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="season_year" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey="win_percentage"
          stroke="#3B82F6"
          name="Win %"
        />
        <Line
          type="monotone"
          dataKey="avg_points"
          stroke="#10B981"
          name="Avg Points"
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default TeamPerformanceChart;
