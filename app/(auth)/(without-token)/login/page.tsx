import LoginForm from "@/components/forms/login-form"

export default function LoginPage() {
  return (
    <div className="flex flex-row w-full h-screen">
      <div className="w-full h-full">
        <div className="flex items-center justify-center h-full ">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
