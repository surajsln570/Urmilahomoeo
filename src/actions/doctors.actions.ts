"use server"

import { getServerSession } from "next-auth"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"

import { authOptions } from "@/lib/auth" // adjust to wherever your NextAuth options live
import { prisma } from "@/lib/prisma"
import { saveUploadedFile, validateImage } from "@/lib/upload"

const doctorSchema = z.object({
    name: z.string().min(2),
    specialty: z.string().min(2),
    qualification: z.string().min(2),
    experience: z.coerce.number().int().min(0).max(70),
    rating: z.coerce.number().min(0).max(5),
    reviews: z.coerce.number().int().min(0),
    availability: z.string().min(2),
    image: z.string().url().or(z.literal("")),
    order: z.coerce.number().int(),
    published: z.boolean(),
})

async function requireAdmin() {
    const session = await getServerSession(authOptions)
    if (!session) throw new Error("Unauthorized") // add a role check here if you have roles
}

function parse(formData: FormData) {
    return doctorSchema.parse({
        ...Object.fromEntries(formData),
        published: formData.get("published") === "on",
    })
}

const slugify = (s: string) =>
    s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

function refresh() {
    revalidatePath("/")
    revalidatePath("/admin/doctors")
}
export async function getPublishedDoctors() {
    return prisma.doctor.findMany({
        where: { published: true },
        orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    })
}
export async function createDoctor(formData: FormData) {
    await requireAdmin()
    const data = parse(formData)
    await prisma.doctor.create({
        data: { ...data, image: data.image || null, slug: slugify(data.name) },
    })
    refresh()
    redirect("/dashboard/doctors")
}

export async function updateDoctor(id: string, formData: FormData) {
    await requireAdmin()
    const data = parse(formData)
    await prisma.doctor.update({
        where: { id },
        data: { ...data, image: data.image || null },
    })
    refresh()
    redirect("/dashboard/doctors")
}

export async function deleteDoctor(id: string) {
    await requireAdmin()
    await prisma.doctor.delete({ where: { id } })
    refresh()
}

export async function uploadDoctorImage(formData: FormData) {
    //   if (!(await isAdmin())) return { success: false as const, message: "Unauthorized" };

    const file = formData.get("image") as File | null;
    if (!file || file.size === 0) return { success: false as const, message: "Image is required." };

    const imgError = validateImage(file);
    if (imgError) return { success: false as const, message: imgError };

    try {
        const url = await saveUploadedFile(file, "doctors");
        return { success: true as const, url };
    } catch (err) {
        console.error("Doctor image upload failed:", err);
        const message = err instanceof Error ? err.message : "Upload failed. Please try again.";
        return { success: false as const, message };
    }
}