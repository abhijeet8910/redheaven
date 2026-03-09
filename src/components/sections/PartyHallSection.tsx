"use client"
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function PartyHallSection() {
    return (
        <section id="party-hall" className="py-32 relative flex items-center justify-center">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
                style={{ backgroundImage: 'url("/images/hero.png")' }} // Reusing hero since party_hall image failed
            >
                <div className="absolute inset-0 bg-black/80"></div>
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl mx-auto border-2 border-[var(--color-brand-gold)] p-8 md:p-16 backdrop-blur-sm bg-black/40 rounded-sm"
                >
                    <span className="text-[var(--color-brand-gold)] tracking-[0.3em] text-sm font-semibold uppercase block mb-4">
                        Celebrate With Us
                    </span>
                    <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl text-white mb-6 leading-tight">
                        Exclusive Party Hall
                    </h2>
                    <p className="text-gray-300 text-lg mb-10 leading-relaxed font-light">
                        Host your unforgettable moments in our premium party hall. Perfect for birthdays,
                        anniversaries, business meetings, and family celebrations. Enjoy a tailored
                        menu, dedicated service, and elegant decorations customized for your special day.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="#contact"
                            className="px-8 py-4 bg-[var(--color-brand-gold)] text-black font-semibold uppercase tracking-wider hover:bg-white transition-colors"
                        >
                            Inquire Booking
                        </Link>
                        <Link
                            href="#"
                            className="px-8 py-4 border border-[var(--color-brand-white)] text-white font-semibold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                        >
                            View Packages
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
