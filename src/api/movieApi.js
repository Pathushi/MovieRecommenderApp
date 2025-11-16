// src/api/movieApi.js
const BASE_URL = "http://172.20.10.3:5000"; // replace with your backend URL

export const getRecommendedMovies = async (genre, mood) => {
  try {
    const response = await fetch(`${BASE_URL}/recommend`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ genre, mood }),
    });

    if (!response.ok) {
      throw new Error("Failed to fetch movies");
    }

    const data = await response.json();
    return data.movies; // make sure your backend returns { movies: [...] }
  } catch (error) {
    console.error(error);
    return [];
  }
};
