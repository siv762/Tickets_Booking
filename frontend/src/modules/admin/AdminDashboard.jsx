import { useEffect, useState } from "react";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [movies, setMovies] = useState([]);
  const [wishes, setWishes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [language, setLanguage] = useState("");
  const [duration, setDuration] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("movies")) || [];
    setMovies(stored);

    const storedWishes = JSON.parse(localStorage.getItem("birthdayWishes")) || [];
    setWishes(storedWishes);
  }, []);

  const addMovie = () => {
    if (!title || !image) {
      alert("Movie name & image required");
      return;
    }

    const newMovie = {
      id: Date.now(),
      title,
      description,
      image,
      language,
      duration
    };

    const updatedMovies = [...movies, newMovie];
    localStorage.setItem("movies", JSON.stringify(updatedMovies));
    setMovies(updatedMovies);

    setTitle("");
    setDescription("");
    setImage("");
    setLanguage("");
    setDuration("");
  };

  const deleteMovie = (id) => {
    const updatedMovies = movies.filter(movie => movie.id !== id);
    localStorage.setItem("movies", JSON.stringify(updatedMovies));
    setMovies(updatedMovies);
  };

  return (
    <div className="admin-container">
      <h2>🛠 Admin Dashboard</h2>

      {/* ADD MOVIE */}
      <div className="admin-form">
        <input placeholder="Movie Title" value={title} onChange={e => setTitle(e.target.value)} />
        <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
        <input placeholder="Image URL" value={image} onChange={e => setImage(e.target.value)} />
        <input placeholder="Language" value={language} onChange={e => setLanguage(e.target.value)} />
        <input placeholder="Duration (mins)" value={duration} onChange={e => setDuration(e.target.value)} />
        <button onClick={addMovie}>Add Movie</button>
      </div>

      {/* MOVIE LIST */}
      <h3 style={{ marginTop: "30px", color: "#00c6ff" }}>🎬 Streaming Movies</h3>

      {movies.length === 0 ? (
        <p>No movies available</p>
      ) : (
        <ul className="admin-movie-list">
          {movies.map(movie => (
            <li key={movie.id}>
              <span>{movie.title}</span>
              <button className="delete-btn" onClick={() => deleteMovie(movie.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* BIRTHDAY WISHES LIST */}
      <h3 style={{ marginTop: "30px", color: "#f84464" }}>🎉 Theater Interval Birthday Wishes</h3>

      {wishes.length === 0 ? (
        <p>No birthday wishes received yet.</p>
      ) : (
        <div className="wish-grid">
          {wishes.map((wish, idx) => (
            <div key={idx} className="wish-card">
              <h4>{wish.name}</h4>
              <p className="wish-message">"{wish.message}"</p>
              <span className="wish-meta">{wish.movie} - {wish.time} ({wish.date})</span>

              {wish.mediaUrl && (
                <a
                  href={wish.mediaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="wish-media-btn"
                  style={{
                    display: 'inline-block',
                    marginTop: '15px',
                    padding: '8px 15px',
                    background: 'linear-gradient(135deg, #11998e, #38ef7d)',
                    color: '#fff',
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    borderRadius: '8px',
                    boxShadow: '0 4px 15px rgba(56, 239, 125, 0.4)'
                  }}
                >
                  ▶ Watch Attached Video / Image
                </a>
              )}
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
