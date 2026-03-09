"use client"
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
    {
        name: "Aman K.",
        review: "The Chicken Biryani is absolutely fantastic! Best place to dine near Siwan junction with family. The ambience feels very premium and the staff is courteous.",
        rating: 5,
        initial: "A"
    },
    {
        name: "Priya S.",
        review: "Their Paneer Malai Tikka is out of this world. We hosted my parents' anniversary party here and the arrangements in their party hall were spectacular.",
        rating: 5,
        initial: "P"
    },
    {
        name: "Ravi M.",
        review: "Surprised to find such a fancy and relaxed fine dining experience in Siwan. The food quality the service, and the aesthetic are top-notch.",
        rating: 4,
        initial: "R"
    }
];

export default function TestimonialsSection() {
    return (
        <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="text-center mb-16">
                    <span className="text-[var(--color-brand-gold)] tracking-[0.2em] text-sm font-semibold uppercase">
                        Guest Experiences
                    </span>
                    <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl text-white mt-4 mb-6">
                        Words From Our Patrons
                    </h2>
                    <div className="h-[2px] w-24 bg-[var(--color-brand-gold)] mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.2 }}
                            className="bg-[#111] p-8 mt-8 relative border border-white/5 rounded-sm hover:-translate-y-2 transition-transform duration-300"
                        >
                            {/* Quotation Mark Decoration */}
                            <div className="text-6xl text-[var(--color-brand-gray)] opacity-50 absolute top-4 right-6 font-serif">
                                "
                            </div>

                            <div className="flex gap-1 mb-6 text-[var(--color-brand-gold)]">
                                {[...Array(5)].map((_, idx) => (
                                    <Star key={idx} size={16} fill={idx < t.rating ? "currentColor" : "none"} className={idx >= t.rating ? "text-gray-600" : ""} />
                                ))}
                            </div>

                            <p className="text-gray-300 italic mb-8 leading-relaxed font-light">
                                "{t.review}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-brand-gold)] to-[var(--color-brand-gold-dark)] flex items-center justify-center text-black font-bold text-xl uppercase">
                                    {t.initial}
                                </div>
                                <div>
                                    <h4 className="font-[family-name:var(--font-playfair)] text-white text-lg tracking-wide">{t.name}</h4>
                                    <p className="text-xs text-gray-400 uppercase tracking-widest">Verified Guest</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
