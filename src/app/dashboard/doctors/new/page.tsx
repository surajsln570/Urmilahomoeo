import { createDoctor } from "@/actions/doctors.actions";
import { DoctorForm } from "@/components/doctors/DoctorForm";


export default function NewDoctorPage() {
    return (
        <div className="mx-auto max-w-3xl space-y-6 p-6">
            <h1 className="text-2xl font-bold">Add doctor</h1>
            <DoctorForm action={createDoctor} />
        </div>
    )
}