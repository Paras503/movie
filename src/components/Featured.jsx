import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MovieCard from "./MovieCard";

const FeaturedSection = ({ movies }) => {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleScroll = (e) => {
    const element = e.target;
    setShowLeftArrow(element.scrollLeft > 0);
    setShowRightArrow(
      element.scrollLeft < element.scrollWidth - element.clientWidth - 10
    );
  };

  return (
    <div className="mt-8 px-6">

      {/* INTERNAL CSS */}
      <style>{`
        .scrollbar-hide {
          scrollbar-width: none;      
          -ms-overflow-style: none;   
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;              
        }
      `}</style>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-white">
          Featured <span className="text-pink-400">Movies</span>
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className={`p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white transition-all hover:bg-white/20 ${
              !showLeftArrow && "opacity-50 cursor-not-allowed"
            }`}
            disabled={!showLeftArrow}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            className={`p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white transition-all hover:bg-white/20 ${
              !showRightArrow && "opacity-50 cursor-not-allowed"
            }`}
            disabled={!showRightArrow}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
      >
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default FeaturedSection;
