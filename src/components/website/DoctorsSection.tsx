"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { Award, CalendarCheck, Clock, Star } from "lucide-react"

import Section from "@/components/comman/Section" // adjust to where your Section lives
import { AppText } from "@/components/comman/AppText" // adjust to where your AppText lives
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
// import { doctors, type Doctor } from "@/lib/doctors"
import { cn } from "@/lib/utils"
import { Doctor } from "@/types/next-auth"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

const WHATSAPP_NUMBER = "919876543210" // clinic number: country code + number, no "+"

function bookingHref(doctor?: any) {
    const message = doctor
        ? `Hello, I want to book an appointment with ${doctor.name} (${doctor.specialty}).`
        : "Hello, I want to book an appointment."
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

function initials(name: string) {
    return name
        .replace(/^Dr\.?\s*/i, "")
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
}

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
}

const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
}



function DoctorCard({ doctor }: { doctor: any }) {
    return (
        <motion.div variants={item} className="h-full">
            <Card className="group h-full flex flex-col overflow-hidden border-border pt-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                {/* Photo or initials placeholder */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
                    {doctor.image ? (
                        <Image
                            src={doctor.image}
                            alt={doctor.name}
                            fill
                            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/15 to-accent">
                            <span className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-3xl font-semibold text-primary-foreground">
                                {initials(doctor.name)}
                            </span>
                        </div>
                    )}

                    <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 shadow-sm backdrop-blur-sm">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <AppText variant="label" as="span">
                            {doctor.rating}
                        </AppText>
                        <AppText variant="caption" as="span">
                            ({doctor.reviews})
                        </AppText>
                    </div>
                </div>

                <CardContent className="flex flex-1 flex-col gap-3">
                    <div className="space-y-2">
                        <Badge variant="secondary" className="text-secondary-foreground">
                            {doctor.specialty}
                        </Badge>
                        <AppText variant="h2" as="h3">
                            {doctor.name}
                        </AppText>
                        <AppText variant="caption">{doctor.qualification}</AppText>
                    </div>

                    <div className="mt-auto space-y-2 border-t border-border pt-3">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Award className="h-4 w-4 text-primary" />
                            <AppText variant="caption" as="span">
                                {doctor.experience}+ years experience
                            </AppText>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Clock className="h-4 w-4 text-primary" />
                            <AppText variant="caption" as="span">
                                {doctor.availability}
                            </AppText>
                        </div>
                    </div>
                </CardContent>

                <CardFooter className="flex-1 flex justify-center items-end">
                    <Link
                        href={`/appointment?doctor=${doctor.id}`}
                        className={cn(buttonVariants({ size: "lg" }), "w-full gap-2")}
                    >
                        <CalendarCheck className="h-4 w-4" />
                        Book Appointment
                    </Link>
                </CardFooter>
            </Card>
        </motion.div>
    )
}

export function DoctorsSection({ doctors }: { doctors: any[] }) {
    return (
        <Section id="doctors">
            {/* Heading */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mx-auto mb-10 max-w-2xl space-y-3 text-center"
            >
                <Badge variant="outline" className="border-primary/30 text-primary">
                    Our Doctors
                </Badge>
                <AppText variant="displayLarge" as="h2">
                    Meet our expert doctors
                </AppText>
                <AppText variant="body" className="text-muted-foreground">
                    Experienced, caring specialists dedicated to your health and comfort.
                </AppText>
            </motion.div>

            {/* Cards */}
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
                {doctors.map((doctor: any) => (
                    <DoctorCard key={doctor.slug} doctor={doctor} />
                ))}
            </motion.div>

            {/* General CTA */}
            <div className="mt-10 flex flex-col items-center gap-3 text-center">
                <AppText variant="caption">Not sure which doctor to see?</AppText>
                <Link
                    href="/appointment"
                    className={cn(buttonVariants({ variant: "outline", size: "lg" }), "gap-2")}
                >
                    <CalendarCheck className="h-4 w-4" />
                    Book a general appointment
                </Link>
            </div>
        </Section>
    )
}