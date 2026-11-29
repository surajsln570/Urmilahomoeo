import { PublicNav } from "@/components/layout/public-nav";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { getSiteSettings } from "@/actions/site-settings.actions";

export default async function AppointmentPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PublicNav
        clinicName={settings.clinicName}
        navSubtitle={settings.navSubtitle}
        logoUrl={settings.logoUrl}
      />
      <div className="container py-26 flex justify-center">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle>Book an Appointment</CardTitle>
            <CardDescription>Choose a date to see available time slots.</CardDescription>
          </CardHeader>
          <CardContent>
            <AppointmentForm />
          </CardContent>
        </Card>
      </div>
      <Footer />
    </>
  );
}