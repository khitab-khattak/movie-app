import { useEffect, useState } from "react";
import "./App.css";
import Search from "./components/Search";
import MovieSection from "./components/MovieSection";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [bollywood, setBollywood] = useState([]);
  const [hollywood, setHollywood] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // 🔍 Fetch movies by endpoint
  const fetchMovies = async (endpoint, setter) => {
    try {
      const response = await fetch(endpoint, API_OPTIONS);
      const data = await response.json();
      setter(data.results || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  // 🧠 Fetch categories
  useEffect(() => {
    fetchMovies(`${API_BASE_URL}/trending/movie/week`, setTrending);
    fetchMovies(`${API_BASE_URL}/movie/popular`, setPopular);
    // Bollywood (Hindi-language)
    fetchMovies(`${API_BASE_URL}/discover/movie?with_original_language=hi`, setBollywood);
    // Hollywood (English-language)
    fetchMovies(`${API_BASE_URL}/discover/movie?with_original_language=en`, setHollywood);
  }, []);

  // 🔍 Live search
  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (searchTerm.trim() === "") {
        setSearchResults([]);
        return;
      }

      try {
        setIsLoading(true);
        setErrorMessage("");

        const endpoint = `${API_BASE_URL}/search/movie?query=${encodeURIComponent(searchTerm)}`;
        const response = await fetch(endpoint, API_OPTIONS);
        const data = await response.json();

        if (data.results && data.results.length > 0) {
          setSearchResults(data.results);
        } else {
          setErrorMessage("No movies found.");
          setSearchResults([]);
        }
      } catch (error) {
        console.error("Error fetching search results:", error);
        setErrorMessage("Error fetching search results. Try again later.");
      } finally {
        setIsLoading(false);
      }
    }, 600);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  return (
    <main className="min-h-screen bg-[url('/src/assets/BG.png')] bg-cover bg-center text-white">
      <title>MovieApp</title>
      <div className="pattern">
        <div className="wrapper p-8">
          <header className="text-center mb-8">
            <img src="./hero.png" alt="Hero Banner" className="mx-auto mb-4" />
            <h1 className="text-[56px] leading-[60px] font-bold tracking-[-0.01em] text-center font-dm-sans">
              Find <span className="text-gradient">Movies</span> You'll Enjoy
              Without the Hassle
            </h1>
          </header>

          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

          {/* Show search results if user is typing */}
          {searchTerm ? (
            <section className="mt-10">
              <h2 className="text-2xl font-semibold mb-4">
                Results for “{searchTerm}”
              </h2>
              {isLoading && <p>Loading...</p>}
              {errorMessage && <p className="text-red-500">{errorMessage}</p>}
              {!isLoading && !errorMessage && (
                <MovieSection movies={searchResults} />
              )}
            </section>
          ) : (
            <>
              <MovieSection title="🔥 Trending" movies={trending} />
              <MovieSection title="⭐ Popular" movies={popular} />
              <MovieSection title="🎬 Bollywood" movies={bollywood} />
              <MovieSection title="🎥 Hollywood" movies={hollywood} />
            </>
          )}
        </div>
      </div>
    </main>
  );
}
