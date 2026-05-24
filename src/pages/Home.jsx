import { Link } from 'react-router-dom'
import { useI18n } from '../hooks/useI18n'
import RecentlyViewed from '../components/RecentlyViewed'

export default function Home() {
  const { t } = useI18n()
  return (
    <main className="container routePage">
      <section className="heroSection panel">
        <p className="heroKicker">{t.heroKicker}</p>
        <h1 className="heroTitle">{t.heroTitle}</h1>
        <p className="heroText">{t.heroText}</p>
        <div className="heroActions">
          <Link className="btn btn--primary" to="/products">{t.shopNow}</Link>
          <Link className="btn" to="/about">{t.learnStory}</Link>
        </div>
      </section>

      {/* Соңғы көрілген өнімдер */}
      <RecentlyViewed />
    </main>
  )
}
