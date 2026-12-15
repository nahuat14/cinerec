const variants = {
  primary:
    'bg-crimson-600 text-white hover:bg-crimson-500 focus-visible:outline-crimson-400 shadow-lg shadow-crimson-900/40',
  gold: 'bg-gold-400 text-slate-950 hover:bg-gold-300 focus-visible:outline-gold-300 font-bold',
  outline:
    'border border-gold-400/60 text-gold-300 hover:border-gold-300 hover:bg-gold-400/10 focus-visible:outline-gold-300',
  ghost:
    'text-slate-300 hover:bg-white/5 hover:text-white focus-visible:outline-white/40',
}

const sizes = {
  sm: 'px-3.5 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
    variants[variant] ?? variants.primary,
    sizes[size] ?? sizes.md,
    className,
  ].join(' ')

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
