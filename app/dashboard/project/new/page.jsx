'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckIcon, ChevronRightIcon, Image as ImageIcon, VideoIcon, Wand2Icon, MonitorSmartphoneIcon, UploadCloudIcon, ExternalLinkIcon, LockIcon } from 'lucide-react';
import Link from 'next/link';

const steps = [
    { id: 1, name: 'Project Details' },
    { id: 2, name: 'Asset Upload' },
    { id: 3, name: 'Configuration' },
    { id: 4, name: 'Generate Image' },
    { id: 5, name: 'Create Video' },
];

export default function NewProjectPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [isGenerating, setIsGenerating] = useState(false);
    const [imageGenerated, setImageGenerated] = useState(false);
    const [productImage, setProductImage] = useState(null);
    const [environmentImage, setEnvironmentImage] = useState(null);
    const [aspectRatio, setAspectRatio] = useState(1);

    // Form State
    const [projectName, setProjectName] = useState('');
    const [productName, setProductName] = useState('');
    const [prompt, setPrompt] = useState('');
    const [generatedUrl, setGeneratedUrl] = useState('');
    const [generationError, setGenerationError] = useState('');
    const [generationStatus, setGenerationStatus] = useState('Initializing...');

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    const uploadToGCS = async (file) => {
        const response = await fetch('/api/upload', {
            method: 'POST',
            body: JSON.stringify({ fileName: file.name, fileType: file.type })
        });
        if (!response.ok) throw new Error('Failed to get signed URL');

        const { uploadUrl, publicUrl } = await response.json();

        const uploadRes = await fetch(uploadUrl, {
            method: 'PUT',
            headers: { 'Content-Type': file.type },
            body: file
        });

        if (!uploadRes.ok) throw new Error('Failed to upload file to GCS');
        return publicUrl;
    };

    const handleGenerate = async () => {
        if (!productImage || !environmentImage || !projectName) {
            alert("Please provide a Project Name and BOTH Uploaded Images before proceeding.");
            return;
        }

        setIsGenerating(true);
        setGenerationError('');
        setGenerationStatus('Uploading assets to secure cloud storage...');

        try {
            const productUrl = await uploadToGCS(productImage);
            const environmentUrl = await uploadToGCS(environmentImage);

            setGenerationStatus('Rendering AI Advertisement (This takes 15-30s)...');

            const genRes = await fetch('/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    projectName,
                    productName,
                    productImageUrl: productUrl,
                    environmentImageUrl: environmentUrl,
                    prompt,
                    aspectRatio
                })
            });

            if (!genRes.ok) {
                const errorText = await genRes.text();
                throw new Error(errorText);
            }

            const data = await genRes.json();

            setGeneratedUrl(data.project.generatedImage);
            setImageGenerated(true);
        } catch (error) {
            console.error(error);
            setGenerationError(error.message || "Failed to generate image.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-8 text-white">
            <div className="mb-8">
                <Link href="/dashboard" className="text-gray-400 hover:text-white transition text-sm mb-4 inline-block">
                    ← Back to Dashboard
                </Link>
                <h1 className="text-3xl font-bold tracking-tight">Create New Ad</h1>
            </div>

            {/* Stepper */}
            <div className="flex items-center justify-between mb-12 relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-white/10 -z-10"></div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 -z-10 transition-all duration-500" style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}></div>

                {steps.map((step) => (
                    <div key={step.id} className="flex flex-col items-center gap-2">
                        <div className={`size-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${currentStep > step.id ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white' :
                            currentStep === step.id ? 'bg-white text-black ring-4 ring-white/20' :
                                'bg-black border-2 border-white/20 text-gray-400'
                            }`}>
                            {currentStep > step.id ? <CheckIcon className="size-5" /> : step.id}
                        </div>
                        <span className={`text-xs font-medium hidden sm:block ${currentStep >= step.id ? 'text-white' : 'text-gray-500'}`}>
                            {step.name}
                        </span>
                    </div>
                ))}
            </div>

            {/* Form Content Area */}
            <div className="glass rounded-2xl p-6 md:p-10 border border-white/10 min-h-[400px] relative overflow-hidden">
                <AnimatePresence mode="wait">

                    {/* STEP 1: Details */}
                    {currentStep === 1 && (
                        <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                            <h2 className="text-xl font-semibold mb-6">Project Information</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Project Name <span className="text-pink-500">*</span></label>
                                    <input type="text" value={projectName} onChange={(e) => setProjectName(e.target.value)} placeholder="e.g. Summer Sneakers Campaign" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Product Name</label>
                                    <input type="text" value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="e.g. AirMax Pro 2" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Campaign Goal</label>
                                    <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition appearance-none">
                                        <option value="conversions">Drive Conversions / Sales</option>
                                        <option value="awareness">Brand Awareness</option>
                                        <option value="engagement">Social Engagement</option>
                                    </select>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* STEP 2: Assets */}
                    {currentStep === 2 && (
                        <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                            <h2 className="text-xl font-semibold mb-6">Upload Assets</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="block text-sm font-medium text-gray-300">Product Image <span className="text-pink-500">*</span></label>
                                    <label className="h-48 border-2 border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center bg-white/5 hover:bg-white/10 transition cursor-pointer relative overflow-hidden p-4 text-center">
                                        <input type="file" className="hidden" accept="image/png, image/jpeg" onChange={(e) => { if (e.target.files?.[0]) setProductImage(e.target.files[0]) }} />
                                        {productImage ? (
                                            <>
                                                <ImageIcon className="size-8 text-pink-400 mb-2" />
                                                <p className="text-sm font-medium text-white line-clamp-1">{productImage.name}</p>
                                                <p className="text-xs text-gray-500 mt-1">Click to change</p>
                                            </>
                                        ) : (
                                            <>
                                                <UploadCloudIcon className="size-8 text-gray-400 mb-2" />
                                                <p className="text-sm font-medium text-white">Click to upload product</p>
                                                <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</p>
                                            </>
                                        )}
                                    </label>
                                </div>
                                <div className="space-y-3">
                                    <label className="block text-sm font-medium text-gray-300">Model or Environment <span className="text-pink-500">*</span></label>
                                    <label className="h-48 border-2 border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center bg-white/5 hover:bg-white/10 transition cursor-pointer relative overflow-hidden p-4 text-center">
                                        <input type="file" className="hidden" accept="image/png, image/jpeg" onChange={(e) => { if (e.target.files?.[0]) setEnvironmentImage(e.target.files[0]) }} />
                                        {environmentImage ? (
                                            <>
                                                <ImageIcon className="size-8 text-pink-400 mb-2" />
                                                <p className="text-sm font-medium text-white line-clamp-1">{environmentImage.name}</p>
                                                <p className="text-xs text-gray-500 mt-1">Click to change</p>
                                            </>
                                        ) : (
                                            <>
                                                <UploadCloudIcon className="size-8 text-gray-400 mb-2" />
                                                <p className="text-sm font-medium text-white">Click to upload model</p>
                                                <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</p>
                                            </>
                                        )}
                                    </label>
                                </div>
                            </div>
                            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex gap-3">
                                <ImageIcon className="size-5 text-blue-400 shrink-0" />
                                <p className="text-sm text-blue-200">For best results, upload high-resolution images with clear lighting. Our AI will automatically remove the background from your product image.</p>
                            </div>
                        </motion.div>
                    )}

                    {/* STEP 3: Configuration */}
                    {currentStep === 3 && (
                        <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                            <h2 className="text-xl font-semibold mb-6">Ad Configuration</h2>

                            <div className="space-y-4">
                                <label className="block text-sm font-medium text-gray-300">Aspect Ratio</label>
                                <div className="grid grid-cols-3 gap-4">
                                    {[
                                        { name: '1:1 Square', desc: 'Instagram, Facebook' },
                                        { name: '9:16 Vertical', desc: 'TikTok, Reels, Shorts' },
                                        { name: '16:9 Landscape', desc: 'YouTube, Web' }
                                    ].map((ratio, i) => (
                                        <div key={i} onClick={() => setAspectRatio(i)} className={`p-4 rounded-xl border cursor-pointer transition ${aspectRatio === i ? 'border-pink-500 bg-pink-500/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}>
                                            <div className={`mx-auto border-2 border-current rounded-md mb-3 ${i === 0 ? 'size-12' : i === 1 ? 'w-8 h-12' : 'w-12 h-8'}`}></div>
                                            <p className="text-center font-medium text-sm text-white">{ratio.name}</p>
                                            <p className="text-center text-xs text-gray-500 mt-1">{ratio.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="block text-sm font-medium text-gray-300">Custom Prompt Instructions (Optional)</label>
                                <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows="3" placeholder="e.g. Make it look like a sunny day at the beach with neon accents..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-500 transition resize-none"></textarea>
                            </div>
                        </motion.div>
                    )}

                    {/* STEP 4: Generate Image */}
                    {currentStep === 4 && (
                        <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8 flex flex-col items-center justify-center min-h-[300px]">

                            {!isGenerating && !imageGenerated ? (
                                <div className="text-center space-y-6">
                                    <div className="size-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(236,72,153,0.3)]">
                                        <Wand2Icon className="size-10 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold mb-2">Ready to create magic</h2>
                                        <p className="text-gray-400">This will use 1 image credit from your balance.</p>
                                    </div>
                                    <button onClick={handleGenerate} className="px-8 py-4 rounded-full bg-white text-black font-semibold text-lg hover:bg-gray-200 transition active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                                        Generate Ad Image
                                    </button>
                                    {generationError && (
                                        <p className="text-red-400 mt-4 text-sm bg-red-500/10 border border-red-500/20 p-3 rounded-xl">{generationError}</p>
                                    )}
                                </div>
                            ) : isGenerating ? (
                                <div className="text-center space-y-8 w-full max-w-md">
                                    <div className="relative size-32 mx-auto">
                                        <div className="absolute inset-0 rounded-full border-4 border-white/10"></div>
                                        <div className="absolute inset-0 rounded-full border-4 border-t-pink-500 border-r-purple-500 border-b-transparent border-l-transparent animate-spin"></div>
                                        <ImageIcon className="absolute inset-0 m-auto size-10 text-white opacity-50 animate-pulse" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold mb-2">{generationStatus}</h2>
                                        <p className="text-sm text-gray-400">Blending product lighting with model environment constraint matching.</p>
                                    </div>
                                    <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                                        <motion.div initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 3, ease: "linear" }} className="h-full bg-gradient-to-r from-purple-500 to-pink-500"></motion.div>
                                    </div>
                                </div>
                            ) : (
                                <div className="w-full">
                                    <div className="flex flex-col md:flex-row gap-8">
                                        <div className="flex-1 rounded-2xl overflow-hidden glass border border-white/20 relative aspect-[9/16] max-h-[500px] flex items-center justify-center bg-black/50">
                                            {/* Simulated Result */}
                                            <div className="absolute top-4 left-4 right-4 flex justify-between z-10">
                                                <span className="bg-black/80 backdrop-blur text-xs font-bold px-3 py-1.5 rounded-full text-white flex items-center gap-1.5">
                                                    <CheckIcon className="size-3 text-green-400" /> Success
                                                </span>
                                            </div>
                                            <img src={generatedUrl || "https://picsum.photos/seed/adgen1/400/800"} alt="Generated Ad" className="w-full h-full object-cover" />
                                        </div>

                                        <div className="flex-1 flex flex-col justify-center space-y-6">
                                            <div>
                                                <h2 className="text-2xl font-bold text-white mb-2">Stunning Result!</h2>
                                                <p className="text-gray-400">Your ad is ready for deployment. Download it or take it to the next level.</p>
                                            </div>

                                            <div className="space-y-3">
                                                <button className="w-full py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition">
                                                    Download Image
                                                </button>
                                                <button className="w-full py-3 rounded-full glass hover:bg-white/10 transition text-white font-medium">
                                                    Regenerate (1 credit)
                                                </button>
                                            </div>

                                            <div className="pt-6 border-t border-white/10 mt-6 mt-auto">
                                                <button onClick={nextStep} className="w-full group relative p-4 rounded-xl border border-pink-500/30 bg-pink-500/10 hover:bg-pink-500/20 transition flex items-center justify-between overflow-hidden">
                                                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500/0 via-pink-500/10 to-pink-500/0 -translate-x-full group-hover:animate-[shimmer_2s_infinite]"></div>
                                                    <div className="flex items-center gap-3 relative z-10">
                                                        <div className="size-10 rounded-full bg-pink-500 flex items-center justify-center">
                                                            <VideoIcon className="size-5 text-white" />
                                                        </div>
                                                        <div className="text-left">
                                                            <p className="text-white font-semibold">Turn into Video Ad</p>
                                                            <p className="text-xs text-pink-300">Animate with AI (Uses 5 credits)</p>
                                                        </div>
                                                    </div>
                                                    <ChevronRightIcon className="text-pink-400 relative z-10" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* STEP 5: Create Video */}
                    {currentStep === 5 && (
                        <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                            <div className="text-center">
                                <h2 className="text-2xl font-bold mb-3">Upgrade to Next-Gen Video Ads</h2>
                                <p className="text-gray-400 max-w-lg mx-auto">Video ads drive 3x more engagement. Upgrade your plan to access our proprietary Image-to-Video generation model.</p>
                            </div>

                            <div className="max-w-md mx-auto relative rounded-2xl glass border border-white/10 overflow-hidden">
                                <div className="absolute top-0 right-0 p-4">
                                    <LockIcon className="size-5 text-pink-500" />
                                </div>
                                <div className="p-8 pb-0">
                                    <img src="https://picsum.photos/seed/adgen1/400/300" alt="Preview blur" className="w-full h-48 object-cover rounded-xl opacity-50 blur-sm" />
                                </div>
                                <div className="p-8 text-center bg-gradient-to-t from-black via-black/80 to-transparent relative -mt-20 pt-24 z-10">
                                    <h3 className="text-xl font-bold text-white mb-2">Pro Feature</h3>
                                    <p className="text-sm text-gray-300 mb-6">Upgrade to our Pro or Agency plan to unlock instant video generation, text overlays, and AI music.</p>
                                    <Link href="/pricing" className="block w-full py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:opacity-90 transition shadow-lg shadow-pink-500/25">
                                        View Upgrade Options
                                    </Link>
                                    <button onClick={() => window.location.href = '/dashboard'} className="mt-4 text-sm text-gray-400 hover:text-white transition">
                                        No thanks, save to projects
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Bottom Navigation */}
            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                {currentStep > 1 && currentStep < 4 ? (
                    <button onClick={prevStep} className="px-6 py-2.5 rounded-full border border-white/20 hover:bg-white/10 transition text-sm font-medium">
                        Go Back
                    </button>
                ) : <div></div>}

                {currentStep < 4 && (
                    <button onClick={nextStep} className="px-6 py-2.5 rounded-full bg-white text-black hover:bg-gray-200 transition text-sm font-medium flex items-center gap-2 ml-auto shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                        Continue
                        <ChevronRightIcon className="size-4" />
                    </button>
                )}
            </div>
        </div>
    );
}
