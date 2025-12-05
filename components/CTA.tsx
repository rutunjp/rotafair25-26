"use client";

import { Button } from "@/components/ui/button";
import { Instagram } from "lucide-react";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="py-20 px-4 md:px-6 bg-primary text-white text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto space-y-8"
      >
        <h2 className="text-3xl md:text-5xl font-bold">More of Rotaract?</h2>
        <p className="text-xl max-w-2xl mx-auto opacity-90 font-medium">
          Join our community and stay updated with our latest initiatives.
        </p>
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full text-lg px-8 h-14">
          <a href="https://www.instagram.com/rotaractclubvadodara/?hl=en" target="_blank" rel="noopener noreferrer">
            <Instagram className="mr-2 w-6 h-6" />
            Follow on Instagram
          </a>
        </Button>
      </motion.div>
    </section>
  );
}
