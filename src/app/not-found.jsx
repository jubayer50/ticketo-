"use client";

import { Button } from "@heroui/react";
import Link from "next/link";

const NotFound = () => {
  return (
    <section className="w-full min-h-screen bg-linear-to-b from-[#f7f1fd] to-[#f3f1ff] px-6 py-12 flex items-center justify-center">
      <div className="max-w-3xl mx-auto text-center">
        {/* Error Code */}
        <h2 className="text-[120px] md:text-[160px] lg:text-[200px] font-extrabold leading-none bg-linear-to-r from-[#7132CA] to-[#301CA0] bg-clip-text text-transparent">
          404
        </h2>

        {/* Divider Line */}
        <div className="w-20 h-1 bg-linear-to-r from-[#7132CA] to-[#301CA0] mx-auto my-4 rounded-full" />

        {/* Heading */}
        <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mt-4">
          Page Not Found
        </h1>

        {/* Description */}
        <p className="max-w-2xl mx-auto mt-3 text-gray-600 text-sm md:text-base">
          Oops! The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Button
            as={Link}
            href="/"
            className="md:px-8 md:py-3 px-6 py-2.5 rounded-md text-white font-semibold bg-linear-to-r from-[#7132CA] to-[#301CA0] hover:scale-105 transition-all duration-300 shadow-md"
          >
            Back to Home
          </Button>

          <Button
            as={Link}
            href="/events"
            className="bg-transparent backdrop-blur-sm border border-[#301CA0] text-[#7132CA] md:px-8 md:py-3 px-6 py-2.5 rounded-md hover:scale-105 hover:bg-white transition-all duration-300"
          >
            Explore Events
          </Button>
        </div>

        {/* Decorative Element */}
        <div className="mt-10 flex justify-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#7132CA] opacity-40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#301CA0] opacity-40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#7132CA] opacity-20" />
        </div>
      </div>
    </section>
  );
};

export default NotFound;
