import "./App.css";
import Header from "./header";
import MovieList from "./movie-list";
import Footer from "./footer";
import { useRef, useState } from "react";
import { initialMovies, type Movie } from "./movies";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleCreateMovie = (data: {
    title: string;
    year: string;
    posterUrl: string;
  }) => {
    setMovies((prevMovies) => {
      const nextId =
        prevMovies.length > 0
          ? Math.max(...prevMovies.map((movie) => movie.id)) + 1
          : 1;

      const parsedYear = parseInt(data.year, 10);

      const newMovie: Movie = {
        id: nextId,
        title: data.title,
        posterUrl: data.posterUrl,
        description: "",
        year: Number.isNaN(parsedYear) ? new Date().getFullYear() : parsedYear,
        content: ""
      };

      return [...prevMovies, newMovie];
    });
  };

  return (
    <div className="bg-overlay">
      <div className="container" ref={containerRef}>
        <Header
          search={search}
          setSearch={setSearch}
          scrollContainerRef={containerRef}
          onCreateMovie={handleCreateMovie}
        />
        <MovieList search={search} movies={movies} />
        <Footer scrollContainerRef={containerRef} />
      </div>
    </div>
  );
}

export default App;
