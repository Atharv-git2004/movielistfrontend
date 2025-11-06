import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovies, deleteMovie } from "../redux/movieSlice";
import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="home">
      <h1>🎬 Movie List</h1>
      <Link className="add-btn" to="/add">➕ Add Movie</Link>
      <div className="movie-list">
        {list.map((m) => (
          <div key={m.id} className="movie-card">
            <img src={m.poster} alt={m.title} />
            <h3>{m.title}</h3>
            <p>{m.genre}</p>
            <p>⭐ {m.rating}</p>
            <p>📅 {m.year}</p>
            <div className="btns">
              <Link className="edit-btn" to={`/edit/${m.id}`}>✏️ Edit</Link>
              <button className="delete-btn" onClick={() => dispatch(deleteMovie(m.id))}>🗑️ Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Home;

