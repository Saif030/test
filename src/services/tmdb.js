const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_BASE = 'https://image.tmdb.org/t/p/w500';

const token = () => import.meta.env.VITE_TMDB_API_KEY;

async function fetchJSON(url) {
  const headers = { Authorization: `Bearer ${token()}` };
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`TMDB error: ${res.status}`);
  return res.json();
}

export async function searchMovies(query) {
  const data = await fetchJSON(
    `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}&language=en-US&page=1&include_adult=false`
  );
  return data.results;
}

export async function getMovie(id) {
  return fetchJSON(
    `${BASE_URL}/movie/${id}?language=en-US&append_to_response=credits`
  );
}

export async function getSimilarMovies(id) {
  const data = await fetchJSON(
    `${BASE_URL}/movie/${id}/similar?language=en-US&page=1`
  );
  return data.results;
}

export async function getRecommendations(id) {
  const data = await fetchJSON(
    `${BASE_URL}/movie/${id}/recommendations?language=en-US&page=1`
  );
  return data.results;
}

export async function getGenres() {
  const data = await fetchJSON(
    `${BASE_URL}/genre/movie/list?language=en-US`
  );
  return data.genres;
}

export async function discoverByGenre(genreId) {
  const data = await fetchJSON(
    `${BASE_URL}/discover/movie?with_genres=${genreId}&language=en-US&sort_by=vote_average.desc&vote_count.gte=100&page=1`
  );
  return data.results;
}

export async function getPopular() {
  const data = await fetchJSON(`${BASE_URL}/movie/popular?language=en-US&page=1`);
  return data.results;
}

export async function getTopRated() {
  const data = await fetchJSON(`${BASE_URL}/movie/top_rated?language=en-US&page=1`);
  return data.results;
}

export async function getNowPlaying() {
  const data = await fetchJSON(`${BASE_URL}/movie/now_playing?language=en-US&page=1`);
  return data.results;
}

export async function getUpcoming() {
  const data = await fetchJSON(`${BASE_URL}/movie/upcoming?language=en-US&page=1`);
  return data.results;
}

export function posterUrl(path) {
  return path ? `${IMG_BASE}${path}` : null;
}
