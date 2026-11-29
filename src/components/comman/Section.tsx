import { type ReactNode } from 'react'
import { cn } from '@/lib/utils/utils'

type SectionProps = {
    children: ReactNode
    className?: string
    fullWidth?: boolean
}

export default function Section({ children, className, fullWidth = false }: SectionProps) {
    return (
        <section className={cn("px-2 md:px-8 lg:px-16 py-10", fullWidth ? "w-full" : "max-w-7xl mx-auto", className)}>
            {children}
        </section>
    )
}