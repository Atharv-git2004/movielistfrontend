import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateMovie, fetchMovies } from "../redux/movieSlice";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/Form.css";

function EditMovie() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list } = useSelector((state) => state.movies);
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    if (!list.length) dispatch(fetchMovies());
    const found = list.find((m) => String(m.id) === String(id));
    if (found) setMovie(found);
  }, [dispatch, list, id]);

  if (!movie) return <p>Loading...</p>;

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateMovie(movie));
    navigate("/");
  };

  return (
    <div className="form">
      <h2>Edit Movie</h2>
      <form onSubmit={handleSubmit}>
        <input value={movie.title} onChange={(e) => setMovie({ ...movie, title: e.target.value })} />
        <input value={movie.genre} onChange={(e) => setMovie({ ...movie, genre: e.target.value })} />
        <input value={movie.rating} onChange={(e) => setMovie({ ...movie, rating: e.target.value })} />
        <input value={movie.year} onChange={(e) => setMovie({ ...movie, year: e.target.value })} />
        <input value={movie.poster} onChange={(e) => setMovie({ ...movie, poster: e.target.value })} />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}
export default EditMovie;
