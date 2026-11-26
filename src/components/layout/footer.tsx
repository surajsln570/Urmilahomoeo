import Link from "next/link";
import type { ReactNode } from "react";
import { Clock, Facebook, Instagram, Leaf, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "../ui/container";

const quickLinks = [
  { href: "/#treatments", label: "Treatments" },
  { href: "/#testimonials", label: "Testimonials" },
  { href: "/appointment", label: "Book Appointment" },
];

const socialLinks = [
  { href: "https://wa.me/919695455228", label: "WhatsApp", icon: MessageCircle },
  { href: "https://m.facebook.com/profile.php?id=100007387778966&name=STSDirectNavUserDecorator", label: "Facebook", icon: Facebook },
  { href: "https://www.instagram.com/deepak2792singh?exln=NnFvdzcyd2F5cmd1", label: "Instagram", icon: Instagram },
];

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="relative mb-5 pb-3 text-base font-semibold text-white [font-family:'Fraunces',Georgia,serif]">
      {children}
      <span className="absolute bottom-0 left-0 h-0.5 w-8 rounded-full bg-[#d8b26a]/85" />
    </h3>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#0d2b21] to-[#0a2118] text-[#eef4ef] lg:mt-20">
      {/* subtle organic top wave */}
      <svg
        className="absolute inset-x-0 top-0 h-16 w-full text-[#9dc5a8] opacity-[0.07]"
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,32 C240,64 480,0 720,24 C960,48 1200,16 1440,40 L1440,0 L0,0 Z"
          fill="currentColor"
        />
      </svg>

      {/* soft glows */}
      <div className="pointer-events-none absolute -left-32 -top-40 h-[420px] w-[420px] rounded-full bg-[#9dc5a8]/15 blur-[90px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-28 h-[380px] w-[380px] rounded-full bg-[#d8b26a]/12 blur-[90px]" />

      <Container className="relative">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:py-16">

          {/* Brand */}
          <div className="space-y-5 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-[#d8b26a]/35 bg-[#d8b26a]/10 text-[#d8b26a]">
                <Leaf className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-2xl font-semibold text-white [font-family:'Fraunces',Georgia,serif]">
                  Curative
                </h3>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#9dc5a8]">
                  Homoeo Clinic
                </p>
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-sm leading-relaxed text-[#a3bfaf]">
                Homoeo Clinic And Research Centre
              </p>
              <p className="text-sm italic leading-relaxed text-[#7f9c8c]">
                ( Healing Naturally, Living Healthy )
              </p>
            </div>

            <div className="border-l-2 border-[#d8b26a]/70 pl-3">
              <p className="font-semibold text-white">Dr. Deepak Singh (BHMS)</p>
              <p className="text-sm text-[#a3bfaf]">Homoeopathic Consultant</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group relative inline-block text-sm text-[#a3bfaf] transition-all duration-200 hover:pl-4 hover:text-white"
                  >
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[#d8b26a] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      ›
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-1">
            <FooterHeading>Contact</FooterHeading>
            <ul className="space-y-3 text-sm text-[#a3bfaf]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d8b26a]" />
                <span>Baraunsha, Sultanpur, Uttar Pradesh</span>
              </li>
              <li>
                <a
                  href="tel:+919695455228"
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#d8b26a]" />
                  +91 9695455228
                </a>
              </li>
              <li>
                <a
                  href="mailto:deepaksingh901011994@gmail.com"
                  className="flex items-center gap-3 break-all transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#d8b26a]" />
                  deepaksingh901011994@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#d8b26a]" />
                <span>Mon – Sat, 9:00 AM – 7:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <FooterHeading>Follow Us</FooterHeading>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#9dc5a8]/25 bg-white/[0.03] text-[#a3bfaf] transition-all duration-300 hover:-translate-y-1 hover:border-[#d8b26a] hover:bg-[#d8b26a] hover:text-[#0a2118]"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-[#9dc5a8]/15 py-6 text-xs text-[#7f9c8c] sm:flex-row">
          <p>
            © {new Date().getFullYear()} Curative · Homoeo Clinic And Research Centre
          </p>
          <p>Healing Naturally, Living Healthy</p>
        </div>
      </Container>
    </footer>
  );
}