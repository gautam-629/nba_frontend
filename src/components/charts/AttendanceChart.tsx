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
import { Attendance } from "../../types/nba";

interface Props {
  data: Attendance[];
}

const AttendanceChart: React.FC<Props> = ({ data }) => (
  <div className="bg-white rounded-lg shadow-md p-6">
    <h2 className="text-xl font-bold text-gray-800 mb-4">
      Top 10 Games by Attendance
    </h2>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="team_name_home"
          angle={-45}
          textAnchor="end"
          height={100}
        />
        <YAxis />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const d = payload[0].payload as Attendance;
              return (
                <div className="bg-white p-3 rounded shadow-lg border">
                  <p className="font-semibold">
                    {d.team_name_home} vs {d.team_name_away}
                  </p>
                  <p className="text-sm text-gray-600">{d.game_date}</p>
                  <p className="text-sm">
                    <strong>Score:</strong> {d.pts_home} - {d.pts_away}
                  </p>
                  <p className="text-sm">
                    <strong>Attendance:</strong>{" "}
                    {d.attendance?.toLocaleString()}
                  </p>
                </div>
              );
            }
            return null;
          }}
        />
        <Bar dataKey="attendance" fill="#8B5CF6" name="Attendance" />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export default AttendanceChart;
