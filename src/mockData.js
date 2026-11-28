export const leagues = [
  { id: 1, name: "Ligue 1", country: "France", clubs: 18, season: "2026/2027" },
  { id: 2, name: "Premier League", country: "Angleterre", clubs: 20, season: "2026/2027" },
  { id: 3, name: "La Liga", country: "Espagne", clubs: 20, season: "2026/2027" },
  { id: 4, name: "Serie A", country: "Italie", clubs: 20, season: "2026/2027" },
];

export const clubs = [
  { id: 1, name: "Paris Saint-Germain", league: "Ligue 1", city: "Paris", players: 27 },
  { id: 2, name: "Olympique de Marseille", league: "Ligue 1", city: "Marseille", players: 25 },
  { id: 3, name: "Arsenal", league: "Premier League", city: "Londres", players: 28 },
  { id: 4, name: "Manchester City", league: "Premier League", city: "Manchester", players: 26 },
  { id: 5, name: "Real Madrid", league: "La Liga", city: "Madrid", players: 29 },
  { id: 6, name: "FC Barcelone", league: "La Liga", city: "Barcelone", players: 27 },
];

export const players = [
  { id: 1, name: "Kylian Mbappé", club: "Real Madrid", position: "Attaquant", number: 9 },
  { id: 2, name: "Jude Bellingham", club: "Real Madrid", position: "Milieu", number: 5 },
  { id: 3, name: "Rodri", club: "Manchester City", position: "Milieu", number: 16 },
  { id: 4, name: "Bukayo Saka", club: "Arsenal", position: "Ailier", number: 7 },
  { id: 5, name: "Ousmane Dembélé", club: "Paris Saint-Germain", position: "Ailier", number: 10 },
  { id: 6, name: "Robert Lewandowski", club: "FC Barcelone", position: "Attaquant", number: 9 },
];

export const matches = [
  {
    id: 1,
    league: "Ligue 1",
    home: "Paris Saint-Germain",
    away: "Olympique de Marseille",
    date: "12 sept. 2026",
    score: "3 - 1",
    status: "Terminé",
  },
  {
    id: 2,
    league: "Premier League",
    home: "Arsenal",
    away: "Manchester City",
    date: "15 sept. 2026",
    score: "2 - 2",
    status: "Terminé",
  },
  {
    id: 3,
    league: "La Liga",
    home: "Real Madrid",
    away: "FC Barcelone",
    date: "20 sept. 2026",
    score: "–",
    status: "À venir",
  },
  {
    id: 4,
    league: "Serie A",
    home: "Inter Milan",
    away: "Juventus",
    date: "24 sept. 2026",
    score: "–",
    status: "À venir",
  },
];
