"use client";

// Used only when the root layout itself fails, so it carries its own styles.
export default function GlobalError({ reset }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", textAlign: "center", padding: "6rem 1rem" }}>
        <h1>500: Something went wrong</h1>
        <p>An unexpected error happened. Please try again.</p>
        <button onClick={reset}>Try again</button>
      </body>
    </html>
  );
}
