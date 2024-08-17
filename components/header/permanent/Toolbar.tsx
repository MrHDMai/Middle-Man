import ThemeSwitcher from "@/components/theme-switcher";
import HeaderAuth from "@/components/header/permanent/header-auth";

export default function Toolbar() {
    return (
        <div className="flex mr-10 items-center justify-end space-x-4 w-full sm:mr-20">
          <HeaderAuth />
          <ThemeSwitcher />
        </div>
    )
}