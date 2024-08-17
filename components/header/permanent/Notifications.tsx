import { FiBell } from "react-icons/fi";

export default function Notifications({ count }: { count: number }) {
    return (
        <div className="relative">
            <FiBell size={20} className="text-gray-600 dark:text-white lg:flex text-[30px]" />
            <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              {count || 0}
            </div>
          </div>
    )
}