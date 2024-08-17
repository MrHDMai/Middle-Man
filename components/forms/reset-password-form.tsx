"use client"

import { useRouter, useSearchParams,  } from "next/navigation";
import { useFormState, useFormStatus } from "react-dom";

import { BiX } from "react-icons/bi";

import SubmitButton from "./submit-button";
import { resetPassword } from "@/actions/auth";

const ResetPasswordForm = () => {
  const params = useSearchParams()
  const router = useRouter()
  
  const [ errorMessage, dispatch ] = useFormState(resetPassword, undefined)
  
  const id = params.get('id')
  if (!id) {
    router.replace('/login')
  }

  return (
    <div className="w-full p-6 bg-white md:mt-0 sm:max-w-md dark:bg-gray-800 dark:border-gray-700 sm:p-8">
      <h2 className="mb-1 text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
        Change Password {errorMessage?.errors.confirm_password}
      </h2>
      <form className="mt-4 space-y-4 lg:mt-5 md:space-y-5" action={dispatch}>
        <div>
          <input type="hidden" name="id" value={id!} />
          <label
            htmlFor="password"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            New Password
          </label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="••••••••"
            className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            required
          />
          {errorMessage?.errors.password}
        </div>
        <div>
          <label
            htmlFor="confirm_password"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Confirm password
          </label>
          <input
            type="password"
            name="confirm_password"
            id="confirm_password"
            placeholder="••••••••"
            className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            required
          />
          {errorMessage?.errors.confirm_password}
        </div>
        <div className="flex items-start">
          <div className="flex items-center h-5">
            <input
              id="newsletter"
              aria-describedby="newsletter"
              type="checkbox"
              className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-primary-600 dark:ring-offset-gray-800"
              required
            />
          </div>
          <div className="ml-3 text-sm">
            <label
              htmlFor="newsletter"
              className="font-light text-gray-500 dark:text-gray-300"
            >
              I accept the{" "}
              <a
                className="font-medium text-primary-600 hover:underline dark:text-primary-500"
                href="#"
              >
                Terms and Conditions
              </a>
            </label>
          </div>
        </div>
        <SubmitButton text="Reset password" />
      </form>
      <a href="/" className="fixed top-2 md:top-10 left-2 md:left-10">
        <BiX size={40} />
      </a>
    </div>
  );
};

export default ResetPasswordForm;
