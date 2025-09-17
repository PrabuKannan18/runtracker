export interface RunPoint {
lat: number;
lon: number;
timestamp: number; // ms since epoch
}


export interface Run {
id: string;
date: string; // ISO
durationMs: number;
distanceKm: number;
avgPaceSecPerKm?: number;
points?: RunPoint[];
}