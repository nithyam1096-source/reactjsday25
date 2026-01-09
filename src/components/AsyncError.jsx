import { useEffect, useState } from "react";

export default function AsyncError() {
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        throw new Error("Async API failed");
      } catch (err) {
        setError(err.message);
      }
    }
    fetchData();
  }, []);

  if (error) return <p>{error}</p>;

  return <p>Async Loaded</p>;
}