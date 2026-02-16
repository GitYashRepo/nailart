"use client";

import { motion } from "framer-motion";
import {
   Accordion,
   AccordionContent,
   AccordionItem,
   AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Images
const HEADER_IMG = "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=2000"; // Cosmetics flatlay

const container = {
   hidden: { opacity: 0 },
   show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
   }
};

const itemAnim = {
   hidden: { opacity: 0, y: 10 },
   show: { opacity: 1, y: 0 }
};

export default function Services() {
   const categories = [
      {
         title: "Hand Care",
         items: [
            { name: "Signature Manicure", price: "$35", desc: "Cuticle care + Polish" },
            { name: "Gel Overlay", price: "$50", desc: "Structure & Shine" },
            { name: "Russian Manicure", price: "$75", desc: "High-end cuticle precision" },
         ],
      },
      {
         title: "Extensions",
         items: [
            { name: "Gel-X Full Set", price: "$85", desc: "Soft gel tips" },
            { name: "Sculpted Hard Gel", price: "$100+", desc: "Custom length & shape" },
         ],
      },
      {
         title: "Nail Artistry",
         items: [
            { name: "Tier 1: Minimalist", price: "+$15", desc: "French, Chrome, Dots" },
            { name: "Tier 2: Detailed", price: "+$35", desc: "Swirls, 3D Charms, Ombre" },
            { name: "Tier 3: Masterpiece", price: "+$60+", desc: "Hand-painted characters, Gems" },
         ],
      },
   ];

   return (
      <div className="flex flex-col min-h-screen bg-background">

         {/* Header */}
         <div className="relative h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
            <div
               className="absolute inset-0 bg-cover bg-center fixed-bg"
               style={{ backgroundImage: `url(${HEADER_IMG})`, backgroundAttachment: "fixed" }}
            />
            <div className="absolute inset-0 bg-black/40" />
            <motion.h1
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8 }}
               className="relative text-5xl md:text-7xl font-bold text-white tracking-widest uppercase z-10"
            >
               Menu & Pricing
            </motion.h1>
         </div>

         <div className="container px-6 py-24 max-w-5xl mx-auto">
            <motion.div
               variants={container}
               initial="hidden"
               whileInView="show"
               viewport={{ once: true }}
               className="grid gap-20"
            >
               {categories.map((cat, idx) => (
                  <div key={idx} className="relative">
                     <h2 className="text-8xl font-black text-muted/30 absolute -top-12 -left-10 z-0 pointer-events-none select-none">
                        0{idx + 1}
                     </h2>
                     <h3 className="text-3xl font-bold mb-8 relative z-10 border-b border-primary pb-2 inline-block">
                        {cat.title}
                     </h3>

                     <div className="grid gap-6 relative z-10">
                        {cat.items.map((service, i) => (
                           <motion.div
                              key={i}
                              variants={itemAnim}
                              className="flex justify-between items-end border-b border-border/40 pb-4 hover:pl-4 transition-all duration-300 cursor-default group"
                           >
                              <div>
                                 <h4 className="text-xl font-medium group-hover:text-primary transition-colors">{service.name}</h4>
                                 <p className="text-muted-foreground text-sm">{service.desc}</p>
                              </div>
                              <div className="text-right">
                                 <span className="text-xl font-semibold">{service.price}</span>
                              </div>
                           </motion.div>
                        ))}
                     </div>
                  </div>
               ))}
            </motion.div>
         </div>

         {/* FAQ Overlay Section */}
         <section className="bg-foreground text-background py-24 rounded-t-[3rem] mt-12">
            <div className="container px-6 max-w-3xl mx-auto">
               <div className="flex justify-between items-end mb-12">
                  <h2 className="text-4xl font-bold">Good to Know</h2>
                  <Button variant="outline" className="text-background border-background hover:bg-background hover:text-foreground text-black/60">
                     View Policies <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
               </div>

               <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1" className="border-b-white/20">
                     <AccordionTrigger className="text-lg">Do I need to book in advance?</AccordionTrigger>
                     <AccordionContent className="text-zinc-400">
                        We highly recommend booking 1-2 weeks in advance for evening and weekend slots. Walk-ins are subject to artist availability.
                     </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2" className="border-b-white/20">
                     <AccordionTrigger className="text-lg">What is a Russian Manicure?</AccordionTrigger>
                     <AccordionContent className="text-zinc-400">
                        A dry machine technique that meticulously cleans up the cuticle area, allowing polish to be applied deeper under the proximal nail fold for longer wear (~3-4 weeks).
                     </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3" className="border-b-white/20">
                     <AccordionTrigger className="text-lg">Do you remove acrylics from other salons?</AccordionTrigger>
                     <AccordionContent className="text-zinc-400">
                        Yes, but we require a 'Foreign Removal' add-on to your appointment to ensure we have enough time to safely remove the product.
                     </AccordionContent>
                  </AccordionItem>
               </Accordion>
            </div>
         </section>

      </div>
   );
}
