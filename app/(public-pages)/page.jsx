'use client';

import Features from '@/sections/features';
import HeroSection from '@/sections/hero-section';
import PricingPlans from '@/sections/pricing-plans';
import WorkflowSteps from '@/sections/workflow-steps';
import ProductPreview from '@/sections/product-preview';

export default function Page() {
    return (
        <main className='px-4'>
            <HeroSection />
            <WorkflowSteps />
            <Features />
            <ProductPreview />
            <PricingPlans />
        </main>
    );
}
