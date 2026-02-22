export const metadata = {
    title: "Settings - Gennest",
};

export default function SettingsPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Settings</h1>
                <p className="text-gray-400">Manage your profile and application preferences.</p>
            </div>

            <div className="space-y-6">
                <div className="glass p-6 rounded-2xl border border-white/10">
                    <h3 className="text-lg font-medium text-white mb-4">Profile Information</h3>
                    <p className="text-sm text-gray-400 mb-6">Manage your Clerk authentication profile directly.</p>
                    <button className="px-5 py-2 bg-white text-black hover:bg-gray-100 transition rounded-xl font-medium text-sm">
                        Manage Profile
                    </button>
                </div>

                <div className="glass p-6 rounded-2xl border border-white/10">
                    <h3 className="text-lg font-medium text-white mb-4">Email Notifications</h3>

                    <div className="space-y-4">
                        <label className="flex items-center justify-between cursor-pointer p-3 rounded-lg hover:bg-white/5 transition">
                            <div>
                                <p className="font-medium text-white">Generation Completion</p>
                                <p className="text-xs text-gray-400">Receive an email when your ad finishes generating.</p>
                            </div>
                            <div className="w-11 h-6 bg-purple-500 rounded-full relative">
                                <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></span>
                            </div>
                        </label>

                        <label className="flex items-center justify-between cursor-pointer p-3 rounded-lg hover:bg-white/5 transition">
                            <div>
                                <p className="font-medium text-white">Marketing Updates</p>
                                <p className="text-xs text-gray-400">Receive news, updates, and promotions.</p>
                            </div>
                            <div className="w-11 h-6 bg-white/20 rounded-full relative">
                                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></span>
                            </div>
                        </label>
                    </div>
                </div>

                <div className="glass p-6 rounded-2xl border border-red-500/20">
                    <h3 className="text-lg font-medium text-red-400 mb-2">Danger Zone</h3>
                    <p className="text-sm text-gray-400 mb-6">Permanently delete your account and all associated data.</p>
                    <button className="px-5 py-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 transition rounded-xl font-medium text-sm">
                        Delete Account
                    </button>
                </div>
            </div>
        </div>
    );
}
