import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="hero-label">Lost in the Magic</p>

      <h1>404</h1>

      <h2>Oops! This Story Doesn't Exist.</h2>

      <p>
        The movie or page you are looking for could not be found.
        Let's return to the magical world of Disney.
      </p>

      <Link href="/" className="btn">
        Back to Home
      </Link>
    </main>
  );
}
