import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { deleteDoctor } from "@/actions/doctors.actions"

export default async function AdminDoctorsPage() {
    const doctors = await prisma.doctor.findMany({ orderBy: { order: "asc" } })

    return (
        <div className="mx-auto max-w-4xl space-y-6 p-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Doctors</h1>
                <Button ><Link href="/dashboard/doctors/new">Add doctor</Link></Button>
            </div>

            <ul className="divide-y rounded-lg border border-border">
                {doctors.map((d) => (
                    <li key={d.id} className="flex items-center gap-4 p-4">
                        <div className="flex-1">
                            <p className="font-medium">{d.name} {!d.published && <span className="text-xs text-muted-foreground">(hidden)</span>}</p>
                            <p className="text-sm text-muted-foreground">{d.specialty}</p>
                        </div>
                        <Button variant="outline" size="sm">
                            <Link href={`/dashboard/doctors/${d.id}`}>Edit</Link>
                        </Button>
                        <form action={deleteDoctor.bind(null, d.id)}>
                            <Button variant="destructive" size="sm" type="submit">Delete</Button>
                        </form>
                    </li>
                ))}
            </ul>
        </div>
    )
}