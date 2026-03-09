"use client"
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = [
    "Starters", "Main Course", "Biryani & Rice", "Breads", "Chinese", "Soups"
];

const menuData: Record<string, { name: string, price: string, desc: string }[]> = {
    "Starters": [
        { name: "Paneer Malai Tikka", price: "₹240", desc: "Creamy marinated cottage cheese roasted in tandoor." },
        { name: "Chicken 65", price: "₹220", desc: "Spicy, deep-fried chicken tossed with curry leaves." },
        { name: "Mutton Seekh Kebab", price: "₹280", desc: "Minced mutton on skewers infused with roasted spices." },
        { name: "Veg Hara Bhara Kebab", price: "₹180", desc: "Spinach, peas, and potato patties deep-fried to perfection." },
    ],
    "Main Course": [
        { name: "Butter Chicken", price: "₹320", desc: "Smoked chicken cooked in a rich, buttery tomato gravy." },
        { name: "Mutton Handi", price: "₹380", desc: "Slow-cooked mutton with robust Indian spices." },
        { name: "Paneer Butter Masala", price: "₹260", desc: "Cottage cheese cubes in a creamy makhani gravy." },
        { name: "Dal Makhani", price: "₹210", desc: "Classic black lentils simmered overnight for a rich taste." },
    ],
    "Biryani & Rice": [
        { name: "Chicken Biryani", price: "₹280", desc: "Fragrant basmati rice layered with marinated chicken pieces." },
        { name: "Mutton Biryani", price: "₹340", desc: "Aromatic dum-cooked mutton biryani served with raita." },
        { name: "Veg Dum Biryani", price: "₹220", desc: "Mixed seasonal vegetables cooked with rice on slow fire." },
        { name: "Jeera Rice", price: "₹140", desc: "Steamed basmati rice tempered with cumin seeds." },
    ],
    "Breads": [
        { name: "Butter Naan", price: "₹45", desc: "Soft and fluffy flatbread brushed with butter." },
        { name: "Garlic Naan", price: "₹65", desc: "Tandoori flatbread studded with fresh garlic flakes." },
        { name: "Tandoori Roti", price: "₹20", desc: "Whole wheat bread baked in a clay oven." },
        { name: "Lachha Paratha", price: "₹50", desc: "Multi-layered flaky whole wheat bread." },
    ],
    "Chinese": [
        { name: "Chilli Chicken", price: "₹250", desc: "Crispy chicken tossed in a spicy soy sauce gravy." },
        { name: "Veg Manchurian", price: "₹210", desc: "Fried veggie balls in a tangy, spicy, and sweet brown sauce." },
        { name: "Chicken Hakka Noodles", price: "₹190", desc: "Wok-tossed noodles with chicken shreds and vegetables." },
        { name: "Honey Chilli Potato", price: "₹180", desc: "Crispy fried potatoes glazed with sticky honey and chili sauce." },
    ],
    "Soups": [
        { name: "Hot & Sour Chicken Soup", price: "₹140", desc: "Spinal and tangy broth with chicken, bamboo shoots, and tofu." },
        { name: "Sweet Corn Veg Soup", price: "₹120", desc: "Thick soup with corn kernels and chopped vegetables." },
        { name: "Manchow Soup", price: "₹130", desc: "Dark brown soup rich in garlic and soy, topped with crispy noodles." },
        { name: "Tomato Soup", price: "₹110", desc: "Classic smooth and creamy pureed tomato soup." },
    ]
};

export default function MenuSection() {
    const [activeTab, setActiveTab] = useState(categories[0]);

    return (
        <section id="menu" className="py-24 bg-brand-black">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <span className="text-brand-gold tracking-[0.2em] text-sm font-semibold uppercase">
                        Culinary Delights
                    </span>
                    <h2 className="font-[--font-playfair] text-4xl md:text-5xl text-white mt-4 mb-6">
                        Explore Our Menu
                    </h2>
                    <div className="h-0.5 w-24 bg-brand-gold mx-auto"></div>
                </div>

                {/* Category Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveTab(category)}
                            className={`px-6 py-2 rounded-full uppercase tracking-wider text-xs font-semibold transition-all duration-300 border ${activeTab === category
                                    ? 'bg-[var(--color-brand-gold)] text-black border-[var(--color-brand-gold)]'
                                    : 'bg-transparent text-gray-400 border-[var(--color-brand-gray)] hover:border-white hover:text-white'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Menu Items Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8"
                    >
                        {menuData[activeTab].map((item, index) => (
                            <div key={index} className="group relative pl-4 border-l-2 border-[var(--color-brand-gray-dark)] hover:border-[var(--color-brand-gold)] transition-colors">
                                <div className="flex justify-between items-end mb-2">
                                    <h4 className="font-[family-name:var(--font-playfair)] text-xl text-white group-hover:text-[var(--color-brand-gold)] transition-colors">
                                        {item.name}
                                    </h4>
                                    <div className="flex-1 mx-4 border-b border-dashed border-gray-700 relative top-[-6px]"></div>
                                    <span className="font-bold text-[var(--color-brand-gold)] whitespace-nowrap">
                                        {item.price}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-400 font-light pr-12">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </motion.div>
                </AnimatePresence>

                <div className="mt-20 text-center">
                    <a download href="#" className="inline-block px-8 py-4 bg-transparent border border-white text-white font-semibold uppercase tracking-wider hover:bg-white hover:text-black transition-colors text-sm">
                        Download Full Menu
                    </a>
                </div>

            </div>
        </section>
    );
}
