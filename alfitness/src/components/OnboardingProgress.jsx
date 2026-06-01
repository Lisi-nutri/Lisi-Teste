export default function OnboardingProgress({ step, total = 5 }) {
  return (
    <div className="flex items-center gap-2 px-5 py-4">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
            i < step ? 'bg-green-primary' : 'bg-dark-border'
          }`}
        />
      ))}
    </div>
  )
}
