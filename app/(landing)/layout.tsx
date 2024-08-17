import HeadersTop from "@/components/header/landing/header-top";
import HeaderMain from "@/components/header/landing/header-main";
import Navbar from "@/components/header/landing/navbar";

export default async function LandingPagesLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
        <div className="w-full">
            <HeadersTop />
            <HeaderMain />
            <Navbar />
            {children}
        </div>
    )
}