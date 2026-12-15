import HeroSection from '../components/landing/HeroSection.jsx'
import CarteleraGrid from '../components/landing/CarteleraGrid.jsx'
import DulceriaPreview from '../components/landing/DulceriaPreview.jsx'
import UbicacionTekax from '../components/landing/UbicacionTekax.jsx'
import { getFeaturedMovies } from '../data/mockMovies.js'

function HomePage() {
  const [featuredMovie] = getFeaturedMovies()

  return (
    <>
      <HeroSection movie={featuredMovie} />
      <CarteleraGrid />
      <DulceriaPreview />
      <UbicacionTekax />
    </>
  )
}

export default HomePage
