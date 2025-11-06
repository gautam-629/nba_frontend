import React from "react";
import { Trophy } from "lucide-react";

const Header: React.FC = () => (
  <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg shadow-xl p-8 mb-6 text-white">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-4xl font-bold mb-2">NBA Analytics Dashboard</h1>
        <p className="text-blue-100">Comprehensive statistics and insights</p>
      </div>
      <Trophy size={64} className="opacity-50" />
    </div>
  </div>
);

export default Header;
