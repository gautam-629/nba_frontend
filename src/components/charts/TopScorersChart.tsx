import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TopScorer } from "../../types/nba";

interface Props {
  data: TopScorer[];
}

const TopScorersChart: React.FC<Props> = ({ data }) => (
  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="team_abbreviation" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="avg_points" fill="#3B82F6" name="Avg Points" />
    </BarChart>
  </ResponsiveContainer>
);

export default TopScorersChart;
