'use client';

import Section from '../comman/Section';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { AppText } from '../comman/AppText';

type Props = {
    settings: any;
    hero: any;
};

const ACCREDITATIONS = [
    'Online Consultation',
    'Simple Appointment Booking',
    'Available 24/7',
    'Experienced Doctors',
];

export default function HeroSection({ settings, hero }: Props) {
    return (
        <Section className="relative overflow-hidden  text-foreground flex flex-col gap-5 lg:gap-10 " fullWidth>
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-2">

                {/* Copy */}
                <div className="flex flex-col items-start gap-2 lg:gap-5">
                    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-medium text-muted-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        <AppText variant={'label'} className=''> Rated 4.9 by 2,148 patients</AppText>
                    </div>

                    <AppText variant={'displayLarge'}>{settings.heroTitle}</AppText>

                    <AppText variant={'body'} className='text-muted-foreground'>{settings.heroSubtitle}</AppText>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <Button
                            size="lg"
                            variant={'default'}

                        >
                            <Link href="/appointment">Book Appointment</Link>
                        </Button>

                        <Button
                            size="lg"
                            variant="outline"

                        >
                            <Link href="#treatments">Our Treatments</Link>
                        </Button>
                    </div>

                    {/* Stats */}
                    <div className="grid w-full max-w-sm grid-cols-3 gap-4 border-t border-border pt-2 md:pt-5">
                        {[
                            { value: '5+', label: 'Years open' },
                            { value: '12k', label: 'Treatments' },
                            { value: '98%', label: 'Return rate' },
                        ].map((stat) => (
                            <div key={stat.label}>
                                <AppText className='text-primary font-extrabold' variant={'h2'}>{stat.value}</AppText>
                                <AppText variant={'label'} className="uppercase text-muted-foreground">{stat.label}</AppText>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Image */}
                <div className="relative">
                    <div className="relative h-[80vh] overflow-hidden rounded-2xl border border-border shadow-2xl">
                        {hero?.heroImage ? (
                            <Image
                                src={hero.heroImage}
                                alt="Clinic hero"
                                fill
                                priority
                                className="object-cover w-full"
                            />
                        ) : (
                            <div className="flex  w-full items-center justify-center bg-muted text-muted-foreground">
                                No hero image published yet
                            </div>
                        )}
                        <div className="absolute lg:right-2 w-[200px] flex items-center gap-2 top-4 lg:top-8 rounded-2xl border border-border bg-card p-3 shadow-lg backdrop-blur-sm right-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                                </svg>
                            </div>
                            <div className='flex flex-col gap-2'>
                                <AppText variant={'label'} className="font-bold text-foreground">Verified clinic</AppText>
                                <AppText variant={'label'} className="text-muted-foreground">ISO certified</AppText>
                            </div>
                        </div>
                    </div>

                    {/* small overlapping image */}
                    <div className="absolute -bottom-6 -left-1 h-28 w-28 overflow-hidden rounded-2xl border-4 border-background shadow-xl sm:-left-8 sm:h-36 sm:w-36">
                        <Image
                            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=500&q=80"
                            alt="Doctor"
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* verified badge */}

                </div>
            </div>
            {/* Marquee */}
            <div className="relative overflow-hidden border-t p-5 border-border flex flex-col gap-2">
                <AppText variant={'caption'} className=" text-center  font-semibold uppercase text-muted-foreground">
                    Trusted &amp; accredited by
                </AppText>
                <div className="flex w-max animate-marquee gap-16">
                    <div className="flex shrink-0 items-center gap-16">
                        {ACCREDITATIONS.map((name) => (
                            <AppText key={name} className=" font-bold text-primary/60">
                                {name}
                            </AppText>
                        ))}
                    </div>
                    <div className="flex shrink-0 items-center gap-16" aria-hidden="true">
                        {ACCREDITATIONS.map((name) => (
                            <AppText key={`${name}-dup`} className=" font-bold text-primary/70">
                                {name}
                            </AppText>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
}