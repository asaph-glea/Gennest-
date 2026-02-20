'use client';

import { PlusIcon, Image as ImageIcon, VideoIcon, MoreHorizontalIcon, ArrowRightIcon, FolderOpenIcon } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

export default function DashboardPage() {
    // Toggle this to see empty state vs populated state
    const [hasProjects, setHasProjects] = useState(false);

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mt-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Welcome back, Creator 👋</h1>
                    <p className="text-gray-400">Here's what's happening in your workspace today.</p>
                </div>
            </header>

            {/* Primary Action Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full glass rounded-2xl p-8 border border-white/10 relative overflow-hidden group hover:border-white/20 transition cursor-pointer"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition duration-500" />
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <div className="size-12 rounded-full bg-white/10 flex items-center justify-center mb-4 text-white">
                            <PlusIcon className="size-6" />
                        </div>
                        <h2 className="text-2xl font-semibold text-white mb-2">Create New Ad Creatives</h2>
                        <p className="text-gray-300 max-w-lg mb-6 line-clamp-2">Start a new project by uploading your product and model images. Generate variations for Meta, TikTok, and more.</p>
                    </div>

                    <Link href="/dashboard/project/new" className="h-12 px-8 rounded-full bg-white text-black font-semibold flex items-center gap-2 hover:bg-gray-200 transition active:scale-95 whitespace-nowrap">
                        <PlusIcon className="size-5" />
                        Start Creating
                    </Link>
                </div>
            </motion.div>

            {/* Recent & History row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Recent Projects */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-white">Recent Projects</h3>
                        {hasProjects && (
                            <Link href="#" className="text-sm font-medium text-pink-400 hover:text-pink-300 transition flex items-center gap-1">
                                View all <ArrowRightIcon className="size-4" />
                            </Link>
                        )}
                    </div>

                    {hasProjects ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="glass rounded-xl p-4 flex gap-4 hover:bg-white/5 transition cursor-pointer group border-white/5">
                                    <div className="size-16 rounded-lg bg-black overflow-hidden relative border border-white/10">
                                        <img src={`https://picsum.photos/seed/${i * 10}/200`} alt="Project thumbnail" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition" />
                                    </div>
                                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                                        <h4 className="font-medium text-white truncate mb-1">Nike Summer Campaign</h4>
                                        <p className="text-xs text-gray-400 truncate flex items-center gap-1">
                                            <ImageIcon className="size-3" /> 12 images
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">Updated 2h ago</p>
                                    </div>
                                    <button className="self-center p-2 text-gray-500 hover:text-white transition rounded-md hover:bg-white/10 opacity-0 group-hover:opacity-100">
                                        <MoreHorizontalIcon className="size-5" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="w-full relative rounded-2xl border border-dashed border-white/20 p-12 flex flex-col items-center justify-center text-center">
                            <div className="size-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-gray-400">
                                <FolderOpenIcon className="size-8" />
                            </div>
                            <h3 className="text-xl font-medium text-white mb-2">No projects yet</h3>
                            <p className="text-gray-400 max-w-sm mb-6">You haven't generated any ad creatives yet. Start your first project to see it here.</p>
                            <Link href="/dashboard/project/new" className="px-6 py-2.5 rounded-full glass hover:bg-white/10 transition text-sm font-medium text-white">
                                Create your first ad
                            </Link>
                        </div>
                    )}
                </div>

                {/* Recent Generations */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-white">Latest Outputs</h3>
                    </div>

                    {hasProjects ? (
                        <div className="glass rounded-xl p-4 space-y-3 border-white/5">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition cursor-pointer">
                                    <div className="size-12 rounded bg-black relative overflow-hidden border border-white/10">
                                        <img src={`https://picsum.photos/seed/${i * 20}/200`} alt="Generation thumbnail" className="w-full h-full object-cover" />
                                        {i === 2 && (
                                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[1px]">
                                                <VideoIcon className="size-4 text-white" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-medium text-white truncate">1:1 Square Ad</h4>
                                        <p className="text-xs text-gray-500 truncate">From: "Summer Collection"</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="glass rounded-xl p-8 flex flex-col items-center justify-center text-center border-white/5 h-full min-h-[250px]">
                            <ImageIcon className="size-8 text-white/20 mb-3" />
                            <p className="text-sm text-gray-400 font-medium">Your creative assets will appear here.</p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
