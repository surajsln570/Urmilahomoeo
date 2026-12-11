import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { DoctorForm } from "@/components/doctors/DoctorForm"
import { updateDoctor } from "@/actions/doctors.actions"

export default async function EditDoctorPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const doctor = await prisma.doctor.findUnique({ where: { id } })
    if (!doctor) notFound()

    return (
        <div className="mx-auto max-w-3xl space-y-6 p-6">
            <h1 className="text-2xl font-bold">Edit {doctor.name}</h1>
            <DoctorForm action={updateDoctor.bind(null, doctor.id)} doctor={doctor} />
        </div>
    )
}