'use client'
import { motion, useScroll } from "framer-motion"

const PageScrollProgressBar = () => {
    const { scrollYProgress } = useScroll();
    return (
        <div className="fixed top-0 left-0 right-0 h-0.5 bg-transparent z-[100]">
            <motion.div
                className="h-full bg-primary-600 origin-left"
                style={{ scaleX: scrollYProgress }}
            />
        </div>
    )
}

export default PageScrollProgressBar
