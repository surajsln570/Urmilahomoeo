import clsx from 'clsx';
import Link from 'next/link';
import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { AppText } from '../comman/AppText';
import { Button } from '../ui/button';
import { LogIn, UserPlus, UserRound, X } from 'lucide-react';

export default function NavMobile({ isNavOpen, closeNav, logoUrl, clinicName, navLinks, pathname, session }: { isNavOpen: boolean; closeNav: () => void; logoUrl: string; clinicName: string, navLinks: any[]; pathname: string; session: any }) {
    return (
        <aside
            id="mobile-nav"
            aria-hidden={!isNavOpen}
            onClick={(e) => e.stopPropagation()}
            className={clsx(
                "absolute left-0 top-0 flex h-full w-[85vw] max-w-sm flex-col bg-primary shadow-xl transition-transform duration-300",
                isNavOpen ? "translate-x-0" : "-translate-x-full"
            )}
        >
            <div className="flex items-center justify-between border-b border-border-secondary p-4">
                <Link href="/" onClick={closeNav} className="flex items-center gap-3">
                    <Avatar size="xl">
                        <AvatarImage src={logoUrl || "/logo.png"} />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <div className="leading-tight">
                        <AppText className="text-primary-foreground font-bold" variant={'body'}>{clinicName}</AppText>
                    </div>
                </Link>
                <button
                    type="button"
                    aria-label="Close menu"
                    onClick={closeNav}
                    className="inline-flex h-10 w-10 text-primary-foreground items-center justify-center rounded-md transition-colors hover:bg-primary/10"
                >
                    <X className="h-5 w-5" />
                </button>
            </div>

            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-4">
                {navLinks.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={closeNav}
                            className={clsx(
                                "flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium transition-colors  text-primary-foreground hover:text-primary-foreground/70",
                                isActive && "bg-primary/10 text-primary"
                            )}
                        >
                            <Icon className="h-5 w-5" />
                            <AppText variant={'body'} className="text-primary-foreground"> {link.label}</AppText>
                        </Link>
                    );
                })}
            </nav>

            <div className="grid grid-cols-2 gap-3 border-t border-border p-4">
                {session ? (
                    <Link
                        href="/dashboard"
                        onClick={closeNav}
                        className="flex justify-center  w-full"
                    // className="col-span-2 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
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
                            onClick={closeNav}
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border text-sm font-medium transition-colors hover:bg-primary/10"
                        >
                            <LogIn className="h-4 w-4" />
                            Login
                        </Link>
                        <Link
                            href="/register"
                            onClick={closeNav}
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                        >
                            <UserPlus className="h-4 w-4" />
                            Register
                        </Link>
                    </>
                )}
            </div>
        </aside>
    )
}
