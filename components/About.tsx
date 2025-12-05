"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const items = [
  { name: "Toys", icon: "/assets/icons/icon_toys.svg" },
  { name: "Clothes", icon: "/assets/icons/icon_clothes.svg" },
  { name: "Books", icon: "/assets/icons/icon_books.svg" },
  { name: "Stationery", icon: "/assets/icons/icon_stationeryItems.svg" },
];

export default function About() {
  return (
    <section className="py-20 px-4 md:px-6 bg-background">
      <div className="container mx-auto space-y-20">
        
        {/* Decade of Rotafair */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto space-y-6"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-primary">A Decade of Rotafair</h2>
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
            For over 10 years, Rotafair has been one of our most cherished community initiatives—built to bring dignity, choice, and joy to underprivileged children. The project blends giving with growth, creating an experience where every child feels empowered and valued.
          </p>
        </motion.div>

        {/* Collection Drive */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-4xl font-bold text-primary">The Collection Drive</h3>
            <p className="text-lg text-foreground/80">
              Our members and volunteers collect essential items from the community. All contributions are expected to be clean, usable, and in decent condition. Once collected, every item is carefully sorted and organized so that the children receive only the best.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 gap-6">
            {items.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-primary p-6 rounded-2xl shadow-sm flex flex-col items-center justify-center gap-4 border border-white/10 aspect-square"
              >
                <div className="relative w-16 h-16 md:w-20 md:h-20">
                  <Image src={item.icon} alt={item.name} fill className="object-contain brightness-0 invert" />
                </div>
                <span className="font-bold text-white text-lg">{item.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* The Fair Day */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-primary/10"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <div className="order-2 md:order-1 space-y-6">
                <h3 className="text-2xl md:text-4xl font-bold text-primary">The Fair Day</h3>
                <p className="text-lg text-foreground/80">
                  On Rotafair day, the space transforms into a vibrant marketplace. Stalls for toys, clothes, books, and stationery line up across the venue. Each child receives a shopping bag and play currency to “shop” for whatever they love.
                </p>
                <ul className="space-y-2">
                  {["Basic calculations", "Value comparison", "Decision-making", "Money management"].map((skill, i) => (
                    <li key={i} className="flex items-center gap-2 text-primary font-medium">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      {skill}
                    </li>
                  ))}
                </ul>
                <p className="text-lg font-bold text-primary">
                  It’s financial literacy delivered through freedom, choice, and fun.
                </p>
             </div>
             <div className="order-1 md:order-2 relative h-64 md:h-full min-h-[300px] rounded-2xl overflow-hidden bg-muted/30 flex items-center justify-center">
                <Image src="/assets/images/logo.svg" alt="Rotafair" width={200} height={200} className="opacity-20 grayscale" />
             </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
