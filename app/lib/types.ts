export interface Achievement {
  name: string;
  stars: number;
  value: number;
  target: number;
  info: string;
  completionInfo: string | null;
  village: string;
}

export interface PlayerData {
  townHallLevel: number;
  achievements: Achievement[];
}
