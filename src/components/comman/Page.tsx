import React from 'react'

export default function Page({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <main className={`space-y-5 ${className}`}>
            {children}
        </main>
    )
}
