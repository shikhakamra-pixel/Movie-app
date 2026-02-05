import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <img
        src={
          movie.primaryImage?.url ||
          "https://via.placeholder.com/200x300?text=No+Image"
        }
        alt={movie.primaryTitle}
      />

      <h3>{movie.primaryTitle}</h3>

      <p className="rating">⭐ {movie.rating?.aggregateRating || "N/A"}</p>

      <p className="year">{movie.startYear || "Year unknown"}</p>

      <p className="plot">
        {movie.plot
          ? movie.plot.slice(0, 90) + "..."
          : "No description available"}
      </p>
    </div>
  );
};

// Prevent unnecessary re-renders
export default React.memo(MovieCard);
