import Image from 'next/image'
import React from 'react'
import Section from '../comman/Section'
import { AppText } from '../comman/AppText'

export default function ServiceSection({ treatments }: { treatments: any }) {
    return (
        <Section id="treatments" className=" flex flex-col lg:gap-5">
            <div className='flex flex-col gap-0'>
                <AppText variant={'label'} className="text-center text-muted-foreground uppercase">
                    What we treat
                </AppText>
                <AppText variant={'h1'} className="text-center text-secondary-foreground">Our treatments</AppText>
                <AppText className="text-center text-muted-foreground text-sm">
                    Specializing in 100+ ailments through personalized homeopathic care
                </AppText>
            </div>

            <div className="grid gap-6 mddivid-cols-2 lg:grid-cols-3">
                {treatments.map((t: any, i: number) => (
                    <div key={i} className="relative rounded-2xl overflow-hidden h-72">
                        <Image src={t.image} alt={t.disease} fill className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-5">
                            <AppText variant={'h2'} className="text-background  mb-1">{t.disease}</AppText>
                            <AppText variant={'label'} className=" text-background/60">{t.description}</AppText>
                        </div>
                    </div>
                ))}
                {treatments.length === 0 && (
                    <p className="text-muted-foreground col-span-full text-center py-10">
                        No treatments published yet.
                    </p>
                )}
            </div>
        </Section>
    )
}
