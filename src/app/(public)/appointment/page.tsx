import { PublicNav } from "@/components/layout/public-nav";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { getSiteSettings } from "@/actions/site-settings.actions";
import { getPublishedDoctors } from "@/actions/doctors.actions";

export default async function AppointmentPage({
  searchParams,
}: {
  searchParams: Promise<{ doctor?: string }>;
}) {
  const { doctor } = await searchParams;
  const settings = await getSiteSettings();
  const doctors = await getPublishedDoctors();

  const options = doctors.map((d) => ({ id: d.id, name: d.name, specialty: d.specialty }));
  const defaultDoctorId = options.some((d) => String(d.id) === doctor) ? doctor : undefined;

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
            <AppointmentForm doctors={options} defaultDoctorId={defaultDoctorId} />
          </CardContent>
        </Card>
      </div>
      <Footer />
    </>
  );
}