import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main-content" className="foundation-page">
      <div className="foundation-card">
        <p className="eyebrow">404 / PAGE NOT FOUND</p>
        <h1>This page isn’t here.</h1>
        <p className="foundation-copy">The address may be out of date or typed incorrectly.</p>
        <Link className="home-link" href="/">Return to the portfolio</Link>
      </div>
    </main>
  );
}
