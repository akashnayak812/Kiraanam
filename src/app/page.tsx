import RiceBagScroll from '@/components/RiceBagScroll'
import { FeaturesSection } from '@/components/home/features-section'
import { ProductShowcase } from '@/components/home/product-showcase'
import { SiteFooter } from '@/components/home/site-footer'

export default function Home() {
    return (
        <main className="bg-[#050505]">
            {/* Hero / Scrollytelling Section */}
            <RiceBagScroll />

            {/* Content Sections */}
            <FeaturesSection />
            <ProductShowcase />
            <SiteFooter />
        </main>
    )
}
