import { useNavigate } from "react-router-dom";

function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/movie/${movie.imdbID}`)}
      className="border rounded-lg shadow hover:scale-105 transition cursor-pointer p-2 text-center"
    >
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/150"
        }
        alt={movie.Title}
        className="w-full h-64 object-cover rounded"
      />
      <h3 className="mt-2 font-semibold">{movie.Title}</h3>
      <p className="text-gray-600">{movie.Year}</p>
    </div>
  );
}

export default MovieCard;
