"use client";

import { useFormState } from "react-dom";
import { createOrganization } from "@/actions/organization";
import SubmitButton from "./submit-button";

export default function CreateOrganizationForm({
  setIsModalOpen,
}: {
  setIsModalOpen?: (value: boolean) => void;
}) {
  const handleCreateOrganization = async (state: unknown, formData: FormData) => {
    const org = await createOrganization(state, formData);
    if (org?.errors || errorMessage?.errors) {
      return org;
    }
    console.log(org)

    console.log("err message: ", errorMessage)

    if (setIsModalOpen) {
      setIsModalOpen(false);
    }
    return org;
  };
  const [errorMessage, dispatch] = useFormState(handleCreateOrganization, undefined);

  return (
    <form action={dispatch}>
      <div className="grid gap-4 mb-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
            placeholder="Type product name"
            required
          />
        </div>
        <div>
          <label
            htmlFor="description"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Description
          </label>
          <input
            type="text"
            name="description"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
            placeholder="Product Parent Company"
            required
          />
        </div>
        <div className="w-full">
          <SubmitButton>
            <div className="inline-flex">
              <svg
                className="mr-1 -ml-1 w-6 h-6"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                  clipRule="evenodd"
                ></path>
              </svg>
             Create Organization
            </div>
          </SubmitButton>
        </div>
      </div>
    </form>
  );
}
