import { useCallback, useEffect, useState } from "react";

const API_URL = "http://localhost:4000/api";

export function useDataPizzas() {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPizzas = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/pizzas`, {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.message || "No se pudieron cargar las pizzas");
      }

      const data = await response.json();
      setPizzas(Array.isArray(data) ? data : []);
    } catch (fetchError) {
      setError(
        fetchError instanceof Error ? fetchError.message : "Error inesperado",
      );
      setPizzas([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPizzas();
  }, [fetchPizzas]);

  return {
    pizzas,
    loading,
    error,
    refetch: fetchPizzas,
  };
}

export default useDataPizzas;
