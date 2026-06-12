'use client'
import Marquee from "react-fast-marquee"

const MarqueeNotification = () => {
    return (
        <div className="w-full bg-primary-600 text-white py-1.5 text-xs font-medium uppercase tracking-wider">
            <Marquee gradient={false} speed={50}>
                <div className="flex gap-16 px-4">
                    <span>Professional Photo Cropping Tool</span>
                    <span>Optimized for High-Quality Printing</span>
                    <span>Support for A4, 4x6, and 5x7 Paper Sizes</span>
                    <span>Fast, Precise, and Easy to Use</span>
                    <span>300 DPI Grid Arrangement</span>
                </div>
            </Marquee>
        </div>
    )
}

export default MarqueeNotification
