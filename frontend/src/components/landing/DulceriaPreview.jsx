import { useEffect, useState } from 'react'
import {
  Check,
  CupSoda,
  IceCreamBowl,
  Info,
  Popcorn,
  ShoppingBag,
  Sparkles,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import { dulceriaCombo, formatPrice } from '../../data/mockMovies.js'

const iconMap = {
  1: Popcorn,
  2: UtensilsCrossed,
  3: Users,
  4: CupSoda,
  5: IceCreamBowl,
  6: Sparkles,
}

function DulceriaPreview() {
  const [addedId, setAddedId] = useState(null)
  const [selectedCombo, setSelectedCombo] = useState(null)

  useEffect(() => {
    if (addedId === null) return undefined

    const timeout = setTimeout(() => setAddedId(null), 2000)
    return () => clearTimeout(timeout)
  }, [addedId])

  useEffect(() => {
    if (!selectedCombo) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedCombo(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedCombo])

  const handleAdd = (comboId) => {
    setAddedId(comboId)
  }

  return (
    <section
      id="dulceria"
      className="scroll-mt-20 border-y border-white/5 bg-slate-900/40 py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
            <Popcorn size={16} />
            Dulcería
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            El sabor de siempre,{' '}
            <span className="text-gold-400">recién hecho</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Arma tu combo antes de entrar a sala y recógelo directo en dulcería
            sin hacer fila.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {dulceriaCombo.map((item) => {
            const Icon = iconMap[item.id] ?? Popcorn
            const isAdded = addedId === item.id

            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-xl shadow-black/30 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-2xl hover:shadow-black/50"
              >
                <div
                  className={`relative overflow-hidden bg-gradient-to-br ${item.gradient} p-6`}
                >
                  <div className="absolute -right-6 -bottom-8 flex h-40 w-40 items-center justify-center rounded-full bg-white/15">
                    <Icon
                      size={82}
                      strokeWidth={1.5}
                      className="text-white/85"
                    />
                  </div>

                  <img
                    src={item.image}
                    alt={`Banner de ${item.name}`}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none'
                    }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />

                  <div className="relative flex min-h-44 flex-col justify-between">
                    <div>
                      <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-slate-950 shadow-lg shadow-black/20">
                        {item.badge}
                      </span>
                    </div>

                    <div className="mt-8">
                      <h3 className="text-2xl font-black leading-tight text-white drop-shadow-sm sm:text-3xl">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-4xl font-extrabold tracking-tight text-white drop-shadow-sm">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col bg-slate-900 p-5">
                  <p className="text-sm font-semibold leading-snug text-white">
                    {item.description}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {item.summary}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
                    <button
                      type="button"
                      onClick={() => handleAdd(item.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold text-slate-950 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                        isAdded
                          ? 'bg-emerald-400 hover:bg-emerald-300'
                          : 'bg-amber-400 hover:bg-amber-300'
                      }`}
                    >
                      {isAdded ? (
                        <Check size={15} />
                      ) : (
                        <ShoppingBag size={15} />
                      )}
                      {isAdded ? '¡Agregado!' : 'Agregar al pedido'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedCombo(item)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-white/25 hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                    >
                      <Info size={14} />
                      Ver detalles
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {selectedCombo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="combo-detail-title"
        >
          <div
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            onClick={() => setSelectedCombo(null)}
          />

          <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl shadow-black/70">
            <div
              className={`relative overflow-hidden bg-gradient-to-br ${selectedCombo.gradient} p-6`}
            >
              <button
                type="button"
                onClick={() => setSelectedCombo(null)}
                aria-label="Cerrar detalles del combo"
                className="absolute right-4 top-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/40 text-white transition hover:bg-slate-950/70"
              >
                <X size={16} />
              </button>
              <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-slate-950">
                {selectedCombo.badge}
              </span>
              <h3
                id="combo-detail-title"
                className="mt-4 pr-10 text-2xl font-black leading-tight text-white"
              >
                {selectedCombo.name}
              </h3>
              <p className="mt-2 text-3xl font-extrabold text-white">
                {formatPrice(selectedCombo.price)}
              </p>
            </div>

            <div className="p-6">
              <p className="text-sm leading-relaxed text-slate-300">
                {selectedCombo.summary}
              </p>

              <ul className="mt-5 space-y-3">
                {selectedCombo.includes.map((include) => (
                  <li
                    key={include}
                    className="flex items-center gap-3 text-sm text-slate-200"
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-amber-300">
                      <Check size={14} />
                    </span>
                    {include}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCombo(null)}
                  className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/5"
                >
                  Cerrar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleAdd(selectedCombo.id)
                    setSelectedCombo(null)
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
                >
                  <ShoppingBag size={16} />
                  Agregar al pedido
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default DulceriaPreview
