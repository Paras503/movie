import { useState } from "react";
import FeaturedSection from "./components/Featured";
import Navbar from "./components/Navbar";

const App = () =>{
  const [showMovies, setShowMovies] = useState(true);

  function handleShowMovies() {
    setShowMovies(true);
  }

  function handleShowSeries() {
    setShowMovies(false);
  }

  return (
    <div className="min-h-screen bg-black text-white p-4 pl-15 pr-15">
      <Navbar />

      <p className="text-4xl text-yellow-400">Featured Today</p>

      <div className="flex gap-6 mt-2 border-b border-gray-700 pb-2">

        <button className={showMovies ? "underline underline-offset-7" : "text-gray-400"} onClick={handleShowMovies}>
          Movies
        </button>

        <button className={!showMovies ? "underline underline-offset-7" : "text-gray-400"} onClick={handleShowSeries}>
          Series
        </button>

      </div>

      {showMovies ? (
        <FeaturedSection
          movies={[
            { id: 1, rating: 8.0, name: "jari2", image: "/a.jpeg" },
            { id: 2, rating: 7.2, name: "unko sweater", image: "/b.jpeg" },
            { id: 3, rating: 7.8, name: "jari", image: "/c.jpeg" },
            { id: 4, rating: 8.0, name: "spiderman", image: "/d.jpeg" },
            { id: 5, rating: 7.2, name: "jerry", image: "/e.jpeg" },
            { id: 6, rating: 7.8, name: "degree maila", image: "/f.jpeg" },
            { id: 7, rating: 7.8, name: "kgf", image: "/g.jpeg" },
            { id: 8, rating: 8.0, name: "kingkong", image: "/h.jpeg" },
            { id: 9, rating: 7.2, name: "ring", image: "/i.jpeg" },
            { id: 10, rating: 7.8, name: "jhola", image: "/j.jpeg" },
          ]}
        />
      ) : (
        <p className="text-gray-400 mt-6">Series section coming soon...</p>
      )}

      <p className="text-4xl text-yellow-400 mt-10">Premieres and announcements</p>
      <FeaturedSection
        movies={[
             { id: 1, rating: 8.0, name: "jari2", image: "/a.jpeg" },
            { id: 2, rating: 7.2, name: "unko sweater", image: "/b.jpeg" },
            { id: 3, rating: 7.8, name: "jari", image: "/c.jpeg" },
            { id: 4, rating: 8.0, name: "spiderman", image: "/d.jpeg" },
            { id: 5, rating: 7.2, name: "jerry", image: "/e.jpeg" },
            { id: 6, rating: 7.8, name: "degree maila", image: "/f.jpeg" },
            { id: 7, rating: 7.8, name: "kgf", image: "/g.jpeg" },
            { id: 8, rating: 8.0, name: "kingkong", image: "/h.jpeg" },
            { id: 9, rating: 7.2, name: "ring", image: "/i.jpeg" },
            { id: 10, rating: 7.8, name: "jhola", image: "/j.jpeg" },
          ]}
      />
    </div>
  );
}

export default App;
