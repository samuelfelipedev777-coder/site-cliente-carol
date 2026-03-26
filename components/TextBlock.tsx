import { fonts } from "@/lib/fonts"

type TextBlockProps = {
  title: string
  description: string
  className?: string
}

export default function TextBlock({ title, description, className }: TextBlockProps) {
  return (
    <div className={className}>
      <h1
        className="text-5xl md:text-6xl lg:text-7xl leading-tight"
        style={{ fontFamily: fonts.heading }}
      >
        {title}
      </h1>

      <p
        className="text-md text-[#222023] mt-4"
        style={{ fontFamily: "Inter" }}
      >
        {description}
      </p>
    </div>
  )
}