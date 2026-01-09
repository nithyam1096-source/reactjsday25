import { useEffect, useState } from "react";

export default function JokeError() {
  const [joke, setJoke] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://official-joke-api.appspot.com/random_joke")
      .then((res) => res.json())
      .then((data) => setJoke(`${data.setup} - ${data.punchline}`))
      .catch(() => setError("Failed to fetch joke"));
  }, []);

  if (error) return <p>{error}</p>;
  return <p>{joke}</p>;
}