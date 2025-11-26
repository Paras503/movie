function MovieCard({ movie }) {
  return (
    <div className="group relative flex-shrink-0 w-48 cursor-pointer">
      <div className="relative overflow-hidden rounded-xl shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl">
        <div className="relative h-72 w-full bg-gray-800 rounded-xl overflow-hidden">
          <img 
            src={movie.image || 'https://via.placeholder.com/300x450'} 
            alt={movie.name}
            className="w-full h-full object-cover"
          />
          {/* Rating Badge */}
          <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
            <span className="text-yellow-400 font-bold text-sm">⭐</span>
            <span className="text-white font-semibold text-sm">{movie.rating || '7.5'}</span>
          </div>
        </div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-xl">
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-yellow-400 text-sm font-bold">⭐ {movie.rating || '7.5'}</span>
              <span className="text-gray-300 text-xs">{movie.year || '2024'}</span>
            </div>
            <p className="text-white text-xs line-clamp-3 leading-relaxed">
              {movie.description || 'An amazing cinematic experience that will keep you on the edge of your seat.'}
            </p>
          </div>
        </div>
      </div>
      
      <h3 className="mt-3 text-white font-semibold text-sm line-clamp-1 group-hover:text-pink-400 transition-colors">
        {movie.name}
      </h3>
    </div>
  );
}

export default MovieCard;