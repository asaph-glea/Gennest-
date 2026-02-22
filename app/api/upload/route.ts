import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { bucket } from "@/lib/gcs";

export async function POST(req: Request) {
    try {
        const { userId } = await auth();
        if (!userId) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { fileName, fileType } = await req.json();

        if (!fileName || !fileType) {
            return new NextResponse("Missing fileName or fileType", { status: 400 });
        }

        // Generate a unique path: e.g. userId/12345-image.png
        const fileExtension = fileName.split('.').pop();
        const uniqueFileName = `${userId}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExtension}`;
        const file = bucket.file(uniqueFileName);

        // Generate exactly ONE signed URL to allow a PUT request
        const [signedUrl] = await file.getSignedUrl({
            version: "v4",
            action: "write",
            expires: Date.now() + 15 * 60 * 1000, // 15 minutes
            contentType: fileType,
        });

        const publicUrl = `https://storage.googleapis.com/${bucket.name}/${uniqueFileName}`;

        return NextResponse.json({
            uploadUrl: signedUrl,
            publicUrl: publicUrl,
        });
    } catch (error) {
        console.error("Upload error:", error);
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}
