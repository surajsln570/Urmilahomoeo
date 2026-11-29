"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function getSiteSettings() {
    let settings = await prisma.siteSettings.findFirst();
    if (!settings) {
        settings = await prisma.siteSettings.create({ data: {} });
    }
    return settings;
}

export async function updateSiteSettings(formData: FormData) {
    const existing = await prisma.siteSettings.findFirst();

    const data = {
        clinicName: formData.get("clinicName") as string,
        tagline: formData.get("tagline") as string,
        doctorName: formData.get("doctorName") as string,
        designation: formData.get("designation") as string,
        address: formData.get("address") as string,
        phone: formData.get("phone") as string,
        email: formData.get("email") as string,
        hours: formData.get("hours") as string,
        whatsapp: formData.get("whatsapp") as string,
        facebook: formData.get("facebook") as string,
        instagram: formData.get("instagram") as string,
        navSubtitle: formData.get("navSubtitle") as string,
        logoUrl: formData.get("logoUrl") as string,
        heroTitle: formData.get("heroTitle") as string,
        heroSubtitle: formData.get("heroSubtitle") as string,
    };

    if (existing) {
        await prisma.siteSettings.update({ where: { id: existing.id }, data });
    } else {
        await prisma.siteSettings.create({ data });
    }

    revalidatePath("/");
    revalidatePath("/dashboard/site-settings");
    return { success: true, message: "Settings saved successfully." };
}