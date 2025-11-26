
import { Search } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-purple-900 via-purple-800 to-indigo-900 px-6 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-2xl">🎬</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Find<span className="text-pink-400">Movies</span>
          </h1>
        </div>
        
        {/* Search Bar */}
        <div className="flex-1 max-w-2xl relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search for movies, series, actors..." 
            className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 rounded-full border border-white/20 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
          />
        </div>
        
        {/* Nav Links */}
        <div className="flex items-center gap-4">
          <button className="text-white hover:text-pink-400 transition-colors font-medium">
            Movies
          </button>
          <button className="text-white hover:text-pink-400 transition-colors font-medium">
            TV Shows
          </button>
          <button className="px-5 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-full font-semibold transition-all hover:scale-105 shadow-lg">
            Sign In
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;