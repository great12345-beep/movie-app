// All movie data lives here. These films are invented for this demo.
export const movies = [
  { id: "the-last-orbit", title: "The Last Orbit", year: 2026, rating: 8.6, duration: 134,
    genres: ["Sci-Fi", "Drama"], director: "Mara Okafor", cast: ["Lena Voss", "Idris Cole"],
    overview: "Alone on a failing space station, an engineer has one orbit left to send her crew's findings home." },
  { id: "neon-harbor", title: "Neon Harbor", year: 2025, rating: 7.9, duration: 118,
    genres: ["Thriller", "Action"], director: "Kenji Arata", cast: ["Sol Reyes", "Nina Park"],
    overview: "A night courier picks up the wrong package and has until sunrise to get it across the city." },
  { id: "paper-mountains", title: "Paper Mountains", year: 2024, rating: 8.2, duration: 102,
    genres: ["Animation", "Family"], director: "Ines Duarte", cast: ["Theo Marsh", "Ava Lind"],
    overview: "A girl folds a map out of old letters and finds that the mountains on it are real." },
  { id: "red-dunes", title: "Red Dunes", year: 2023, rating: 7.4, duration: 141,
    genres: ["Adventure", "Action"], director: "Samir Haddad", cast: ["Omar Said", "Clara Weiss"],
    overview: "Two rival guides cross a desert in search of a city that appears on no chart." },
  { id: "the-quiet-forest", title: "The Quiet Forest", year: 2025, rating: 7.1, duration: 96,
    genres: ["Horror", "Thriller"], director: "Elin Strand", cast: ["Jonah Pike", "Rhea Moss"],
    overview: "A sound recordist notices that the forest goes silent every night at the same minute." },
  { id: "summer-on-pier-nine", title: "Summer on Pier Nine", year: 2024, rating: 7.7, duration: 109,
    genres: ["Romance", "Comedy"], director: "Luca Ferri", cast: ["Mia Torres", "Ben Okoro"],
    overview: "Two food-stall owners compete for the best spot on the pier and end up sharing it." },
  { id: "deep-blue-signal", title: "Deep Blue Signal", year: 2026, rating: 8.0, duration: 125,
    genres: ["Sci-Fi", "Adventure"], director: "Priya Nair", cast: ["Dana Holt", "Marco Silva"],
    overview: "A research submarine hears a message from the sea floor, written in its own call sign." },
  { id: "city-of-kites", title: "City of Kites", year: 2023, rating: 8.4, duration: 113,
    genres: ["Drama", "Family"], director: "Farah Qureshi", cast: ["Ayaan Malik", "Zoya Khan"],
    overview: "A retired kite maker takes on one last apprentice before the spring festival." },
];

// Every genre once, in alphabetical order. Set removes duplicates.
export const genres = [...new Set(movies.flatMap((m) => m.genres))].sort();

// Find one movie by its id. Returns undefined when there is no match.
export function getMovie(id) {
  return movies.find((m) => m.id === id);
}

// Other movies that share at least one genre with the given movie.
export function getSimilar(movie, limit = 4) {
  return movies
    .filter((m) => m.id !== movie.id && m.genres.some((g) => movie.genres.includes(g)))
    .slice(0, limit);
}
