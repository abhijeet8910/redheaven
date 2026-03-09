"use client"
import { motion } from 'framer-motion';
import { MapPin, Clock, CalendarDays, Navigation } from 'lucide-react';

export default function LocationSection() {
    return (
        <section className="py-24 bg-[#050505]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <span className="text-[var(--color-brand-gold)] tracking-[0.2em] text-sm font-semibold uppercase">
                        Visit Us
                    </span>
                    <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl text-white mt-4 mb-6">
                        Location & Hours
                    </h2>
                    <div className="h-[2px] w-24 bg-[var(--color-brand-gold)] mx-auto"></div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-1/2"
                    >
                        <div className="bg-[#111] border border-white/5 p-8 md:p-12 h-full flex flex-col justify-center rounded-sm">
                            <h3 className="font-[family-name:var(--font-playfair)] text-3xl text-white mb-8 border-b border-[var(--color-brand-gray-dark)] pb-4">
                                Red Heaven
                            </h3>

                            <div className="space-y-8">
                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 rounded-full bg-[var(--color-brand-gray-dark)] flex items-center justify-center shrink-0 group-hover:bg-[var(--color-brand-gold)] group-hover:text-black transition-colors">
                                        <MapPin size={24} className="text-[var(--color-brand-gold)] group-hover:text-black transition-colors" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-medium uppercase tracking-wider text-sm mb-2">Address</h4>
                                        <p className="text-gray-400 font-light leading-relaxed">
                                            Quila Complex, Station Road,<br />
                                            In Front Of Railway Station,<br />
                                            Siwan Junction area, Siwan,<br />
                                            Bihar 841226, India
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 rounded-full bg-[var(--color-brand-gray-dark)] flex items-center justify-center shrink-0 group-hover:bg-[var(--color-brand-gold)] group-hover:text-black transition-colors">
                                        <Clock size={24} className="text-[var(--color-brand-gold)] group-hover:text-black transition-colors" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-medium uppercase tracking-wider text-sm mb-2">Opening Hours</h4>
                                        <div className="flex items-center gap-2 text-gray-400 font-light mb-1">
                                            <CalendarDays size={16} className="text-[var(--color-brand-gold)]" />
                                            <span>Monday - Sunday</span>
                                        </div>
                                        <p className="text-gray-400 font-light ml-6">
                                            10:30 AM – 10:30 PM
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 pt-8 border-t border-[var(--color-brand-gray-dark)]">
                                <a
                                    href="https://maps.google.com/?q=Red+Heaven+Restaurant+Siwan"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 text-[var(--color-brand-gold)] hover:text-white transition-colors uppercase tracking-widest text-sm font-semibold"
                                >
                                    <Navigation size={18} />
                                    Get Directions
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-1/2 h-[500px]"
                    >
                        {/* Google Map Embedded iframe placeholder */}
                        <div className="w-full h-full bg-[#111] border border-white/5 relative group p-2 rounded-sm overflow-hidden">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114561.42468770284!2d84.349692!3d26.2215911!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3992e5fc68ec9fb%3A0x6bffa9327e57c86a!2sRed%20Heaven%20Restaurant!5e0!3m2!1sen!2sin!4v1709400000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: "grayscale(100%) invert(90%) hue-rotate(180deg) opacity(0.8)" }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="transition-all duration-500 group-hover:filter-none"
                            ></iframe>
                            <div className="absolute inset-2 border-2 border-[var(--color-brand-gold)] pointer-events-none rounded-sm transition-opacity duration-300 opacity-50 group-hover:opacity-100"></div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
