"use client";

import { useState } from "react";
import Container from "./Container";
import Logo from "./Logo";
import Link from "next/link";
import { content } from "@/data/site";
import Button from "./Button";
import { Mail } from "lucide-react";

const { navItems, cta } = content.HEADER;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-transparent fixed top-0 left-0 w-full z-50">
      <Container className="flex items-center justify-between gap-6 p-6">
        <div className="flex items-center gap-5">
          <Link href="/">
            <Logo />
          </Link>

          <div className="hidden lg:block w-[.1rem] h-5 bg-ui-foreground-muted rounded-full grow" />

          <ul className="hidden lg:flex items-center gap-5">
            {navItems.map(({ label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="text-ui-foreground-muted hover:text-ui-foreground transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center">
          <Button href={cta.href} className="hidden lg:inline-flex">
            <span>{cta.label}</span>
            <Mail aria-hidden />
          </Button>

          <button
            type="button"
            className="lg:hidden z-50"
            aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <MenuIcon isOpen={mobileOpen} />
          </button>
        </div>
      </Container>
      <MobileMenu open={mobileOpen} onOpenChange={() => setMobileOpen(false)} />
    </header>
  );
}

function MenuIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden="true"
      className="text-ui-foreground"
    >
      <line
        x1="3"
        y1="6"
        x2="21"
        y2="6"
        data-is-open={isOpen}
        className="transform-fill origin-center transition-transform duration-300 ease-out data-[is-open=true]:translate-y-1.5 data-[is-open=true]:rotate-45"
      />
      <line
        x1="3"
        y1="12"
        x2="15"
        y2="12"
        data-is-open={isOpen}
        className="transform-fill origin-[left_center] transition-all duration-300 ease-out data-[is-open=true]:scale-x-0 data-[is-open=true]:opacity-0"
      />
      <line
        x1="3"
        y1="18"
        x2="21"
        y2="18"
        data-is-open={isOpen}
        className="transform-fill origin-center transition-transform duration-300 ease-out data-[is-open=true]:-translate-y-1.5 data-[is-open=true]:-rotate-45"
      />
    </svg>
  );
}

function MobileMenu({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: () => void;
}) {
  return (
    <>
      <div
        inert={!open}
        data-open={open}
        className="w-64 max-w-[85vw] h-full top-0 right-0 fixed bg-ui-surface lg:hidden z-49 translate-x-full data-[open=true]:translate-x-0 duration-300 ease-out transition-transform"
      >
        <Container className="p-5 pt-24 h-full flex flex-col">
          <ul className="flex flex-col items-end gap-6 text-xl">
            {navItems.map(({ label, href }) => (
              <li key={`${label}-mobile`}>
                <Link onClick={onOpenChange} href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <Button
            onClick={onOpenChange}
            size="lg"
            href={cta.href}
            className="mt-auto w-full"
          >
            <span>{cta.label}</span>
            <Mail aria-hidden />
          </Button>
        </Container>
      </div>
      <div
        data-open={open}
        onClick={onOpenChange}
        className="bg-ui-foreground/25 backdrop-blur-md w-full h-full fixed top-0 left-0 opacity-0 data-[open=true]:opacity-100 pointer-events-none data-[open=true]:pointer-events-auto transition-opacity lg:hidden lg:backdrop-blur-none z-48"
      />
    </>
  );
}
