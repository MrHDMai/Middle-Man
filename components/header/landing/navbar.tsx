import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <div className="flex w-fit gap-10 mx-auto font-medium py-4 text-blackish dark:text-gray-200">
      <div className="container">
        <div className="flex w-fit gap-10 mx-auto font-medium py-4">
          <Link href="/" passHref>
            <div className="navbar_link nav_link relative cursor-pointer">
              Home
            </div>
          </Link>
          <Link href="/news" passHref>
            <div className="navbar_link nav_link relative cursor-pointer">
              News
            </div>
          </Link>
          <Link href="/trending" passHref>
            <div className="navbar_link nav_link relative cursor-pointer">
              Trending
            </div>
          </Link>
          <Link href="/reviews" passHref>
            <div className="navbar_link nav_link relative cursor-pointer">
              Reviews
            </div>
          </Link>
          <Link href="/open-discussions" passHref>
            <div className="navbar_link nav_link relative cursor-pointer">
              Open Discussions
            </div>
          </Link>
          <Link href="/about-us" passHref>
            <div className="navbar_link nav_link relative cursor-pointer">
              About Us
            </div>
          </Link>
          <Link href="/services" passHref>
            <div className="navbar_link nav_link relative cursor-pointer">
              Services
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
