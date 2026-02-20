import { ChevronDownIcon, BellIcon } from "lucide-react";

export default function TopNav() {
    return (
        <header className="h-16 border-b border-white/10 glass flex items-center justify-between px-6 sticky top-0 z-30 ml-0 md:ml-64">
            <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/10 transition">
                    <div className="size-6 rounded bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-xs font-bold text-white">
                        P
                    </div>
                    <span className="text-sm font-medium text-white">Personal Workspace</span>
                    <ChevronDownIcon className="size-4 text-gray-400" />
                </button>
            </div>

            <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                    <div className="size-2 rounded-full bg-pink-500"></div>
                    <span className="text-xs font-medium text-gray-300">40 credits left</span>
                </div>

                <button className="p-2 text-gray-400 hover:text-white transition rounded-full hover:bg-white/5">
                    <BellIcon className="size-5" />
                </button>

                <button className="size-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 border border-white/20 ml-2 overflow-hidden">
                    <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Profile" className="w-full h-full object-cover" />
                </button>
            </div>
        </header>
    );
}
