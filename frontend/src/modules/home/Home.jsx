import "./Home.css";

const upcomingMovies = [
  {
    title: "Leo",
    poster: "https://resizing.flixster.com/-BOvYVtW6LKWOdfbFz12hVdYzGk=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2RlNzVkZjM0LWRiZmEtNGE0YS1hYTUyLTU1YzlhYjQwMzViZi5qcGc=",
    trailer: "https://www.youtube.com/embed/Po3jStA673E"
  },
  {
    title: "Jailer",
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/c/cb/Jailer_2023_Tamil_film_poster.jpg/250px-Jailer_2023_Tamil_film_poster.jpg",
    trailer: "https://www.youtube.com/embed/Y5BeWdODPqo"
  }
];

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <h1>🎬 Book Your Movie Tickets</h1>
        <p>Latest Movies • Trailers • Shows</p>
      </div>

      <h2 className="section-title">🔥 Recommended Movies</h2>

      <div className="movie-scroll-container">
        {upcomingMovies.map((movie, index) => (
          <div className="movie-card-compact" key={index}>
            <img src={movie.poster} alt={movie.title} />
            <h3>{movie.title}</h3>
            <p>Action / Thriller</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
