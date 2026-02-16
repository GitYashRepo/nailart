"use client";

import { motion } from "framer-motion";
import { Users, Heart, Star, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// Images
const TEAM_1 = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600";
const TEAM_2 = "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600";
const TEAM_3 = "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=600";
const STUDIO_IMG = "https://plus.unsplash.com/premium_photo-1682092544868-6e57d9867744?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const fadeInUp = {
   hidden: { opacity: 0, y: 30 },
   visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function About() {
   const team = [
      { name: "Sarah Jenkins", role: "Founder", img: TEAM_1 },
      { name: "Jessica Lee", role: "Senior Artist", img: TEAM_2 },
      { name: "Emily Chen", role: "Care Specialist", img: TEAM_3 },
   ];

   return (
      <div className="flex flex-col min-h-screen pt-20">

         {/* Story Section - Split Layout */}
         <section className="container px-6 py-20 md:py-32">
            <div className="grid md:grid-cols-2 gap-16 items-center">
               <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
               >
                  <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                     Not Just a Salon. <br />
                     <span className="text-primary italic font-serif">A Canvas.</span>
                  </h1>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                     LuxeNails was born from a desire to merge high-fashion aesthetics with wellness.
                     We believe your hands are your most expressive accessory.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                     Our studio is a sanctuary designed for the modern individual who values precision, hygiene, and artistry.
                  </p>

                  <div className="grid grid-cols-2 gap-8 mt-12">
                     <div>
                        <h3 className="text-4xl font-bold text-foreground">10+</h3>
                        <p className="text-sm text-muted-foreground uppercase tracking-wider">Years Experience</p>
                     </div>
                     <div>
                        <h3 className="text-4xl font-bold text-foreground">5k+</h3>
                        <p className="text-sm text-muted-foreground uppercase tracking-wider">Happy Clients</p>
                     </div>
                  </div>
               </motion.div>

               <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="relative aspect-square md:aspect-[4/5] rounded-lg overflow-hidden"
               >
                  <img src={STUDIO_IMG} alt="Our Studio" className="object-cover w-full h-full hover:scale-105 transition-transform duration-700" />
               </motion.div>
            </div>
         </section>

         {/* Team Section */}
         <section className="bg-secondary/20 py-32 rounded-t-[3rem]">
            <div className="container px-6">
               <motion.div
                  initial="hidden"
                  whileInView="visible"
                  variants={fadeInUp}
                  className="text-center mb-20"
               >
                  <h2 className="text-4xl font-bold mb-4">The Artisans</h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                     Meet the creative minds behind the brush.
                  </p>
               </motion.div>

               <div className="grid md:grid-cols-3 gap-8">
                  {team.map((member, i) => (
                     <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.2 }}
                        className="group text-center"
                     >
                        <div className="relative overflow-hidden aspect-[3/4] mb-6 rounded-lg grayscale hover:grayscale-0 transition-all duration-500">
                           <img src={member.img} alt={member.name} className="object-cover w-full h-full" />
                           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                              <span className="text-white font-medium">Book with {member.name.split(" ")[0]}</span>
                           </div>
                        </div>
                        <h3 className="text-xl font-bold">{member.name}</h3>
                        <p className="text-primary font-medium">{member.role}</p>
                     </motion.div>
                  ))}
               </div>
            </div>
         </section>

      </div>
   );
}
