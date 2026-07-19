import { useDispatch } from "react-redux";
import { addTicket } from "../features/tickets/ticketSlice";

function MovieCard({ movie }) {
  const dispatch = useDispatch();

  return (
    <div className="movie-card">

      <div className="movie-image">
        {movie.image}
      </div>

      <h2>{movie.title}</h2>

      <p>
        <strong>Genre:</strong> {movie.genre}
      </p>

      <p>
        <strong>Duration:</strong> {movie.duration} min
      </p>

      <p>
        <strong>Age:</strong> +{movie.ageLimit}
      </p>

      <h3>${movie.price}</h3>

      <button
        onClick={() => dispatch(addTicket(movie))}
      >
        Buy Ticket
      </button>

    </div>
  );
}

export default MovieCard;