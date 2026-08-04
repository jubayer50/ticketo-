"use client";

import Logo from "@/Components/Logo/Logo";
import { getUserClient } from "@/lib/core/session";
import {
  Bars,
  Briefcase,
  ChartLine,
  ClockArrowRotateLeft,
  FileDollar,
  LayoutList,
  Person,
  Persons,
  Plus,
} from "@gravity-ui/icons";
import { Button, Drawer } from "@heroui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const SideBar = () => {
  const pathName = usePathname();
  const user = getUserClient();

  const attendeeNavContents = [
    {
      href: "/dashboard/attendee/booking-history",
      icon: ClockArrowRotateLeft,
      label: "Booking history",
    },
    {
      href: "/dashboard/attendee/payment-history",
      icon: FileDollar,
      label: "Payment history",
    },
    {
      href: "/dashboard/attendee/profile",
      icon: Person,
      label: "Profile update",
    },
  ];

  const organizerNavContents = [
    { href: "/dashboard/organizer/add-event", icon: Plus, label: "Add event" },
    {
      href: "/dashboard/organizer/manage-events",
      icon: Briefcase,
      label: "Manage events",
    },
    {
      href: "/dashboard/organizer/booking-list",
      icon: LayoutList,
      label: "Booking list",
    },
  ];

  const adminNavContents = [
    {
      href: "/dashboard/admin/user-management",
      icon: Persons,
      label: "User management",
    },
    {
      href: "/dashboard/admin/event-manage",
      icon: Briefcase,
      label: "Event Manage",
    },
    {
      href: "/dashboard/admin/transaction-history",
      icon: FileDollar,
      label: "Transaction history",
    },
    {
      href: "/dashboard/admin/system-analyzer",
      icon: ChartLine,
      label: "System analytics",
    },
  ];

  const navLinksMap = {
    attendee: attendeeNavContents,
    organizer: organizerNavContents,
    admin: adminNavContents,
  };

  const navItems = navLinksMap[user?.user_role] || "attendee";

  const navContent = (
    <>
      {navItems.map((nav) => (
        <Link
          href={nav.href}
          key={nav.label}
          className={`flex items-center gap-4 hover:bg-gray-200 px-3 py-1.5 font-medium ${pathName == nav.href ? "text-[#301CA0] font-bold bg-[#301CA020] border-r-2 border-[#301CA0]" : ""}`}
        >
          <nav.icon className="size-5"></nav.icon>
          {nav.label}
        </Link>
      ))}
    </>
  );

  return (
    <div>
      <aside className="w-64 bg-gray-100 hidden md:flex flex-col min-h-screen">
        <div className="py-4 border-b border-[#301CA0] px-6">
          <Logo></Logo>
        </div>

        <div className="space-y-2 mt-6 px-6">{navContent}</div>
      </aside>

      <Drawer>
        <Button
          variant="secondary"
          className={"w-full rounded-none justify-start md:hidden"}
        >
          <Bars />
        </Button>
        <Drawer.Backdrop>
          <Drawer.Content placement="left">
            <Drawer.Dialog>
              <Drawer.CloseTrigger />
              <Drawer.Header>
                <Drawer.Heading>Navigation</Drawer.Heading>
              </Drawer.Header>
              <Drawer.Body>
                <nav className="flex flex-col gap-1 space-y-1">
                  {navContent}
                </nav>
              </Drawer.Body>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>
    </div>
  );
};

export default SideBar;
