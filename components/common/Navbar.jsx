"use client";
import {
    Navbar,
    NavBody,
    NavItems,
    MobileNav,
    NavbarLogo,
    NavbarButton,
    MobileNavHeader,
    MobileNavToggle,
    MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useState } from "react";
import { usePathname } from "next/navigation";
import styles from '@/styles/common/Navbar.module.scss';

export function MainNavbar() {
    const navItems = [
        {
            name: "Services",
            link: "/services",
        },
        {
            name: "Who we are",
            link: "/about",
        },
        {
            name: "Careers",
            link: "/careers",
        },
        {
            name: "HealthCare",
            link: "/healthcare",
        },
    ];

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    return (
        <Navbar className="font-satoshi">
            {/* Desktop Navigation */}
            <NavBody className="font-satoshi">
                <NavbarLogo className="font-satoshi font-bold" />
                <NavItems items={navItems} className="font-satoshi" />
                <div className="flex items-center gap-4 font-satoshi">
                    <NavbarButton href={'/contact'} variant="secondary" className="font-satoshi font-medium">Contact</NavbarButton>
                </div>
            </NavBody>

            {/* Mobile Navigation */}
            <MobileNav className="font-satoshi">
                <MobileNavHeader className="font-satoshi">
                    <NavbarLogo className="font-satoshi font-bold" />
                    <MobileNavToggle
                        isOpen={isMobileMenuOpen}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    />
                </MobileNavHeader>

                <MobileNavMenu
                    isOpen={isMobileMenuOpen}
                    onClose={() => setIsMobileMenuOpen(false)}
                    className="font-satoshi"
                >
                    {navItems.map((item, idx) => {
                        const isActive = pathname === item.link;
                        return (
                            <a
                                key={`mobile-link-${idx}`}
                                href={item.link}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`relative text-neutral-600 dark:text-neutral-300 font-satoshi font-medium ${styles.navItem} ${
                                    isActive ? styles.activeNavItem : ""
                                }`}
                            >
                                <span className="block font-satoshi">{item.name}</span>
                            </a>
                        );
                    })}

                    <NavbarButton
                        onClick={() => setIsMobileMenuOpen(false)}
                        variant="secondary"
                        className="w-full"
                    >
                        Contact
                    </NavbarButton>

                </MobileNavMenu>
            </MobileNav>
        </Navbar>
    );
}

