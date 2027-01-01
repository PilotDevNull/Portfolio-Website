import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1 className="h2">This page doesn&apos;t exist.</h1>
        <p className="lead">The site was rebuilt, so an old link may have moved.</p>
        <Link href="/" className="btn btn--primary">Back to the home page</Link>
      </div>
    </section>
  );
}
