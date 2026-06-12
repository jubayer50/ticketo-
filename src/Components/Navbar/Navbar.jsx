"use client";

import { Button, Separator } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import MyNavLink from "./MyNavLink";
import Logo from "@/Components/Logo/Logo";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const pathName = usePathname();

  const navLinks = (
    <>
      <MyNavLink href={"/"} pathName={pathName}>
        Home
      </MyNavLink>

      <MyNavLink href={"/events"} pathName={pathName}>
        Brows Events
      </MyNavLink>

      <MyNavLink href={"/dashboard"} pathName={pathName}>
        Dashboard
      </MyNavLink>
    </>
  );

  const { data: session } = authClient.useSession();

  const user = session?.user;

  return (
    <nav className="w-full border-b border-purple-300 bg-purple-100 backdrop-blur-lg">
      <header className="flex items-center justify-between px-3 py-3 max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="sr-only">Menu</span>
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

          <div>
            <Logo></Logo>
          </div>
        </div>

        <ul className="hidden items-center gap-4 md:flex">{navLinks}</ul>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full">
                <Image
                  src={user?.image}
                  alt="user"
                  width={40}
                  height={40}
                  className="w-full h-full rounded-full"
                ></Image>
              </div>

              <p>Hi, </p>

              <Button
                size="sm"
                onClick={async () => await authClient.signOut()}
                variant="ghost"
                className={"rounded-lg"}
              >
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/signin" className="text-purple-600">
                log In
              </Link>
            </div>
          )}
        </div>
      </header>
      {isMenuOpen && (
        <div className="border-t border-separator md:hidden">
          <ul className="flex flex-col gap-2 p-4">{navLinks}</ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
