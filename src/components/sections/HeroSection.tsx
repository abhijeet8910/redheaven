"use client"
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function HeroSection() {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image & Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: 'url("/images/hero.png")' }}
            >
                <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
            </div>

            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <h2 className="text-[var(--color-brand-gold)] tracking-[0.3em] text-sm md:text-base font-semibold uppercase mb-6">
                        Welcome to Fine Dining
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                >
                    <h1 className="font-[family-name:var(--font-playfair)] text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
                       <span className='text-red-600'>Red</span>  Heaven <br />
                        <span className="text-gradient-gold">Restaurant</span>
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.6 }}
                >
                    <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light hidden md:block">
                        Experience the authentic taste of North Indian, Chinese, and Mughlai cuisine
                        in the heart of Siwan. Where every meal is a celebration.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <Link
                        href="#menu"
                        className="w-full sm:w-auto px-8 py-4 bg-[var(--color-brand-gold)] text-black font-semibold uppercase tracking-wider hover:bg-white transition-colors"
                    >
                        View Menu
                    </Link>
                    <Link
                        href="#contact"
                        className="w-full sm:w-auto px-8 py-4 border border-[var(--color-brand-gold)] text-[var(--color-brand-gold)] font-semibold uppercase tracking-wider hover:bg-[var(--color-brand-gold)] hover:text-black transition-colors"
                    >
                        Book a Table
                    </Link>
                    <Link
                        href="https://www.zomato.com"
                        target="_blank"
                        className="w-full sm:w-auto px-8 py-4 border border-white text-white font-semibold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                    >
                        Order Now
                    </Link>
                </motion.div>
            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <Link href="#about" className="text-white/50 hover:text-[var(--color-brand-gold)] transition-colors flex flex-col items-center gap-2">
                    <span className="text-xs uppercase tracking-widest">Scroll</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-current to-transparent"></div>
                </Link>
            </motion.div>
        </section>
    );
}
