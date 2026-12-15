import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import MovieDetailPage from './pages/MovieDetailPage.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/pelicula/:movieId" element={<MovieDetailPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>
      <Route
        path="*"
        element={
          <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-950 px-6 text-center">
            <p className="text-6xl font-black text-gold-400">404</p>
            <h1 className="text-xl font-semibold text-white">
              La función que buscas no existe
            </h1>
            <p className="text-sm text-slate-400">
              Revisa la cartelera disponible en Cinerec.
            </p>
            <a
              href="/"
              className="mt-2 rounded-full bg-crimson-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-crimson-500"
            >
              Volver al inicio
            </a>
          </div>
        }
      />
    </Routes>
  )
}

export default App
