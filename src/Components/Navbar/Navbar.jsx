"use client";

import { Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import MyNavLink from "./MyNavLink";
import Logo from "@/Components/Logo/Logo";
import { authClient } from "@/lib/auth-client";
import { getUserClient } from "@/lib/core/session";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const pathName = usePathname();

  const { data: session } = authClient.useSession();
  const user = session?.user;
  console.log(user);

  const navLinks = (
    <>
      <MyNavLink href={"/"} pathName={pathName}>
        Home
      </MyNavLink>

      <MyNavLink href={"/events"} pathName={pathName}>
        Brows Events
      </MyNavLink>

      <MyNavLink href={`/dashboard/${user?.user_role}`} pathName={pathName}>
        Dashboard
      </MyNavLink>
    </>
  );

  return (
    <nav className="w-full border-b border-[#301CA0] bg-[#f0e5ff] backdrop-blur-lg">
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
                  src={user?.image || "https://i.ibb.co.com/MxfRjbYY/user.png"}
                  alt="user"
                  width={40}
                  height={40}
                  className="w-full h-full rounded-full"
                ></Image>
              </div>

              <Button
                size="sm"
                onClick={async () => await authClient.signOut()}
                className={
                  "rounded-md bg-linear-to-r from-[#7132CA] to-[#301CA0]"
                }
              >
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/signin">
                <Button
                  size="sm"
                  className={
                    "rounded-md bg-linear-to-r from-[#7132CA] to-[#301CA0]"
                  }
                >
                  Sign In
                </Button>
              </Link>

              <Link href="/signup">
                <Button
                  size="sm"
                  className={
                    "rounded-md bg-linear-to-r from-[#7132CA] to-[#301CA0]"
                  }
                >
                  Sign Up
                </Button>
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
