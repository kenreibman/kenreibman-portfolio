import Link from "next/link";

export default function NotFound() {
  return (
    <main className="missing">
      <h1 className="dot-heading">404 — Page not found.</h1>
      <Link className="inline-block" href="/">Back to Ken Reibman</Link>
    </main>
  );
}
