import { Heart, Clock, Plus } from "lucide-react";

const MoreMenu = ({
  movie,
  favorites,
  toggleFavorite,
  toggleWatchLater,
  addToPlaylist,
  onClose
}) => {
  return (
    <div className="absolute right-0 mt-2 w-48 bg-gray-900 rounded-lg shadow-xl border border-gray-800 z-50 overflow-hidden">
      <button
        onClick={() => {
          toggleFavorite(movie);
          onClose();
        }}
        className="w-full px-4 py-3 text-left text-white hover:bg-gray-800 flex items-center gap-3 transition"
      >
        <Heart
          size={18}
          className={
            favorites.find(m => m.id === movie.id)
              ? "fill-red-500 text-red-500"
              : ""
          }
        />
        {favorites.find(m => m.id === movie.id)
          ? "Remove from Favorites"
          : "Add to Favorites"}
      </button>

      <button
        onClick={() => {
          toggleWatchLater(movie);
          onClose();
        }}
        className="w-full px-4 py-3 text-left text-white hover:bg-gray-800 flex items-center gap-3 transition"
      >
        <Clock size={18} />
        Watch Later
      </button>

      <button
        onClick={() => {
          addToPlaylist(movie, "My Playlist");
          onClose();
        }}
        className="w-full px-4 py-3 text-left text-white hover:bg-gray-800 flex items-center gap-3 transition"
      >
        <Plus size={18} />
        Add to Playlist
      </button>
    </div>
  );
};

export default MoreMenu;
