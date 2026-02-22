import { auth } from "@clerk/nextjs/server";
import { getAllProjects } from "@/lib/actions/project.actions";
import Link from "next/link";
import { FolderIcon, PlusIcon, GlobeIcon, LockIcon } from "lucide-react";

export const metadata = {
    title: "Projects - Gennest",
    description: "Manage your AI ad campaigns",
};

export default async function ProjectsPage() {
    const { userId } = await auth();
    const projects = await getAllProjects(userId);

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Projects</h1>
                    <p className="text-gray-400">Manage and view all your generated ad variations.</p>
                </div>
                <Link
                    href="/dashboard/project/new"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-medium transition"
                >
                    <PlusIcon className="size-4" />
                    New Project
                </Link>
            </div>

            {projects.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 border border-white/10 border-dashed rounded-2xl bg-white/5">
                    <div className="size-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                        <FolderIcon className="size-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-medium text-white mb-2">No projects yet</h3>
                    <p className="text-gray-400 text-center max-w-sm mb-6">
                        Create your first AI-generated ad campaign to see your projects here.
                    </p>
                    <Link
                        href="/dashboard/project/new"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-black hover:bg-gray-100 rounded-xl font-medium transition"
                    >
                        <PlusIcon className="size-4" />
                        Create Project
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <div key={project.id} className="group relative glass rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition flex flex-col">
                            {/* Project Thumbnail / Status */}
                            <div className="aspect-video bg-gradient-to-br from-white/5 to-white/10 flex items-center justify-center relative border-b border-white/10">
                                {project.generatedImage ? (
                                    <img src={project.generatedImage} alt={project.name} className="w-full h-full object-cover" />
                                ) : (
                                    <ImageIcon className="size-10 text-white/20" />
                                )}

                                {/* Status Badge */}
                                <div className="absolute top-3 left-3">
                                    {project.isGenerating ? (
                                        <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center gap-1.5">
                                            <span className="size-1.5 rounded-full bg-blue-400 animate-pulse"></span>
                                            Generating
                                        </span>
                                    ) : project.error ? (
                                        <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-red-500/20 text-red-400 border border-red-500/30">Failed</span>
                                    ) : (
                                        <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">Ready</span>
                                    )}
                                </div>
                            </div>

                            {/* Project Info */}
                            <div className="p-5 flex flex-col flex-1">
                                <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-pink-400 transition">{project.name}</h3>
                                <p className="text-sm text-gray-400 mb-4 line-clamp-2">{project.productName}</p>

                                <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/10">
                                    <div className="flex items-center gap-2 text-xs text-gray-400">
                                        {project.isPublic ? (
                                            <span className="flex items-center gap-1.5 text-blue-400 bg-blue-400/10 px-2 py-1 rounded-md"><GlobeIcon className="size-3" /> Public</span>
                                        ) : (
                                            <span className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-md"><LockIcon className="size-3" /> Private</span>
                                        )}
                                    </div>
                                    <span className="text-xs text-gray-500 px-2 font-medium">
                                        {new Date(project.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
