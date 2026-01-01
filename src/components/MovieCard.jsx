import { Play, Star } from "lucide-react";

const MovieCard = ({ movie, playMovie }) => (
  <div onClick={() => playMovie(movie)} className="cursor-pointer">
    <img src={movie.image} className="rounded-lg h-96 w-full object-cover" />
    <h4 className="text-white mt-2">{movie.title}</h4>
    <div className="flex items-center gap-2 text-gray-400 text-sm">
      <Star size={14} className="text-yellow-500 fill-yellow-500" />
      {movie.rating.toFixed(1)}
    </div>
  </div>
);

export default MovieCard;
