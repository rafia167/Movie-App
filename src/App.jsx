import React, { useState, useEffect } from 'react';
import { Search, Bell, ChevronRight, Play, Download, MoreVertical, Heart, Clock, Plus, Home, TrendingUp, Users, Video, Star, PlaySquare, DownloadCloud, X, Eye, EyeOff, Mail, Lock, Trash2, Menu, List } from 'lucide-react';

const MovieApp = () => {
  const [movies, setMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [continueWatching, setContinueWatching] = useState(() => {
    try {
      const saved = window.localStorage?.getItem('continueWatching');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [recommended, setRecommended] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = window.localStorage?.getItem('favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [watchLater, setWatchLater] = useState(() => {
    try {
      const saved = window.localStorage?.getItem('watchLater');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [downloads, setDownloads] = useState(() => {
    try {
      const saved = window.localStorage?.getItem('downloads');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [playlists, setPlaylists] = useState(() => {
    try {
      const saved = window.localStorage?.getItem('playlists');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [following, setFollowing] = useState([]);
  const [creators] = useState([
    { id: 1, name: "Hafiba S", avatar: "H", followers: 1200 },
    { id: 2, name: "NAILA_R", avatar: "N", followers: 850 },
    { id: 3, name: "YoRo_J", avatar: "Y", followers: 2300 },
    { id: 4, name: "Mamamda_B", avatar: "M", followers: 1500 },
    { id: 5, name: "JessiBel_J", avatar: "J", followers: 980 },
    { id: 6, name: "DnalD_H", avatar: "D", followers: 1750 }
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('browse');
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(null);
  const [showAllContinue, setShowAllContinue] = useState(false);
  const [showAllRecommended, setShowAllRecommended] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);

  const API_KEY = '3151858edb9cce87b10370ad283fa62b';
  const BEARER_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMTUxODU4ZWRiOWNjZTg3YjEwMzcwYWQyODNmYTYyYiIsIm5iZiI6MTc2NjU1NDI4Ny4yMDgsInN1YiI6IjY5NGI3YWFmN2Q5ODk3MzY2YzhlYzU0MCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.TXmb4XXnN5Jk8oValHjPlQAi58J6nHnyPpCt2QFVCyI';
  const BASE_URL = 'https://api.themoviedb.org/3';
  const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
  const BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/w1280';

  useEffect(() => {
    fetchMovies();
    fetchTrendingMovies();
  }, []);

  useEffect(() => {
    try {
      window.localStorage?.setItem('favorites', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage?.setItem('downloads', JSON.stringify(downloads));
    } catch {}
  }, [downloads]);

  useEffect(() => {
    try {
      window.localStorage?.setItem('continueWatching', JSON.stringify(continueWatching));
    } catch {}
  }, [continueWatching]);

  useEffect(() => {
    try {
      window.localStorage?.setItem('watchLater', JSON.stringify(watchLater));
    } catch {}
  }, [watchLater]);

  useEffect(() => {
    try {
      window.localStorage?.setItem('playlists', JSON.stringify(playlists));
    } catch {}
  }, [playlists]);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${BEARER_TOKEN}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          }
        }
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.results) {
        const formattedMovies = data.results.map(movie => ({
          id: movie.id,
          title: movie.title,
          description: movie.overview,
          image: movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image',
          backdrop: movie.backdrop_path ? `${BACKDROP_BASE_URL}${movie.backdrop_path}` : 'https://via.placeholder.com/1280x720?text=No+Image',
          rating: movie.vote_average || 0,
          duration: "2h 15m",
          genre: ["Action", "Drama"],
          progress: 0,
          releaseDate: movie.release_date,
          videoUrl: null
        }));

        setMovies(formattedMovies);
        setRecommended(formattedMovies);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching movies:', error);
      setLoading(false);
    }
  };

  const fetchTrendingMovies = async () => {
    try {
      const response = await fetch(
        `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${BEARER_TOKEN}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          }
        }
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.results) {
        const formattedMovies = data.results.map(movie => ({
          id: movie.id,
          title: movie.title,
          description: movie.overview,
          image: movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image',
          backdrop: movie.backdrop_path ? `${BACKDROP_BASE_URL}${movie.backdrop_path}` : 'https://via.placeholder.com/1280x720?text=No+Image',
          rating: movie.vote_average || 0,
          duration: "2h 15m",
          genre: ["Action", "Drama"],
          progress: 0,
          releaseDate: movie.release_date,
          videoUrl: null
        }));

        setTrendingMovies(formattedMovies);
      }
    } catch (error) {
      console.error('Error fetching trending movies:', error);
    }
  };

  const searchMovies = async (query) => {
    if (!query.trim()) {
      fetchMovies();
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=1`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${BEARER_TOKEN}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          }
        }
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.results) {
        const formattedMovies = data.results.map(movie => ({
          id: movie.id,
          title: movie.title,
          description: movie.overview,
          image: movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image',
          backdrop: movie.backdrop_path ? `${BACKDROP_BASE_URL}${movie.backdrop_path}` : 'https://via.placeholder.com/1280x720?text=No+Image',
          rating: movie.vote_average || 0,
          duration: "2h 15m",
          genre: ["Action", "Drama"],
          progress: 0,
          releaseDate: movie.release_date,
          videoUrl: null
        }));

        setMovies(formattedMovies);
        setRecommended(formattedMovies);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error searching movies:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery.trim()) {
        searchMovies(searchQuery);
      } else {
        fetchMovies();
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const fetchMovieTrailer = async (movieId) => {
    try {
      const response = await fetch(
        `${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${BEARER_TOKEN}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          }
        }
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      const trailer = data.results.find(video => 
        video.type === 'Trailer' && video.site === 'YouTube'
      );
      
      if (trailer) {
        return `https://www.youtube.com/embed/${trailer.key}`;
      }
      
      return null;
    } catch (error) {
      console.error('Error fetching trailer:', error);
      return null;
    }
  };

  const LoginForm = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = () => {
      if (!email || !password) {
        alert('Please fill in all fields');
        return;
      }
      if (!/\S+@\S+\.\S+/.test(email)) {
        alert('Please enter a valid email');
        return;
      }
      if (password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
      }
      alert('Login successful!');
      setIsLoggedIn(true);
      setShowLogin(false);
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 sm:p-8 max-w-md w-full relative border border-red-900/30 shadow-2xl">
          <button onClick={() => setShowLogin(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
            <X size={24} />
          </button>
          
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-gray-400 mb-6">Sign in to continue watching</p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-300 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-gray-500" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-red-600"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-500" size={20} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg py-3 pl-10 pr-12 text-white focus:outline-none focus:border-red-600"
                  placeholder="Enter your password"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-500 hover:text-white"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition"
            >
              Sign In
            </button>
          </div>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gray-900 text-gray-400">Or continue with</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-gray-800 font-medium py-2 px-4 rounded-lg transition text-sm">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
              <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition text-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const toggleFavorite = (movie) => {
    if (favorites.find(m => m.id === movie.id)) {
      setFavorites(favorites.filter(m => m.id !== movie.id));
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  const removeFromFavorites = (movieId) => {
    setFavorites(favorites.filter(m => m.id !== movieId));
  };

  const removeFromDownloads = (movieId) => {
    setDownloads(downloads.filter(m => m.id !== movieId));
  };

  const removeFromPlaylist = (playlistName, movieId) => {
    const newPlaylists = { ...playlists };
    if (newPlaylists[playlistName]) {
      newPlaylists[playlistName] = newPlaylists[playlistName].filter(m => m.id !== movieId);
      if (newPlaylists[playlistName].length === 0) {
        delete newPlaylists[playlistName];
      }
      setPlaylists(newPlaylists);
    }
  };

  const toggleFollow = (creator) => {
    if (following.find(c => c.id === creator.id)) {
      setFollowing(following.filter(c => c.id !== creator.id));
    } else {
      setFollowing([...following, creator]);
    }
  };

  const playMovie = async (movie) => {
    const trailerUrl = await fetchMovieTrailer(movie.id);
    setCurrentVideo({...movie, videoUrl: trailerUrl});
    setIsPlaying(true);
    
    const existingMovie = continueWatching.find(m => m.id === movie.id);
    if (!existingMovie) {
      setContinueWatching([...continueWatching, {...movie, progress: 30}]);
    }
  };

  const toggleWatchLater = (movie) => {
    if (watchLater.find(m => m.id === movie.id)) {
      setWatchLater(watchLater.filter(m => m.id !== movie.id));
    } else {
      setWatchLater([...watchLater, movie]);
    }
  };

  const addToDownloads = (movie) => {
    if (!downloads.find(m => m.id === movie.id)) {
      setDownloads([...downloads, movie]);
      alert('Added to downloads!');
    }
  };

  const addToPlaylist = (movie, playlistName) => {
    const newPlaylists = { ...playlists };
    if (!newPlaylists[playlistName]) {
      newPlaylists[playlistName] = [];
    }
    if (!newPlaylists[playlistName].find(m => m.id === movie.id)) {
      newPlaylists[playlistName].push(movie);
      setPlaylists(newPlaylists);
      alert(`Added to ${playlistName}!`);
    }
  };

  const MoreMenu = ({ movie, onClose }) => (
    <div className="absolute right-0 bottom-full mb-2 w-48 bg-gray-900 rounded-lg shadow-xl border border-gray-800 z-[200] overflow-hidden" 
         onClick={(e) => e.stopPropagation()}>
      <button
        onClick={(e) => { 
          e.stopPropagation(); 
          toggleFavorite(movie); 
          onClose(); 
        }}
        className="w-full px-4 py-3 text-left text-white hover:bg-gray-800 flex items-center gap-3 transition"
      >
        <Heart size={18} className={favorites.find(m => m.id === movie.id) ? "fill-red-500 text-red-500" : ""} />
        {favorites.find(m => m.id === movie.id) ? "Remove from Favorites" : "Add to Favorites"}
      </button>
      <button
        onClick={(e) => { 
          e.stopPropagation(); 
          toggleWatchLater(movie); 
          onClose(); 
        }}
        className="w-full px-4 py-3 text-left text-white hover:bg-gray-800 flex items-center gap-3 transition"
      >
        <Clock size={18} />
        Watch Later
      </button>
      <button
        onClick={(e) => { 
          e.stopPropagation(); 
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

  const MovieCard = ({ movie, showProgress = false, showDelete = false, onDelete }) => (
    <div className="relative group flex-shrink-0 w-full sm:w-48 md:w-56 lg:w-64 cursor-pointer" onClick={() => !showDelete && playMovie(movie)}>
      <div className="relative rounded-lg overflow-hidden">
        <img src={movie.image} alt={movie.title} className="w-full h-72 sm:h-80 md:h-88 lg:h-96 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          {!showDelete && <Play size={48} className="text-white" fill="white" />}
        </div>
        {showProgress && movie.progress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
            <div className="h-full bg-red-600" style={{ width: `${movie.progress}%` }}></div>
          </div>
        )}
        {showDelete && (
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(movie.id); }}
            className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 p-2 rounded-full transition opacity-0 group-hover:opacity-100"
          >
            <Trash2 size={20} className="text-white" />
          </button>
        )}
      </div>
      <div className="mt-2">
        <h4 className="text-white font-semibold text-sm truncate">{movie.title}</h4>
        <div className="flex items-center gap-2 mt-1">
          <Star size={14} className="text-yellow-500 fill-yellow-500" />
          <p className="text-gray-400 text-xs">{movie.rating.toFixed(1)}</p>
        </div>
      </div>
    </div>
  );

  const FeaturedMovie = () => {
    const featured = movies[0];
    if (!featured) return null;

    return (
      <div className="relative h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden mb-8">
        <img src={featured.backdrop} alt={featured.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent">
          <div className="absolute bottom-0 left-0 p-4 sm:p-6 md:p-8 max-w-2xl">
            <div className="flex items-center gap-2 mb-2 sm:mb-3">
              <span className="px-2 py-1 bg-red-600 text-white text-xs font-semibold rounded">Now Trending</span>
            </div>
            <div className="flex items-center gap-2 mb-2 sm:mb-3">
              {featured.genre.map((g, i) => (
                <span key={i} className="px-2 sm:px-3 py-1 bg-gray-800/80 text-white text-xs rounded-full">{g}</span>
              ))}
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-4">{featured.title}</h2>
            <p className="text-gray-300 mb-4 sm:mb-6 text-xs sm:text-sm leading-relaxed line-clamp-2 sm:line-clamp-3">{featured.description}</p>
            <div className="flex items-center gap-2 sm:gap-4 flex-wrap relative z-10">
              <button 
                onClick={(e) => { e.stopPropagation(); playMovie(featured); }}
                className="px-4 sm:px-6 py-2 sm:py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg flex items-center gap-2 font-semibold transition text-sm"
              >
                <Play size={16} fill="white" />
                Watch Now
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); addToDownloads(featured); }}
                className="px-4 sm:px-6 py-2 sm:py-3 bg-gray-800/80 hover:bg-gray-700 text-white rounded-lg flex items-center gap-2 font-semibold transition text-sm"
              >
                <Download size={16} />
                Download
              </button>
              <div className="relative z-50">
                <button 
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    setShowMoreMenu(showMoreMenu === featured.id ? null : featured.id); 
                  }}
                  className="px-3 sm:px-4 py-2 sm:py-3 bg-gray-800/80 hover:bg-gray-700 text-white rounded-lg transition"
                >
                  <MoreVertical size={16} />
                </button>
                {showMoreMenu === featured.id && (
                  <div className="relative">
                    <MoreMenu movie={featured} onClose={() => setShowMoreMenu(null)} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const Sidebar = () => (
    <>
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gray-900 rounded-lg text-white"
      >
        <Menu size={24} />
      </button>

      <div className={`fixed left-0 top-0 h-screen bg-black border-r border-gray-800 overflow-y-auto z-40 transition-all duration-300 ${
        sidebarOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full'
      } lg:translate-x-0`}>
        <div className="p-4 sm:p-6 border-b border-gray-800 flex items-center justify-between">
          <h1 className="text-xl sm:text-2xl font-bold text-red-600">Cine<span className="text-white">STORM</span></h1>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>
        
        <nav className="flex-1 py-4">
          <button
            onClick={() => { setActiveSection('browse'); setSidebarOpen(false); }}
            className={`w-full px-4 sm:px-6 py-3 text-left flex items-center gap-3 ${activeSection === 'browse' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'} transition text-sm sm:text-base`}
          >
            <Home size={20} />
            Browse
          </button>
          <button
            onClick={() => { setActiveSection('trending'); setSidebarOpen(false); }}
            className={`w-full px-4 sm:px-6 py-3 text-left flex items-center gap-3 ${activeSection === 'trending' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'} transition text-sm sm:text-base`}
          >
            <TrendingUp size={20} />
            Trending
          </button>
          <button
            onClick={() => { setActiveSection('following'); setSidebarOpen(false); }}
            className={`w-full px-4 sm:px-6 py-3 text-left flex items-center gap-3 ${activeSection === 'following' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'} transition text-sm sm:text-base`}
          >
            <Users size={20} />
            Following
          </button>
          <button
            onClick={() => { setActiveSection('yourVideos'); setSidebarOpen(false); }}
            className={`w-full px-4 sm:px-6 py-3 text-left flex items-center gap-3 ${activeSection === 'yourVideos' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'} transition text-sm sm:text-base`}
          >
            <Video size={20} />
            Your Videos
          </button>
          <button
            onClick={() => { setActiveSection('favorites'); setSidebarOpen(false); }}
            className={`w-full px-4 sm:px-6 py-3 text-left flex items-center gap-3 ${activeSection === 'favorites' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'} transition text-sm sm:text-base`}
          >
            <Heart size={20} />
            Favorites
            {favorites.length > 0 && (
              <span className="ml-auto bg-red-600 text-white text-xs px-2 py-1 rounded-full">{favorites.length}</span>
            )}
          </button>
          <button
            onClick={() => { setActiveSection('continueWatching'); setSidebarOpen(false); }}
            className={`w-full px-4 sm:px-6 py-3 text-left flex items-center gap-3 ${activeSection === 'continueWatching' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'} transition text-sm sm:text-base`}
          >
            <PlaySquare size={20} />
            Continue Watching
            {continueWatching.length > 0 && (
              <span className="ml-auto bg-red-600 text-white text-xs px-2 py-1 rounded-full">{continueWatching.length}</span>
            )}
          </button>
          <button
            onClick={() => { setActiveSection('downloads'); setSidebarOpen(false); }}
            className={`w-full px-4 sm:px-6 py-3 text-left flex items-center gap-3 ${activeSection === 'downloads' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'} transition text-sm sm:text-base`}
          >
            <DownloadCloud size={20} />
            Downloads
            {downloads.length > 0 && (
              <span className="ml-auto bg-red-600 text-white text-xs px-2 py-1 rounded-full">{downloads.length}</span>
            )}
          </button>
          <button
            onClick={() => { setActiveSection('playlists'); setSidebarOpen(false); }}
            className={`w-full px-4 sm:px-6 py-3 text-left flex items-center gap-3 ${activeSection === 'playlists' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'} transition text-sm sm:text-base`}
          >
            <List size={20} />
            Playlists
            {Object.keys(playlists).length > 0 && (
              <span className="ml-auto bg-red-600 text-white text-xs px-2 py-1 rounded-full">{Object.keys(playlists).length}</span>
            )}
          </button>
        </nav>
      </div>

      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );

  const renderContent = () => {
    const isSearching = searchQuery.trim() !== '';
    const filteredMovies = movies;

    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center h-96">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-red-600 mb-4"></div>
          <div className="text-white text-xl">Loading movies...</div>
        </div>
      );
    }

    if (movies.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center h-96">
          <div className="text-white text-xl mb-4">No movies found</div>
          <button 
            onClick={fetchMovies}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition"
          >
            Retry
          </button>
        </div>
      );
    }

    switch(activeSection) {
      case 'trending':
        return (
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">Trending This Week</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {trendingMovies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        );
        
      case 'following':
        return (
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">Following</h2>
            {following.length === 0 ? (
              <div>
                <p className="text-gray-400 mb-6">You're not following anyone yet. Discover creators below!</p>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-4">Suggested Creators</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                  {creators.map(creator => (
                    <div key={creator.id} className="bg-gray-900/50 rounded-lg p-4 sm:p-6 border border-gray-800 hover:border-red-600 transition">
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold text-white mb-3">
                          {creator.avatar}
                        </div>
                        <h4 className="text-white font-semibold mb-1 text-sm sm:text-base">{creator.name}</h4>
                        <p className="text-gray-500 text-xs sm:text-sm mb-4">{creator.followers} followers</p>
                        <button
                          onClick={() => toggleFollow(creator)}
                          className="px-3 sm:px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs sm:text-sm font-semibold transition"
                        >
                          Follow
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
                  {following.map(creator => (
                    <div key={creator.id} className="bg-gray-900/50 rounded-lg p-4 sm:p-6 border border-gray-800">
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold text-white mb-3">
                          {creator.avatar}
                        </div>
                        <h4 className="text-white font-semibold mb-1 text-sm sm:text-base">{creator.name}</h4>
                        <p className="text-gray-500 text-xs sm:text-sm mb-4">{creator.followers} followers</p>
                        <button
                          onClick={() => toggleFollow(creator)}
                          className="px-3 sm:px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-xs sm:text-sm font-semibold transition"
                        >
                          Unfollow
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-4">More Creators</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                  {creators.filter(c => !following.find(f => f.id === c.id)).map(creator => (
                    <div key={creator.id} className="bg-gray-900/50 rounded-lg p-4 sm:p-6 border border-gray-800 hover:border-red-600 transition">
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold text-white mb-3">
                          {creator.avatar}
                        </div>
                        <h4 className="text-white font-semibold mb-1 text-sm sm:text-base">{creator.name}</h4>
                        <p className="text-gray-500 text-xs sm:text-sm mb-4">{creator.followers} followers</p>
                        <button
                          onClick={() => toggleFollow(creator)}
                          className="px-3 sm:px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs sm:text-sm font-semibold transition"
                        >
                          Follow
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
        
      case 'favorites':
        return (
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">My Favorites</h2>
            {favorites.length === 0 ? (
              <p className="text-gray-400">No favorites yet. Add some movies to your favorites!</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {favorites.map(movie => (
                  <MovieCard 
                    key={movie.id} 
                    movie={movie} 
                    showDelete={true}
                    onDelete={removeFromFavorites}
                  />
                ))}
              </div>
            )}
          </div>
        );
        
      case 'downloads':
        return (
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">Downloads</h2>
            {downloads.length === 0 ? (
              <p className="text-gray-400">No downloads yet.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {downloads.map(movie => (
                  <MovieCard 
                    key={movie.id} 
                    movie={movie}
                    showDelete={true}
                    onDelete={removeFromDownloads}
                  />
                ))}
              </div>
            )}
          </div>
        );

      case 'playlists':
        return (
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">My Playlists</h2>
            {Object.keys(playlists).length === 0 ? (
              <p className="text-gray-400">No playlists yet. Add movies to create playlists!</p>
            ) : (
              <div className="space-y-8">
                {Object.keys(playlists).map(playlistName => (
                  <div key={playlistName}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                        <List size={20} className="text-red-600" />
                        {playlistName}
                      </h3>
                      <span className="text-gray-400 text-sm">{playlists[playlistName].length} movies</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                      {playlists[playlistName].map(movie => (
                        <MovieCard 
                          key={movie.id} 
                          movie={movie}
                          showDelete={true}
                          onDelete={(movieId) => removeFromPlaylist(playlistName, movieId)}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
        
      case 'continueWatching':
        return (
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">Continue Watching</h2>
            {continueWatching.length === 0 ? (
              <p className="text-gray-400">No videos in progress. Start watching a movie to see it here!</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {continueWatching.map(movie => <MovieCard key={movie.id} movie={movie} showProgress={true} />)}
              </div>
            )}
          </div>
        );
        
      default:
        if (isSearching && filteredMovies.length > 0) {
          return (
            <>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">Search Results for "{searchQuery}"</h2>
              <FeaturedMovie />
              
              {continueWatching.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg sm:text-xl font-bold text-white">Continue Watching</h3>
                    <button 
                      onClick={() => setShowAllContinue(!showAllContinue)}
                      className="text-red-600 hover:text-red-500 text-xs sm:text-sm font-semibold flex items-center gap-1"
                    >
                      See All <ChevronRight size={16} />
                    </button>
                  </div>
                  <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                    {(showAllContinue ? continueWatching : continueWatching.slice(0, 4)).map(movie => (
                      <MovieCard key={movie.id} movie={movie} showProgress={true} />
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg sm:text-xl font-bold text-white">You Might Like</h3>
                  <button 
                    onClick={() => setShowAllRecommended(!showAllRecommended)}
                    className="text-red-600 hover:text-red-500 text-xs sm:text-sm font-semibold flex items-center gap-1"
                  >
                    See All <ChevronRight size={16} />
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                  {(showAllRecommended ? filteredMovies : filteredMovies.slice(0, 8)).map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                  ))}
                </div>
              </div>
            </>
          );
        } else if (isSearching && filteredMovies.length === 0) {
          return (
            <div className="text-center py-20">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">No results found for "{searchQuery}"</h2>
              <p className="text-gray-400">Try searching for something else</p>
            </div>
          );
        }
        
        return (
          <>
            <FeaturedMovie />
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
              {movies.slice(0, 8).map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
            
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg sm:text-xl font-bold text-white">Trending Now</h3>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {trendingMovies.slice(0, 6).map(movie => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg sm:text-xl font-bold text-white">Popular This Week</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {movies.slice(8, 16).map(movie => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-950 via-black to-gray-900 min-h-screen">
      <Sidebar />
      
      <div className="lg:ml-64 p-4 sm:p-6 md:p-8 pt-16 lg:pt-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
          <div className="relative flex-1 w-full sm:max-w-2xl">
            <Search className="absolute left-3 sm:left-4 top-2.5 sm:top-3 text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Search for films, directors, or actors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-900/50 border border-gray-800 rounded-full py-2 sm:py-3 pl-10 sm:pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 text-sm sm:text-base"
            />
          </div>
          
          <div className="flex items-center gap-3 sm:gap-4">
            <button className="p-2 text-gray-400 hover:text-white">
              <Bell size={20} />
            </button>
            <button 
              onClick={() => setShowLogin(true)}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-3 sm:px-4 py-2 rounded-full text-white font-semibold transition text-sm"
            >
              {isLoggedIn ? "Profile" : "Login"}
            </button>
          </div>
        </div>

        {renderContent()}
      </div>

      {showLogin && <LoginForm />}
      
      {isPlaying && currentVideo && (
        <div className="fixed inset-0 bg-black z-50 flex items-center justify-center p-4">
          <button 
            onClick={() => setIsPlaying(false)}
            className="absolute top-4 right-4 sm:top-8 sm:right-8 text-white hover:text-red-600 z-50 bg-black/70 p-3 rounded-full transition"
          >
            <X size={32} />
          </button>
          
          <div className="w-full h-full max-w-7xl flex flex-col items-center justify-center">
            {currentVideo.videoUrl ? (
              <div className="w-full bg-gray-900 rounded-xl overflow-hidden shadow-2xl">
                <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
                  <div className="absolute inset-0">
                    <div className="w-full h-full" dangerouslySetInnerHTML={{
                      __html: `<iframe src="${currentVideo.videoUrl}" class="w-full h-full" frameBorder="0" allowFullScreen allow="autoplay; fullscreen; picture-in-picture; encrypted-media" title="${currentVideo.title}"></iframe>`
                    }} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full bg-gray-900 rounded-xl p-6 sm:p-12 text-center">
                <img 
                  src={currentVideo.backdrop} 
                  alt={currentVideo.title} 
                  className="w-full h-48 sm:h-96 object-cover rounded-lg mb-6 opacity-50"
                />
                <h2 className="text-white text-2xl sm:text-3xl font-bold mb-4">{currentVideo.title}</h2>
                <p className="text-gray-400 mb-8">Trailer not available for this movie</p>
                <button 
                  onClick={() => setIsPlaying(false)}
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition"
                >
                  Go Back
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieApp;