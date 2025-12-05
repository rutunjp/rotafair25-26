"use client";

import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Logistics() {
  return (
    <section className="py-20 px-4 md:px-6 bg-white">
      <div className="container mx-auto grid md:grid-cols-2 gap-12">
        
        {/* Drop off */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Where to Drop Donations?</h2>
          <div className="space-y-4">
             <div className="flex flex-col sm:flex-row items-start gap-4 p-6 bg-background rounded-2xl border border-primary/10">
                <MapPin className="w-8 h-8 text-primary shrink-0 mt-1" />
                <div className="space-y-4 flex-1">
                   <div>
                     <h3 className="text-xl font-bold text-foreground">Rotary Hall</h3>
                     <p className="text-foreground/80">
                       Visit us to drop off your contributions.
                     </p>
                   </div>
                   <Button asChild className="bg-primary text-white hover:bg-primary/90 rounded-full w-full sm:w-auto">
                     <a href="https://maps.app.goo.gl/GDQN91ZL18bGoJoR8" target="_blank" rel="noopener noreferrer">
                       Get Directions
                     </a>
                   </Button>
                </div>
             </div>
             <div className="p-6 bg-background rounded-2xl border border-primary/10 text-center sm:text-left">
                <p className="text-lg font-medium text-foreground">
                  Scanned this at a collection box? <br className="sm:hidden"/> Drop your items right there!
                </p>
             </div>
          </div>
        </motion.div>

        {/* Queries */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Any Queries?</h2>
          <div className="grid gap-4">
            {[
              { name: "Rtr. Rutunj", phone: "+91 9978353278" },
              { name: "Rtr. Kamakshi", phone: "+91 9510990738" }
            ].map((contact, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-background rounded-2xl border border-primary/10">
                 <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Phone className="w-6 h-6" />
                 </div>
                 <div>
                    <h3 className="text-lg font-bold text-foreground">{contact.name}</h3>
                    <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="text-primary hover:underline font-medium">
                      {contact.phone}
                    </a>
                 </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
