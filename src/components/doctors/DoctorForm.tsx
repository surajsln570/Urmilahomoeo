"use client"

import { useRef, useState } from "react"
import { toast } from "sonner"
import { UploadCloud } from "lucide-react"
import type { Doctor } from "@prisma/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { uploadDoctorImage } from "@/actions/doctors.actions"

export function DoctorForm({
    action,
    doctor,
}: {
    action: (formData: FormData) => void | Promise<void>
    doctor?: Doctor
}) {
    const [imageUrl, setImageUrl] = useState(doctor?.image ?? "")
    const [uploading, setUploading] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

    async function onImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0]
        if (!file) return
        setUploading(true)
        const formData = new FormData()
        formData.append("image", file)
        const result = await uploadDoctorImage(formData)
        setUploading(false)
        e.target.value = "" // lets you pick the same file again
        if (!result.success) {
            toast.error(result.message)
            return
        }
        setImageUrl(result.url as string) // auto-fills the URL field
        toast.success("Image uploaded")
    }

    const field = (name: string, label: string, type = "text", defaultValue?: string | number) => (
        <div className="space-y-2">
            <Label htmlFor={name}>{label}</Label>
            <Input id={name} name={name} type={type} defaultValue={defaultValue} required />
        </div>
    )

    return (
        <form action={action} className="grid gap-4 sm:grid-cols-2">
            {field("name", "Name", "text", doctor?.name)}
            {field("specialty", "Specialty", "text", doctor?.specialty)}
            {field("qualification", "Qualification", "text", doctor?.qualification)}
            {field("availability", "Availability", "text", doctor?.availability)}
            {field("experience", "Experience (years)", "number", doctor?.experience)}
            {field("rating", "Rating (0-5)", "number", doctor?.rating ?? 5)}
            {field("reviews", "Review count", "number", doctor?.reviews ?? 0)}
            {field("order", "Display order", "number", doctor?.order ?? 0)}

            <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="image">Photo</Label>
                <div className="flex items-center gap-2">
                    <Input
                        id="image"
                        name="image"
                        type="url"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="Paste image URL or upload"
                    />
                    <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        ref={fileInputRef}
                        onChange={onImageUpload}
                    />
                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        disabled={uploading}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        {uploading ? <Spinner className="h-4 w-4" /> : <UploadCloud className="h-4 w-4" />}
                    </Button>
                </div>
            </div>

            <label className="flex items-center gap-2 text-sm sm:col-span-2">
                <input type="checkbox" name="published" defaultChecked={doctor?.published ?? true} />
                Show on website
            </label>

            <Button type="submit" className="sm:col-span-2" disabled={uploading}>
                Save doctor
            </Button>
        </form>
    )
}