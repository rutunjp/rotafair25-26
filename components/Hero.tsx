"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/assets/images/bg.svg"
          alt="Rotafair Background"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay for better text readability if needed, though the design seems light */}
        {/* <div className="absolute inset-0 bg-white/30" /> */}
      </div>

      <div className="container px-4 md:px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="relative w-64 h-64 mx-auto mb-4 md:mb-8">
             <Image
                src="/assets/images/logo.svg"
                alt="Rotafair Logo"
                fill
                className="object-contain"
                priority
             />
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary tracking-tight drop-shadow-sm">
            The Joy of Giving <br className="hidden md:block" /> & Receiving
          </h1>
          
          <p className="text-xl md:text-2xl text-foreground font-medium max-w-2xl mx-auto">
            A community initiative by Rotaract Club of Vadodara
          </p>
        </motion.div>
      </div>
    </section>
  );
}
