"use client";


import { toast } from "sonner";
import { updateSiteSettings } from "@/actions/site-settings.actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import type { SiteSettings } from "@prisma/client";
import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import { uploadTreatmentImage } from "@/actions/treatment.actions";

export function SiteSettingsForm({ settings }: { settings: SiteSettings }) {
    const [submitting, setSubmitting] = useState(false);
    const [logoUrl, setLogoUrl] = useState(settings.logoUrl ?? "");
    const [uploadingLogo, setUploadingLogo] = useState(false);
    const logoInputRef = useRef<HTMLInputElement>(null);

    async function onLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploadingLogo(true);
        const formData = new FormData();
        formData.append("image", file);
        const result = await uploadTreatmentImage(formData);
        setUploadingLogo(false);
        if (!result.success) { toast.error(result.message); return; }
        setLogoUrl(result.url as string);
        toast.success("Logo uploaded");
    }
    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setSubmitting(true);
        const formData = new FormData(e.currentTarget);
        const result = await updateSiteSettings(formData);
        setSubmitting(false);
        if (result.success) toast.success(result.message);
        else toast.error(result.message);
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Site Settings</h1>
            <form onSubmit={onSubmit} className="space-y-4 max-w-xl">
                <div className="space-y-1">
                    <Label>Clinic Name</Label>
                    <Input name="clinicName" defaultValue={settings.clinicName} required />
                </div>
                <div className="space-y-1">
                    <Label>Tagline</Label>
                    <Input name="tagline" defaultValue={settings.tagline} required />
                </div>
                <div className="space-y-1">
                    <Label>Doctor Name</Label>
                    <Input name="doctorName" defaultValue={settings.doctorName} required />
                </div>
                <div className="space-y-1">
                    <Label>Designation</Label>
                    <Input name="designation" defaultValue={settings.designation} required />
                </div>
                <div className="space-y-1">
                    <Label>Address</Label>
                    <Input name="address" defaultValue={settings.address} required />
                </div>
                <div className="space-y-1">
                    <Label>Phone</Label>
                    <Input name="phone" defaultValue={settings.phone} required />
                </div>
                <div className="space-y-1">
                    <Label>Email</Label>
                    <Input name="email" type="email" defaultValue={settings.email} required />
                </div>
                <div className="space-y-1">
                    <Label>Working Hours</Label>
                    <Input name="hours" defaultValue={settings.hours} required />
                </div>
                <div className="space-y-1">
                    <Label>WhatsApp URL</Label>
                    <Input name="whatsapp" defaultValue={settings.whatsapp} />
                </div>
                <div className="space-y-1">
                    <Label>Facebook URL</Label>
                    <Input name="facebook" defaultValue={settings.facebook} />
                </div>
                <div className="space-y-1">
                    <Label>Instagram URL</Label>
                    <Input name="instagram" defaultValue={settings.instagram} />
                </div>
                <input type="hidden" name="logoUrl" value={logoUrl} />

                <div className="space-y-1">
                    <Label>Nav Subtitle</Label>
                    <Input name="navSubtitle" defaultValue={settings.navSubtitle} required />
                </div>

                <div className="space-y-1">
                    <Label>Logo</Label>
                    <div className="flex items-center gap-2">
                        <Input value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} placeholder="Logo URL" />
                        <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="hidden"
                            ref={logoInputRef}
                            onChange={onLogoUpload}
                        />
                        <Button type="button" variant="outline" size="icon" disabled={uploadingLogo} onClick={() => logoInputRef.current?.click()}>
                            {uploadingLogo ? <Spinner className="h-4 w-4" /> : <UploadCloud className="h-4 w-4" />}
                        </Button>
                    </div>
                    {logoUrl && <img src={logoUrl} alt="Logo preview" className="h-12 w-12 object-contain mt-2 rounded" />}
                </div>
                <div className="space-y-1">
                    <Label>Hero Title</Label>
                    <Input name="heroTitle" defaultValue={settings.heroTitle} required />
                </div>

                <div className="space-y-1">
                    <Label>Hero Subtitle</Label>
                    <Input name="heroSubtitle" defaultValue={settings.heroSubtitle} required />
                </div>
                <Button type="submit" disabled={submitting}>
                    {submitting && <Spinner className="mr-2" />}
                    Save Settings
                </Button>
            </form>
        </div>
    );
}