import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addMovie } from "../redux/movieSlice";
import { useNavigate } from "react-router-dom";
import "../styles/Form.css";

function AddMovie() {
  const [movie, setMovie] = useState({
    title: "",
    genre: "",
    rating: "",
    year: "",
    poster: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ✅ Prevent double submit using async/await
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Optional: basic validation
    if (!movie.title.trim() || !movie.genre.trim() || !movie.year.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      await dispatch(addMovie(movie));
      alert("🎬 Movie added successfully!");
      navigate("/");
    } catch (error) {
      console.error("Error adding movie:", error);
      alert("Failed to add movie. Please try again.");
    }
  };

  return (
    <div className="form">
      <h2>Add Movie</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={movie.title}
          onChange={(e) => setMovie({ ...movie, title: e.target.value })}
          required
        />
        <input
          placeholder="Genre"
          value={movie.genre}
          onChange={(e) => setMovie({ ...movie, genre: e.target.value })}
          required
        />
        <input
          placeholder="Rating"
          value={movie.rating}
          onChange={(e) => setMovie({ ...movie, rating: e.target.value })}
        />
        <input
          placeholder="Year"
          value={movie.year}
          onChange={(e) => setMovie({ ...movie, year: e.target.value })}
          required
        />
        <input
          placeholder="Poster URL"
          value={movie.poster}
          onChange={(e) => setMovie({ ...movie, poster: e.target.value })}
        />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddMovie;
