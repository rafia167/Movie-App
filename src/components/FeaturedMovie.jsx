import { Play } from "lucide-react";

const FeaturedMovie = ({ movie, playMovie }) => {
  if (!movie) return null;

  return (
    <div className="relative h-96 mb-10">
      <img src={movie.backdrop} className="w-full h-full object-cover rounded-xl" />
      <button
        onClick={() => playMovie(movie)}
        className="absolute bottom-8 left-8 bg-red-600 px-6 py-3 rounded-lg text-white flex gap-2"
      >
        <Play fill="white" /> Watch Now
      </button>
    </div>
  );
};

export default FeaturedMovie;
