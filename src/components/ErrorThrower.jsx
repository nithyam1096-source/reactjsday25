import { useState } from "react";

export default function ErrorThrower() {
  const [crash, setCrash] = useState(false);

  if (crash) {
    throw new Error("Intentional Crash!");
  }

  return <button onClick={() => setCrash(true)}>Crash App</button>;
}
