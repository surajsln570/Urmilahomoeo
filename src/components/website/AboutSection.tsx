import React from 'react'
import Image from 'next/image'
import Section from '../comman/Section'
import { Award, PaperclipIcon, Star } from 'lucide-react'
import { SiteSettings } from '@prisma/client'

const awards = [
    {
        icon: Award,
        name: 'Best Homeopathic Practitioner',
        org: 'State Medical Association · 2023',
    },
    {
        icon: PaperclipIcon,
        name: 'Excellence in Patient Care',
        org: 'National Homeopathy Council · 2022',
    },
    {
        icon: Star,
        name: 'Community Health Champion',
        org: 'City Health Board · 2021',
    },
]

export default function AboutSection({ hero, settings }: { hero: any; settings: SiteSettings }) {
    console.log(settings)
    return (
        <Section id="about">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-muted">
                    <Image src={hero} alt="Dr. Urmila Sharma" fill className="object-cover" />
                    <div className="absolute bottom-5 left-5 bg-white rounded-xl px-4 py-3 flex items-center gap-3 shadow-md">
                        <span className="text-2xl font-semibold text-black leading-none">5+</span>
                        <span className="text-xs text-muted-foreground leading-snug">Years of<br />experience</span>
                    </div>
                </div>

                <div>
                    <p className="text-xs tracking-widest text-muted-foreground mb-3">About the doctor</p>
                    <h2 className="text-3xl font-medium mb-1">{settings.doctorName}</h2>
                    <p className="text-sm text-muted-foreground mb-6">{settings?.designation}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                        With over 5 years of dedicated practice in classical homeopathy, Dr. Urmila Sharma
                        has helped hundreds of patients find lasting relief from chronic and acute conditions.
                        Her approach is rooted in individualized care — treating the whole person, not just
                        the symptoms.
                    </p>

                    <div className="flex flex-col gap-4">
                        {awards.map((a) => (
                            <div key={a.name} className="flex items-start gap-3">
                                <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center shrink-0">
                                    <a.icon className="w-4 h-4 text-muted-foreground" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">{a.name}</p>
                                    <p className="text-xs text-muted-foreground">{a.org}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    )
}