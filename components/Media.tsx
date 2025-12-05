"use client";

import { motion } from "framer-motion";

export default function Media() {
  return (
    <section className="py-20 px-4 md:px-6 bg-background">
      <div className="container mx-auto text-center space-y-12">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold text-primary"
        >
          Glimpses from Last Year
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative max-w-sm mx-auto aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
        >
          <video 
            src="/assets/video/rotafair_reel.mp4" 
            controls 
            className="w-full h-full object-cover"
            poster="/assets/images/logo.png" 
          />
        </motion.div>
      </div>
    </section>
  );
}
