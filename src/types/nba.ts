export interface TopScorer {
  team_abbreviation: string;
  team_city: string;
  team_name: string;
  season_year: string;
  avg_points: number;
  wins: number;
  losses: number;
}

export interface TeamPerformance {
  team_abbreviation: string;
  season_year: string;
  wins: number;
  losses: number;
  win_percentage: number;
  avg_points: number;
}

export interface PlayerCountry {
  country: string;
  player_count: number;
}

export interface DraftRound {
  round_number: number;
  pick_count: number;
}

export interface HomeAwayStats {
  home_win_pct: number;
  home_wins: number;
  total_games: number;
}

export interface Attendance {
  team_name_home: string;
  team_name_away: string;
  attendance: number;
  game_date: string;
  pts_home: number;
  pts_away: number;
}

export interface ApiResponse<T> {
  data: T;
}
