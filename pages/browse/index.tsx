import { useState, useEffect } from "react";
import Header from "../../components/header/Header";
// import Footer from "../../components/footer/Footer";
import MovieGrid from "../../components/movieGrid/MovieGrid";
import { Movie } from "../../types/movie";

const BrowseMovies: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch("/api/movies"); // Replace with actual backend API URL
        const data = await response.json();
        setMovies(data);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <h1 className="text-center text-2xl font-bold my-4">Browse Movies</h1>
        {loading ? (
          <p className="text-center">Loading movies...</p>
        ) : (
          <MovieGrid movies={movies} />
        )}
      </main>
    </div>
  );
};

export default BrowseMovies;
