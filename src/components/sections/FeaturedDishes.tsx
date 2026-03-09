"use client"
import Image from 'next/image';
import { motion } from 'framer-motion';

const dishes = [
    {
        id: 1,
        name: 'Chicken Biryani',
        description: 'Aromatic basmati rice cooked with tender chicken, exotic spices, and saffron.',
        price: '₹280',
        image: '/images/biryani.png'
    },
    {
        id: 2,
        name: 'Paneer Malai Tikka',
        description: 'Soft cottage cheese chunks marinated in rich cream and spices, roasted in tandoor.',
        price: '₹240',
        image: '/images/paneer.png'
    },
    {
        id: 3,
        name: 'Honey Chilli Potato',
        description: 'Crispy fried potato wedges tossed in sweet and spicy honey chilli sauce.',
        price: '₹180',
        image: '/images/paneer.png' // Utilizing existing generated image while waiting for others
    },
];

export default function FeaturedDishes() {
    return (
        <section id="featured" className="py-24 bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-[var(--color-brand-gold)] tracking-[0.2em] text-sm font-semibold uppercase">
                        Signature Selection
                    </span>
                    <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl text-white mt-4 mb-6">
                        Featured Dishes
                    </h2>
                    <div className="h-[2px] w-24 bg-[var(--color-brand-gold)] mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {dishes.map((dish, index) => (
                        <motion.div
                            key={dish.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="group cursor-pointer bg-[#111] overflow-hidden rounded-sm hover:-translate-y-2 transition-transform duration-500 border border-white/5"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <Image
                                    src={dish.image}
                                    alt={dish.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80"></div>
                                <div className="absolute bottom-4 right-4 bg-[var(--color-brand-gold)] text-black px-3 py-1 font-bold text-sm">
                                    {dish.price}
                                </div>
                            </div>
                            <div className="p-8 relative">
                                <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-white mb-3 group-hover:text-[var(--color-brand-gold)] transition-colors">
                                    {dish.name}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {dish.description}
                                </p>
                                <div className="mt-6 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="text-[var(--color-brand-gold)] uppercase text-xs tracking-widest border-b border-[var(--color-brand-gold)] pb-1">
                                        Order Now
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
