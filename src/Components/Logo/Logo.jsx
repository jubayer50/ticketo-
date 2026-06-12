import { Ticket } from "@gravity-ui/icons";
import Link from "next/link";

const Logo = () => {
  return (
    <div className="">
      {/* Icon */}
      <Link href={"/"} className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-md bg-linear-to-r from-purple-600 to-pink-500 flex items-center justify-center">
          <Ticket className="text-white w-6 h-6"></Ticket>
        </div>

        {/* Brand Name */}
        <h1 className="text-2xl font-bold">
          <span className="bg-linear-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            Tick
          </span>
          eto
        </h1>
      </Link>
    </div>
  );
};

export default Logo;
