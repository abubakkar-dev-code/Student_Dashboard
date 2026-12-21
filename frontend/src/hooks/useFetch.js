import axios from "axios";
import { useCallback, useState } from "react";

export const useFetch = (apiFunction) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(
    async (...args) => {
      setLoading(true);
      setError(null);
      try {
        const response = await apiFunction(...args);
        if (response) {
          console.log("response", response);
          const payload = response.data?.data;
          setData(payload);
          return payload;
        }
      } catch (error) {
        const message = axios.isAxiosError(error)
          ? (error.response?.data?.message ?? error.message)
          : error instanceof Error
            ? error.message
            : "Something went wrong";
        setError(message);
      } finally {
        setLoading(false);
      }
    },
    [apiFunction],
  );

  return { execute, error, loading, data };
};
