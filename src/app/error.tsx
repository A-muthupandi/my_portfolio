'use client';

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main-content" className="foundation-page">
      <div className="foundation-card">
        <p className="eyebrow">SOMETHING WENT WRONG</p>
        <h1>That didn’t load as expected.</h1>
        <p className="foundation-copy">Please try again. If the problem continues, return to the portfolio later.</p>
        <button className="retry-button" type="button" onClick={reset}>Try again</button>
      </div>
    </main>
  );
}
