import { useEffect, useState } from "react";
import MovieCard from "../../components/MovieCard/MovieCard";
import "./MovieList.css";

const MovieList = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const defaultMovies = [
      {
        id: 1,
        title: "Avengers Endgame",
        description: "Focusing on hope redefining heroism",
        duration: 181,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnXEwQlva93WuBdWDK6LlOSf4f96CB5OxToqcdkHiWBnn2p5WOjaOGKo_t6i9F-gQ2tYUp&s=10"
      },
      {
        id: 2,
        title: "Leo",
        description: "Action thriller starring Vijay",
        duration: 165,
        image:
          "https://resizing.flixster.com/-BOvYVtW6LKWOdfbFz12hVdYzGk=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2RlNzVkZjM0LWRiZmEtNGE0YS1hYTUyLTU1YzlhYjQwMzViZi5qcGc="
      }
    ];

    const storedMovies =
      JSON.parse(localStorage.getItem("movies")) || defaultMovies;

    setMovies(storedMovies);
  }, []);

  return (
    <div className="movies-container">
      <h2>🎬 Now Showing</h2>

      <div className="movies-grid">
        {movies.length === 0 ? (
          <p>No movies available</p>
        ) : (
          movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))
        )}
      </div>
    </div>
  );
};

export default MovieList;
