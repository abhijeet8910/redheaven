import Link from 'next/link';
import { Facebook, Instagram, Phone, MapPin, Mail, Clock } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-[#050505] text-gray-300 pt-16 pb-8 border-t border-[var(--color-brand-gray-dark)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand */}
                    <div>
                        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-gradient-gold tracking-wider mb-6">
                            RED HEAVEN
                        </h2>
                        <p className="text-sm leading-relaxed mb-6">
                            Experience the authentic taste of Siwan. Where tradition meets modern luxury dining.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-[var(--color-brand-gray-dark)] flex items-center justify-center hover:bg-[var(--color-brand-gold)] hover:text-black transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-[var(--color-brand-gray-dark)] flex items-center justify-center hover:bg-[var(--color-brand-gold)] hover:text-black transition-colors">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-[family-name:var(--font-playfair)] text-xl text-white mb-6">Quick Links</h3>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="#about" className="hover:text-[var(--color-brand-gold)] transition-colors">About Us</Link></li>
                            <li><Link href="#menu" className="hover:text-[var(--color-brand-gold)] transition-colors">Our Menu</Link></li>
                            <li><Link href="#gallery" className="hover:text-[var(--color-brand-gold)] transition-colors">Gallery</Link></li>
                            <li><Link href="#party-hall" className="hover:text-[var(--color-brand-gold)] transition-colors">Party Hall Booking</Link></li>
                            <li><Link href="#contact" className="hover:text-[var(--color-brand-gold)] transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-[family-name:var(--font-playfair)] text-xl text-white mb-6">Contact Us</h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex gap-3">
                                <MapPin className="text-[var(--color-brand-gold)] shrink-0" size={20} />
                                <span>Quila Complex, Station Road,<br />In front of Siwan Junction,<br />Siwan, Bihar 841226</span>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Phone className="text-[var(--color-brand-gold)] shrink-0" size={20} />
                                <span>+91 90693 00555</span>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Mail className="text-[var(--color-brand-gold)] shrink-0" size={20} />
                                <span>info@redheavenrestaurant.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Opening Hours */}
                    <div>
                        <h3 className="font-[family-name:var(--font-playfair)] text-xl text-white mb-6">Opening Hours</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex gap-3 items-start">
                                <Clock className="text-[var(--color-brand-gold)] shrink-0 mt-0.5" size={20} />
                                <div>
                                    <p className="text-white font-medium mb-1">Monday - Sunday</p>
                                    <p>10:30 AM - 10:30 PM</p>
                                </div>
                            </li>
                        </ul>
                        <div className="mt-8">
                            <Link
                                href="#contact"
                                className="inline-block px-6 py-3 bg-transparent border border-[var(--color-brand-gold)] text-[var(--color-brand-gold)] hover:bg-[var(--color-brand-gold)] hover:text-black transition-colors text-sm font-semibold tracking-wider uppercase"
                            >
                                Book a Table
                            </Link>
                        </div>
                    </div>

                </div>

                <div className="pt-8 border-t border-[var(--color-brand-gray-dark)] text-center text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center">
                    <p>&copy; {new Date().getFullYear()} Red Heaven Restaurant. All rights reserved.</p>
                    <p className="mt-2 md:mt-0">Designed for Premium Dining</p>
                </div>
            </div>
        </footer>
    );
}
