import { getSiteSettings } from "@/actions/site-settings.actions";
import { SiteSettingsForm } from "@/components/dashboard/site-settings-form";

export default async function SiteSettingsPage() {
    const settings = await getSiteSettings();
    return <SiteSettingsForm settings={settings} />;
}