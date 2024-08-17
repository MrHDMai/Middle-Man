import ResetPasswordForm from "@/components/forms/reset-password-form";

export default function ResetPasswordPage() {
    return (
      <div className="flex flex-row w-full h-screen">
        <div className="w-full h-full">
          <div className="flex items-center justify-center h-full ">
            <ResetPasswordForm />
          </div>
        </div>
      </div>
    );
  }