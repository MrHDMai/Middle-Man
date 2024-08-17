"use client";

import { useEffect, useRef, useState } from "react";
import {
  FaCheck,
  FaCirclePlus,
  FaMagnifyingGlass,
} from "react-icons/fa6";
import { Command, CommandItem, CommandSeparator } from "cmdk";
import { LuChevronsUpDown } from "react-icons/lu";
import { GoOrganization } from "react-icons/go";
import { useParams, useRouter } from "next/navigation";

import { classNames } from "@/utils/classname";

interface OrgSwitcherProps {
  className: string;
  items: any;
}

export default function OrgSwitcher({
  className,
  items = [],
}: OrgSwitcherProps) {
  const params = useParams();
  const router = useRouter();
  const ref = useRef<any>(null);

  const formattedItems = items.map((item: any) => ({
    label: item.name,
    value: item._id,
  }));

  console.log(formattedItems)

  const currentOrganization = formattedItems.find(
    (item: any) => item.value === params.organizationId
  ) || formattedItems[0];

  const [open, setOpen] = useState(false);

  const onOrganizationSelect = (org: { value: string; label: string }) => {
    setOpen(false);
    router.push(`/dashboard/organizations/${org.value}/overview`)
  };

  useEffect(() => {
    const handleOutSideClick = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target) && open) {
        setOpen(false)
      }
    };

    if (open) {
      window.addEventListener("mousedown", handleOutSideClick);
    }

    return () => {
      window.removeEventListener("mousedown", handleOutSideClick);
    };
  }, [ref, open]);

  return (
    <div ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        role="combobox"
        aria-expanded={open}
        aria-controls=""
        aria-label="Select a store"
        className={classNames(
          "w-[150px] md:w-[200px] p-2 justify-between inline-flex items-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-transparent shadow-sm hover:bg-gray-200 dark:bg-gray-900 dark:hover:bg-gray-700 hover:text-accent-foreground",
          className
        )}
      >
        <GoOrganization className="mr-2 h-4 w-4" />
        <span className="overflow-hidden text-ellipsis">{currentOrganization?.label}</span>
        <LuChevronsUpDown className="ml-auto h-4 w-4 shrink-0 opacity-50" />
      </button>

      <div
        role="tooltip"
        className={classNames(
          !open && "opacity-0 hidden",
          "absolute z-40 w-64 text-sm text-gray-500 transition-opacity duration-300 bg-white border border-gray-200 rounded-lg shadow-sm  dark:text-gray-400 dark:border-gray-600 dark:bg-gray-900"
        )}
      >
        <div className="p-3">
          <Command
            label="Command Menu"
            className="flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground"
          >
            <div
              className="flex items-center border-b px-3"
              cmdk-input-wrapper=""
            >
              <FaMagnifyingGlass className="mr-2 h-4 w-4 shrink-0 opacity-50" />
              <Command.Input
                placeholder="Search Organizations..."
                className="flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
            <Command.List className="max-h-[300px] overflow-y-auto overflow-x-hidden">
              <Command.Empty className="py-6 text-center text-sm">
                No results found.
              </Command.Empty>
              <Command.Group
                heading="Organizations"
                className="overflow-hidden text-foreground p-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs"
              >
                {formattedItems.map((org: any) => (
                  <CommandItem
                    key={org.value}
                    onSelect={() => onOrganizationSelect(org)}
                    className="relative flex cursor-default select-none items-center rounded-md px-2 py-1.5 text-sm outline-none aria-selected:bg-gray-200 dark:aria-selected:bg-gray-700 aria-selected:text-accent-foreground"
                  >
                    <GoOrganization className="mr-2 h-4 w-4" />
                    {org.label}
                    <FaCheck
                      className={classNames(
                        "ml-auto h-4 w-4",
                        currentOrganization?.value === org.value
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))}
              </Command.Group>
            </Command.List>
            <CommandSeparator className="-mx-1 h-px bg-gray-200" />
            <Command.List className="max-h-[300px] overflow-y-auto overflow-x-hidden">
              <Command.Group className="overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground">
                <CommandItem
                  className="relative flex rounded-md items-center px-2 py-1.5 text-sm outline-none aria-selected:bg-gray-200 dark:aria-selected:bg-gray-700 aria-selected:text-accent-foreground"
                  
                >
                  <button 
                    className="flex"
                    onClick={() => {
                    setOpen(false);
                    router.push(`/dashboard/organizations/create`)
                  }}>
                    <FaCirclePlus className="mr-2 h-5 w-5" />
                    Create Organization
                  </button>
                </CommandItem>
              </Command.Group>
            </Command.List>
          </Command>
        </div>
      </div>
    </div>
  );
}
