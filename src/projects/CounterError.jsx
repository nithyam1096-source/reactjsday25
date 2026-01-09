import { useState } from "react";

export default function CounterError() {
  const [count, setCount] = useState(0);

  if (count === 5) {
    throw new Error("Count reached 5!");
  }

  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </>
  );
}