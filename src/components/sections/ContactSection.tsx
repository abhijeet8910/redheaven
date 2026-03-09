"use client"
import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle } from 'lucide-react';

export default function ContactSection() {
    return (
        <section id="contact" className="py-24 bg-[#0a0a0a] relative">
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] to-[#050505]"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="p-8 md:p-16 border border-white/10 bg-[#111] rounded-sm text-center shadow-2xl relative overflow-hidden">
                    {/* Decorative Corner Embellishments */}
                    <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[var(--color-brand-gold)] opacity-50 m-4 pointer-events-none"></div>
                    <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[var(--color-brand-gold)] opacity-50 m-4 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-[var(--color-brand-gold)] opacity-50 m-4 pointer-events-none"></div>
                    <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[var(--color-brand-gold)] opacity-50 m-4 pointer-events-none"></div>

                    <span className="text-[var(--color-brand-gold)] tracking-[0.2em] text-sm font-semibold uppercase">
                        Reservations
                    </span>
                    <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl text-white mt-4 mb-8">
                        Book Your Table
                    </h2>
                    <p className="text-gray-400 font-light max-w-xl mx-auto mb-12">
                        Experience our phenomenal cuisine and premium atmosphere. We highly recommend booking tables in advance, especially for weekends or large groups.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full bg-[#1a1a1a] border border-white/10 p-4 text-white focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors rounded-sm"
                        />
                        <input
                            type="tel"
                            placeholder="Phone Number"
                            className="w-full bg-[#1a1a1a] border border-white/10 p-4 text-white focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors rounded-sm"
                        />
                        <input
                            type="date"
                            className="w-full bg-[#1a1a1a] border border-white/10 p-4 text-gray-400 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors rounded-sm appearance-none"
                        />
                        <select
                            className="w-full bg-[#1a1a1a] border border-white/10 p-4 text-gray-400 focus:outline-none focus:border-[var(--color-brand-gold)] transition-colors rounded-sm appearance-none"
                        >
                            <option value="" disabled selected>Number of Guests</option>
                            <option value="1">1 Person</option>
                            <option value="2">2 People</option>
                            <option value="3">3 People</option>
                            <option value="4">4 People</option>
                            <option value="5">5+ People</option>
                        </select>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-4 bg-[var(--color-brand-gold)] text-black font-bold uppercase tracking-widest hover:bg-white transition-colors rounded-sm mb-12"
                    >
                        Confirm Reservation
                    </motion.button>

                    <div className="flex flex-col md:flex-row justify-center items-center gap-8 pt-8 border-t border-[var(--color-brand-gray-dark)]">
                        <a href="tel:+919069300555" className="flex items-center gap-3 text-gray-300 hover:text-[var(--color-brand-gold)] transition-colors group">
                            <div className="w-10 h-10 rounded-full border border-current flex items-center justify-center group-hover:bg-[var(--color-brand-gold)] group-hover:text-black transition-colors">
                                <Phone size={18} />
                            </div>
                            <span className="font-semibold tracking-wide">+91 90693 00555</span>
                        </a>

                        <a href="https://wa.me/919069300555" target="_blank" className="flex items-center gap-3 text-gray-300 hover:text-[var(--color-brand-gold)] transition-colors group">
                            <div className="w-10 h-10 rounded-full border border-current flex items-center justify-center group-hover:bg-[var(--color-brand-gold)] group-hover:text-black transition-colors">
                                <MessageCircle size={18} />
                            </div>
                            <span className="font-semibold tracking-wide">WhatsApp Us</span>
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
}
