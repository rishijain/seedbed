import { useEffect, useState } from "react";

export function App() {
  const [message, setMessage] = useState("Loading…");

  useEffect(() => {
    fetch("/api/hello")
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const body = (await res.json()) as { message: string };
        setMessage(body.message);
      })
      .catch((err: Error) =>
        setMessage(`Could not read from the database: ${err.message}`),
      );
  }, []);

  return (
    <main>
      <h1>Seedbed</h1>
      <p>{message}</p>
    </main>
  );
}
