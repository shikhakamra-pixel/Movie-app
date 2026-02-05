import React, { useState, useCallback, useMemo } from "react";
import axios from "axios";
import { AiOutlineSearch } from "react-icons/ai";
import MovieCard from "./MovieCard";
import "./MovieApp.css";

const MovieApp = () => {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  // useCallback → function memoized
  const handleSearchSubmit = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://api.imdbapi.dev/titles");
      setMovies(response.data.titles);
    } catch (error) {
      console.log("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  }, []); // no dependency → same function always

  // useMemo → filtered list memoized
  const filteredMovies = useMemo(() => {
    return movies.filter((movie) =>
      movie.primaryTitle?.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [movies, searchQuery]);

  return (
    <div className="app">
      <h1>MovieHouse</h1>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search Movies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />

        <button onClick={handleSearchSubmit} className="search-button">
          <AiOutlineSearch />
        </button>
      </div>

      {/* Loader */}
      {loading && <p className="loading">Loading movies...</p>}

      {/* Movie List */}
      <div className="movie-list">
        {filteredMovies.length > 0
          ? filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))
          : !loading && <p className="no-results">No movies found</p>}
      </div>
    </div>
  );
};

export default MovieApp;
