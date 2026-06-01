export default function GreenButton({ children, onClick, disabled, className = '' }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full py-4 rounded-2xl font-bold text-base transition-all duration-200
        ${disabled
          ? 'bg-dark-border text-text-secondary cursor-not-allowed'
          : 'bg-green-primary hover:bg-green-dark active:scale-[0.98] text-white shadow-lg shadow-green-primary/20'
        } ${className}`}
    >
      {children}
    </button>
  )
}
