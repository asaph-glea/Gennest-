import Sidebar from "@/components/Sidebar";
import TopNav from "@/components/TopNav";

export const metadata = {
    title: 'Dashboard - Gennest',
    description: 'Manage your AI-generated ad creatives.',
};

export default function DashboardLayout({ children }) {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-pink-500/30">
            <Sidebar />
            <div className="flex flex-col flex-1">
                <TopNav />
                <main className="flex-1 md:ml-64 p-6 overflow-x-hidden">
                    {children}
                </main>
            </div>
        </div>
    );
}
