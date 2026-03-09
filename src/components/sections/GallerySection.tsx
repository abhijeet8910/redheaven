"use client"
import Image from 'next/image';
import { motion } from 'framer-motion';

const images = [
    { src: '/images/hero.png', alt: 'Restaurant Ambience', span: 'col-span-2 row-span-2' },
    { src: '/images/biryani.png', alt: 'Chicken Biryani', span: 'col-span-1 row-span-1' },
    { src: '/images/paneer.png', alt: 'Paneer Tikka', span: 'col-span-1 row-span-2' },
    // Usually we'd have 5-6 different images, we will duplicate for the visual masonry effect
    { src: '/images/paneer.png', alt: 'Curry Selection', span: 'col-span-1 row-span-1' },
    { src: '/images/biryani.png', alt: 'Signature Spices', span: 'col-span-2 row-span-1' },
];

export default function GallerySection() {
    return (
        <section id="gallery" className="py-24 bg-[#050505] overflow-hidden">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex flex-col md:flex-row justify-between items-end mb-16 max-w-7xl mx-auto">
                    <div>
                        <span className="text-[var(--color-brand-gold)] tracking-[0.2em] text-sm font-semibold uppercase">
                            Visual Journey
                        </span>
                        <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl text-white mt-4 leading-tight">
                            Our Gallery
                        </h2>
                    </div>
                    <div className="hidden md:block">
                        <p className="text-gray-400 font-light max-w-sm text-right">
                            A glimpse into the spectacular atmosphere and premium dishes that await you at Red Heaven.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[250px] max-w-7xl mx-auto">
                    {images.map((image, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative overflow-hidden group cursor-pointer ${image.span} rounded-sm`}
                        >
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700 mix-blend-luminosity hover:mix-blend-normal"
                            />
                            <div className="absolute bottom-6 left-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                                <span className="text-[var(--color-brand-gold)] font-[family-name:var(--font-playfair)] text-2xl drop-shadow-lg">
                                    {image.alt}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
