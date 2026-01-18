'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion'

const FRAME_COUNT = 40
// Helper to generate filenames: ezgif-frame-001.jpg
const getFramePath = (index: number) =>
    `/frames/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`

export default function RiceBagScroll() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [images, setImages] = useState<HTMLImageElement[]>([])
    const [isLoaded, setIsLoaded] = useState(false)
    const [loadProgress, setLoadProgress] = useState(0)

    // Scroll progress for the entire container
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    })

    // Smooth physics-based scrolling for the frame index to prevent jitter
    const smoothProgress = useSpring(scrollYProgress, {
        mass: 0.2,
        stiffness: 80,
        damping: 20,
        restDelta: 0.001
    })

    // Map scroll progress (0-1) to frame index (0-119)
    const frameIndex = useTransform(smoothProgress, [0, 1], [0, FRAME_COUNT - 1])

    // Preload Images
    useEffect(() => {
        let loadedCount = 0
        const loadedImages: HTMLImageElement[] = []

        const preloadImages = async () => {
            const promises = Array.from({ length: FRAME_COUNT }).map((_, i) => {
                return new Promise<void>((resolve, reject) => {
                    const img = new Image()
                    img.src = getFramePath(i)
                    img.onload = () => {
                        loadedCount++
                        setLoadProgress(Math.round((loadedCount / FRAME_COUNT) * 100))
                        loadedImages[i] = img
                        resolve()
                    }
                    img.onerror = () => {
                        // Even if error, resolve to continue (maybe show placeholder or skip)
                        console.error(`Failed to load frame ${i}`)
                        resolve()
                    }
                })
            })

            await Promise.all(promises)
            setImages(loadedImages)
            setIsLoaded(true)
        }

        preloadImages()
    }, [])

    // Draw to Canvas on Scroll Change
    useMotionValueEvent(frameIndex, "change", (latest) => {
        if (!isLoaded || !canvasRef.current || images.length === 0) return

        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const frameToDraw = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(latest)))
        const image = images[frameToDraw]

        if (image) {
            // Calculate visuals to "contain" the image
            const canvasRatio = canvas.width / canvas.height
            const imageRatio = image.width / image.height

            let drawWidth = canvas.width
            let drawHeight = canvas.height
            let offsetX = 0
            let offsetY = 0

            if (imageRatio > canvasRatio) {
                // Image is wider than canvas
                drawHeight = drawWidth / imageRatio
                offsetY = (canvas.height - drawHeight) / 2
            } else {
                // Image is taller than canvas
                drawWidth = drawHeight * imageRatio
                offsetX = (canvas.width - drawWidth) / 2
            }

            ctx.clearRect(0, 0, canvas.width, canvas.height)
            ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight)
        }
    })

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                // Set canvas size to match display size for retina sharpness
                const dpr = window.devicePixelRatio || 1
                canvasRef.current.width = window.innerWidth * dpr
                canvasRef.current.height = window.innerHeight * dpr

                // Force a redraw of current frame
                const currentFrame = Math.round(frameIndex.get())
                // Accessing private method/triggering manually is hard, 
                // but useMotionValueEvent will catch up on next tick effectively 
                // or we could refactor drawing into a separate function.
            }
        }

        window.addEventListener('resize', handleResize)
        handleResize() // Initial sizing

        return () => window.removeEventListener('resize', handleResize)
    }, [isLoaded, frameIndex])


    // TEXT OPACITY TRANSFORMS
    // 0% -> "Auralis Rice"
    const opacityHero = useTransform(smoothProgress, [0, 0.15], [1, 0])
    const yHero = useTransform(smoothProgress, [0, 0.15], [0, -50])

    // 30% -> "Precision Harvested"
    const opacityFeature1 = useTransform(smoothProgress, [0.25, 0.35, 0.45], [0, 1, 0])
    const xFeature1 = useTransform(smoothProgress, [0.25, 0.35], [-50, 0])

    // 60% -> "Individually Selected Grains"
    const opacityFeature2 = useTransform(smoothProgress, [0.55, 0.65, 0.75], [0, 1, 0])
    const xFeature2 = useTransform(smoothProgress, [0.55, 0.65], [50, 0])

    // 90% -> CTA
    const opacityCTA = useTransform(smoothProgress, [0.85, 1], [0, 1])
    const scaleCTA = useTransform(smoothProgress, [0.85, 1], [0.8, 1])

    return (
        <div ref={containerRef} className="relative h-[400vh] bg-[#050505] w-full">
            {!isLoaded && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505] text-white/40 font-light tracking-widest uppercase text-sm">
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-12 h-12 border-2 border-white/20 border-t-white/80 rounded-full animate-spin" />
                        <span>Loading Experience {loadProgress}%</span>
                    </div>
                </div>
            )}

            <div className={`sticky top-0 h-screen w-full overflow-hidden transition-opacity duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
                <canvas
                    ref={canvasRef}
                    className="w-full h-full object-contain"
                />

                {/* OVERLAY: 0% */}
                <motion.div
                    style={{ opacity: opacityHero, y: yHero }}
                    className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                >
                    <h1 className="text-6xl md:text-8xl font-bold text-white/90 tracking-tighter mb-4 text-center">
                        Kiraanam™
                    </h1>
                    <p className="text-xl md:text-2xl text-white/50 tracking-[0.2em] font-light uppercase">
                        Purity in Your EveryBuy
                    </p>
                </motion.div>

                {/* OVERLAY: 30% (Left) */}
                <motion.div
                    style={{ opacity: opacityFeature1, x: xFeature1 }}
                    className="absolute inset-0 flex items-center justify-start px-12 md:px-32 pointer-events-none"
                >
                    <div className="max-w-md">
                        <h2 className="text-4xl md:text-5xl font-semibold text-white/90 mb-4">
                            Production to Store
                        </h2>
                        <p className="text-white/60 leading-relaxed text-lg">
                            We select only the finest grains from the most pristine fields, ensuring
                            that every product of Kiraanam meets the highest standards of culinary excellence.
                        </p>
                    </div>
                </motion.div>

                {/* OVERLAY: 60% (Right) */}
                <motion.div
                    style={{ opacity: opacityFeature2, x: xFeature2 }}
                    className="absolute inset-0 flex items-center justify-end px-12 md:px-32 pointer-events-none"
                >
                    <div className="max-w-md text-right">
                        <h2 className="text-4xl md:text-5xl font-semibold text-white/90 mb-4">
                            Individually Selected
                        </h2>
                        <p className="text-white/60 leading-relaxed text-lg">
                            Our proprietary sorting technology analyzes the texture, shape, and purity
                            of every single grain, rejecting imperfection.
                        </p>
                    </div>
                </motion.div>

                {/* OVERLAY: 90% (Center CTA) */}
                <motion.div
                    style={{ opacity: opacityCTA, scale: scaleCTA }}
                    className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                >
                    <h2 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 mb-8 text-center tracking-tight">
                        Taste the Difference
                    </h2>
                    <Link
                        href="/dashboard"
                        className="pointer-events-auto px-8 py-4 bg-white text-black text-sm font-bold tracking-widest uppercase hover:bg-white/90 transition-colors z-10"
                    >
                        Enter the Dashboard
                    </Link>
                </motion.div>
            </div>
        </div>
    )
}
