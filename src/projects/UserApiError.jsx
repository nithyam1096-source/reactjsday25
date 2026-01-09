import { useEffect, useState } from "react";

export default function UserApiError() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://wrong-api-url.com")
      .then(() => {
        throw new Error("API Failed");
      })
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p>{error}</p>;

  return users.map((u) => <p key={u.id}>{u.name}</p>);
}