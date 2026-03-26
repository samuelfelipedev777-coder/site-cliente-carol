type ButtonProps = {
  children: React.ReactNode
  variant?: "primary" | "outline"
  className?: string
}

export default function Button({ children, variant = "primary", className = "" }: ButtonProps) {

  const base =
    "px-4 py-1.5 text-sm font-medium rounded-md tracking-wide transition-colors duration-300 ease-out shadow-sm cursor-pointer"

  const variants = {
    primary:
      "bg-primary text-white hover:brightness-90",

    outline:
      "bg-white text-black border border-[#B5B4B5] hover:bg-[#222023] hover:text-white"
  }

  return (
    <button className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  )
}