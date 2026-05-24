import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="container routePage">
      <section className="panel notFound">
        <h1 className="pageTitle">404 - Page not found</h1>
        <p className="muted">The page you are looking for does not exist.</p>
        <Link className="btn btn--primary" to="/">
          Back to home
        </Link>
      </section>
    </main>
  )
}

