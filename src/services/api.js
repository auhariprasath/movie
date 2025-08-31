const API_KEY = "00979ff017c6ee8383d2de0ed1cde5ae";
const BASE_URL = "https://api.themoviedb.org/3"; // fixed

export const getPopularMovie = async () => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`);
  if (!response.ok) throw new Error("Failed to fetch popular movies");
  const data = await response.json();
  return data.results; 
};

export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=1`
  );
  if (!response.ok) throw new Error("Failed to search movies");
  const data = await response.json();
  return data.results; 
};
