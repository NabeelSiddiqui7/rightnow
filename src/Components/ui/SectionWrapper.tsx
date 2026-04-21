type Props = {
  id: string
  children: React.ReactNode
  className?: string
}

export function SectionWrapper({ id, children, className = '' }: Props) {
  return (
    <section
      id={id}
      className={`h-screen w-full flex-shrink-0 snap-start flex items-center justify-center relative overflow-hidden ${className}`}
    >
      {children}
    </section>
  )
}