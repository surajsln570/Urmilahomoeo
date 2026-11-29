'use client';

import Section from '../comman/Section';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

type Props = {
    settings: any;
    hero: any;
};

const ACCREDITATIONS = [
    'DentaTrust',
    'OralCare+',
    'MediGroup',
    'SmileWorks',
    'HealthFirst',
    'NovaDent',
];

export default function HeroSection({ settings, hero }: Props) {
    return (
        <Section className="relative overflow-hidden bg-background text-foreground" fullWidth>


            <div className="relative mx-auto max-w-7xl px-4 pt-5 pb-10 sm:px-6 lg:pt-10 lg:pb-16">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

                    {/* Copy */}
                    <div className="flex flex-col items-start">
                        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-medium text-muted-foreground">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Rated 4.9 by 2,148 patients
                        </div>

                        <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl xl:text-5xl">
                            {settings.heroTitle}
                        </h1>

                        <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                            {settings.heroSubtitle}
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Button
                                size="lg"
                                className="rounded-full px-8 font-bold shadow-lg shadow-primary/20"

                            >
                                <Link href="/appointment">Book Appointment</Link>
                            </Button>

                            <Button
                                size="lg"
                                variant="outline"
                                className="rounded-full px-8 font-semibold"

                            >
                                <Link href="#treatments">Our Treatments</Link>
                            </Button>
                        </div>

                        {/* Stats */}
                        <div className="mt-10 grid w-full max-w-sm grid-cols-3 gap-4 border-t border-border pt-8">
                            {[
                                { value: '15+', label: 'Years open' },
                                { value: '12k', label: 'Treatments' },
                                { value: '98%', label: 'Return rate' },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <p className="text-2xl font-extrabold text-primary">{stat.value}</p>
                                    <p className="mt-1 text-[11px] uppercase tracking-wide text-muted-foreground">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border shadow-2xl">
                            {hero?.heroImage ? (
                                <Image
                                    src={hero.heroImage}
                                    alt="Clinic hero"
                                    fill
                                    priority
                                    className="object-cover"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
                                    No hero image published yet
                                </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                        </div>

                        {/* small overlapping image */}
                        <div className="absolute -bottom-6 -left-4 h-28 w-28 overflow-hidden rounded-2xl border-4 border-background shadow-xl sm:-left-8 sm:h-36 sm:w-36">
                            <Image
                                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=500&q=80"
                                alt="Doctor"
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* verified badge */}
                        <div className="absolute -right-3 top-8 rounded-2xl border border-border bg-card p-3 shadow-lg backdrop-blur-sm sm:-right-6">
                            <div className="flex items-center gap-2">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-foreground">Verified clinic</p>
                                    <p className="text-[10px] text-muted-foreground">ISO certified</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Marquee */}
                <div className="relative mt-16 overflow-hidden border-t border-border pt-8">
                    <p className="mb-5 text-center text-[10px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                        Trusted &amp; accredited by
                    </p>
                    <div className="flex w-max animate-marquee gap-16">
                        <div className="flex shrink-0 items-center gap-16">
                            {ACCREDITATIONS.map((name) => (
                                <span key={name} className="text-lg font-bold text-primary/60">
                                    {name}
                                </span>
                            ))}
                        </div>
                        <div className="flex shrink-0 items-center gap-16" aria-hidden="true">
                            {ACCREDITATIONS.map((name) => (
                                <span key={`${name}-dup`} className="text-lg font-bold text-primary/60">
                                    {name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}