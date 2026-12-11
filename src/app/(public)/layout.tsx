import { PublicNav } from "@/components/layout/public-nav";
import { Footer } from "@/components/layout/footer";
import ContactButtons from "@/components/layout/ContactButtons";
import { getSiteSettings } from "@/actions/site-settings.actions";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <>
      <PublicNav
        clinicName={settings.clinicName}
        navSubtitle={settings.navSubtitle}
        logoUrl={settings.logoUrl}
      />
      {children}
      <Footer />
      <ContactButtons />
    </>
  );
}