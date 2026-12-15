import { Popcorn, Sparkles, CupSoda, UtensilsCrossed } from 'lucide-react'
import { dulceriaCombo, formatPrice } from '../../data/mockMovies.js'

const iconMap = {
  1: Popcorn,
  2: CupSoda,
  3: UtensilsCrossed,
  4: Sparkles,
}

function DulceriaPreview() {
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
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Palomitas, nachos y antojitos yucatecos para acompañar tu función.
            Precios de ejemplo listos para conectarse al catálogo real.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dulceriaCombo.map((item) => {
            const Icon = iconMap[item.id] ?? Popcorn
            return (
              <article
                key={item.id}
                className="glass flex flex-col rounded-2xl p-6 transition duration-300 hover:border-gold-400/40 hover:bg-white/[0.07]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-crimson-600/20 text-crimson-400">
                  <Icon size={24} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">{item.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{item.tag}</p>
                <p className="mt-5 text-2xl font-black text-gold-400">
                  {formatPrice(item.price)}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default DulceriaPreview
