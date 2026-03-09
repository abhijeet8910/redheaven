"use client"
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function AboutSection() {
    return (
        <section id="about" className="py-24 bg-[#050505] relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-[var(--color-brand-red-dark)] rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-[var(--color-brand-gold-dark)] rounded-full mix-blend-multiply filter blur-3xl opacity-10 translate-x-1/3 translate-y-1/3" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-1/2 relative"
                    >
                        <div className="relative h-[500px] w-full lg:w-11/12 ml-auto shadow-2xl">
                            <Image
                                src="/images/hero.png" // Reusing hero image or another generated image
                                alt="Restaurant Interior"
                                fill
                                className="object-cover rounded-sm"
                            />
                            <div className="absolute inset-0 border-2 border-[var(--color-brand-gold)] m-4 translate-x-6 -translate-y-6 -z-10 rounded-sm" />
                        </div>

                        <div className="absolute -bottom-8 -left-8 bg-[var(--color-brand-black)] border border-[var(--color-brand-gold)] p-8 max-w-xs hidden md:block">
                            <p className="font-[family-name:var(--font-playfair)] text-[var(--color-brand-gold)] text-xl italic mb-2">
                                "A culinary journey that transcends ordinary dining."
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-1/2"
                    >
                        <span className="text-[var(--color-brand-gold)] tracking-[0.2em] text-sm font-semibold uppercase">
                            Our Story
                        </span>
                        <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl text-white mt-4 mb-8 leading-tight">
                            Where Tradition Meets <br />
                            <span className="italic font-light">Elegance</span>
                        </h2>

                        <p className="text-gray-300 mb-6 leading-relaxed font-light">
                            Located in the prominent Quila Complex on Station Road, Red Heaven Restaurant
                            is Siwan's premier destination for fine dining. We pride ourselves on creating
                            a spectacular atmosphere where guests can relax and indulge in extraordinary flavors.
                        </p>

                        <p className="text-gray-300 mb-8 leading-relaxed font-light">
                            From our signature biryanis and perfectly spiced Mughlai gravies to our
                            irresistible Chinese starters, our diverse menu is crafted to delight every
                            palate. With courteous service and a commitment to quality ingredients,
                            every meal is a memorable occasion.
                        </p>

                        <div className="grid grid-cols-2 gap-8 mt-12 pt-8 border-t border-white/10">
                            <div>
                                <h4 className="font-[family-name:var(--font-playfair)] text-4xl text-[var(--color-brand-gold)] mb-2">3.9+</h4>
                                <p className="text-sm tracking-widest uppercase text-gray-500">Star Rating</p>
                            </div>
                            <div>
                                <h4 className="font-[family-name:var(--font-playfair)] text-4xl text-[var(--color-brand-gold)] mb-2">50+</h4>
                                <p className="text-sm tracking-widest uppercase text-gray-500">Signature Dishes</p>
                            </div>
                        </div>

                    </motion.div>

                </div>
            </div>
        </section>
    );
}
