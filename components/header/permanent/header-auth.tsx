import { getUser } from "@/lib/dal";
import UserDropdown from "./user-dropdown";
import Notifications from "./notifications";

export default async function HeaderAuth() {
  const data = await getUser();
  const user = data && JSON.parse(data);

  return (
    <div>
      {!user ? (
        <div className="space-x-4">
          <a
            href="/login"
            className="border border-gray-300 rounded-md p-2 hover:bg-gray-200 dark:hover:bg-gray-900"
          >
            Login
          </a>
          <a
            href="/signup"
            className="border border-gray-300 rounded-md p-2 hover:bg-gray-200 dark:hover:bg-gray-900"
          >
            Signup
          </a>
        </div>
      ) : (
        <div className="flex space-x-4">
          <UserDropdown user={user} />
          <Notifications count={user.notifications.length || 0} />
        </div>
      )}
    </div>
  );
}
