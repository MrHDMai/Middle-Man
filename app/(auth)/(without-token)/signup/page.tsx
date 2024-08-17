import SignupForm from "@/components/forms/signup-form"

export default function SignupPage() {
  return (
    <div className="flex flex-row w-full h-screen">
      <div className="flex w-full h-full ">
        <div className="w-full h-full">
          <div className="flex items-center justify-center h-full">
            <SignupForm />
          </div>
        </div>
      </div>
    </div>
  );
}
