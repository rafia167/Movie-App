import { Home, TrendingUp, Heart, Download } from "lucide-react";

const Sidebar = ({ activeSection, setActiveSection, favorites, downloads }) => (
  <div className="w-64 fixed left-0 top-0 h-screen bg-black border-r border-gray-800 p-6">
    <button onClick={() => setActiveSection("browse")}><Home /> Browse</button>
    <button onClick={() => setActiveSection("favorites")}>
      <Heart /> Favorites ({favorites.length})
    </button>
    <button onClick={() => setActiveSection("downloads")}>
      <Download /> Downloads ({downloads.length})
    </button>
  </div>
);

export default Sidebar;
