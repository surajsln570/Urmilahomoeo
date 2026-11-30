import Image from 'next/image'
import React from 'react'
import Section from '../comman/Section'

export default function ServiceSection({ treatments }: { treatments: any }) {
    return (
        <Section id="treatments" className="bg-white py-16">
            <div className="container">
                <p className="text-center text-xs tracking-widest text-muted-foreground uppercase mb-2">
                    What we treat
                </p>
                <h2 className="text-3xl font-medium text-center">Our treatments</h2>
                <p className="text-center text-muted-foreground mt-2 mb-12 text-sm">
                    Specializing in 100+ ailments through personalized homeopathic care
                </p>

                <div className="grid gap-6 mddivid-cols-2 lg:grid-cols-3">
                    {treatments.map((t: any, i: number) => (
                        <div key={i} className="relative rounded-2xl overflow-hidden h-72">
                            <Image src={t.image} alt={t.disease} fill className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-5">
                                <h3 className="font-medium text-white text-sm mb-1">{t.disease}</h3>
                                <p className="text-xs text-white/75 line-clamp-2 leading-relaxed">{t.description}</p>
                            </div>
                        </div>
                    ))}
                    {treatments.length === 0 && (
                        <p className="text-muted-foreground col-span-full text-center py-10">
                            No treatments published yet.
                        </p>
                    )}
                </div>
            </div>
        </Section>
    )
}
