import { useState, useEffect } from "react";

const KEY = "7aad285c";

export function useMovies(query) {

  const [movies, setMovies] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(
    function () {
      const controller = new AbortController();
      async function fetchMovies() {
        try {
          setLoading(true);
          //handleClose();
          const res = await fetch(
            `http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
            { signal: controller.signal }
          );
          if (!res.ok) throw new Error("Something Went wrong");
          const data = await res.json();
          if (data.Response === "False") throw new Error("No results found");
          await setMovies(data.Search);
        } catch (error) {
          if (error !== "AbortError") {
            setError(error.message);
          }
        } finally {
          setLoading(false);
          setError(null);
        }
      }
      if (query === "") {
        setMovies([]);
        setError(null);
        return;
      }
      fetchMovies();
      return function () {
        controller.abort();
      };
    },
    [query]
  );

  return {movies, isLoading, error};
}
