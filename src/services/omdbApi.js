import axios from "axios";

const apiKey = "fdb046fd"; 
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = (query) => {
  return axios.get(`${BASE_URL}?apikey=${apiKey}&s=${query}`);
};

export const getMovieDetails = (imdbID) => {
  return axios.get(`${BASE_URL}?apikey=${apiKey}&i=${imdbID}&plot=full`);
};
