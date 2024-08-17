import ProfileNav from "@/components/header/profile/profile-nav";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen">
            <ProfileNav />
            {children}
        </div>
    )
}