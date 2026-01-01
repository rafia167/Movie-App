import { X } from "lucide-react";

const VideoPlayer = ({ movie, onClose }) => (
  <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center">
    <button onClick={onClose} className="absolute top-4 right-4 bg-red-600 p-2 rounded-full">
      <X size={28} />
    </button>

    <iframe
      src={movie.videoUrl}
      className="w-full max-w-6xl aspect-video"
      allowFullScreen
      frameBorder="0"
    />
  </div>
);

export default VideoPlayer;
