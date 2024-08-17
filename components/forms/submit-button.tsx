import { useFormStatus } from "react-dom";

function SubmitButton({ text, children }: { text?: string, children?: React.ReactNode }) {
  const { pending } = useFormStatus();

  const handleClick = (event: any) => {
    if (pending) {
      event.preventDefault();
    }
  };

  return (
    <button
      aria-disabled={pending}
      className="rounded-md p-3 w-full border dark:border-0 dark:bg-darkButton text font-medium items-center flex justify-center"
      type="submit"
      onClick={handleClick}
    >
      {text ? text : children}
    </button>
  );
}

export default SubmitButton;
