'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { CalendarCheck, House, LogIn, Menu, MessageSquareQuote, Phone, Stethoscope, UserPlus, UserRound, X } from "lucide-react";
import { Container } from "../ui/container";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useSession } from "next-auth/react";
import { Button } from "../ui/button";
import { AppText } from "../comman/AppText";
import NavMobile from "./NavMobile";

const navLinks = [
  { href: "/", label: "Home", icon: House },
  { href: "/appointment", label: "Book Appointment", icon: CalendarCheck },
  { href: "/#treatments", label: "Treatments", icon: Stethoscope },
  { href: "/#testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/#contact", label: "Contact", icon: Phone },
  { href: "/#about", label: "About", icon: UserRound },
];

type PublicNavProps = {
  clinicName: string;
  navSubtitle: string;
  logoUrl: string;
};

export function PublicNav({ clinicName, navSubtitle, logoUrl }: PublicNavProps) {
  const pathname = usePathname();
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { data: session } = useSession();
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isNavOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsNavOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isNavOpen]);

  const closeNav = () => setIsNavOpen(false);

  return (
    <>
      <header
        className={clsx(
          "fixed top-0 left-0 z-40 flex h-20 w-full items-center border-b transition-all duration-300",
          isScrolled
            ? "border-border bg-primary/90 shadow-sm backdrop-blur-md"
            : "border-transparent bg-primary backdrop-blur-sm"
        )}
      >
        <Container className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 w-70 leading-[0.85]">
            <Avatar size="xl">
              <AvatarImage src={logoUrl || "/logo.png"} />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div className="leading-tight ">
              <AppText className="text-primary-foreground font-bold" variant={'body'}>{clinicName}</AppText>
              {/* <p className="text-xs text-text-muted lg:text-sm">{navSubtitle}</p> */}
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative py-1 transition-colors text-primary-foreground hover:text-primary-foreground/70 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:after:scale-x-100"
              >
                <AppText variant={'body'} className="text-primary-foreground">{link.label}</AppText>
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {session ? (
              <Link
                href="/dashboard"
              // className="inline-flex h-10 items-center gap-2 rounded-md bg-primary-foreground px-5 text-sm font-semibold text-primary shadow-sm transition-all hover:opacity-90"
              >
                <Button variant={'secondary'} className={'flex gap-1'}>
                  <UserRound className="h-4 w-4" />
                  {session.user.name}
                </Button>
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-primary"
                >
                  <UserRound className="h-4 w-4" />
                  Login
                </Link>
                <Link
                  href="/appointment"
                  className={clsx(
                    "inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:opacity-90 hover:shadow-md",
                    pathname === "/appointment" && "ring-2 ring-primary/30 ring-offset-2 ring-offset-background"
                  )}
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book Appointment
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={isNavOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsNavOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-primary/10 lg:hidden"
          >
            <Menu className="h-6 w-6 text-primary-foreground" />
          </button>
        </Container>
      </header>

      <div
        onClick={closeNav}
        className={clsx(
          "fixed inset-0 z-50 bg-bg-dark/40 backdrop-blur-[2px] h-screen transition-opacity duration-300 lg:hidden",
          isNavOpen ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <NavMobile clinicName={clinicName} closeNav={closeNav} isNavOpen={isNavOpen} logoUrl={logoUrl} navLinks={navLinks} pathname={pathname} session={session} />
      </div>
    </>
  );
}