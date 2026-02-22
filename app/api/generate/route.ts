import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import Replicate from "replicate";
import { getUserCreditsAndPlan, updateUserCredits } from "@/lib/actions/user.actions";
import { prisma } from "@/lib/prisma";

const replicate = new Replicate({
    auth: process.env.REPLICATE_API_TOKEN,
});

export const maxDuration = 300; // Allow 5 minutes for generation

export async function POST(req: Request) {
    try {
        const { userId } = await auth();
        if (!userId) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        // 1. Validate Credits
        const user = await getUserCreditsAndPlan(userId);
        if (user.credits < 1) {
            return new NextResponse("Insufficient credits", { status: 402 });
        }

        const body = await req.json();
        const {
            projectName,
            productName,
            productImageUrl,
            environmentImageUrl,
            prompt,
            aspectRatio
        } = body;

        if (!productImageUrl || !environmentImageUrl) {
            return new NextResponse("Missing product or environment image", { status: 400 });
        }

        // 2. Call Replicate AI Model
        // We are using a robust ControlNet or Product-blending model here
        // Example: 'adirik/interior-design' or standard SDXL text-to-image with image references.
        // For demonstration of "merging", we'll use a widely capable endpoint: 'jagilley/controlnet-canny'
        // In a real production scenario, you would swap this for the best fine-tuned E-commerce model.

        let output;
        try {
            output = await replicate.run(
                "logerzhu/ad-inpaint:b1c17d148455c1fda435ababe9ab1e03bc0d917cc3cf4251916f22c45c83c7df",
                {
                    input: {
                        image_path: environmentImageUrl,
                        mask_path: productImageUrl,
                        prompt: prompt || `High quality professional product photography, ${productName}, studio lighting, ad banner`,
                        negative_prompt: "low quality, bad lighting, text, watermark",
                        num_inference_steps: 25,
                        guidance_scale: 7.5,
                        // Aspect ratio is not explicitly supported by some inpainting models natively,
                        // but if using a generic, we map it loosely.
                    }
                }
            );

            // Output is usually an array of URLs or a single URL depending on the model
            const generatedImageUrl = Array.isArray(output) ? output[0] : output;

            if (!generatedImageUrl) throw new Error("AI returned empty generation");

            // 3. Deduct Credit
            await updateUserCredits(userId, -1);

            // 4. Save to Database
            const savedProject = await prisma.project.create({
                data: {
                    userId,
                    name: projectName || "Untitled Ad",
                    productName: productName || "",
                    userPrompt: prompt || "",
                    uploadedImages: [productImageUrl, environmentImageUrl],
                    generatedImage: generatedImageUrl,
                    isPublished: false,
                    isGenerating: false,
                }
            });

            return NextResponse.json({
                success: true,
                project: savedProject
            });

        } catch (aiError: any) {
            console.error("Replicate AI Error:", aiError);
            return new NextResponse("AI Generation Failed: " + (aiError.message || "Unknown error"), { status: 500 });
        }

    } catch (error) {
        console.error("API Error:", error);
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}
