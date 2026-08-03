"use client";

import { Button } from "@heroui/react";

const Banner = () => {
  return (
    <section className="w-full bg-linear-to-b from-purple-100/40 to-pink-100/40 py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Headline */}
        <h1 className="text-4xl max-w-4xl mx-auto md:text-6xl font-bold leading-tight">
          Book, Manage & Experience Events with{" "}
          <span className="bg-linear-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            Ticketo
          </span>
        </h1>

        {/* SubHeadline */}
        <p className="max-w-3xl mx-auto mt-6 text-gray-600 text-lg md:text-xl">
          A complete event ticket booking platform for Attendees, Organizers,
          and Admins — discover events, sell tickets, and manage everything in
          one place.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Button
            className={
              "md:px-6 md:py-3 px-4 py-2 rounded-md text-white font-semibold bg-linear-to-r from-purple-600 to-pink-500 hover:scale-105 transition-all duration-300"
            }
          >
            Explore Events
          </Button>

          <Button
            className={
              "bg-transparent border border-purple-600 text-purple-600 md:px-6 md:py-3 px-4 py-2 rounded-md hover:scale-105 transition-all duration-300"
            }
          >
            Become Organizer
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Banner;
