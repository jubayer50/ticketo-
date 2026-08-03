import Link from "next/link";

const MyNavLink = ({ href, pathName, children, className }) => {
  return (
    <>
      <li>
        <Link
          href={href}
          className={`${pathName === href ? "text-[#7132CA] font-bold" : ""} font-medium ${className}`}
        >
          {children}
        </Link>
      </li>
    </>
  );
};

export default MyNavLink;
