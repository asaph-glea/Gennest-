import { auth } from "@clerk/nextjs/server";
import { getAllProjects } from "@/lib/actions/project.actions";
import { ImageIcon } from "lucide-react";

export const metadata = {
    title: "Assets - Gennest",
};

export default async function AssetsPage() {
    const { userId } = await auth();
    let allAssets = [];

    try {
        if (userId) {
            const projects = await getAllProjects(userId);
            // Extract generated images from all projects 
            // In a real app we would have an Asset/Media table
            allAssets = projects
                .filter(p => p.generatedImage !== "")
                .map(p => ({
                    id: p.id,
                    url: p.generatedImage,
                    name: p.productName || "Generated Asset",
                    date: p.createdAt,
                    project: p.name
                }));
        }
    } catch (e) {
        console.error(e);
    }

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Assets</h1>
                <p className="text-gray-400">View all your individual uploaded and generated media assets.</p>
            </div>

            {allAssets.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 border border-white/10 border-dashed rounded-2xl bg-white/5">
                    <div className="size-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                        <ImageIcon className="size-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-medium text-white mb-2">No assets found</h3>
                    <p className="text-gray-400 text-center max-w-sm mb-6">
                        Once you generate a project, the resulting images and videos will automatically appear here.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {allAssets.map((asset) => (
                        <div key={asset.id} className="group relative aspect-square glass rounded-xl overflow-hidden border border-white/10">
                            <img
                                src={asset.url}
                                alt={asset.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                            />

                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                                <p className="text-sm font-medium text-white line-clamp-1">{asset.name}</p>
                                <p className="text-xs text-gray-300 line-clamp-1">From: {asset.project}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
