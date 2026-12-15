# Cinerec Frontend

Landing page y plataforma web del cine local de Tekax, Yucatán.

## Stack

- Vite + React (JavaScript / JSX)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router DOM
- Lucide React (iconos)

## Comandos

```bash
cd frontend
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción
npm run preview  # previsualizar el build
npm run lint     # oxlint
```

## Variables de entorno

Crea un archivo `.env` en `frontend/` cuando exista el backend:

```env
VITE_API_URL=http://localhost:3000/api
```

## Rutas

| Ruta                | Página            |
| ------------------- | ----------------- |
| `/`                 | HomePage          |
| `/pelicula/:movieId`| MovieDetailPage   |
| `/admin`            | AdminDashboard    |

## Estructura

- `src/assets/` imágenes, logos y pósters de prueba
- `src/components/common/` Navbar, Footer, Button, Modal
- `src/components/landing/` secciones de la landing
- `src/pages/` páginas de la aplicación
- `src/layouts/` MainLayout con Navbar y Footer
- `src/services/api.js` cliente fetch base para el futuro backend
- `src/data/mockMovies.js` datos ficticios de cartelera y horarios
- `src/hooks/` hooks reutilizables (`useToggle`, `useApi`, `useScrollToHash`)
