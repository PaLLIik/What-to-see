
import MovieCard from "./movie-card";
import type { Movie } from "./movies";

interface MovieListProps {
  search: string;
  movies: Movie[];
}

export default function MovieList({ search, movies }: MovieListProps) {
  const filteredMovies = movies.filter((movie) => {
    const query = search.toLowerCase();
    return (
      movie.title.toLowerCase().includes(query) ||
      movie.year.toString().includes(query) ||
      movie.description.toLowerCase().includes(query)
    );
  });

  return (
    <main className="main">
      <ul className="movies">
        {filteredMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            title={movie.title}
            posterUrl={movie.posterUrl}
            description={movie.description}
            year={movie.year}
            content={movie.content}
          />
        ))}
      </ul>
    </main>
  );
}