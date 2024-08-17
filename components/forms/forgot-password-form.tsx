"use client";

import { useFormState, useFormStatus } from "react-dom";

import SubmitButton from "./submit-button";
import { BiX } from "react-icons/bi";

import { requestPasswordReset } from "@/actions/auth";

const ForgotPasswordForm = () => {
  const [ errorMessage, dispatch ] = useFormState(requestPasswordReset, undefined)
  return (
    <div className="w-full p-6 bg-white md:mt-0 sm:max-w-md dark:bg-gray-800 dark:border-gray-700 sm:p-8">
      <h1 className="mb-1 text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
        Forgot your password?
      </h1>
      <p className="font-light text-gray-500 dark:text-gray-400">
        Don&apos;t worry! Just type in your email and we will send you a code to
        reset your password!
      </p>
      <form className="mt-4 space-y-4 lg:mt-5 md:space-y-5" action={dispatch}>
        <div>
          <label
            htmlFor="email"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Your email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="name@company.com"
            required
          />
        </div>
        <div className="flex items-start">
          <div className="flex items-center h-5">
            <input
              id="terms"
              aria-describedby="terms"
              type="checkbox"
              className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-primary-600 dark:ring-offset-gray-800"
              required
            />
          </div>
          <div className="ml-3 text-sm">
            <label
              htmlFor="terms"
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
        <SubmitButton text="Reset Password" />
      </form>
      <a href="/" className="fixed top-2 md:top-10 left-2 md:left-10">
        <BiX size={40} />
      </a>
    </div>
  );
};

export default ForgotPasswordForm;
