"use client";

import { motion } from "framer-motion";

export default function Impact() {
  return (
    <section className="py-20 px-4 md:px-6 bg-white">
      <div className="container mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-primary">Your Donations at Work</h2>
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
            Beyond donated items, monetary contributions help us elevate the experience—providing snacks, refreshments, supplies, and logistics that make the day wholesome and memorable for every child.
          </p>
          <div className="p-8 bg-background rounded-3xl border border-primary/10">
            <p className="text-2xl md:text-3xl font-bold text-primary italic">
              &quot;Your support directly shapes their smiles, their learning, and their confidence.&quot;
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
