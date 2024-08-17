"use client";

import { useState, useEffect, useRef } from "react";
import { BiUser } from "react-icons/bi";

import { logout } from "@/actions/auth";

const UserDropdown = ({ user }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  const ref = useRef<any>(null);

  useEffect(() => {
    const handleOutSideClick = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target) && isOpen) {
        setIsOpen(false)
      }
    };

    if (isOpen) {
      window.addEventListener("mousedown", handleOutSideClick);
    }

    return () => {
      window.removeEventListener("mousedown", handleOutSideClick);
    };
  }, [ref, isOpen]);
  return (
    <div ref={ref}>
      <button
        id="dropdownInformationButton"
        data-dropdown-toggle="dropdownInformation"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        <BiUser
          size={20}
          className="text-gray-600 dark:text-white lg:flex text-[30px]"
        />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div
          id="dropdownInformation"
          className="z-10 fixed top-15 right-10 border border-gray-500 bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-900 dark:divide-gray-600"
        >
          <div className="px-4 py-3 text-md text-gray-900 dark:text-gray-400">
            {user.first_name} {user.last_name}
          </div>
          <ul
            className="py-2 text-sm text-gray-500 dark:text-gray-400"
            aria-labelledby="dropdownInformationButton"
          >
             <li>
              <a
                href="/dashboard/account"
                className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
              >
                Account
              </a>
            </li>
            <li>
              <a
                href="/dashboard/organizations"
                className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
              >
                Organizations
              </a>
            </li>
          </ul>
          <div className="py-2">
            <button
              className="block px-4 py-2 text-sm w-full h-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-400 dark:hover:text-white"
              onClick={() => logout()}
            >
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDropdown;
