import Image from "next/image";
import Link from "next/link";
import { PublicNav } from "@/components/layout/public-nav";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { getActiveHeroImages } from "@/actions/hero-image.actions";
import { getAllTreatments } from "@/actions/treatment.actions";
import { Container } from "@/components/ui/container";
import { HeartHandshake, Stethoscope, Video } from "lucide-react";
import { getSiteSettings } from "@/actions/site-settings.actions";
import Page from "@/components/comman/Page";
import HeroSection from "@/components/website/HeroSection";
import Section from "@/components/comman/Section";
import ServiceSection from "@/components/website/ServiceSection";
import WhyChooseUsSection from "@/components/website/WhyChooseUsSection";
import AboutSection from "@/components/website/AboutSection";
import ContactButtons from "@/components/layout/ContactButtons";
import { DoctorsSection } from "@/components/website/DoctorsSection";
import { getPublishedDoctors } from "@/actions/doctors.actions";
// Converted from routes/web.php `/` + app/modules/website/resources/views/screens/homescreen/homescreen.blade.php
export default async function HomePage() {
  const [heroImages, treatments, settings, doctors] = await Promise.all([
    getActiveHeroImages(),
    getAllTreatments(),
    getSiteSettings(),
    getPublishedDoctors()
  ]);
  const hero = heroImages[0];

  return (
    <Page className="pt-[80px] relative">
      <PublicNav
        clinicName={settings.clinicName}
        navSubtitle={settings.navSubtitle}
        logoUrl={settings.logoUrl}
      />
      <HeroSection hero={hero} settings={settings} />
      <ServiceSection treatments={treatments} />
      <DoctorsSection doctors={doctors} />
      {/* <AboutSection settings={settings} hero={hero.heroImage} /> */}
      <WhyChooseUsSection clinicName={settings.clinicName} />

      <Footer />
      <ContactButtons />
    </Page>
  );
}
